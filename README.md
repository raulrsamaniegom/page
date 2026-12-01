# Raúl Samaniego · Sitio web 2027

Portafolio y servicios de Raúl Samaniego, diseñador industrial y productor visual.

Construido con **Astro 5 + TypeScript**, **Three.js** (WebGPURenderer con respaldo WebGL 2), **GSAP** (ScrollTrigger) y **Lenis**, sincronizados en un único `gsap.ticker`. Es un sitio estático: no necesita servidor de aplicaciones ni base de datos.

## Requisitos

- Node.js 20 o superior
- `ffmpeg` en el PATH (solo para regenerar medios con `npm run media`)

## Comandos

| Comando | Qué hace |
|---|---|
| `npm install` | Instala las dependencias. |
| `npm run dev` | Servidor de desarrollo. |
| `npm run build` | Verificación de tipos y compilación a `dist/`. |
| `npm run check` | Comprueba que en `dist/` no falte ningún archivo referenciado, distinguiendo mayúsculas y minúsculas como los servidores Linux. |
| `npm run preview` | Sirve `dist/` en http://localhost:4321. |
| `npm run deploy` | Genera las carpetas de entrega en `_deploy/` (ver abajo). Añade `-- --site=https://midominio.com` con el dominio final. |
| `npm run media` | Regenera `public/media/` a partir de las fuentes `_original/` y `flow/`, que no forman parte del repositorio. |

## Publicar

### GitHub Pages (pruebas)

1. Sube al repositorio el contenido de `_deploy/github/`.
2. En el repositorio, ve a **Settings → Pages → Build and deployment → Source** y elige **GitHub Actions**.
3. Cada push a `main` ejecuta `.github/workflows/deploy.yml`. El flujo compila con la ruta del repositorio (por ejemplo `/page/`), comprueba que no falte ningún archivo y publica.

### Hostinger (versión final)

1. Ejecuta `npm run deploy -- --site=https://tudominio.com`.
2. Sube a `public_html` el contenido de `_deploy/hostinger/public_html/`, o sube `public_html.zip` y extráelo ahí. El paso a paso está en `_deploy/hostinger/LEEME-HOSTINGER.txt`.
3. El archivo `.htaccess` incluido configura lo siguiente:
   - redirecciones 301 de las direcciones antiguas;
   - la página 404;
   - la compresión, la caché y los tipos AVIF, WebP y WOFF2.

### Otros servicios

En Vercel, Netlify o Cloudflare Pages el comando de compilación es `npm run build` y la carpeta de salida es `dist`. Las redirecciones están en `vercel.json` y `public/_redirects`. Define la variable `SITE_URL` con el dominio para que `og:image` sea una URL absoluta, y `BASE_PATH` si el sitio se publica en una subcarpeta.

## Estructura

```
src/
  data/site.ts                 Contenido: servicios, proyectos, premios, contacto
  data/media.json              Medidas de cada imagen (generado por scripts/media.mjs)
  data/logo.ts                 Trazados del símbolo (las 3 piezas)
  layouts/Base.astro           Cabecera, menú, cajetín técnico (HUD) y pie
  pages/index.astro            Las 6 láminas de la portada
  pages/servicio-[slug].astro  Las 8 subpáginas
  pages/404.astro              Página no encontrada
  scripts/                     core (Lenis + GSAP), hero, escalas, metodo + scene3d, premios, pedestal, servicio
  styles/critical.css          CSS crítico incrustado en la <head>
  styles/rest.css              CSS diferido
  styles/metodo.css, service-hero.css   CSS por sección, incrustado junto a su lámina
public/
  media/                       Imágenes AVIF/WebP y videos ya optimizados
  fonts/                       Archivo y JetBrains Mono (woff2)
  .htaccess                    Configuración para Hostinger (Apache/LiteSpeed)
scripts/
  media.mjs                    Pipeline de medios
  check-dist.mjs               Verificación de archivos de dist/
  deploy.mjs                   Carpetas de entrega para GitHub y Hostinger
.github/workflows/deploy.yml   Publicación automática en GitHub Pages
```

## Rendimiento

Aprobado con estos resultados:

- LCP de 2.43 s en móvil con Slow 3G y CPU 4×
- CLS de 0.00
- INP de 128 ms o menos
- Lighthouse 100 / 100 / 100 en accesibilidad, buenas prácticas y SEO

El detalle está en `INFORME-GAUNTLET.md` (en el repositorio, `docs/INFORME-GAUNTLET.md`). El LCP con Slow 3G tiene poco margen, unos 70 ms: mide de nuevo antes de añadir contenido a la `<head>` o al inicio de la portada.

---

© 2027 Raúl Samaniego. Todos los derechos reservados. El código, los textos, las imágenes y los videos no se pueden reutilizar sin autorización.
