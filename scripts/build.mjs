import { mkdir, cp, readFile, writeFile } from 'node:fs/promises';
import { stripTypeScriptTypes } from 'node:module';
await mkdir('dist', { recursive: true });
await cp('assets', 'dist/assets', { recursive: true });
for (const name of ['index.html', 'casos.html', 'economia.html', 'style.css', 'favicon.svg']) await cp(name, 'dist/' + name);
for (const name of ['gallery', 'economia', 'casos', 'app', 'loan']) {
  const source = await readFile('src/' + name + '.ts', 'utf8');
  const js = stripTypeScriptTypes(source, { mode: 'strip' }).replaceAll("'./loan.ts'", "'./loan.js'");
  await writeFile('dist/' + name + '.js', js);
}
