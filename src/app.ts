import { modes, simulate } from './loan.ts';
import type { Input, Mode } from './loan.ts';

function get<T extends HTMLElement>(id: string): T {
  const element = document.getElementById(id);
  if (!element) throw new Error('Elemento ausente: ' + id);
  return element as T;
}

const text = (id: string, value: string) => { get(id).textContent = value; };
const money = new Intl.NumberFormat('pt-BR', { style: 'currency', currency: 'BRL' });
const date = new Intl.DateTimeFormat('pt-BR', { timeZone: 'UTC', dateStyle: 'short' });
const months = new Intl.DateTimeFormat('pt-BR', { month: 'long', timeZone: 'UTC' });

const form = get<HTMLFormElement>('loan-form');
const month = get<HTMLSelectElement>('month');
const year = get<HTMLInputElement>('year');
const mode = get<HTMLSelectElement>('mode');
const error = get('error');
const yearFilter = get<HTMLSelectElement>('schedule-year');
const period = get<HTMLInputElement>('chart-period');
const chart = get<HTMLCanvasElement>('balance-chart');
let active: ReturnType<typeof simulate> | undefined;
let activeInput: Input | undefined;
let initialBalance = 0;
const details: Record<Mode, string> = {
  a: 'Juros sobre o saldo em aberto, pelos dias entre pagamentos.',
  b: 'Juros sobre cada amortização, da concessão ao vencimento.',
  c: 'Juros e correção sobre o saldo em aberto, pelos dias entre pagamentos.',
  d: 'Juros e correção sobre cada amortização, da concessão ao vencimento.',
  e: 'Juros do período sobre o saldo e correção acumulada sobre a amortização mais juros.',
};

for (let index = 0; index < 12; index++) {
  const name = months.format(Date.UTC(2024, index, 1));
  month.add(new Option(name[0].toUpperCase() + name.slice(1), String(index + 1)));
}
const now = new Date();
month.value = String(now.getMonth() + 1);
year.value = String(now.getFullYear());
for (const [key, name] of Object.entries(modes)) mode.add(new Option(name, key));

function updateFields() {
  const selected = mode.value as Mode;
  text('mode-detail', details[selected]);
}

function readDecimal(id: string) {
  const raw = get<HTMLInputElement>(id).value.trim();
  if (/^-?\d+(?:[,.]\d+)?e[+-]?\d+$/i.test(raw)) return Number(raw.replace(',', '.'));
  const localized = /^-?(?:\d+|\d{1,3}(?:\.\d{3})+),\d+$/.test(raw);
  if (localized) return Number(raw.replaceAll('.', '').replace(',', '.'));
  if (/^-?\d{1,3}(?:\.\d{3})+$/.test(raw)) return Number(raw.replaceAll('.', ''));
  return /^-?\d+(?:\.\d+)?$/.test(raw) ? Number(raw) : NaN;
}

function renderSchedule() {
  if (!active) return;
  const selectedYear = yearFilter.value;
  const visible = selectedYear
    ? active.rows.filter(item => String(new Date(item.due).getUTCFullYear()) === selectedYear)
    : active.rows;
  get('rows').replaceChildren(...scheduleRows(visible));
  const grantYear = String(new Date(active.grant).getUTCFullYear());
  renderPeriodSummary(visible, selectedYear, !selectedYear || selectedYear === grantYear ? active.upfrontCost : 0);
}

function tableRow(values: (number | string)[], header = false) {
  const row = document.createElement('tr');
  for (const [index, value] of values.entries()) {
    const cell = document.createElement(header && index === 0 ? 'th' : 'td');
    if (header && index === 0) cell.setAttribute('scope', 'row');
    cell.textContent = String(value);
    row.append(cell);
  }
  return row;
}

function scheduleRows(items: ReturnType<typeof simulate>['rows']) {
  return items.map(item => tableRow([
    item.number, date.format(item.due), item.days, money.format(item.payment),
    money.format(item.amortization), money.format(item.interest),
    money.format(item.correction), money.format(item.cost), money.format(item.balance),
  ]));
}

