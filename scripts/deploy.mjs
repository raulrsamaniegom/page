// Prepara las dos carpetas de entrega en _deploy/:
//   _deploy/github/                 Código fuente listo para subir al repositorio
//                                   (GitHub Actions lo compila y publica en GitHub Pages).
//   _deploy/hostinger/public_html/  Sitio ya compilado para subir tal cual a Hostinger,
//                                   más public_html.zip para subirlo de una sola vez.
// Uso: npm run deploy
//      npm run deploy -- --site=https://midominio.com   (dominio final de Hostinger, para og:image)
import { spawnSync } from 'node:child_process';
import { cpSync, existsSync, mkdirSync, readdirSync, rmSync, writeFileSync, statSync } from 'node:fs';
import { join, dirname } from 'node:path';
import { fileURLToPath } from 'node:url';

const ROOT = join(dirname(fileURLToPath(import.meta.url)), '..');
const OUT = join(ROOT, '_deploy');
const site = ((process.argv.find((a) => a.startsWith('--site=')) || '').slice(7) || 'https://estudiosamaniego.com.mx').replace(/\/$/, '');
const win = process.platform === 'win32';

const run = (cmd, args, env = {}) => {
  // En Windows, npx es un .cmd y requiere el shell: se pasa como una sola línea
  const r = win
    ? spawnSync([cmd, ...args].join(' '), { cwd: ROOT, stdio: 'inherit', shell: true, env: { ...process.env, ...env } })
    : spawnSync(cmd, args, { cwd: ROOT, stdio: 'inherit', env: { ...process.env, ...env } });
  if (r.status !== 0) throw new Error(`Falló: ${cmd} ${args.join(' ')}`);
};
const size = (p) => {
  let n = 0;
  for (const f of readdirSync(p)) { const q = join(p, f); n += statSync(q).isDirectory() ? size(q) : statSync(q).size; }
  return n;
};
const mb = (b) => (b / 1048576).toFixed(1) + ' MB';

// ---------- 1. GitHub: código fuente ----------
const GH = join(OUT, 'github');
mkdirSync(GH, { recursive: true });
// Se conserva .git si la carpeta ya es un repositorio
for (const f of readdirSync(GH)) if (f !== '.git') rmSync(join(GH, f), { recursive: true, force: true });
const SRC = ['src', 'public', 'scripts', '.github', 'astro.config.mjs', 'package.json', 'package-lock.json',
  'tsconfig.json', 'vercel.json', 'README.md', '.gitignore', '.gitattributes'];
for (const f of SRC) cpSync(join(ROOT, f), join(GH, f), { recursive: true });
mkdirSync(join(GH, 'docs'), { recursive: true });
for (const f of ['INFORME-GAUNTLET.md', 'FASE-0_Inventario-y-prompts-Flow.md']) if (existsSync(join(ROOT, f))) cpSync(join(ROOT, f), join(GH, 'docs', f));
console.log(`\n✔ GitHub: ${GH} (${mb(size(GH))})`);

// ---------- 2. Hostinger: sitio compilado en la raíz del dominio ----------
run('npx', ['astro', 'build'], { BASE_PATH: '/', SITE_URL: site });
run('node', ['scripts/check-dist.mjs', 'dist']);
const HO = join(OUT, 'hostinger');
rmSync(HO, { recursive: true, force: true });
const PH = join(HO, 'public_html');
cpSync(join(ROOT, 'dist'), PH, { recursive: true });
rmSync(join(PH, '_redirects'), { force: true }); // Hostinger usa .htaccess

// ZIP del contenido de public_html (no de la carpeta), para "Extraer" directamente en public_html
const zip = join(HO, 'public_html.zip');
const z = win
  ? spawnSync(join(process.env.SystemRoot || 'C:/Windows', 'System32', 'tar.exe'), ['-a', '-c', '-f', zip, '.'], { cwd: PH, stdio: 'inherit' })
  : spawnSync('zip', ['-r', '-q', zip, '.'], { cwd: PH, stdio: 'inherit' });
if (z.status !== 0) console.warn('No se pudo crear el ZIP; sube el contenido de public_html directamente.');

// ZIP del código fuente para "Aplicación web Node.js" de Hostinger (package.json en la raíz;
// Hostinger instala, ejecuta "npm run build" y publica la carpeta dist)
const zipNode = join(HO, 'codigo-nodejs.zip');
const zn = win
  ? spawnSync(join(process.env.SystemRoot || 'C:/Windows', 'System32', 'tar.exe'), ['-a', '-c', '-f', zipNode, '--exclude=.git', '--exclude=docs', '.'], { cwd: GH, stdio: 'inherit' })
  : spawnSync('zip', ['-r', '-q', zipNode, '.', '-x', '.git/*', 'docs/*'], { cwd: GH, stdio: 'inherit' });
if (zn.status !== 0) console.warn('No se pudo crear codigo-nodejs.zip.');

writeFileSync(join(HO, 'LEEME-HOSTINGER.txt'), `RAÚL SAMANIEGO · SITIO WEB 2027 · CÓMO PUBLICAR EN HOSTINGER
================================================================

El sitio ya está compilado: no necesitas Node.js ni instalar nada en Hostinger.
Dominio usado para las vistas previas en redes: ${site || '(ninguno; ejecuta  npm run deploy -- --site=https://tudominio.com)'}

SI HOSTINGER PIDE "SUBE LOS ARCHIVOS DE LA APP" (Aplicación web Node.js)
 Sube codigo-nodejs.zip (no public_html.zip). Configuración de compilación:
   Framework: Astro · Node.js: 22 · Comando de compilación: npm run build
   Carpeta de salida: dist · Instalación: npm install
 En esta modalidad el archivo .htaccess no se usa.

OPCIÓN A · Administrador de archivos (la más sencilla)
 1. Entra a hPanel → Sitios web → Administrar → Administrador de archivos.
 2. Abre la carpeta public_html. Si tiene archivos de un sitio anterior (o el
    "default.php" de Hostinger), bórralos o muévelos a otra carpeta.
 3. Pulsa "Subir" y elige public_html.zip.
 4. Clic derecho sobre public_html.zip → "Extraer" → deja la ruta en public_html.
 5. Comprueba que index.html quedó DIRECTAMENTE dentro de public_html
    (no en public_html/public_html). Luego borra public_html.zip.
 6. Activa el certificado SSL (hPanel → Seguridad → SSL) y el interruptor "Forzar HTTPS".

OPCIÓN B · FTP (FileZilla)
 Sube TODO el contenido de la carpeta public_html (incluido el archivo oculto
 .htaccess) a la carpeta public_html del servidor.

IMPORTANTE
 · El archivo .htaccess es invisible en algunos programas: asegúrate de subirlo.
   Contiene las redirecciones de las direcciones antiguas, la página de error,
   la compresión y la caché.
 · Para actualizar el sitio: vuelve a generar esta carpeta con  npm run deploy
   y repite los pasos (sustituye todo el contenido).
`);
console.log(`✔ Hostinger: ${PH} (${mb(size(PH))})`);
if (existsSync(zip)) console.log(`✔ ZIP: ${zip} (${mb(statSync(zip).size)})`);
if (existsSync(zipNode)) console.log(`✔ ZIP Node.js: ${zipNode} (${mb(statSync(zipNode).size)})`);
