export function orders(fixed:number, price:number, variable:number) {
  const margin = Math.round(price * 100) - Math.round(variable * 100);
  return margin <= 0 ? null : Math.ceil(Math.round(fixed * 100) / (30 * margin));
}

if (typeof document !== 'undefined') {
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
