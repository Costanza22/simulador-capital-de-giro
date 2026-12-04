export const modes = {
  a: 'Pré-fixado · juros sobre saldo devedor',
  b: 'Pré-fixado · juros na parcela',
  c: 'Pós-fixado · juros e correção no saldo devedor',
  d: 'Pós-fixado · juros e correção na parcela',
  e: 'Pós-fixado · juros sobre saldo devedor e correção na parcela',
} as const;

export type Mode = keyof typeof modes;
export type Input = {
  principal: number;
  annualRate: number;
  monthlyRate: number;
  count: number;
  month: number;
  year: number;
  mode: Mode;
  upfrontCost?: number;
  installmentCost?: number;
};

const dayMs = 86_400_000;
const factor = (rate: number, days: number, base: number) =>
  Math.expm1(Math.log1p(rate / 100) * (days / base));

export function simulate(input: Input) {
  const { principal, annualRate, monthlyRate, count, month, year, mode, upfrontCost = 0, installmentCost = 0 } = input;
  const indexed = mode === 'c' || mode === 'd' || mode === 'e';
  if (!Object.hasOwn(modes, mode) || !Number.isFinite(principal) || principal <= 0 ||
      !Number.isFinite(annualRate) || annualRate < 0 ||
      !Number.isFinite(upfrontCost) || upfrontCost < 0 ||
      !Number.isFinite(installmentCost) || installmentCost < 0 ||
      (indexed && (!Number.isFinite(monthlyRate) || monthlyRate <= -100)) ||
      !Number.isInteger(count) || count < 1 || count > 1200 ||
      !Number.isInteger(month) || month < 1 || month > 12 ||
      !Number.isInteger(year) || year < 1900 || year > 9999) {
    throw new Error('Confira os valores informados. A simulação aceita de 1 a 1.200 parcelas.');
  }

  const grant = Date.UTC(year, month - 1, 1);
  const amortization = principal / count;
  const interestOnInstallment = mode === 'b' || mode === 'd';

  const rows = Array.from({ length: count }, (_, index) => {
    const previous = Date.UTC(year, month - 1 + index, 1);
    const due = Date.UTC(year, month + index, 1);
    const days = (due - previous) / dayMs;
    const elapsed = (due - grant) / dayMs;
    const opening = amortization * (count - index);
    const balance = amortization * (count - index - 1);
    const interest = interestOnInstallment
      ? amortization * factor(annualRate, elapsed, 365)
      : opening * factor(annualRate, days, 365);
    let correction = 0;
    if (mode === 'c') correction = (opening + interest) * factor(monthlyRate, days, 30);
    if (mode === 'd' || mode === 'e') {
      correction = (amortization + interest) * factor(monthlyRate, elapsed, 30);
    }
    const payment = amortization + interest + correction + installmentCost;
    if (![interest, correction, payment].every(Number.isFinite)) {
      throw new Error('Reduza as taxas ou o prazo para calcular a simulação.');
    }
    return { number: index + 1, due, days, elapsed, amortization, interest, correction, payment, balance, cost: installmentCost };
  });
  const totals = rows.reduce((sum, row) => ({
    interest: sum.interest + row.interest,
    correction: sum.correction + row.correction,
    payment: sum.payment + row.payment,
  }), { interest: 0, correction: 0, payment: upfrontCost });
  if (!Object.values(totals).every(Number.isFinite)) throw new Error('O total excede o limite de cálculo.');
  return { rows, totals, amortization, grant, upfrontCost, costs: upfrontCost + installmentCost * count };
}
