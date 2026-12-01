// @ts-check
import { defineConfig } from 'astro/config';

export default defineConfig({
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
