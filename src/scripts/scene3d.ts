// Escena insignia: símbolo modular de 3 piezas extruido desde el SVG original,
// WebGPURenderer con respaldo automático a WebGL 2, ACES Filmic, PBR sobrio y entorno de estudio (IBL).
// Reglas: cero asignaciones dentro del loop, render bajo demanda, pausa en visibilitychange y dispose().
import {
  WebGPURenderer, Scene, PerspectiveCamera, Group, Mesh, ExtrudeGeometry, MeshPhysicalMaterial,
  ACESFilmicToneMapping, SRGBColorSpace, CanvasTexture, EquirectangularReflectionMapping,
  DirectionalLight, Box3, Vector3, MathUtils, type Material, type BufferGeometry,
} from 'three/webgpu';
import { SVGLoader } from 'three/addons/loaders/SVGLoader.js';
import { gsap } from 'gsap';
import { LOGO_PATHS } from '../data/logo';

const PIECES = [
  { key: 'marca', color: 0xeceae4, rough: 0.46, clear: 0.25, dir: [-0.95, 0.55, -0.35] },
  { key: 'publico', color: 0xd9d7d1, rough: 0.4, clear: 0.3, dir: [0.95, 0.25, 0.2] },
  { key: 'diseno', color: 0x4fd1ff, rough: 0.28, clear: 0.7, dir: [0.0, -0.95, 0.65] },
] as const;

/** Entorno equirectangular de estudio: fondo carbón con tres softboxes. */
function studioEnv() {
  const c = document.createElement('canvas');
  c.width = 1024; c.height = 512;
  const g = c.getContext('2d')!;
  const bg = g.createLinearGradient(0, 0, 0, 512);
  bg.addColorStop(0, '#2a2d33'); bg.addColorStop(0.5, '#121418'); bg.addColorStop(1, '#060708');
  g.fillStyle = bg; g.fillRect(0, 0, 1024, 512);
  const box = (x: number, y: number, w: number, h: number, a: number) => {
    const gr = g.createRadialGradient(x + w / 2, y + h / 2, 0, x + w / 2, y + h / 2, Math.max(w, h) / 1.4);
    gr.addColorStop(0, `rgba(255,255,255,${a})`); gr.addColorStop(1, 'rgba(255,255,255,0)');
    g.fillStyle = gr; g.fillRect(x - w, y - h, w * 3, h * 3);
    g.fillStyle = `rgba(255,255,255,${a})`; g.fillRect(x, y, w, h);
  };
  box(420, 40, 200, 60, 1);   // cenital
  box(120, 170, 110, 170, 0.75); // lateral izquierdo
  box(800, 190, 70, 140, 0.45);  // relleno derecho
  const t = new CanvasTexture(c);
  t.mapping = EquirectangularReflectionMapping;
  t.colorSpace = SRGBColorSpace;
  return t;
}

