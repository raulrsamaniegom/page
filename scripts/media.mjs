// Pipeline de medios: toma los activos originales (_original) y los de Google Flow (flow)
// y genera versiones optimizadas en public/media + un manifiesto con medidas en src/data/media.json.
// Uso: npm run media  (requiere ffmpeg en el PATH). Es idempotente: omite lo que ya existe.
import sharp from 'sharp';
import { spawnSync } from 'node:child_process';
import { existsSync, mkdirSync, readdirSync, writeFileSync, statSync, copyFileSync } from 'node:fs';
import { join, dirname, basename, extname } from 'node:path';
import { fileURLToPath } from 'node:url';

const ROOT = join(dirname(fileURLToPath(import.meta.url)), '..');
const ORIG = join(ROOT, '_original', 'raul-samaniego-web', 'assets');
const FLOW = join(ROOT, 'flow');
const OUT = join(ROOT, 'public', 'media');
const FORCE = process.argv.includes('--force');
const manifest = {};

const ensure = (p) => mkdirSync(dirname(p), { recursive: true });
const need = (p) => FORCE || !existsSync(p);
const ff = (args) => {
  const r = spawnSync('ffmpeg', ['-v', 'error', '-y', ...args], { stdio: 'inherit' });
  if (r.status !== 0) throw new Error('ffmpeg falló: ' + args.join(' '));
};

/** Imagen responsiva: AVIF + WebP en varios anchos (sin ampliar nunca). */
async function img(key, src, widths, { q = 70, alpha = false } = {}) {
  const meta = await sharp(src).metadata();
  const ws = [...new Set(widths.map((w) => Math.min(w, meta.width)))].sort((a, b) => a - b);
  for (const w of ws) {
    const base = join(OUT, `${key}-${w}`);
    ensure(base);
    if (need(base + '.avif')) await sharp(src).resize({ width: w }).avif({ quality: q - 18, effort: 5 }).toFile(base + '.avif');
    if (need(base + '.webp')) await sharp(src).resize({ width: w }).webp({ quality: q, alphaQuality: alpha ? 90 : 100, effort: 5 }).toFile(base + '.webp');
  }
  manifest[key] = { w: meta.width, h: meta.height, widths: ws };
}

const svcDir = join(ORIG, 'img', 'servicios');

async function images() {
  // Servicios: la fuente de mayor calidad es la versión -1600.webp
  for (const cat of readdirSync(svcDir)) {
    for (const f of readdirSync(join(svcDir, cat))) {
      if (!f.endsWith('-1600.webp')) continue;
      const stem = f.replace('-1600.webp', '');
      await img(`svc/${cat}/${stem}`, join(svcDir, cat, f), [640, 1024, 1600]);
    }
  }
  // Pósters de video (servicio 07)
  const vp = join(ORIG, 'img', 'servicios', 'video-ia');
  for (const f of readdirSync(vp)) {
    if (!f.endsWith('-poster.jpg')) continue;
    await img(`svc/video-ia/${f.replace('.jpg', '')}`, join(vp, f), [480, 960]);
  }
  // Premios a! Diseño
  for (let y = 2020; y <= 2024; y++) {
    await img(`premios/render-${y}`, join(ORIG, 'img', 'premios', `render-${y}.png`), [560, 1000], { alpha: true, q: 78 });
    await img(`premios/noche-${y}`, join(ORIG, 'img', 'premios', `noche-${y}.jpg`), [560, 1000]);
  }
  // Flow
  await img('flow/hero-16x9', join(FLOW, 'hero', '01-A_plano_a_volumen_inicio_16x9.jpg'), [960, 1600, 2400], { q: 62 });
  await img('flow/hero-9x16', join(FLOW, 'hero', '04-A_plano_a_volumen_inicio_9x16.jpg'), [540, 828], { q: 62 });
  await img('flow/fase01', join(FLOW, 'metodo', '07_fase01_maqueta_estudio_3x4.jpg'), [600, 1000]);
  await img('flow/fase02', join(FLOW, 'metodo', '08_fase02_union_ingenieria_3x4.jpg'), [600, 1000]);
  await img('flow/sala-16x9', join(FLOW, 'premios', '09_sala_museo_16x9.jpg'), [1024, 1920], { q: 60 });
  await img('flow/sala-9x16', join(FLOW, 'premios', '10_sala_museo_9x16.jpg'), [600, 900], { q: 60 });
  await img('flow/pedestal-16x9', join(FLOW, 'pedestal', '11-A_pedestal_16x9.jpg'), [1024, 1920], { q: 60 });
  await img('flow/pedestal-9x16', join(FLOW, 'pedestal', '12_pedestal_9x16.jpg'), [600, 900], { q: 60 });
  await img('flow/ensamble', join(FLOW, 'hero', '02-A_ensamble_inicio_16x9.jpg'), [1024, 1600], { q: 62 });

  // Imagen OG 1200×630 desde la toma de ensamble
  const og = join(OUT, 'og.jpg');
  if (need(og)) await sharp(join(FLOW, 'hero', '01-A_plano_a_volumen_inicio_16x9.jpg')).resize(1200, 630, { fit: 'cover' }).jpeg({ quality: 78, mozjpeg: true }).toFile(og);
}

