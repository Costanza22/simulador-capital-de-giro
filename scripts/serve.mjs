import './build.mjs';
import { createServer } from 'node:http';
import { readFile } from 'node:fs/promises';
const files = new Map([
  ['/', ['index.html', 'text/html']],
  ['/casos.html', ['casos.html', 'text/html']],
  ['/casos.js', ['casos.js', 'text/javascript']],
  ['/app.js', ['app.js', 'text/javascript']],
  ['/loan.js', ['loan.js', 'text/javascript']],
  ['/style.css', ['style.css', 'text/css']],
  ['/favicon.svg', ['favicon.svg', 'image/svg+xml']],
]);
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