export async function createScene(host: HTMLElement, { tier }: { tier: 1 | 2 }) {
  const mobile = tier === 1;
  const renderer = new WebGPURenderer({ antialias: true, alpha: true, powerPreference: 'high-performance' });
  await renderer.init();
  const backend = (renderer as unknown as { backend: { isWebGPUBackend?: boolean } }).backend.isWebGPUBackend ? 'webgpu' : 'webgl2';
  renderer.setPixelRatio(Math.min(devicePixelRatio || 1, mobile ? 1 : 2));
  renderer.toneMapping = ACESFilmicToneMapping;
  renderer.toneMappingExposure = 1.05;
  renderer.outputColorSpace = SRGBColorSpace;
  renderer.setClearColor(0x000000, 0);
  host.appendChild(renderer.domElement);

  const scene = new Scene();
  const env = studioEnv();
  scene.environment = env;
  const key = new DirectionalLight(0xffffff, 1.4);
  key.position.set(-3, 5, 6);
  scene.add(key);

  const camera = new PerspectiveCamera(30, 1, 0.1, 100);
  camera.position.set(0, 0, 11);

  // Geometría desde los trazados del logotipo (Y invertida en el propio SVG)
  const loader = new SVGLoader();
  const root = new Group();
  const geos: BufferGeometry[] = [];
  const mats: Material[] = [];
  const meshes: Mesh[] = [];
  const bbox = new Box3();
  for (const p of PIECES) {
    const svg = `<svg xmlns="http://www.w3.org/2000/svg"><g transform="scale(1,-1)"><path fill-rule="evenodd" d="${LOGO_PATHS[p.key]}"/></g></svg>`;
    const shapes = loader.parse(svg).paths.flatMap((path) => path.toShapes());
    const geo = new ExtrudeGeometry(shapes, { depth: 150, bevelEnabled: true, bevelThickness: 14, bevelSize: 10, bevelSegments: mobile ? 2 : 4, curveSegments: 8 });
    geos.push(geo);
    const mat = new MeshPhysicalMaterial({ color: p.color, roughness: p.rough, metalness: 0.02, clearcoat: p.clear, clearcoatRoughness: 0.35, envMapIntensity: 1.1 });
    mats.push(mat);
    const mesh = new Mesh(geo, mat);
    meshes.push(mesh);
    root.add(mesh);
  }
  // Centrar y escalar a ~4 unidades
  bbox.setFromObject(root);
  const center = bbox.getCenter(new Vector3());
  const size = bbox.getSize(new Vector3());
  const s = 3.1 / Math.max(size.x, size.y);
  geos.forEach((g) => { g.translate(-center.x, -center.y, -center.z); g.scale(s, s, s); });
  const pivot = new Group();
  pivot.add(root);
  scene.add(pivot);

  // Estado preasignado (sin asignaciones en el loop)
  const dirs = PIECES.map((p) => new Vector3(...p.dir).normalize());
  const base = PIECES.map((p) => p.color);
  const state = { p: 0, cur: 0, dirty: true, running: true, visible: true, t: 0 };
  const tmp = { explode: 0, focus: -1 };

  const resize = () => {
    const w = host.clientWidth || 1, h = host.clientHeight || 1;
    renderer.setSize(w, h, false);
    camera.aspect = w / h;
    // Encuadre: en vertical se aleja la cámara para que la pieza quepa
    const a = w / h;
    camera.position.z = a < 0.8 ? 12.5 : a < 1.25 ? 10.5 : 12;
    // En escritorio el objeto vive en la columna derecha, lejos del texto
    if (a > 1.1 && w >= 900) camera.setViewOffset(w, h, -w * 0.21, 0, w, h);
    else camera.clearViewOffset();
    camera.updateProjectionMatrix();
    state.dirty = true;
  };
  const ro = new ResizeObserver(resize);
  ro.observe(host);
  resize();

  const ease = (x: number) => (x < 0.5 ? 4 * x * x * x : 1 - Math.pow(-2 * x + 2, 3) / 2);
  const frame = (_t: number, dt: number) => {
    if (!state.running || !state.visible) return;
    state.t += dt / 1000;
    // Suavizado del progreso
    const prev = state.cur;
    state.cur += (state.p - state.cur) * Math.min(1, dt / 90);
    const p = state.cur;
    // Mismos umbrales que el texto (metodo.ts): 0–.18 se despieza · .18–.82 una pieza a la vez · .82–.96 se vuelve a armar
    tmp.explode = p < 0.03 ? 0 : p < 0.18 ? ease((p - 0.03) / 0.15) : p < 0.82 ? 1 : 1 - ease(Math.min(1, (p - 0.82) / 0.14));
    tmp.focus = p < 0.18 || p >= 0.82 ? -1 : p < 0.4 ? 0 : p < 0.6 ? 1 : 2;
    const spread = 0.62;
    for (let i = 0; i < 3; i++) {
      const m = meshes[i];
      const d = dirs[i];
      const lift = tmp.focus === i ? 0.45 : 0;
      m.position.set(d.x * spread * tmp.explode, d.y * spread * tmp.explode, d.z * spread * tmp.explode + lift * tmp.explode);
      const dim = tmp.focus === -1 || tmp.focus === i ? 1 : 0.38;
      const mat = mats[i] as MeshPhysicalMaterial;
      const k = MathUtils.lerp(1, dim, tmp.explode);
      mat.color.setHex(base[i]).multiplyScalar(k);
      // Los reflejos del entorno y el clearcoat también se atenúan, o la pieza seguiría brillando
      mat.envMapIntensity = 1.1 * k * k;
      mat.clearcoat = PIECES[i].clear * k;
    }
    pivot.rotation.y = MathUtils.lerp(-0.62, 0.62, p) + Math.sin(state.t * 0.35) * 0.04;
    pivot.rotation.x = 0.22 + Math.sin(state.t * 0.27) * 0.025 + tmp.explode * 0.12;
    pivot.position.y = Math.sin(state.t * 0.5) * 0.05;
    // La flotación sutil exige un render por cuadro mientras la lámina está visible;
    // fuera de pantalla o con la pestaña oculta el loop no dibuja.
    renderer.render(scene, camera);
    state.dirty = false;
    void prev;
  };
  gsap.ticker.add(frame);

  const io = new IntersectionObserver(([e]) => { state.visible = e.isIntersecting; });
  io.observe(host);
  const onVis = () => { state.running = !document.hidden; };
  document.addEventListener('visibilitychange', onVis);

  let disposed = false;
  return {
    backend,
    setProgress(p: number) { state.p = p; state.dirty = true; },
    dispose() {
      if (disposed) return;
      disposed = true;
      gsap.ticker.remove(frame);
      io.disconnect();
      ro.disconnect();
      document.removeEventListener('visibilitychange', onVis);
      geos.forEach((g) => g.dispose());
      mats.forEach((m) => m.dispose());
      env.dispose();
      renderer.dispose();
      renderer.domElement.remove();
    },
  };
}
