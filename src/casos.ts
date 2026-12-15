const cases = [
  {
    slug: 'bahia', name: 'Casas Bahia', amount: 17300,
    context: 'Em junho de 2024, o grupo anunciou a homologação da recuperação extrajudicial. Em 16 de agosto de 2026, pediu recuperação judicial com subsidiárias. O grupo citou crédito restrito e pressão sobre o capital de giro. A dívida divulgada no pedido foi de cerca de R$ 17,3 bilhões.',
    question: 'Quanto a carência alivia o primeiro ano e quanto custa em juros? Compare 0 e 12 meses mantendo o prazo total.',
    sources: {'RI • 2024':'https://ri.grupocasasbahia.com.br/informacoes-financeiras/plano-de-recuperacao-extra/', 'CVM • 2026':'https://www.rad.cvm.gov.br/ENETCONSULTA/frmDownloadDocumento.aspx?CodigoInstituicao=1&Tela=99&descTipo=IPE&numProtocolo=1558381&numSequencia=1083087&numVersao=1', 'JOTA • dívida':'https://www.jota.info/justica/casas-bahia-pedem-recuperacao-judicial-por-dividas-de-r-173-bi-leia-a-integra-do-pedido'}
  },
  {
    slug: 'habibs', name: 'Habib’s e Ragazzo · Grupo Gennius', amount: 265.2,
    context: 'Em agosto de 2026, o grupo declarou R$ 265,2 milhões em dívidas na recuperação judicial. Entre os fatores citados estavam a expansão do delivery e a alta dos juros.',
    question: 'Se a margem cair e a geração mensal diminuir pela metade, quando será necessário captar recursos?',
    sources: {'Agência Brasil • agosto de 2026':'https://agenciabrasil.ebc.com.br/economia/noticia/2026-08/dona-de-habibs-e-ragazzo-entra-em-recuperacao-judicial'}
  },
  {
    slug: 'toky', name: 'Tok&Stok e Mobly · Grupo Toky', amount: 1120,
    context: 'Após a fusão em 2024, o grupo pediu recuperação judicial em maio de 2026. A estimativa de R$ 1,12 bilhão corresponde ao grupo, incluindo a Mobly.',
    question: 'Ao estender o prazo de 60 para 120 meses, como mudam a maior parcela e os juros totais?',
    sources: {'Grupo Toky • CVM':'https://www.rad.cvm.gov.br/ENETCONSULTA/frmDownloadDocumento.aspx?CodigoInstituicao=1&Tela=99&descTipo=IPE&numProtocolo=1561416&numSequencia=1086122&numVersao=2#page=3','Exame • maio de 2026':'https://exame.com/negocios/por-que-a-fusao-com-a-mobly-nao-salvou-a-tokstok/'}
  },
  {
    slug: 'marabraz', name: 'Marabraz', amount: 140,
    context: 'Em agosto de 2026, a varejista protocolou o pedido de recuperação judicial com dívida estimada em R$ 140 milhões.',
    question: 'Qual o menor deságio que mantém o caixa positivo com prazo de 48 meses?',
    sources: {'Exame • agosto de 2026':'https://exame.com/negocios/marabraz-protocola-pedido-de-recuperacao-judicial-dividas-estimadas-sao-de-r-140-milhoes/'}
  },
  {
    slug: 'americanas', name: 'Americanas', amount: 41200,
    context: 'Em 25 de janeiro de 2023, após a divulgação de irregularidades contábeis, a Americanas apresentou uma lista com 7.967 credores e R$ 41,2 bilhões em débitos. O exercício usa essa lista. Os cerca de R$ 20 bilhões em irregularidades são outra medida. Em outubro de 2026, a Justiça decretou o encerramento da recuperação.',
    question: 'Mantendo os juros e o prazo, compare deságios de 20% e 40%. Quanto cai o pagamento do primeiro ano? Quanto os credores deixam de receber em principal?',
    sources: {'Folha • lista de credores':'https://www1.folha.uol.com.br/mercado/2023/01/lista-de-credores-da-americanas-tem-quase-8000-nomes-e-divida-de-r-412-bilhoes.shtml','Agência Brasil • encerramento':'https://agenciabrasil.ebc.com.br/economia/noticia/2026-10/justica-decreta-fim-da-recuperacao-judicial-da-americanas'}
  },
  {
    slug: 'oi', name: 'Oi', amount: 43700,
    context: 'Depois do primeiro pedido em 2016, a Oi voltou à recuperação judicial em março de 2023. A companhia declarou R$ 43,7 bilhões em dívidas no segundo pedido. A simulação parte desse valor histórico, sem somar os débitos de 2016.',
    question: 'Com geração mensal de R$ 500 milhões, compare 96 e 144 meses. O alívio na maior parcela compensa o aumento dos juros totais?',
    sources: {'Folha • março de 2023':'https://www1.folha.uol.com.br/mercado/2023/03/oi-pede-recuperacao-judicial-pela-2a-vez-e-declara-dividas-de-r-437-bi.shtml','TJRJ • segundo plano':'https://www3.tjrj.jus.br/gedcacheweb/default.aspx?GEDID=00044F4D90F350D1F601B2B9776E0FFEAF01C5180E064705&UZIP=1#page=1'}
  },
  {
    slug: 'milhas', name: '123milhas', amount: 2300,
    context: 'Em agosto de 2023, após suspender a emissão de viagens promocionais já vendidas, a 123milhas pediu recuperação judicial. O pedido indicava cerca de R$ 2,3 bilhões em dívidas. Receber antes de emitir uma passagem expõe a agência a aumentos no preço de compra.',
    question: 'Simule uma queda da geração livre mensal de R$ 34,5 milhões para R$ 15 milhões. Em qual mês falta caixa? Aumentar a carência para 24 meses resolve o déficit?',
    sources: {'Estadão via UOL • agosto de 2023':'https://economia.uol.com.br/noticias/estadao-conteudo/2023/08/29/123milhas-entra-com-pedido-de-recuperacao-judicial-apos-problemas-em-pacotes-de-viagem.amp.htm','Folha • pedido':'https://www1.folha.uol.com.br/mercado/2023/08/123milhas-pede-recuperacao-judicial.shtml'}
  },
  {
    slug: 'starbucks', name: 'Starbucks Brasil · SouthRock', amount: 1800,
    context: 'Em outubro de 2023, a SouthRock, que operava a Starbucks no Brasil, pediu recuperação judicial. Os R$ 1,8 bilhão se referem ao grupo SouthRock e incluem outras atividades. Em 2024, a Zamp assumiu a operação brasileira da Starbucks. A rede voltou a inaugurar lojas em 2025.',
    question: 'Imagine que o grupo só consiga gerar R$ 18 milhões por mês. Com um prazo de 96 meses, quanto deságio seria necessário para manter o caixa positivo?',
    sources: {'Folha • pedido do grupo':'https://www1.folha.uol.com.br/amp/mercado/2023/11/veja-linha-do-tempo-da-crise-da-controladora-do-starbucks-no-brasil.shtml','InfoMoney • aquisição':'https://www.infomoney.com.br/business/mubadala-vai-voltar-a-expandir-rede-da-starbucks-no-brasil-em-2025/','IstoÉ Dinheiro • retomada':'https://istoedinheiro.com.br/starbucks-volta-a-inaugurar-lojas-no-brasil'}
  },
  {
    slug: 'light', name: 'Light S.A. · Holding', amount: 11000,
    context: 'A Light S.A. pediu recuperação judicial em maio de 2023, citando cerca de R$ 11 bilhões em obrigações. A holding controla outras empresas do grupo, entre elas a distribuidora de energia. O exercício usa o valor indicado no pedido da holding.',
    question: 'Se a empresa reservar R$ 40 milhões por mês para investimentos, reduza a geração livre de R$ 165 milhões para R$ 125 milhões. Em qual mês o caixa passa a ficar negativo?',
    sources: {'Reuters • pedido':'https://economia.uol.com.br/noticias/reuters/2023/05/12/light-entra-com-pedido-de-recuperacao-judicial-com-dividas-de-r11-bi.htm','B3 • credores':'https://borainvestir.b3.com.br/noticias/empresas/light-pede-recuperacao-judicial-apos-tentativa-frustrada-de-negociar-com-credores/','Light • demonstrações financeiras':'https://api.mziq.com/mzfilemanager/v2/d/50b51302-4c48-4351-b296-bfcbe65fd70a/9e4b1387-082a-e1bd-cfea-3e066f5bd931?origin=2#page=10'}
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
  const indexFromUrl = () => Math.max(0, cases.findIndex(item=>item.slug === location.hash.slice(1)));
  let selected = indexFromUrl();
  window.addEventListener('hashchange', () => {
    const next = indexFromUrl();
    if (next === selected) return;
    selected = next;
    reset();
  });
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
    const timeline = el(item.slug) as HTMLTemplateElement;
    el('timeline').replaceChildren(timeline.content.cloneNode(true));
    buttons.forEach((button,i)=>button.setAttribute('aria-pressed',String(i === selected)));
    const links = Object.entries(item.sources).map(([label,url])=>'<a target="_blank" rel="noopener" href="'+url+'">'+label+'</a>');
    el('history').innerHTML = '<div><small>Estudo 0'+(selected+1)+'</small><h2>'+item.name+'</h2><p>'+item.context+'</p><footer>'+links.join(' · ')+'</footer></div><aside><small>Para investigar</small><p>'+item.question+'</p></aside>';
    [item.amount,12,96,12,20,item.amount*.05,item.amount*.015].forEach((v,i)=>fields[i].value=String(Number(v.toFixed(2))));
    render();
  }
  buttons.forEach((button,i)=>button.onclick = ()=>{
    if (selected === i) return;
    selected = i;
    history.replaceState(null, "", "#" + cases[i].slug);
    reset();
  });
  el('reset').onclick = reset;
  form.oninput = render;
  form.onsubmit = e=>e.preventDefault();
  reset();
}
if (typeof document !== 'undefined') setup();