function renderPeriodSummary(rows: ReturnType<typeof simulate>['rows'], year: string, upfront: number) {
  const totals = { principal: 0, interest: 0, correction: 0, cost: upfront, payment: upfront };
  for (const row of rows) {
    totals.principal += row.amortization;
    totals.interest += row.interest;
    totals.correction += row.correction;
    totals.cost += row.cost;
    totals.payment += row.payment;
  }
  const count = rows.length === 1 ? '1 parcela' : rows.length + ' parcelas';
  text('period-caption', (year || 'Todos os anos') + ' · ' + count);
  text('period-total', money.format(totals.payment));
  const components = ['principal', 'interest', 'correction', 'cost'] as const;
  const positiveTotal = totals.principal + totals.interest + Math.max(0, totals.correction) + totals.cost;
  for (const component of components) {
    text('period-' + component, money.format(totals[component]));
    const share = positiveTotal ? Math.max(0, totals[component]) / positiveTotal : 0;
    get('bar-' + component).style.width = (share * 100) + '%';
  }
  get('period-discount').hidden = totals.correction >= 0;
  get('period-cost-line').hidden = totals.cost === 0;
  text('period-balance-label', rows.length ? 'Saldo após a última parcela' + (year ? ' de ' + year : '') : 'Saldo na concessão');
  text('period-balance', money.format(rows.at(-1)?.balance ?? initialBalance));
}

function renderChart() {
  if (!active) return;
  const selected = Number(period.value);
  const item = active.rows[selected - 1];
  const balance = item?.balance ?? initialBalance;
  text('chart-value', (item ? 'Parcela ' + item.number : 'Concessão') + ' · ' + money.format(balance));
  period.setAttribute('aria-valuetext', get('chart-value').textContent ?? '');
  const context = chart.getContext('2d');
  const { width, height } = chart.getBoundingClientRect();
  if (!context || width < 40 || height < 40) return;
  const ratio = window.devicePixelRatio || 1;
  chart.width = Math.round(width * ratio);
  chart.height = Math.round(height * ratio);
  context.scale(ratio, ratio);
  const top = 14, bottom = height - 16, left = 12, right = width - 12;
  for (let index = 0; index < 5; index++) {
    const y = top + (bottom - top) * index / 4;
    context.strokeStyle = '#e1e6e3';
    context.beginPath();
    context.moveTo(left, y);
    context.lineTo(right, y);
    context.stroke();
  }
  context.fillStyle = '#e2ecf5';
  context.beginPath();
  context.moveTo(left, top);
  context.lineTo(right, bottom);
  context.lineTo(left, bottom);
  context.fill();
  context.strokeStyle = '#153e69';
  context.lineWidth = 2;
  context.beginPath();
  context.moveTo(left, top);
  context.lineTo(right, bottom);
  context.stroke();
  const x = left + (right - left) * selected / active.rows.length;
  const y = bottom - (bottom - top) * (balance / initialBalance);
  context.beginPath();
  context.arc(x, y, 5, 0, 2 * Math.PI);
  context.fillStyle = '#153e69';
  context.fill();
}

function downloadSchedule() {
  if (!active) return;
  const decimal = (value: number) => value.toFixed(2).replace('.', ',');
  const header = 'Parcela;Vencimento;Dias do período;Dias acumulados;Valor a pagar;Amortização;Juros;Correção;Custo adicional;Saldo devedor';
  const lines = active.rows.map(row => [
    row.number, date.format(row.due), row.days, row.elapsed, decimal(row.payment),
    decimal(row.amortization), decimal(row.interest), decimal(row.correction), decimal(row.cost), decimal(row.balance),
  ].join(';'));
  if (active.upfrontCost) lines.unshift([
    'Concessão', date.format(active.grant), 0, 0, decimal(active.upfrontCost),
    '0,00', '0,00', '0,00', decimal(active.upfrontCost), decimal(initialBalance),
  ].join(';'));
  const file = new Blob(['\ufeff', [header, ...lines].join('\r\n')], { type: 'text/csv;charset=utf-8' });
  const url = URL.createObjectURL(file);
  const link = document.createElement('a');
  link.href = url;
  link.download = 'cronograma-capital-de-giro.csv';
  link.click();
  setTimeout(() => URL.revokeObjectURL(url), 1000);
}

