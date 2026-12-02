// Lámina 06: loop del pedestal, trazos cian reactivos al puntero (shader WebGL 2 ligero)
// y selector de tipo de proyecto que prepara el mensaje de WhatsApp y el asunto del correo.
import { gsap } from 'gsap';
import { gpuTier, motion, saveData } from './motion';

const PHONE = '525566097740';
const EMAIL = 'contacto@estudiosamaniego.com.mx';

export default function pedestal(root: HTMLElement) {
  // ---- Selector de proyecto ----
  const wa = root.querySelector<HTMLAnchorElement>('#waLink')!;
  const mail = root.querySelector<HTMLAnchorElement>('#mailLink')!;
  const update = () => {
    const v = root.querySelector<HTMLInputElement>('input[name="tipo"]:checked')?.value ?? 'Otro proyecto';
    const txt = v === 'Otro proyecto'
      ? 'Hola, Raúl. Vi tu sitio y quiero cotizar un proyecto.'
      : `Hola, Raúl. Vi tu sitio y quiero cotizar un proyecto de ${v}.`;
    wa.href = `https://wa.me/${PHONE}?text=${encodeURIComponent(txt)}`;
    mail.href = `mailto:${EMAIL}?subject=${encodeURIComponent('Cotización: ' + v)}`;
  };
  root.querySelectorAll('input[name="tipo"]').forEach((i) => i.addEventListener('change', update));
  update();

  // ---- Loop de video (solo si se ve y no hay ahorro de datos) ----
  const video = root.querySelector<HTMLVideoElement>('#pedVideo')!;
  const mq = matchMedia(video.dataset.mq!);
  const allowVideo = () => !motion.reduced && !saveData();
  const io = new IntersectionObserver(([e]) => {
    if (!allowVideo()) return;
    if (e.isIntersecting) {
      const src = mq.matches ? video.dataset.portrait! : video.dataset.landscape!;
      if (video.getAttribute('src') !== src) video.src = src;
      video.play().then(() => video.classList.add('is-on')).catch(() => {});
    } else video.pause();
  }, { threshold: 0.15 });
  io.observe(root);

  // ---- Trazos cian ----
  if (motion.reduced || gpuTier() === 0) return;
  const canvas = root.querySelector<HTMLCanvasElement>('#pedFx')!;
  const gl = canvas.getContext('webgl2', { alpha: true, antialias: false, premultipliedAlpha: true });
  if (!gl) return;

  const vs = `#version 300 es
  in vec2 p; out vec2 uv; void main(){ uv = p * .5 + .5; gl_Position = vec4(p, 0., 1.); }`;
  const fs = `#version 300 es
  precision highp float;
  in vec2 uv; out vec4 o;
  uniform vec2 res; uniform vec2 ptr; uniform float t; uniform float act; uniform vec2 ped;
  float line(float v, float w){ float d = abs(fract(v - .5) - .5) / fwidth(v); return 1. - min(d / w, 1.); }
  void main(){
    vec2 q = uv; q.y = 1. - q.y;
    float hz = ped.y - .12;               // horizonte aproximado
    float dy = q.y - hz;
    if (dy <= .002) { o = vec4(0.); return; }
    float z = .18 / dy;                    // profundidad sobre el piso
    float x = (q.x - ped.x) * z * (res.x / res.y);
    vec2 f = vec2(x, z) * 3.2;
    float g = max(line(f.x, 1.), line(f.y, 1.)) * .55;
    // marco acotado alrededor de la base
    vec2 b = abs(vec2(x, z - .18 / (ped.y - hz)) );
    float frame = (1. - smoothstep(.0, .012, abs(max(b.x - .16, b.y * .9 - .16)))) * 1.2;
    // puntero proyectado al piso
    float pdy = max(ptr.y - hz, .01);
    float pz = .18 / pdy; float px = (ptr.x - ped.x) * pz * (res.x / res.y);
    float dist = length(vec2(x - px, (z - pz) * .7));
    float ring = (1. - smoothstep(0., .02, abs(fract(dist * 2.2 - t * .35) - .5) * .4)) * exp(-dist * 1.6);
    float near = exp(-dist * 2.4);
    float fade = smoothstep(0., .08, dy) * exp(-z * .45);
    float a = (g * (.3 + near * act * 1.6) + frame * (.55 + .25 * sin(t * 1.2)) + ring * act * .9) * fade;
    vec3 c = vec3(.31, .82, 1.);
    o = vec4(c * a, a);
  }`;
  const sh = (type: number, src: string) => { const s = gl.createShader(type)!; gl.shaderSource(s, src); gl.compileShader(s); return s; };
  const prog = gl.createProgram()!;
  const v = sh(gl.VERTEX_SHADER, vs), f = sh(gl.FRAGMENT_SHADER, fs);
  gl.attachShader(prog, v); gl.attachShader(prog, f); gl.linkProgram(prog);
  if (!gl.getProgramParameter(prog, gl.LINK_STATUS)) { console.warn('[pedestal]', gl.getProgramInfoLog(prog)); return; }
  gl.useProgram(prog);
  const buf = gl.createBuffer();
  gl.bindBuffer(gl.ARRAY_BUFFER, buf);
  gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 3, -1, -1, 3]), gl.STATIC_DRAW);
  const loc = gl.getAttribLocation(prog, 'p');
  gl.enableVertexAttribArray(loc);
  gl.vertexAttribPointer(loc, 2, gl.FLOAT, false, 0, 0);
  const U = { res: gl.getUniformLocation(prog, 'res'), ptr: gl.getUniformLocation(prog, 'ptr'), t: gl.getUniformLocation(prog, 't'), act: gl.getUniformLocation(prog, 'act'), ped: gl.getUniformLocation(prog, 'ped') };
  gl.enable(gl.BLEND);
  gl.blendFunc(gl.ONE, gl.ONE_MINUS_SRC_ALPHA);

  const st = { x: 0.5, y: 0.8, tx: 0.5, ty: 0.8, act: 0, tact: 0, vis: false, t: 0, acc: 0 };
  const resize = () => {
    const w = canvas.clientWidth, h = canvas.clientHeight;
    canvas.width = Math.max(1, Math.round(w)); canvas.height = Math.max(1, Math.round(h)); // DPR 1: trazos finos y baratos
    gl.viewport(0, 0, canvas.width, canvas.height);
  };
  const ro = new ResizeObserver(resize); ro.observe(canvas); resize();

  root.addEventListener('pointermove', (e) => {
    const r = canvas.getBoundingClientRect();
    st.tx = (e.clientX - r.left) / r.width; st.ty = (e.clientY - r.top) / r.height; st.tact = 1;
  });
  root.addEventListener('pointerleave', () => { st.tact = 0; });
  const vio = new IntersectionObserver(([e]) => { st.vis = e.isIntersecting; }); vio.observe(root);

  const tick = (_: number, dt: number) => {
    if (!st.vis || document.hidden) return;
    st.acc += dt;
    if (st.acc < 33) return; // ~30 fps: suficiente para un fondo
    const step = st.acc; st.acc = 0;
    st.t += step / 1000;
    st.x += (st.tx - st.x) * 0.12; st.y += (st.ty - st.y) * 0.12; st.act += (st.tact - st.act) * 0.06;
    const portrait = canvas.height > canvas.width;
    gl.uniform2f(U.res, canvas.width, canvas.height);
    gl.uniform2f(U.ptr, st.x, st.y);
    gl.uniform1f(U.t, st.t);
    gl.uniform1f(U.act, st.act);
    gl.uniform2f(U.ped, 0.5, portrait ? 0.86 : 0.72);
    gl.clearColor(0, 0, 0, 0); gl.clear(gl.COLOR_BUFFER_BIT);
    gl.drawArrays(gl.TRIANGLES, 0, 3);
  };
  gsap.ticker.add(tick);

  addEventListener('pagehide', () => {
    gsap.ticker.remove(tick); ro.disconnect(); vio.disconnect(); io.disconnect();
    gl.deleteBuffer(buf); gl.deleteProgram(prog); gl.deleteShader(v); gl.deleteShader(f);
    gl.getExtension('WEBGL_lose_context')?.loseContext();
  }, { once: true });
}
