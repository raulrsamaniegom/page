// @ts-check
import { defineConfig } from 'astro/config';

// SITE_URL y BASE_PATH se definen al compilar (ver scripts/deploy.mjs y .github/workflows/deploy.yml).
// GitHub Pages de proyecto: SITE_URL=https://usuario.github.io y BASE_PATH=/repositorio.
// Hostinger: sin variables usa https://estudiosamaniego.com.mx en la raíz del dominio.
const SITE_URL = process.env.SITE_URL || 'https://estudiosamaniego.com.mx';
const BASE_PATH = process.env.BASE_PATH || '/';

export default defineConfig({
  site: SITE_URL,
  base: BASE_PATH,
  output: 'static',
  build: { format: 'file', assets: '_astro', inlineStylesheets: 'always' },
  trailingSlash: 'never',
  compressHTML: true,
  devToolbar: { enabled: false },
  vite: {
    // Una sola instancia de Three: los addons (SVGLoader) importan 'three' y deben
    // resolver al mismo build WebGPU (que incluye el backend WebGL 2 de respaldo).
    resolve: { alias: [{ find: /^three$/, replacement: 'three/webgpu' }] },
    build: { chunkSizeWarningLimit: 1200 },
  },
});
