// Lámina 02: previsualización flotante con inercia y revelado por clip-path.
import { gsap } from 'gsap';
import { motion } from './motion';

export default function escalas(list: HTMLElement) {
  const preview = document.querySelector<HTMLElement>('#preview');
  if (!preview || !matchMedia('(hover: hover) and (pointer: fine) and (min-width: 900px)').matches) return;
  const items = [...preview.querySelectorAll<HTMLElement>('.preview__item')];
  const pos = { x: innerWidth / 2, y: innerHeight / 2 };
  const target = { x: pos.x, y: pos.y };
  let active = -1;
  let visible = false;
  const half = () => ({ w: preview.offsetWidth / 2, h: preview.offsetHeight / 2 });
  const setX = gsap.quickSetter(preview, 'x', 'px');
  const setY = gsap.quickSetter(preview, 'y', 'px');
  const setR = gsap.quickSetter(preview, 'rotate', 'deg');

  const tick = () => {
    if (!visible && preview.style.clipPath === 'inset(50% 50% 50% 50%)') return;
    const k = motion.reduced ? 1 : 0.14;
    const dx = target.x - pos.x;
    pos.x += dx * k;
    pos.y += (target.y - pos.y) * k;
    const { w, h } = half();
    // Anclada a la columna derecha (nunca sobre el titular) y siempre dentro del viewport
    const right = innerWidth - w * 2 - Math.max(24, innerWidth * 0.04);
    setX(right + gsap.utils.clamp(-24, 24, (pos.x - innerWidth / 2) * 0.04));
    setY(gsap.utils.clamp(72, innerHeight - h * 2 - 16, pos.y - h));
    setR(motion.reduced ? 0 : gsap.utils.clamp(-6, 6, dx * 0.05));
  };
  gsap.ticker.add(tick);

  const show = (i: number) => {
    if (i !== active) {
      items.forEach((it, j) => it.classList.toggle('is-on', j === i));
      active = i;
    }
    if (!visible) {
      visible = true;
      list.classList.add('is-previewing');
      gsap.to(preview, { clipPath: 'inset(0% 0% 0% 0%)', duration: motion.reduced ? 0 : 0.7, ease: 'expo.out', overwrite: true });
    }
  };
  const hide = () => {
    visible = false;
    list.classList.remove('is-previewing');
    gsap.to(preview, { clipPath: 'inset(50% 50% 50% 50%)', duration: motion.reduced ? 0 : 0.5, ease: 'expo.inOut', overwrite: true });
  };

  list.addEventListener('pointermove', (e) => { target.x = e.clientX; target.y = e.clientY; });
  list.querySelectorAll<HTMLAnchorElement>('a[data-i]').forEach((a) => {
    a.addEventListener('pointerenter', (e) => {
      if (!visible) { pos.x = target.x = e.clientX; pos.y = target.y = e.clientY; }
      show(Number(a.dataset.i));
    });
  });
  list.addEventListener('pointerleave', hide);
  addEventListener('scroll', () => { if (visible && !list.matches(':hover')) hide(); }, { passive: true });
}