function optionalDecimal(id: string) {
  return get<HTMLInputElement>(id).value.trim() ? readDecimal(id) : 0;
}

function renderComparison(input: Input, scenarios: ReturnType<typeof simulate>[]) {
  const lowest = Math.min(...scenarios.map(scenario => scenario.totals.payment));
  const rows = scenarios.map((scenario, index) => {
    const key = (Object.keys(modes) as Mode[])[index];
    const difference = Number(scenario.totals.payment.toFixed(2)) - Number(lowest.toFixed(2));
    const row = tableRow([
      key.toUpperCase() + ' · ' + modes[key] + (key === input.mode ? ' (selecionada)' : ''),
      money.format(scenario.totals.payment), money.format(scenario.rows[0].payment),
      money.format(scenario.rows.at(-1)!.payment), difference < 0.005 ? 'Menor total' : '+' + money.format(difference),
    ], true);
    if (difference < 0.005) row.classList.add('best-option');
    return row;
  });
  get('comparison-rows').replaceChildren(...rows);
}

const scenarioFields = {
  principal: 'principal', annualRate: 'interest', monthlyRate: 'correction', count: 'count',
  month: 'month', year: 'year', mode: 'mode', upfrontCost: 'upfront-cost', installmentCost: 'installment-cost',
} as const;

function restoreScenario() {
  const params = new URLSearchParams(location.hash.slice(1));
  if (params.get('sim') !== '1') return;
  for (const [key, id] of Object.entries(scenarioFields)) {
    const value = params.get(key);
    if (value === null) continue;
    if (key === 'mode') {
      if (Object.hasOwn(modes, value)) mode.value = value;
    } else if (/^-?\d+(?:\.\d+)?(?:e[+-]?\d+)?$/i.test(value) && Number.isFinite(Number(value))) {
      const field = get<HTMLInputElement | HTMLSelectElement>(id);
      field.value = field instanceof HTMLInputElement && field.type !== 'number' ? value.replace('.', ',') : value;
    }
  }
  get<HTMLDetailsElement>('cost-fields').open = Boolean(optionalDecimal('upfront-cost') || optionalDecimal('installment-cost'));
}

async function shareScenario() {
  if (!activeInput) return;
  const params = new URLSearchParams({ sim: '1' });
  for (const key of Object.keys(scenarioFields) as (keyof Input)[]) {
    params.set(key, String(activeInput[key] ?? 0));
  }
  const url = new URL(location.href);
  url.hash = params.toString();
  const link = get<HTMLInputElement>('scenario-link');
  link.value = url.href;
  get('share-result').hidden = false;
  try {
    await navigator.clipboard.writeText(link.value);
    text('share-message', 'Link copiado. Quem receber o link poderá ver os valores da simulação.');
  } catch {
    link.focus();
    link.select();
    text('share-message', 'Copie o link selecionado para compartilhar os valores da simulação.');
  }
}

function prepareReport() {
  if (!active || !activeInput) return;
  const input = activeInput;
  const report = get('print-report');
  const title = document.createElement('h1');
  title.textContent = 'Relatório de empréstimo';
  const description = document.createElement('p');
  description.textContent = modes[input.mode];
  const summary = document.createElement('dl');
  const pct = (rate: number) => rate.toLocaleString('pt-BR', { maximumSignificantDigits: 15 }) + '%';
  for (const [label, value] of [
    ['Concessão', date.format(active.grant)], ['Valor emprestado', money.format(input.principal)],
    ['Número de parcelas', String(input.count)], ['Juros ao ano', pct(input.annualRate)],
    ['Correção ao mês', input.mode === 'a' || input.mode === 'b' ? 'Inaplicável' : pct(input.monthlyRate)],
    ['Custos pagos na concessão', money.format(active.upfrontCost)],
    ['Custo por parcela', money.format(input.installmentCost ?? 0)],
    ['Juros totais', money.format(active.totals.interest)], ['Correção total', money.format(active.totals.correction)],
    ['Custos adicionais totais', money.format(active.costs)], ['Total a pagar', money.format(active.totals.payment)],
  ]) {
    const metric = document.createElement('div');
    const term = document.createElement('dt');
    const datum = document.createElement('dd');
    term.textContent = label;
    datum.textContent = value;
    metric.append(term, datum);
    summary.append(metric);
  }
  const heading = document.createElement('h2');
  heading.textContent = 'Cronograma completo';
  const table = document.createElement('table');
  const header = get('rows').previousElementSibling;
  if (header) table.append(header.cloneNode(true));
  table.createTBody().append(...scheduleRows(active.rows));
  report.replaceChildren(title, description, summary, heading, table);
}

