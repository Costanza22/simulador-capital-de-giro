export function orders(fixed:number, price:number, variable:number) {
  const margin = Math.round(price * 100) - Math.round(variable * 100);
  return margin <= 0 ? null : Math.ceil(Math.round(fixed * 100) / (30 * margin));
}

if (typeof document !== 'undefined') {
  const links = Array.from(document.querySelectorAll<HTMLAnchorElement>('.brands a'));
  const articles = document.querySelectorAll<HTMLElement>('.stories article');
  function showCompany() {
    const active = links.find(link=>link.hash === location.hash) ?? links[0];
    for (const link of links) {
      if (link === active) link.setAttribute('aria-current','true');
      else link.removeAttribute('aria-current');
    }
    for (const article of articles) article.hidden = '#' + article.id !== active.hash;
    document.querySelector<HTMLElement>('.lab')!.hidden = active.hash !== '#wendys';
  }
  for (const link of links) link.addEventListener('click',event=>{
    if (event.ctrlKey || event.metaKey || event.shiftKey || event.altKey) return;
    event.preventDefault();
    if (location.hash !== link.hash) history.pushState(null,'',link.hash);
    showCompany();
  });
  window.addEventListener('popstate',showCompany);
  window.addEventListener('hashchange',showCompany);
  showCompany();

  const shop = document.querySelector<HTMLFormElement>('#shop')!;
  const answer = document.querySelector<HTMLOutputElement>('#answer')!;
  function update() {
    const inputs = Array.from(shop.querySelectorAll('input'));
    if (inputs.some(input=>!input.validity.valid)) {
      answer.value = 'Confira os valores. Use até duas casas decimais e uma receita positiva.';
      return;
    }
    const [fixed, price, cost] = inputs.map(input=>input.valueAsNumber);
    const count = orders(fixed, price, cost);
    answer.value = count === null ? 'Não há margem positiva por pedido. Reveja o custo ou o preço.' :
      count.toLocaleString('pt-BR') + (count === 1 ? ' pedido por dia' : ' pedidos por dia') +
      ' com margem de ' + (price-cost).toLocaleString('pt-BR',{style:'currency',currency:'BRL'}) + ' por pedido.';
  }
  shop.oninput = update;
  shop.onreset = ()=>setTimeout(update,0);
  shop.onsubmit = event=>event.preventDefault();
  update();
}
