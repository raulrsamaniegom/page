# Raúl Samaniego · Sitio web 2027

Portafolio y servicios de Raúl Samaniego, diseñador industrial y productor visual.

Construido con **Astro 5 + TypeScript**, **Three.js** (WebGPURenderer con respaldo WebGL 2), **GSAP** (ScrollTrigger) y **Lenis**, sincronizados en un único `gsap.ticker`. Sitio estático: no necesita servidor de aplicaciones.

## Requisitos

- Node.js 20 o superior
- `ffmpeg` en el PATH (solo para regenerar medios con `npm run media`)

## Uso

```bash
npm install
npm run dev       # servidor de desarrollo
npm run build     # verificación de tipos + compilación a dist/
npm run preview   # sirve dist/ en http://localhost:4321
```

## Publicar

| Plataforma | Configuración |
|---|---|
| **Vercel** | Importa el repositorio. Framework: Astro. Las redirecciones están en `vercel.json`. |
| **Cloudflare Pages / Netlify** | Comando `npm run build`, carpeta de salida `dist`. Las redirecciones están en `public/_redirects`. |
| **GitHub Pages** | En **Settings → Pages → Source**, elige **GitHub Actions**. El flujo `.github/workflows/deploy.yml` compila y publica en cada push a `main`, y ajusta solo la ruta base (`/repositorio/`) y el dominio. |

En otras plataformas, define las variables `SITE_URL` (p. ej. `https://midominio.com`) y, si se publica en una subcarpeta, `BASE_PATH` al compilar, para que `og:image` use una URL absoluta.

## Estructura

```
src/
  data/site.ts              Contenido: servicios, proyectos, premios, contacto
  data/media.json           Medidas de cada imagen (generado por scripts/media.mjs)
  data/logo.ts              Trazados del símbolo (las 3 piezas)
  layouts/Base.astro        Cabecera, menú, cajetín técnico (HUD) y pie
  pages/index.astro         Las 6 láminas de la portada
  pages/servicio-[slug].astro  Las 8 subpáginas
  scripts/                  core (Lenis + GSAP), hero, escalas, metodo + scene3d, premios, pedestal, servicio
  styles/critical.css       CSS crítico incrustado en la <head>
  styles/rest.css           CSS diferido
  styles/metodo.css, service-hero.css  CSS por sección, incrustado junto a su lámina
public/
  media/                    Imágenes AVIF/WebP y videos ya optimizados
  fonts/                    Archivo y JetBrains Mono (woff2)
scripts/media.mjs           Pipeline de medios
docs/                       Informe de calidad y prompts de Google Flow
```

## Medios

Los medios optimizados de `public/media/` ya están incluidos, así que el sitio compila sin pasos extra.

`npm run media` los regenera a partir de las fuentes originales (`_original/` y `flow/`). Esas carpetas son pesadas y no forman parte del repositorio; para regenerar, colócalas en la raíz del proyecto.

## Rendimiento

Aprobado con LCP de 2.43 s en móvil con Slow 3G y 4× CPU, CLS 0.00, INP ≤ 128 ms y Lighthouse 100 / 100 / 100 (accesibilidad, buenas prácticas y SEO). El detalle está en [docs/INFORME-GAUNTLET.md](docs/INFORME-GAUNTLET.md).

El LCP con Slow 3G tiene poco margen (~70 ms): mide de nuevo antes de añadir contenido a la `<head>` o al inicio de la portada.

---

© 2027 Raúl Samaniego. Todos los derechos reservados. El código, los textos, las imágenes y los videos no se pueden reutilizar sin autorización.
