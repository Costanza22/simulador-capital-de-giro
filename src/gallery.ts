// Reuse the same viewer for galleries created when a different case is selected.
const viewer = document.createElement('dialog');
viewer.className = 'viewer';
viewer.setAttribute('aria-label','Fotos do estudo');
viewer.innerHTML = `
  <button class="dismiss" type="button" autofocus>Fechar ×</button>
  <img alt="">
  <div class="controls"><button type="button" aria-label="Foto anterior">←</button>
    <span aria-live="polite"></span>
    <button type="button" aria-label="Próxima foto">→</button>
  </div>`;
document.body.append(viewer);
let pictures: HTMLImageElement[] = [];
let index = 0;
function displayPhoto(position:number) {
  index = (position + pictures.length) % pictures.length;
  const current = pictures[index];
  const image = viewer.querySelector('img')!;
  image.src = current.src;
  image.alt = current.alt;
  const caption = current.closest('figure')!.querySelector('figcaption')!;
  viewer.querySelector('span')!.textContent =
    caption.querySelector('small')!.textContent + ' · ' + caption.querySelector('p')!.textContent;
}
document.addEventListener('click',event=>{
  if (!(event.target instanceof Element) || event.ctrlKey || event.metaKey || event.shiftKey || event.altKey) return;
  const anchor = event.target.closest('.eras figure > a');
  if (!anchor || !viewer.showModal) return;
  event.preventDefault();
  pictures = Array.from(anchor.closest('.eras')!.querySelectorAll('img'));
  displayPhoto(pictures.indexOf(anchor.querySelector('img')!));
  viewer.showModal();
});
const [closeViewer, previous, next] = viewer.querySelectorAll('button');
closeViewer.onclick = ()=>viewer.close();
previous.onclick = ()=>displayPhoto(index-1);
next.onclick = ()=>displayPhoto(index+1);
viewer.onclick = event=>{ if (event.target === viewer) viewer.close(); };
viewer.onkeydown = event=>{
  if (event.key === 'ArrowLeft') displayPhoto(index-1);
  if (event.key === 'ArrowRight') displayPhoto(index+1);
};
export {};

