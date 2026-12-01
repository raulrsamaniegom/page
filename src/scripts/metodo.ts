// Lámina 03: el símbolo en vista explosionada, sincronizado con el scroll.
// Tier 0 (o movimiento reducido): símbolo 2D en SVG. Tier 1–2: escena Three.js (WebGPU → WebGL 2).
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { gpuTier, motion } from './motion';

type Scene = { setProgress(p: number): void; dispose(): void; backend: string };

export default function metodo(root: HTMLElement) {
  const stage = root.querySelector<HTMLElement>('#metodoStage')!;
  const prog = [...root.querySelectorAll<HTMLElement>('.metodo__prog i')];
  let scene: Scene | null = null;
  let st: ScrollTrigger | null = null;
  let progress = 0;

  const stepOf = (p: number) => (p < 0.18 ? 0 : p < 0.4 ? 1 : p < 0.6 ? 2 : p < 0.82 ? 3 : 4);
  const apply = (p: number) => {
    progress = p;
    const s = stepOf(p);
    if (root.dataset.step !== String(s)) {
      root.dataset.step = String(s);
      prog.forEach((el, i) => el.classList.toggle('on', s > i));
    }
    scene?.setProgress(p);
  };

  const build = () => {
    if (motion.reduced) { root.dataset.step = '0'; return; }
    // Sin pin: la altura de la lámina ya está reservada en CSS y el cuadro es sticky
    st = ScrollTrigger.create({
      trigger: root,
      start: 'top top',
      end: 'bottom bottom',
      scrub: true,
      onUpdate: (self) => apply(self.progress),
    });
  };
  build();

  const forced = new URLSearchParams(location.search).get('tier');
  const tier = forced ? (Number(forced) as 0 | 1 | 2) : gpuTier();
  root.dataset.tier = String(tier);

  const mount3d = async () => {
    if (scene || tier === 0 || motion.reduced) return;
    try {
      const { createScene } = await import('./scene3d');
      scene = await createScene(stage, { tier });
      root.dataset.backend = scene.backend;
      root.classList.add('has-3d');
      scene.setProgress(progress);
    } catch (err) {
      console.warn('[metodo] 3D no disponible, se mantiene la versión 2D.', err);
      root.dataset.backend = 'none';
    }
  };
  const unmount3d = () => {
    scene?.dispose();
    scene = null;
    root.classList.remove('has-3d');
  };
  // El 3D (≈240 kB gzip) solo se descarga al acercarse a la lámina
  const near = new IntersectionObserver((en) => {
    if (en.some((e) => e.isIntersecting)) { near.disconnect(); mount3d(); }
  }, { rootMargin: '900px 0px' });
  near.observe(root);

  motion.onChange((reduced) => {
    if (reduced) {
      st?.kill(true); st = null; unmount3d(); root.dataset.step = '0';
    } else {
      build(); mount3d(); ScrollTrigger.refresh();
    }
  });
  addEventListener('pagehide', unmount3d, { once: true });
  gsap.delayedCall(0.1, () => ScrollTrigger.refresh());
}
