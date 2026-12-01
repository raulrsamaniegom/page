// Núcleo compartido: Lenis + GSAP en un único ticker, cabecera, menú, cajetín (HUD),
// revelados, copiar correo y carga diferida de los módulos de cada lámina.
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import Lenis from 'lenis';
import { motion } from './motion';

gsap.registerPlugin(ScrollTrigger);

const $ = <T extends Element = HTMLElement>(s: string, r: ParentNode = document) => r.querySelector<T>(s);
const $$ = <T extends Element = HTMLElement>(s: string, r: ParentNode = document) => [...r.querySelectorAll<T>(s)];

// ---------- Scroll suave sincronizado ----------
let lenis: Lenis | null = null;
if (!motion.reduced) {
  lenis = new Lenis({ lerp: 0.11, wheelMultiplier: 0.9, anchors: { offset: -56 }, autoRaf: false });
  lenis.on('scroll', ScrollTrigger.update);
  gsap.ticker.add((t) => lenis!.raf(t * 1000));
  gsap.ticker.lagSmoothing(0);
}
(window as unknown as { __lenis?: Lenis | null }).__lenis = lenis;
export { lenis };

// ---------- Cabecera ----------
const hdr = $('#hdr')!;
let lastY = 0;
const onScroll = () => {
  const y = window.scrollY;
  // La cabecera es fija y persistente: contiene el cajetín técnico
  hdr.classList.toggle('is-solid', y > 24);
  lastY = y;
};
addEventListener('scroll', onScroll, { passive: true });
onScroll();

// ---------- Menú móvil ----------
const menu = $('#menu')!;
const openBtn = $<HTMLButtonElement>('#menuOpen')!;
const closeBtn = $<HTMLButtonElement>('#menuClose')!;
// Todo lo que no es el menú (incluido el enlace de salto) queda inerte mientras está abierto
const behind = [...document.body.children].filter((el) => el !== menu && el.tagName !== 'SCRIPT') as HTMLElement[];
const setMenu = (open: boolean) => {
  if (open === menu.classList.contains('is-open')) return;
  menu.classList.toggle('is-open', open);
  menu.toggleAttribute('inert', !open);
  // Modal real: el resto de la página queda inerte mientras el menú está abierto
  behind.forEach((el) => el.toggleAttribute('inert', open));
  openBtn.setAttribute('aria-expanded', String(open));
  document.body.classList.toggle('menu-open', open);
  if (open) { lenis?.stop(); closeBtn.focus(); } else { lenis?.start(); openBtn.focus({ preventScroll: true }); }
};
openBtn.addEventListener('click', () => setMenu(true));
closeBtn.addEventListener('click', () => setMenu(false));
document.addEventListener('keydown', (e) => { if (e.key === 'Escape' && menu.classList.contains('is-open')) setMenu(false); });
addEventListener('resize', () => { if (innerWidth >= 1024) setMenu(false); });
$$('a', menu).forEach((a) => a.addEventListener('click', () => setMenu(false)));

// ---------- Anclas con Lenis ----------
document.addEventListener('click', (e) => {
  const a = (e.target as Element).closest<HTMLAnchorElement>('a[href^="#"]');
  if (!a) return;
  const id = a.getAttribute('href')!.slice(1);
  const el = id ? document.getElementById(id) : null;
  if (!el) return;
  e.preventDefault();
  if (lenis) lenis.scrollTo(el, { offset: id === 'portada' ? 0 : -8, duration: 1.4 });
  else el.scrollIntoView({ behavior: 'auto' });
  history.replaceState(null, '', '#' + id);
});

// ---------- Cajetín técnico: lámina activa ----------
const hudN = $('#hudN');
const hudName = $('#hudName');
const navLinks = $$<HTMLAnchorElement>('[data-nav]');
const laminas = $$('[data-lamina]');
if (laminas.length && hudName) {
  const io = new IntersectionObserver(
    (entries) => {
      for (const en of entries) {
        if (!en.isIntersecting) continue;
        const el = en.target as HTMLElement;
        if (hudN && el.dataset.lamina) hudN.textContent = el.dataset.lamina;
        hudName.textContent = el.dataset.laminaName ?? '';
        navLinks.forEach((l) => l.setAttribute('aria-current', String(l.dataset.nav === el.id)));
      }
    },
    { rootMargin: '-45% 0px -54% 0px' },
  );
  laminas.forEach((l) => io.observe(l));
}

// ---------- Revelados ----------
const rv = $$('.rv');
if (motion.reduced) rv.forEach((el) => el.classList.add('in'));
else {
  const io = new IntersectionObserver(
    (entries) => entries.forEach((en) => { if (en.isIntersecting) { en.target.classList.add('in'); io.unobserve(en.target); } }),
    { rootMargin: '0px 0px -8% 0px' },
  );
  rv.forEach((el) => io.observe(el));
}

// ---------- Copiar correo ----------
$$<HTMLButtonElement>('[data-copy]').forEach((b) => {
  const label = b.querySelector('span');
  const status = document.getElementById(b.getAttribute('aria-describedby') ?? '');
  b.addEventListener('click', async () => {
    const text = b.dataset.copy!;
    let ok = false;
    try { await navigator.clipboard.writeText(text); ok = true; } catch {
      const ta = document.createElement('textarea');
      ta.value = text; ta.setAttribute('readonly', ''); ta.style.position = 'fixed'; ta.style.opacity = '0';
      document.body.append(ta); ta.select();
      try { ok = document.execCommand('copy'); } catch { ok = false; }
      ta.remove();
    }
    if (label) label.textContent = ok ? 'Copiado' : 'Selecciona';
    if (status) status.textContent = ok ? 'Correo copiado al portapapeles.' : 'No se pudo copiar; selecciona el correo manualmente.';
    b.classList.toggle('is-done', ok);
    setTimeout(() => { if (label) label.textContent = 'Copiar'; b.classList.remove('is-done'); }, 2200);
  });
});

// ---------- Módulos por lámina (carga diferida) ----------
const when = (sel: string, load: () => Promise<{ default: (el: HTMLElement) => void }>, eager = false) => {
  const el = $(sel);
  if (!el) return;
  if (eager) { load().then((m) => m.default(el)); return; }
  const io = new IntersectionObserver((en) => {
    if (en.some((e) => e.isIntersecting)) { io.disconnect(); load().then((m) => m.default(el)); }
  }, { rootMargin: '600px 0px' });
  io.observe(el);
};
when('[data-hero]', () => import('./hero'), true);
when('[data-escalas]', () => import('./escalas'));
// El anclaje (pin) del método altera la altura del documento: se crea de inmediato para que
// las anclas (#premios, #sistema…) calculen bien su destino. El 3D se carga después, al acercarse.
when('[data-metodo]', () => import('./metodo'), true);
when('[data-premios]', () => import('./premios'));
when('[data-pedestal]', () => import('./pedestal'));
when('[data-servicio]', () => import('./servicio'), true);

// Recalcular disparadores cuando cargan fuentes e imágenes
const fixHash = () => {
  const el = location.hash.length > 1 ? document.getElementById(location.hash.slice(1)) : null;
  if (el && el.id !== 'portada') lenis ? lenis.scrollTo(el, { immediate: true, force: true, offset: -8 }) : el.scrollIntoView();
};
document.fonts?.ready.then(() => ScrollTrigger.refresh());
addEventListener('load', () => { ScrollTrigger.refresh(); fixHash(); });
