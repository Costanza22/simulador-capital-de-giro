import { modes, simulate } from './loan.ts';
import type { Mode } from './loan.ts';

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
const correction = get<HTMLInputElement>('correction');
const error = get('error');
const yearFilter = get<HTMLSelectElement>('schedule-year');
const period = get<HTMLInputElement>('chart-period');
const chart = get<HTMLCanvasElement>('balance-chart');
let active: ReturnType<typeof simulate> | undefined;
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
  const indexed = selected === 'c' || selected === 'd' || selected === 'e';
  get('correction-field').hidden = !indexed;
  correction.disabled = !indexed;
  correction.required = indexed;
  text('mode-detail', details[selected]);
}

function readDecimal(id: string) {
  const raw = get<HTMLInputElement>(id).value.trim();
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
  const rows = document.createDocumentFragment();
  for (const item of visible) {
    const row = document.createElement('tr');
    for (const value of [
      item.number, date.format(item.due), item.days, money.format(item.payment),
      money.format(item.amortization), money.format(item.interest),
      money.format(item.correction), money.format(item.balance),
    ]) {
      const cell = document.createElement('td');
      cell.textContent = String(value);
      row.append(cell);
    }
    rows.append(row);
  }
  get('rows').replaceChildren(rows);
  renderPeriodSummary(visible, selectedYear);
}

function renderPeriodSummary(rows: ReturnType<typeof simulate>['rows'], year: string) {
  const totals = { principal: 0, interest: 0, correction: 0, payment: 0 };
  for (const row of rows) {
    totals.principal += row.amortization;
    totals.interest += row.interest;
    totals.correction += row.correction;
    totals.payment += row.payment;
  }
  const count = rows.length === 1 ? '1 parcela' : rows.length + ' parcelas';
  text('period-caption', (year || 'Todos os anos') + ' · ' + count);
  text('period-total', money.format(totals.payment));
  const components = ['principal', 'interest', 'correction'] as const;
  const positiveTotal = totals.principal + totals.interest + Math.max(0, totals.correction);
  for (const component of components) {
    text('period-' + component, money.format(totals[component]));
    const share = positiveTotal ? Math.max(0, totals[component]) / positiveTotal : 0;
    get('bar-' + component).style.width = (share * 100) + '%';
  }
  get('period-discount').hidden = totals.correction >= 0;
  text('period-balance-label', year ? 'Saldo após a última parcela de ' + year : 'Saldo após a última parcela');
  text('period-balance', money.format(rows.at(-1)?.balance ?? 0));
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
    context.strokeStyle = '#dce9e3';
    context.beginPath();
    context.moveTo(left, y);
    context.lineTo(right, y);
    context.stroke();
  }
  const fill = context.createLinearGradient(0, top, 0, bottom);
  fill.addColorStop(0, '#85d7b7');
  fill.addColorStop(1, '#effaf5');
  context.fillStyle = fill;
  context.beginPath();
  context.moveTo(left, top);
  context.lineTo(right, bottom);
  context.lineTo(left, bottom);
  context.fill();
  context.strokeStyle = '#08654e';
  context.lineWidth = 2.5;
  context.beginPath();
  context.moveTo(left, top);
  context.lineTo(right, bottom);
  context.stroke();
  const x = left + (right - left) * selected / active.rows.length;
  const y = bottom - (bottom - top) * (balance / initialBalance);
  context.beginPath();
  context.arc(x, y, 5, 0, 2 * Math.PI);
  context.fillStyle = '#08654e';
  context.fill();
}

function downloadSchedule() {
  if (!active) return;
  const decimal = (value: number) => value.toFixed(2).replace('.', ',');
  const header = 'Parcela;Vencimento;Dias do período;Dias acumulados;Valor da parcela;Amortização;Juros;Correção;Saldo devedor';
  const lines = active.rows.map(row => [
    row.number, date.format(row.due), row.days, row.elapsed, decimal(row.payment),
    decimal(row.amortization), decimal(row.interest), decimal(row.correction), decimal(row.balance),
  ].join(';'));
  const file = new Blob(['\ufeff', [header, ...lines].join('\r\n')], { type: 'text/csv;charset=utf-8' });
  const url = URL.createObjectURL(file);
  const link = document.createElement('a');
  link.href = url;
  link.download = 'cronograma-capital-de-giro.csv';
  link.click();
  setTimeout(() => URL.revokeObjectURL(url), 1000);
}

function calculate() {
  const selected = mode.value as Mode;
  try {
    const result = simulate({
      principal: readDecimal('principal'),
      annualRate: readDecimal('interest'),
      monthlyRate: correction.disabled ? 0 : readDecimal('correction'),
      count: get<HTMLInputElement>('count').valueAsNumber,
      month: Number(month.value),
      year: year.valueAsNumber,
      mode: selected,
    });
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
    text('charges', money.format(result.totals.interest + result.totals.correction));
    text('chart-detail', 'Da concessão ao último vencimento em ' + date.format(last.due));
    yearFilter.replaceChildren(new Option('Todos os anos', ''));
    for (const year of new Set(result.rows.map(row => String(new Date(row.due).getUTCFullYear())))) {
      yearFilter.add(new Option(year, year));
    }
    active = result;
    initialBalance = readDecimal('principal');
    period.max = String(result.rows.length);
    period.value = '0';
    renderChart();
    renderSchedule();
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
new ResizeObserver(renderChart).observe(chart);
form.addEventListener('submit', event => {
  event.preventDefault();
  calculate();
});
updateFields();
calculate();