function calculate() {
  const selected = mode.value as Mode;
  try {
    const input: Input = {
      principal: readDecimal('principal'),
      annualRate: readDecimal('interest'),
      monthlyRate: optionalDecimal('correction'),
      count: get<HTMLInputElement>('count').valueAsNumber,
      month: Number(month.value),
      year: year.valueAsNumber,
      mode: selected,
      upfrontCost: optionalDecimal('upfront-cost'),
      installmentCost: optionalDecimal('installment-cost'),
    };
    const scenarios = (Object.keys(modes) as Mode[]).map(mode => simulate({ ...input, mode }));
    const result = scenarios[Object.keys(modes).indexOf(selected)];
    if (!result) throw new Error('Selecione uma modalidade válida.');
    error.hidden = true;
    text('total', money.format(result.totals.payment));
    text('amortization', money.format(result.amortization));
    text('interest-total', money.format(result.totals.interest));
    text('correction-total', money.format(result.totals.correction));
    text('result-count', result.rows.length + (result.rows.length === 1 ? ' parcela' : ' parcelas'));
    text('schedule-detail', modes[selected]);
    const first = result.rows[0];
    const last = result.rows[result.rows.length - 1];
    text('first-payment', money.format(first.payment));
    text('last-payment', money.format(last.payment));
    text('charges', money.format(result.totals.interest + result.totals.correction + result.costs));
    get('cost-total').hidden = !result.costs;
    text('cost-total', 'Custos adicionais de ' + money.format(result.costs) + ' no total, com ' + money.format(result.upfrontCost) + ' na concessão.');
    text('chart-detail', 'Da concessão ao último vencimento em ' + date.format(last.due));
    yearFilter.replaceChildren(new Option('Todos os anos', ''));
    const years = new Set(result.rows.map(row => String(new Date(row.due).getUTCFullYear())));
    if (result.upfrontCost) years.add(String(input.year));
    for (const year of [...years].sort((a, b) => Number(a) - Number(b))) {
      yearFilter.add(new Option(year, year));
    }
    active = result;
    activeInput = input;
    initialBalance = input.principal;
    period.max = String(result.rows.length);
    period.value = '0';
    renderChart();
    renderSchedule();
    renderComparison(input, scenarios);
    get<HTMLButtonElement>('share').disabled = false;
    get<HTMLButtonElement>('print').disabled = false;
    get('share-result').hidden = true;
    text('status', 'Simulação atualizada. Total a pagar de ' + money.format(result.totals.payment) + '.');
  } catch (failure) {
    error.textContent = failure instanceof Error ? failure.message : 'Erro ao calcular.';
    error.hidden = false;
  }
}

mode.addEventListener('change', updateFields);
yearFilter.addEventListener('change', renderSchedule);
period.addEventListener('input', renderChart);
get('download').addEventListener('click', downloadSchedule);
get('share').addEventListener('click', shareScenario);
get('print').addEventListener('click', () => {
  prepareReport();
  window.print();
});
window.addEventListener('beforeprint', prepareReport);
new ResizeObserver(renderChart).observe(chart);
form.addEventListener('submit', event => {
  event.preventDefault();
  calculate();
});
window.addEventListener('hashchange', () => {
  restoreScenario();
  updateFields();
  calculate();
});
restoreScenario();
updateFields();
calculate();