const X264 = ['-c:v', 'libx264', '-pix_fmt', 'yuv420p', '-profile:v', 'high', '-preset', 'slow', '-movflags', '+faststart'];

function videos() {
  const v = join(OUT, 'video');
  mkdirSync(v, { recursive: true });
  const H = join(FLOW, 'hero');

  // Teaser del hero: 3 tomas encadenadas con fundido, mudo, en loop.
  const chain = (files, w, h, crf, out) => {
    if (!need(out)) return;
    const d = 7.4, x = 0.6; // duración útil por toma y fundido
    const ins = files.flatMap((f) => ['-t', String(d), '-i', join(H, f)]);
    const sc = files.map((_, i) => `[${i}:v]scale=${w}:${h}:flags=lanczos,fps=24,format=yuv420p,setsar=1[v${i}]`).join(';');
    const fade = `[v0][v1]xfade=transition=fade:duration=${x}:offset=${d - x}[a];[a][v2]xfade=transition=fade:duration=${x}:offset=${2 * d - 2 * x}[b];[b]fade=t=out:st=${3 * d - 2 * x - 0.5}:d=0.5:color=0x0B0C0E[o]`;
    ff([...ins, '-filter_complex', `${sc};${fade}`, '-map', '[o]', '-an', ...X264, '-crf', String(crf), '-maxrate', w > 1000 ? '1600k' : '520k', '-bufsize', '3000k', out]);
  };
  chain(['01_plano_a_volumen_16x9.mp4', '02_ensamble_16x9.mp4', '03_luz_escenica_16x9.mp4'], 1600, 900, 25, join(v, 'teaser-16x9.mp4'));
  chain(['04_plano_a_volumen_9x16.mp4', '05_ensamble_9x16.mp4', '06_luz_escenica_9x16.mp4'], 540, 960, 28, join(v, 'teaser-9x16.mp4'));

  // Pedestal: loop casi inmóvil
  const loop = (src, w, h, crf, rate, out) => need(out) && ff(['-i', src, '-vf', `scale=${w}:${h}:flags=lanczos,fps=24`, '-an', ...X264, '-crf', String(crf), '-maxrate', rate, '-bufsize', '2000k', out]);
  loop(join(FLOW, 'pedestal', '11_pedestal_respiro_16x9.mp4'), 1280, 720, 27, '700k', join(v, 'pedestal-16x9.mp4'));
  loop(join(FLOW, 'pedestal', '12_pedestal_respiro_9x16.mp4'), 540, 960, 29, '380k', join(v, 'pedestal-9x16.mp4'));

  // Videos de servicio (07): 720p, con su audio original
  const sv = join(ORIG, 'video', 'servicios');
  for (const f of readdirSync(sv)) {
    const out = join(v, 'servicios', f);
    ensure(out);
    if (!need(out)) continue;
    ff(['-i', join(sv, f), '-vf', "scale='if(gt(iw,ih),1280,720)':-2:flags=lanczos", ...X264, '-crf', '26', '-c:a', 'aac', '-b:a', '112k', out]);
  }

  // Showreel completo (opt-in, con el audio original de cada pieza)
  const reel = join(v, 'showreel.mp4');
  if (need(reel)) {
    const W = 1280, Hh = 720, X = 0.5;
    const parts = [
      { f: join(H, '01_plano_a_volumen_16x9.mp4'), ss: 0, t: 6, mute: true },
      { f: join(sv, 'cortinilla-actinver-intro.mp4'), ss: 0, t: 10 },
      { f: join(sv, 'glacial-boveda-de-frescura.mp4'), ss: 4, t: 10 },
      { f: join(sv, 'animacion-hey-pop-soda.mp4'), ss: 0, t: 5.1 },
      { f: join(sv, 'cabecera-aje-volt-close-up-pantalla.mp4'), ss: 0, t: 8 },
      { f: join(sv, 'barradas-avenida-chapultepec-148.mp4'), ss: 2, t: 10 },
      { f: join(sv, 'energy-drink-can-with-roots.mp4'), ss: 0, t: 8 },
      { f: join(sv, 'digital-interface-heinz-ai-cookbook.mp4'), ss: 0, t: 10 },
      { f: join(sv, 'timeout-arma-tu-pedido.mp4'), ss: 3, t: 10 },
      { f: join(sv, 'digital-interface-visualization.mp4'), ss: 0, t: 10 },
      { f: join(H, '03_luz_escenica_16x9.mp4'), ss: 0, t: 7.9, mute: true },
    ];
    const ins = [];
    const fl = [];
    parts.forEach((p, i) => {
      ins.push('-ss', String(p.ss), '-t', String(p.t), '-i', p.f);
      // Vertical: centrada sobre fondo carbón con copia desenfocada (sin deformar)
      fl.push(`[${i}:v]split[s${i}a][s${i}b];[s${i}a]scale=${W}:${Hh}:force_original_aspect_ratio=increase,crop=${W}:${Hh},boxblur=30:2,eq=brightness=-0.32[bg${i}];[s${i}b]scale=${W}:${Hh}:force_original_aspect_ratio=decrease[fg${i}];[bg${i}][fg${i}]overlay=(W-w)/2:(H-h)/2,fps=24,format=yuv420p,setsar=1,fade=t=in:d=${X}:color=0x0B0C0E,fade=t=out:st=${p.t - X}:d=${X}:color=0x0B0C0E[v${i}]`);
      fl.push(p.mute
        ? `anullsrc=r=48000:cl=stereo,atrim=0:${p.t}[a${i}]`
        : `[${i}:a]aresample=48000,aformat=channel_layouts=stereo,afade=t=in:d=${X},afade=t=out:st=${p.t - X}:d=${X},apad,atrim=0:${p.t}[a${i}]`);
    });
    const cat = parts.map((_, i) => `[v${i}][a${i}]`).join('') + `concat=n=${parts.length}:v=1:a=1[vo][ao]`;
    ff([...ins, '-filter_complex', fl.join(';') + ';' + cat, '-map', '[vo]', '-map', '[ao]', ...X264, '-crf', '25', '-c:a', 'aac', '-b:a', '128k', reel]);
  }
  // Póster del showreel
  const rp = join(v, 'showreel-poster.jpg');
  if (need(rp)) ff(['-ss', '1', '-i', join(H, '02_ensamble_16x9.mp4'), '-frames:v', '1', '-vf', 'scale=1280:-2', '-q:v', '5', rp]);
}

function statics() {
  const logo = join(OUT, 'logo.svg');
  ensure(logo);
  copyFileSync(join(ORIG, 'img', 'logo.svg'), logo);
}

await images();
videos();
statics();
writeFileSync(join(ROOT, 'src', 'data', 'media.json'), JSON.stringify(manifest, null, 1));

// Resumen de pesos
const sum = (d) => readdirSync(d, { withFileTypes: true }).reduce((a, e) => a + (e.isDirectory() ? sum(join(d, e.name)) : statSync(join(d, e.name)).size), 0);
console.log('Medios listos:', (sum(OUT) / 1e6).toFixed(1), 'MB en public/media ·', Object.keys(manifest).length, 'imágenes');
for (const f of readdirSync(join(OUT, 'video'))) if (extname(f)) console.log('  ', f, (statSync(join(OUT, 'video', f)).size / 1e6).toFixed(2), 'MB');
