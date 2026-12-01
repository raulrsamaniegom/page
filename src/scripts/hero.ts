// Lámina 01: teaser mudo adaptable (16:9 / 9:16), pausa, showreel opt-in con audio y entrada del titular.
import { gsap } from 'gsap';
import { motion, saveData } from './motion';

export default function hero(root: HTMLElement) {
  const video = root.querySelector<HTMLVideoElement>('#heroVideo')!;
  const pause = root.querySelector<HTMLButtonElement>('#heroPause')!;
  const label = pause.querySelector('span')!;
  const mq = matchMedia(video.dataset.mq!);
  let userPaused = false;

  const pick = () => (mq.matches ? video.dataset.portrait! : video.dataset.landscape!);
  const setIcon = (paused: boolean) => {
    pause.setAttribute('aria-pressed', String(paused));
    label.textContent = paused ? 'Reproducir' : 'Pausar';
    pause.querySelector('path')!.setAttribute('d', paused ? 'M7 4.5v15l12-7.5z' : 'M7 4.5h3.5v15H7zM13.5 4.5H17v15h-3.5z');
  };
  const load = () => {
    const src = pick();
    if (video.getAttribute('src') === src) return;
    video.src = src;
    video.load();
  };
  video.addEventListener('playing', () => video.classList.add('is-on'));

  const start = () => {
    if (motion.reduced || saveData()) { pause.hidden = true; return; }
    load();
    pause.hidden = false;
    video.play().catch(() => { /* autoplay bloqueado: queda el póster */ });
  };
  // El video entra después de la carga para no competir con el LCP.
  if (document.readyState === 'complete') requestIdleCallbackSafe(start);
  else addEventListener('load', () => requestIdleCallbackSafe(start), { once: true });

  mq.addEventListener('change', () => { if (video.src) { load(); if (!userPaused) video.play().catch(() => {}); } });
  motion.onChange((r) => { if (r) { video.pause(); video.classList.remove('is-on'); pause.hidden = true; } });

  pause.addEventListener('click', () => {
    userPaused = !video.paused;
    if (video.paused) video.play().catch(() => {}); else video.pause();
    setIcon(userPaused);
  });

  // Pausa fuera de pantalla o con la pestaña oculta
  const io = new IntersectionObserver(([e]) => {
    if (!video.src || userPaused) return;
    if (e.isIntersecting && !document.hidden) video.play().catch(() => {}); else video.pause();
  });
  io.observe(root);
  document.addEventListener('visibilitychange', () => {
    if (!video.src || userPaused) return;
    if (document.hidden) video.pause(); else video.play().catch(() => {});
  });

  // Showreel completo: el audio solo existe tras la acción explícita del usuario
  const dlg = document.querySelector<HTMLDialogElement>('#reel')!;
  const reel = dlg.querySelector<HTMLVideoElement>('#reelVideo')!;
  const opener = document.querySelector<HTMLButtonElement>('#reelOpen')!;
  opener.addEventListener('click', () => {
    if (!reel.src) reel.src = reel.dataset.src!;
    video.pause();
    dlg.showModal();
    (window as any).__lenis?.stop();
    reel.muted = false;
    reel.play().catch(() => {});
  });
  const close = () => dlg.open && dlg.close();
  dlg.querySelector('#reelClose')!.addEventListener('click', close);
  dlg.addEventListener('click', (e) => { if (e.target === dlg) close(); });
  dlg.addEventListener('close', () => {
    reel.pause();
    (window as any).__lenis?.start();
    if (!userPaused && video.src) video.play().catch(() => {});
    opener.focus();
  });

  // Entrada del titular: un solo foco cinético
  // Si el script llega tarde (red lenta), el titular ya está pintado: no se oculta para animarlo
  if (!motion.reduced && performance.now() < 1800) {
    const lines = root.querySelectorAll('h1 .line-mask > span');
    gsap.from(lines, { yPercent: 105, duration: 1.15, ease: 'expo.out', stagger: 0.08, delay: 0.1 });
    gsap.from(root.querySelectorAll('.hero__kicker, .hero__foot, .hero__bar'), { opacity: 0, y: 16, duration: 1, ease: 'power3.out', stagger: 0.1, delay: 0.45 });
  }
}

function requestIdleCallbackSafe(fn: () => void) {
  const ric = (window as any).requestIdleCallback as ((cb: () => void, o?: object) => number) | undefined;
  if (ric) ric(fn, { timeout: 1500 }); else setTimeout(fn, 300);
}
