const cases = [
  {
    name: 'Casas Bahia', amount: 17300,
    context: 'Em junho de 2024, o grupo anunciou a homologação da recuperação extrajudicial. Em 16 de agosto de 2026, pediu recuperação judicial com subsidiárias. O grupo citou crédito restrito e pressão sobre o capital de giro. A dívida divulgada no pedido foi de cerca de R$ 17,3 bilhões.',
    question: 'Quanto a carência alivia o primeiro ano e quanto custa em juros? Compare 0 e 12 meses mantendo o prazo total.',
    sources: {'RI • 2024':'https://ri.grupocasasbahia.com.br/informacoes-financeiras/plano-de-recuperacao-extra/', 'CVM • 2026':'https://www.rad.cvm.gov.br/ENETCONSULTA/frmDownloadDocumento.aspx?CodigoInstituicao=1&Tela=99&descTipo=IPE&numProtocolo=1558381&numSequencia=1083087&numVersao=1', 'JOTA • dívida':'https://www.jota.info/justica/casas-bahia-pedem-recuperacao-judicial-por-dividas-de-r-173-bi-leia-a-integra-do-pedido'}
  },
  {
    name: 'Habib’s e Ragazzo · Grupo Gennius', amount: 265.2,
    context: 'Em agosto de 2026, o grupo declarou R$ 265,2 milhões em dívidas na recuperação judicial. Entre os fatores citados estavam a expansão do delivery e a alta dos juros.',
    question: 'Se a margem cair e a geração mensal diminuir pela metade, quando será necessário captar recursos?',
    sources: {'Agência Brasil • agosto de 2026':'https://agenciabrasil.ebc.com.br/economia/noticia/2026-08/dona-de-habibs-e-ragazzo-entra-em-recuperacao-judicial'}
  },
  {
    name: 'Tok&Stok e Mobly · Grupo Toky', amount: 1120,
    context: 'Após a fusão em 2024, o grupo pediu recuperação judicial em maio de 2026. A estimativa de R$ 1,12 bilhão corresponde ao grupo, incluindo a Mobly.',
    question: 'Ao estender o prazo de 60 para 120 meses, como mudam a maior parcela e os juros totais?',
    sources: {'Grupo Toky • CVM':'https://www.rad.cvm.gov.br/ENETCONSULTA/frmDownloadDocumento.aspx?CodigoInstituicao=1&Tela=99&descTipo=IPE&numProtocolo=1561416&numSequencia=1086122&numVersao=2#page=3','Exame • maio de 2026':'https://exame.com/negocios/por-que-a-fusao-com-a-mobly-nao-salvou-a-tokstok/'}
  },
  {
    name: 'Marabraz', amount: 140,
    context: 'Em agosto de 2026, a varejista protocolou o pedido de recuperação judicial com dívida estimada em R$ 140 milhões.',
    question: 'Qual o menor deságio que mantém o caixa positivo com prazo de 48 meses?',
    sources: {'Exame • agosto de 2026':'https://exame.com/negocios/marabraz-protocola-pedido-de-recuperacao-judicial-dividas-estimadas-sao-de-r-140-milhoes/'}
  }
];

export function project(debt:number, rate:number, term:number, grace:number, cut:number, cash:number, flow:number) {
  const principal = debt * (1 - cut / 100);
  const monthly = Math.expm1(Math.log1p(rate / 100) / 12);
  const amort = principal / (term - grace);
  let interest = 0, peak = 0, year = 0, firstGap = 0, low = cash;
  const rows = [];
  for (let month = 1; month <= term; month++) {
    const balance = month <= grace ? principal : amort * (term - month + 1);
    const fee = balance * monthly;
    const payment = fee + (month <= grace ? 0 : amort);
    interest += fee;
    cash += flow - payment;
    low = Math.min(low, cash);
    if (!firstGap && cash < -1e-9) firstGap = month;
    peak = Math.max(peak, payment);
    if (month <= 12) year += payment;
    rows.push([month, fee, payment, month <= grace ? principal : amort * (term - month), cash]);
  }
  return {principal, interest, total:principal + interest, year, peak, low, firstGap, rows};
}

function setup() {
  const el = (id:string) => document.getElementById(id)!;
  const buttons = Array.from(el('companies').querySelectorAll('button'));
  let selected = 0;
  const form = el('proposal') as HTMLFormElement;
  const fields = Array.from(form.querySelectorAll('input'));
  const money = (n:number) => n.toLocaleString('pt-BR',{minimumFractionDigits:2,maximumFractionDigits:2});
  const table = (headers:string[], rows:string[][]) =>
    '<div class="scroll" tabindex="0"><table><thead><tr>' +
    headers.map(h=>'<th>'+h+'</th>').join('') + '</tr></thead><tbody>' +
    rows.map(row=>'<tr><td>'+row.join('</td><td>')+'</td></tr>').join('') + '</tbody></table></div>';

  function render() {
    const [debt,rate,term,grace,cut,cash,flow] = fields.map(f=>f.valueAsNumber);
    const signal = el('signal');
    const results = el('results');
    results.replaceChildren();
    signal.className = 'warn';
    const invalid = fields.find(f=>!f.validity.valid);
    if (invalid || grace >= term) {
      signal.textContent = invalid ? invalid.parentElement!.textContent + ' — ' + invalid.validationMessage : 'A carência deve ser menor que o prazo total.';
      return;
    }
    const base = project(debt,18,48,0,0,cash,flow);
    const plan = project(debt,rate,term,grace,cut,cash,flow);
    signal.className = plan.firstGap ? 'warn' : '';
    signal.textContent = plan.firstGap ? 'Caixa negativo no mês ' + plan.firstGap + '. Necessidade máxima de recursos de R$ ' + money(-plan.low) + ' mi.' : 'O caixa cobre os pagamentos durante todo o prazo proposto.';
    const metrics = {principal:'Principal após deságio',year:'Pagamentos no primeiro ano',peak:'Maior parcela',interest:'Juros totais',total:'Total pago',low:'Menor caixa'};
    const rows = (Object.keys(metrics) as (keyof typeof metrics)[]).map(k=>[metrics[k],money(base[k]),money(plan[k])]);
    results.innerHTML = table(['R$ milhões','Referência','Proposta'], rows) +
      '<details><summary>Fluxo mensal da proposta (R$ mi)</summary>' +
      table(['Mês','Juros','Pagamento','Dívida restante','Caixa final'],plan.rows.map(([m,...r])=>[String(m),...r.map(money)])) + '</details>';
  }
  function reset() {
    const item = cases[selected];
    buttons.forEach((button,i)=>button.setAttribute('aria-pressed',String(i === selected)));
    const links = Object.entries(item.sources).map(([label,url])=>'<a target="_blank" rel="noopener" href="'+url+'">'+label+'</a>');
    el('history').innerHTML = '<div><small>Estudo 0'+(selected+1)+'</small><h2>'+item.name+'</h2><p>'+item.context+'</p><footer>'+links.join(' · ')+'</footer></div><aside><small>Para investigar</small><p>'+item.question+'</p></aside>';
    [item.amount,12,96,12,20,item.amount*.05,item.amount*.015].forEach((v,i)=>fields[i].value=String(Number(v.toFixed(2))));
    render();
  }
  buttons.forEach((button,i)=>button.onclick = ()=>{
    if (selected === i) return;
    selected = i;
    reset();
  });
  el('reset').onclick = reset;
  form.oninput = render;
  form.onsubmit = e=>e.preventDefault();
  reset();
}
if (typeof document !== 'undefined') setup();
