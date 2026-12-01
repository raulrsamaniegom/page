// Verifica dist/: toda imagen, video, fuente, script y hoja de estilo referenciada debe existir,
// con mayúsculas y minúsculas exactas (los servidores Linux de GitHub y Hostinger las distinguen;
// Windows no, por eso un error así no se ve en local).
// Uso: node scripts/check-dist.mjs [carpeta]   (por defecto: dist)
import { readdirSync, readFileSync, statSync } from 'node:fs';
import { join, relative, sep } from 'node:path';

const DIR = process.argv[2] || 'dist';
const files = new Set();
const walk = (d) => {
  for (const f of readdirSync(d)) {
    const p = join(d, f);
    if (statSync(p).isDirectory()) walk(p);
    else files.add(relative(DIR, p).split(sep).join('/'));
  }
};
walk(DIR);

const RE = /(?:^|["'(\s,=])((?:\.{1,2}\/|\/)?(?:[\w-]+\/)*(?:media|fonts|_astro)\/[\w./-]+\.(?:avif|webp|jpe?g|png|svg|mp4|woff2|js|css|ico))/g;
const bases = new Set(['']);
const missing = new Map();
let refs = 0;

for (const f of files) {
  if (!/\.(html|js|css)$/.test(f)) continue;
  const txt = readFileSync(join(DIR, f), 'utf8');
  for (const m of txt.matchAll(RE)) {
    let p = m[1].replace(/^\.\//, '');
    if (p.startsWith('../')) p = p.replace(/^(\.\.\/)+/, '');
    // Rutas absolutas con base (/page/media/...): se quita la base
    if (p.startsWith('/')) {
      const i = p.search(/\/(media|fonts|_astro)\//);
      if (i > 0) bases.add(p.slice(0, i));
      p = p.slice(i + 1);
    }
    refs++;
    if (!files.has(p)) {
      if (!missing.has(p)) missing.set(p, new Set());
      missing.get(p).add(f);
    }
  }
}

const must = ['index.html', '404.html', 'favicon.ico', 'apple-touch-icon.png'];
for (const m of must) if (!files.has(m)) missing.set(m, new Set(['(archivo obligatorio)']));

console.log(`dist: ${files.size} archivos · ${refs} referencias revisadas · base: ${[...bases].filter(Boolean).join(', ') || '/'}`);
if (missing.size) {
  console.error(`\nFALTAN ${missing.size} archivos:`);
  for (const [p, from] of missing) console.error(`  ${p}  ← ${[...from].slice(0, 3).join(', ')}`);
  process.exit(1);
}
console.log('OK: no falta ningún archivo.');
