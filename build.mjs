import * as esbuild from 'esbuild';
import { createHash } from 'node:crypto';
import { mkdir, cp, readFile, writeFile, readdir } from 'node:fs/promises';
await mkdir('dist', { recursive: true });
await cp('public', 'dist', { recursive: true });
await esbuild.build({
  entryPoints: ['src/app.js'],
  bundle: true,
  minify: true,
  outfile: 'dist/app.js',
  target: 'es2020',
});

// Everything needed to play without a server, including textures, fonts and licenses.
const read = (name) => readFile('dist/' + name, 'utf8');
const mimes = {
  jpg: 'image/jpeg',
  png: 'image/png',
  webp: 'image/webp',
  svg: 'image/svg+xml',
  woff2: 'font/woff2',
};
let inline = await read('index.html'),
  css = await read('style.css'),
  js = await read('app.js');
// A new language menu needs matching styles and handlers even on a repeat visit.
const version = createHash('sha256').update(css).update(js).digest('hex').slice(0, 12);
await writeFile(
  'dist/index.html',
  inline
    .replace('style.css"', 'style.css?v=' + version + '"')
    .replace('app.js"', 'app.js?v=' + version + '"'),
);
let assets = {},
  credits = '';
for (const name of await readdir('public')) {
  const ext = name.split('.').pop();
  if (ext === 'txt') credits += '\n' + (await read(name));
  if (!mimes[ext]) continue;
  const uri = 'data:' + mimes[ext] + ';base64,' + (await readFile('public/' + name)).toString('base64');
  if (ext === 'woff2' || ext === 'svg') {
    inline = inline.replaceAll(name, uri);
    css = css.replaceAll(name, uri);
  } else assets[name] = uri;
}
inline = inline
  .replace(/<link rel="stylesheet" href="style\.css"\s*\/?\>/, () => '<style>' + css + '</style>')
  .replace(
    '<script src="app.js"></script>',
    () =>
      '<script>window.pelagiaFiles=' +
      JSON.stringify(assets) +
      ';\n' +
      js.replace(/<\/script/gi, '<\\/script') +
      '</script>\n<!--' +
      credits.replaceAll('--', '- -') +
      '-->',
  );
if (!inline.includes('<style>') || !inline.includes('window.pelagiaFiles=')) {
  throw new Error('Could not embed the offline resources');
}
await writeFile('dist/Pelagia.html', inline);
