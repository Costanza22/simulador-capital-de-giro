import './build.mjs';
import { createServer } from 'node:http';
import { readFile, readdir } from 'node:fs/promises';
const files = new Map([
  ['/', ['index.html', 'text/html']],
  ['/economia.html', ['economia.html', 'text/html']],
  ['/gallery.js', ['gallery.js', 'text/javascript']],
  ['/economia.js', ['economia.js', 'text/javascript']],
  ['/casos.html', ['casos.html', 'text/html']],
  ['/casos.js', ['casos.js', 'text/javascript']],
  ['/app.js', ['app.js', 'text/javascript']],
  ['/loan.js', ['loan.js', 'text/javascript']],
  ['/style.css', ['style.css', 'text/css']],
  ['/favicon.svg', ['favicon.svg', 'image/svg+xml']],
]);
for (const name of ['casas.svg','hab.svg','tok.svg','mob.svg','rag.png','mar.png','city.jpg','retail.jpg','americanas.svg','oi.svg','milhas.avif','hsbc.svg','wendys.png','star.png','light.svg','restaurante.jpg','ford.svg','walmart.svg','forever.svg','kodak.svg','blockbuster.svg','nokia.svg']) {
  const type = name.endsWith('.avif') ? 'avif' : name.endsWith('.svg') ? 'svg+xml' : name.endsWith('.jpg') ? 'jpeg' : 'png';
  files.set('/assets/' + name, ['assets/' + name, 'image/' + type]);
}
for (const file of await readdir(new URL('../dist/assets/fotos/',import.meta.url))) {
  if (file.endsWith('.webp')) files.set('/assets/fotos/'+file, ['assets/fotos/'+file,'image/webp']);
}
files.set('/index.html', files.get('/'));
const port = Number(process.env.PORT ?? 4173);
createServer(async (req, res) => {
  const file = files.get(new URL(req.url, 'http://localhost').pathname);
  if (!file) return res.writeHead(404).end();
  try {
    const body = await readFile(new URL('../dist/' + file[0], import.meta.url));
    res.writeHead(200, { 'Content-Type': file[1] + '; charset=utf-8' }).end(body);
  } catch {
    res.writeHead(500).end();
  }
}).listen(port, '127.0.0.1', () => console.log('http://127.0.0.1:' + port));
