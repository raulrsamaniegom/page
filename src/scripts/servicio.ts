// Subpáginas: "Del trazo a la obra" (botones + deslizar), visor de imágenes y videos con sonido opt-in.
import { motion } from './motion';

export default function servicio(root: HTMLElement) {
  // ---------- Botón flotante «Inicio»: aparece al bajar, se oculta arriba y al final ----------
  const toHome = document.getElementById('toHome');
  if (toHome) {
    const seen = new Set<Element>();
    const io = new IntersectionObserver((en) => {
      en.forEach((e) => (e.isIntersecting ? seen.add(e.target) : seen.delete(e.target)));
      toHome.classList.toggle('is-on', seen.size === 0);
    });
    document.querySelectorAll('.sv-hero, .sv-next, .ftr').forEach((el) => io.observe(el));
  }

  // ---------- Del trazo a la obra ----------
  root.querySelectorAll<HTMLElement>('.trazo').forEach((t) => {
    const btns = [...t.querySelectorAll<HTMLButtonElement>('.trazo__ctl button')];
    const set = (k: number) => {
      t.dataset.paso = String(k);
      btns.forEach((b) => b.setAttribute('aria-pressed', String(Number(b.dataset.k) === k)));
    };
    btns.forEach((b) => b.addEventListener('click', () => set(Number(b.dataset.k))));
    // Deslizar horizontalmente sobre la imagen avanza o retrocede una etapa
    const fig = t.querySelector<HTMLElement>('.trazo__fig')!;
    let x0 = 0, y0 = 0;
    fig.addEventListener('pointerdown', (e) => { x0 = e.clientX; y0 = e.clientY; });
    fig.addEventListener('pointerup', (e) => {
      const dx = e.clientX - x0, dy = e.clientY - y0;
      if (Math.abs(dx) < 40 || Math.abs(dx) < Math.abs(dy)) return;
      const cur = Number(t.dataset.paso);
      set(Math.max(0, Math.min(2, cur + (dx < 0 ? 1 : -1))));
    });
  });

  // ---------- Visor ----------
  const lb = document.querySelector<HTMLDialogElement>('#lb');
  if (lb) {
    const img = lb.querySelector<HTMLImageElement>('#lbImg')!;
    const cap = lb.querySelector<HTMLElement>('#lbCap')!;
    const count = lb.querySelector<HTMLElement>('#lbCount')!;
    let group: HTMLButtonElement[] = [];
    let idx = 0;
    let opener: HTMLButtonElement | null = null;
    const show = (i: number) => {
      idx = (i + group.length) % group.length;
      const b = group[idx];
      img.src = b.dataset.lb!;
      img.alt = b.dataset.lbCap ?? '';
      cap.textContent = b.dataset.lbCap ?? '';
      count.textContent = `${String(idx + 1).padStart(2, '0')} / ${String(group.length).padStart(2, '0')}`;
      const multi = group.length > 1;
      (lb.querySelector('#lbPrev') as HTMLElement).hidden = !multi;
      (lb.querySelector('#lbNext') as HTMLElement).hidden = !multi;
    };
    root.querySelectorAll<HTMLButtonElement>('[data-lb]').forEach((b) => b.addEventListener('click', () => {
      group = [...(b.closest('[data-lb-group]') ?? root).querySelectorAll<HTMLButtonElement>('[data-lb]')];
      opener = b;
      show(group.indexOf(b));
      lb.showModal();
      (window as any).__lenis?.stop();
    }));
    lb.querySelector('#lbClose')!.addEventListener('click', () => lb.close());
    lb.querySelector('#lbPrev')!.addEventListener('click', () => show(idx - 1));
    lb.querySelector('#lbNext')!.addEventListener('click', () => show(idx + 1));
    lb.addEventListener('click', (e) => { if (e.target === lb || (e.target as Element).classList.contains('lb__stage')) lb.close(); });
    lb.addEventListener('keydown', (e) => {
      if (e.key === 'ArrowRight') show(idx + 1);
      if (e.key === 'ArrowLeft') show(idx - 1);
    });
    lb.addEventListener('close', () => { (window as any).__lenis?.start(); img.removeAttribute('src'); opener?.focus(); });
  }

  // ---------- Videos: se cargan y reproducen solo en pantalla; sonido bajo demanda ----------
  const vids = [...root.querySelectorAll<HTMLVideoElement>('.vid video')];
  if (vids.length) {
    const io = new IntersectionObserver((entries) => {
      for (const e of entries) {
        const v = e.target as HTMLVideoElement;
        if (e.isIntersecting) {
          if (!v.src) v.src = v.dataset.src!;
          if (!motion.reduced || !v.muted) v.play().catch(() => {});
        } else v.pause();
      }
    }, { threshold: 0.35 });
    vids.forEach((v) => io.observe(v));
    document.addEventListener('visibilitychange', () => { if (document.hidden) vids.forEach((v) => v.pause()); });

    root.querySelectorAll<HTMLButtonElement>('.vid__snd').forEach((b) => {
      const v = b.parentElement!.querySelector('video')!;
      b.addEventListener('click', () => {
        const on = v.muted;
        // Solo una pieza con audio a la vez
        if (on) vids.forEach((o) => { if (o !== v && !o.muted) { o.muted = true; o.parentElement!.querySelector('.vid__snd')!.dispatchEvent(new CustomEvent('sync')); } });
        v.muted = !on;
        if (!v.src) v.src = v.dataset.src!;
        if (on) { v.currentTime = 0; v.play().catch(() => {}); }
        sync();
      });
      const sync = () => {
        b.setAttribute('aria-pressed', String(!v.muted));
        b.querySelector('span')!.textContent = v.muted ? 'Sonido' : 'Silenciar';
        b.querySelector('path')!.setAttribute('d', v.muted
          ? 'M4 9h4l5-4v14l-5-4H4zM16 9.5l5 5M21 9.5l-5 5'
          : 'M4 9h4l5-4v14l-5-4H4zM16 8.5a5 5 0 0 1 0 7M18.5 6a8.5 8.5 0 0 1 0 12');
        b.setAttribute('aria-label', `${v.muted ? 'Activar' : 'Silenciar'} sonido: ${v.getAttribute('aria-label')}`);
      };
      b.addEventListener('sync', sync);
    });
  }
}
