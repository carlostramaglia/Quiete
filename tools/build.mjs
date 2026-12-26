// Prepara la cartella www che Capacitor copia dentro le app.
import { rm, mkdir, copyFile, writeFile } from 'node:fs/promises';
import { build } from 'esbuild';

await rm('www', { recursive: true, force: true });
await mkdir('www/fonts', { recursive: true });
await copyFile('src/index.html', 'www/index.html');

const fonts = [['Figtree', 'figtree', [400, 500, 600]], ['Young Serif', 'young-serif', [400]]];
let css = '';
for (const [family, pkg, weights] of fonts) {
  for (const weight of weights) {
    const file = `${pkg}-latin-${weight}-normal.woff2`;
    await copyFile(`node_modules/@fontsource/${pkg}/files/${file}`, `www/fonts/${file}`);
    css += `@font-face{font-family:"${family}";font-weight:${weight};font-display:swap;src:url(fonts/${file}) format("woff2")}\n`;
  }
}
await writeFile('www/fonts.css', css);
await build({ entryPoints: ['src/native.js'], bundle: true, format: 'iife', outfile: 'www/native.js' });
console.log('www pronta');
