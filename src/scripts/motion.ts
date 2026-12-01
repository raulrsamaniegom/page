// Preferencias de movimiento y nivel de capacidad gráfica (GPU tiering).
const mq = typeof matchMedia === 'function' ? matchMedia('(prefers-reduced-motion: reduce)') : null;
const nav = navigator as Navigator & { deviceMemory?: number; connection?: { saveData?: boolean; effectiveType?: string } };

export const motion = {
  get reduced() { return !!mq?.matches; },
  onChange(cb: (reduced: boolean) => void) { mq?.addEventListener?.('change', (e) => cb(e.matches)); },
};

export const isMobile = () => matchMedia('(max-width: 899px), (pointer: coarse)').matches;
export const saveData = () => !!nav.connection?.saveData || /(^|-)2g$/.test(nav.connection?.effectiveType ?? '');

/**
 * 0 = sin 3D (2D elegante) · 1 = 3D ligero (móvil / gama media) · 2 = 3D completo.
 * Se decide sin crear contextos costosos: WebGPU disponible, o WebGL 2 con un renderer no software.
 */
export function gpuTier(): 0 | 1 | 2 {
  if (motion.reduced || saveData()) return 0;
  const cores = navigator.hardwareConcurrency || 4;
  const mem = nav.deviceMemory ?? 8;
  if (cores <= 2 || mem <= 2) return 0;
  let renderer = '';
  try {
    const c = document.createElement('canvas');
    const gl = c.getContext('webgl2', { powerPreference: 'low-power' }) as WebGL2RenderingContext | null;
    if (!gl && !('gpu' in navigator)) return 0;
    if (gl) {
      const ext = gl.getExtension('WEBGL_debug_renderer_info');
      renderer = String(ext ? gl.getParameter(ext.UNMASKED_RENDERER_WEBGL) : gl.getParameter(gl.RENDERER)).toLowerCase();
      gl.getExtension('WEBGL_lose_context')?.loseContext();
    }
  } catch { return 0; }
  if (/swiftshader|llvmpipe|software|basic render/.test(renderer)) return 0;
  if (isMobile() || cores <= 4 || mem <= 4) return 1;
  return 2;
}
