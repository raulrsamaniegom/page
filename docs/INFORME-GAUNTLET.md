# Informe del bucle Gauntlet · Constructor vs. Crítico Adversarial

Proyecto: rediseño del sitio de Raúl Samaniego (Astro 5 + TypeScript) · 30 nov 2026
Resultado: **APROBADO en la ronda 6** (7 de 7 puntos del Listón, 9 páginas, 1440×900 y 375×812).

El Crítico corrió como subagente independiente, sin acceso al razonamiento del Constructor. Solo inspeccionó: no modificó archivos. Usó Playwright, Chrome DevTools (trazas con estrangulamiento y Lighthouse) y curl sobre el HTML crudo. Sus capturas de evidencia están en `.playwright-mcp/`, con prefijos `r2-` a `r6-`; las de la ronda 1 no llevan prefijo.

## Rondas

### Ronda 1 · RECHAZADO (5 bloqueantes, 14 visuales)

| # | Fallo | Corrección |
|---|---|---|
| B1 | El menú móvil no atrapaba el foco y Escape fallaba | Todo lo que no es el menú queda `inert`; Escape se escucha en `document` |
| B2 | El botón «Pausar» aparecía con *reduced-motion* y no hacía nada | `[hidden]{display:none!important}` |
| B3 | En móvil, el símbolo de #metodo tapaba el texto; el respaldo 2D también | Diseño móvil propio (título, símbolo, un paso a la vez); con movimiento reducido, el símbolo va debajo del texto |
| B4 | El cajetín flotante tapaba texto en 9 de 24 posiciones (escritorio) y 15 de 31 (móvil) | El cajetín pasa a la cabecera fija y persistente |
| B18 | LCP móvil de 5.4 s con Slow 3G por CSS que bloqueaba el render | CSS incrustado |
| V5–V17, V19 | Etiquetas del cajetín incoherentes; la vista previa tapaba títulos; capas del trazo mezcladas; kicker ilegible; nombres truncados en las pestañas de año; contador partido en dos líneas; titular encima del pedestal; hueco en la retícula de videos; texto que prometía un scroll inexistente con movimiento reducido; pie inconsistente; palabra huérfana en el H1 móvil; CTA duplicado; CLS de 0.048 por cambio de fuente; `aria-label` del logo | Todos corregidos (campos unificados, vista previa anclada a la derecha, fondos sólidos, velo, solo año en móvil, pedestal en 3 columnas, videos agrupados por proporción, `.only-motion`, nombres completos, CTA en outline, fuentes de respaldo, texto `sr-only`) |

### Ronda 2 · RECHAZADO (1 bloqueante, 8 visuales)
- **B1 (regresión):** CLS de 0.255 en móvil. Causa: con Archivo real «UNAM» bajaba a una segunda fila de marcas y con la fuente de respaldo no. → Retícula fija de 3 columnas: el hero mide 603.6 px con cualquiera de las dos fuentes.
- **V2–V9:**
  - El nombre había desaparecido del header móvil. → Vuelve a mostrarse.
  - El cajetín truncaba el texto. → Rótulos que caben en su celda.
  - El foco salía del menú por el enlace de salto. → Todo `body` queda `inert`.
  - La vista previa tapaba las descripciones. → Se ocultan mientras se muestra.
  - La navegación se movía al cambiar de lámina. → Ancho fijo para la celda Contenido.
  - El H1 de la subpágina 08 desbordaba a 375 px. → Tamaño `min(…, 9.4vw)`.
  - Enlaces del pie por debajo del tamaño táctil. → 28 px de alto.
  - Cajetín a 9 px. → 10–11 px.

### Ronda 3 · RECHAZADO (1 bloqueante, 1 visual)
- **LCP 2.51–2.75 s con Slow 3G:** todo el CSS seguía en la `<head>`. → El CSS se divide en crítico incrustado y resto diferido, sin bloquear.
- **Texto que se salía de la celda del cajetín.** → Rótulos cortos y ancho medido en su propia fuente.

### Ronda 4 · RECHAZADO (1 bloqueante)
- **Enlaces directos a #premios, #sistema y #contacto** (también desde las subpáginas) acababan en la lámina Método, con CLS de 0.92. Causa: el `pin-spacer` de ScrollTrigger se insertaba después de que el navegador bajara al ancla. → Se sustituye el *pin* por `position: sticky` con la altura reservada desde el primer render, así que el layout no cambia.

### Ronda 5 · RECHAZADO (2 bloqueantes)
- **CLS de 0.136 en `/#contacto`** por la fuente mono de respaldo. → Respaldo con Courier New, que tiene el mismo avance que JetBrains Mono (3661 frente a 3660 px).
- **LCP de vuelta a 2.6 s:** el CSS de #metodo había entrado en la `<head>`. → Ese CSS va en un `<style>` justo antes de la lámina; la `<head>` queda en 5.3 kB comprimida.

### Ronda 6 · APROBADO
Sin rechazos con evidencia reproducible. Después del veredicto, el Constructor hizo dos cambios:
1. Añadió respaldos con métricas compatibles para Linux y Android (Liberation y Cousine/Arimo), uno de los riesgos que señaló el Crítico.
2. Creó `favicon.ico`, que daba 404.

Tras esos cambios: compilación final sin errores ni advertencias de tipos y consola limpia.

## Métricas finales (medidas por el Crítico, ronda 6)

| Métrica | Condiciones | Resultado | Listón |
|---|---|---|---|
| LCP | Móvil 375, 4× CPU + Slow 3G, pestaña nueva (3 trazas) | **2429 ms** (mediana) | ≤ 2.5 s ✔ |
| LCP | Móvil, 4× CPU + Slow 4G | **~1.0 s** | ✔ |
| LCP | Escritorio 1440, 4× CPU + Fast 4G (ronda 2) | **711 ms** | ✔ |
| CLS | Todas las trazas, cargas en frío y enlaces directos | **0.00** | < 0.05 ✔ |
| INP | Móvil, 4× CPU, 10 interacciones reales | **≤ 128 ms** | ≤ 200 ms ✔ |
| Peso inicial | Escritorio / móvil | **3.30 MB / 1.55 MB** | < 5 / < 2 MB ✔ |
| Lighthouse móvil | Accesibilidad / Buenas prácticas / SEO | **100 / 100 / 100** | ✔ |
| Escena 3D | Backend | **WebGPU**; respaldo **WebGL 2** verificado | ✔ |
| Consola | 9 páginas × 2 viewports | 0 errores | ✔ |

Del LCP con Slow 3G, 2001 ms son el TTFB que impone la propia emulación; lo atribuible al sitio son unos 430 ms.

## Pendientes y mejoras opcionales

1. **Margen del LCP con Slow 3G:** apenas unos 70 ms. Cualquier byte que se añada a la `<head>` o al principio del HTML de la portada puede romperlo; conviene medir antes de publicar cambios.
2. **fps:** el entorno de prueba sin pantalla limita el navegador a 30 fps. Los 60 fps en escritorio no se pudieron medir; la escena no mostró tirones en ese límite.
3. **Dominio:** al publicar, definir `site` en `astro.config.mjs` para que `og:image` use una URL absoluta.
4. **Redirecciones:** las 301 de las URL antiguas (`servicio-evento-complejo.html` y demás) ya están en `public/_redirects` y `vercel.json`.
5. **Respaldo del showreel:** si `rest.css` no cargara, el diálogo se vería con estilos del navegador. En condiciones normales no ocurre, porque el CSS llega antes que el JS que abre el diálogo.
