# Fase 0 · Inventario de activos y prompts para Google Flow

Proyecto: rediseño del sitio de Raúl Samaniego (Astro 5 + TypeScript)
Origen auditado: `raul-samaniego-web 30112026.zip`, extraído en `_original/raul-samaniego-web/`
Fecha: 30 nov 2026

---

## 1. Inventario del material actual

### 1.1 Páginas y código

| Archivo | Contenido | Destino en la versión nueva |
|---|---|---|
| `index.html` | Portada, Tríada (método), 8 servicios, premios a! Diseño 2020–2024, contacto | Se reconstruye en 6 láminas; el texto se reescribe y todos los datos reales se conservan |
| `servicio-evento-complejo.html` | Electric Night · Skandia · Foro Total Play (8 vistas) | **01 Arquitectura de Eventos & Recintos** |
| `servicio-evento-estandar.html` | Mesa Sana · Lyncott (8 piezas) | **02 Escenografía & Experiencias de Marca** |
| `servicio-stands.html` | Flanax 660, Mestres (plano/render/obra), Dr. Simi, X-Gear | **03 Stands & Pabellones de Exposición** |
| `servicio-activacion-btl.html` | Adidas, Kinder, Lysol ×2, Nespresso, belleza, Smeg ×2 | **04 Instalaciones & Activaciones BTL** |
| `servicio-pop.html` | Isla Vida, Hey Pop Soda, Volt Ion X, Heinz, Taster’s Choice, Nescafé, Blak, Ciel | **05 Retail & Sistemas P.O.P.** |
| `servicio-muebles.html` | Mesa Biomórfica Rústica, Silla Bucket (plano/render/obra) | **06 Mobiliario Comercial a Medida** |
| `servicio-video-ia.html` | 9 videos: Actinver, Glacial, Barradas, TimeOut!, Hey Pop Soda, Volt ×2, Heinz ×2 | **07 Dirección Audiovisual, CGI & Motion** |
| `servicio-retoque-ia.html` | 8 fotomontajes: Mary Kay ×3, Louis Vuitton, L’Oréal, H&M, Eternal Secret, NYX | **08 Visualización Arquitectónica & Compositing** |
| `assets/css/main.css`, `fonts.css`, `assets/js/main.js` | Sistema “Tinta de plano”, Tríada por scroll, menú, copiar correo | Solo como referencia; se reescriben |

**Datos de contacto verificados en el código:** WhatsApp `+52 55 6609 7740` (`wa.me/525566097740`, con mensajes prellenados para cotizar y para pedir el tabulador) · correo `contacto@estudiosamaniego.com.mx` · estudio en el Valle de México, cobertura nacional a distancia.

### 1.2 Activos que se conservan tal cual (se reoptimizan a AVIF/WebP y tamaños responsivos)

| Grupo | Archivos | Uso en el sitio nuevo |
|---|---|---|
| Símbolo | `img/logo.svg` (3 trazos: marca, usuario/público, diseño en cian `#4FD1FF`) | Se extruye en Three.js para el *exploded view* de la Lámina 03; también va como isotipo, favicon y fallback 2D |
| Premios: renders | `premios/render-2020…2024` (PNG/WebP con transparencia) | Lámina 04, estado “Render / Ingeniería” |
| Premios: premiación | `premios/noche-2020…2024` (foto en duotono) | Lámina 04, estado “Premiación” |
| Servicios | 63 imágenes de proyecto en `img/servicios/*` (800 y 1600 px) | Previews flotantes de la Lámina 02 y galerías de las 8 subpáginas |
| Video de servicios | 9 MP4 H.264 con audio (5–48 s; 720p, horizontales y verticales) + 9 pósters | Subpágina 07 y materia prima del **Showreel completo** |
| Hero actual | `video/hero-16x9.mp4` (1.7 MB, 9.4 s), `hero-9x16.mp4` (1.0 MB), pósters | Respaldo mientras llega el material de Flow; luego se retira |
| Cierre actual | `img/cierre-16x9/9x16` (pedestal blanco con haz ámbar) | Se sustituye: el haz ámbar choca con la paleta de un solo acento |
| Tipografía | Archivo variable (OFL) | Se evalúa como sans del sistema; la mono será JetBrains Mono (OFL) |

### 1.3 Decisiones de dirección de arte ya tomadas

- **Fondo carbón `#0B0C0E` y acento único cian técnico `#4FD1FF`.** El cian ya vive en el símbolo (el módulo “diseño”) y en las líneas de plano del hero; el ámbar sale del sistema por completo. Por eso todos los prompts piden luz blanca neutra y prohíben tonos cálidos o naranjas.
- **Ninguna imagen de Flow representa un proyecto, cliente o premio.** Flow solo aporta atmósfera, materia y movimiento (plano → volumen, luz, pedestal). Toda la obra que se muestra es real.
- **No se necesita Flow para:** el HDRI de la escena 3D (uso iluminación de estudio procedural en Three.js, más ligera y exacta), el símbolo 3D (sale del SVG), la imagen OG ni las texturas de retícula y cotas (se dibujan en SVG/CSS, sin riesgo de texto deformado).

### 1.4 Decisiones confirmadas por Raúl (30 nov 2026)

1. **No existen fotos de la obra fabricada** de los 5 proyectos a! Diseño. El interruptor de la Lámina 04 tiene dos estados: `Render / Ingeniería` ↔ `Premiación`. No se generan con IA.
2. **S.A.R.A. 2021 sí obtuvo el Primer lugar del Premio a! Diseño:** es el trofeo cuadrado de madera que aparece en la foto. El diploma de “Mención Plata” corresponde a otro reconocimiento. Se mantiene el texto “Primer lugar”.
3. **Barra de marcas.** Kellogg’s, Nestlé, Mars, Grupo Pinsa y UNAM irán como texto en la tipografía del sitio, sin logotipos de terceros, porque los proyectos se hicieron con Beyondit Group.
4. **Showreel completo con el audio original de cada video,** unido con fundidos cortos. No se usa música externa.

---

## 2. Material nuevo para Google Flow

### 2.1 Cómo trabajar cada pieza (léelo una vez)

Cada pieza se hace en **dos pasos encadenados**: primero una **imagen fija** que fija el encuadre, la luz y los materiales; después esa imagen se usa como **primer fotograma** de la animación. Así el video respeta exactamente lo que aprobaste en la imagen.

**Paso A · Imagen fija**
1. En Google Flow, abre la herramienta de **imagen** y elige el modelo de mayor calidad disponible.
2. Selecciona la **relación de aspecto** indicada en la ficha (16:9, 9:16 o 3:4).
3. Copia el bloque **«Prompt de imagen fija»** completo y pégalo tal cual.
4. Genera **4 variantes** y elige la que cumpla esta lista:
   - no aparece ningún texto, número, letrero ni logotipo;
   - las líneas rectas (truss, aristas, piso) son rectas y no se deforman;
   - la luz es blanca neutra y el único color es el cian; si ves naranja, ámbar o morado, descártala;
   - no hay personas.
5. Si ninguna cumple, vuelve a generar con el mismo prompt (no lo edites).
6. Descarga en la resolución máxima y guarda con el **nombre exacto** indicado en «Guardar como».

**Paso B · Animación** (solo en las fichas que la llevan)
1. En Flow, abre **Frames to Video** con el modelo **Veo** en modo **Quality**.
2. Carga como **primer fotograma** la imagen fija que guardaste en el Paso A de esa misma ficha.
3. Selecciona la misma relación de aspecto que la imagen y una duración de **8 s**.
4. Copia el bloque **«Prompt de animación»** completo y pégalo tal cual.
5. Genera **2–4 variantes** y elige la que cumpla esta lista:
   - el movimiento de cámara es lento y continuo, sin saltos ni zoom repentino;
   - nada se derrite, se deforma ni cambia de forma de manera ilógica;
   - no aparecen texto, personas ni luces de colores nuevas.
6. Descarga en 1080p o superior y guarda con el nombre exacto indicado. Si Flow añade audio, no importa: lo elimino.

**Carpeta raíz:** `I:\Página Web Raúl Samaniego 2027\flow\` (las subcarpetas `hero`, `metodo`, `premios` y `pedestal` ya están creadas).

**Orden recomendado:** haz primero la ficha **01** completa (imagen y animación). Si te gusta el resultado, en las fichas siguientes añade la imagen **01-A** como *imagen de referencia* (si Flow te lo permite) para que todo parezca del mismo set.

---

### Bloque A · Teaser del hero (Lámina 01)

Tres tomas que se encadenan en un loop mudo de portada. Cada toma existe en horizontal (escritorio) y en vertical (móvil). **Son 6 fichas, cada una con imagen fija + animación.**

---

#### Ficha 01 · Del plano al volumen · Horizontal

| | |
|---|---|
| Uso | Toma 1 del teaser de escritorio |
| Relación de aspecto | 16:9 |
| Lleva animación | Sí, 8 s |

**Paso A · Guardar como:** `flow/hero/01-A_plano_a_volumen_inicio_16x9.png`

Prompt de imagen fija:
```
Cinematic wide frame at floor level inside a vast, dark, empty industrial exhibition hall at night. On the polished charcoal concrete floor, thin glowing technical cyan lines are drawn perfectly flat on the ground, tracing the precise architectural floor plan of a modular exhibition pavilion, like a plotter drawing: rectangles, grid modules and construction axes, all lying on the floor with nothing built yet. The lines lead the eye toward the center of the frame. Neutral white light from high above, light atmospheric haze, deep blacks, crisp specular reflections on the concrete, steel columns and roof trusses barely visible in the darkness. Restrained, architectural, engineering precision. Shot on a 35mm anamorphic lens, f/4, eye height 40 cm above the floor. Color palette: near-black charcoal, graphite grey, brushed aluminum, a single accent of technical cyan (#4FD1FF) only in the drawn lines.
Negative: no text, no letters, no numbers, no dimensions written, no logos, no brand names, no people, no built structure yet, no orange or amber light, no purple, no neon glow, no lens flares, no sparks, no cartoon or video-game look.
```

**Paso B · Guardar como:** `flow/hero/01_plano_a_volumen_16x9.mp4`

Prompt de animación:
```
Starting exactly from the first frame: a vast, dark, empty industrial exhibition hall at night with thin technical cyan floor-plan lines drawn flat on the polished charcoal concrete floor. The camera performs a slow, perfectly steady dolly-in at floor level toward the center. As it advances, the cyan lines rise vertically from the floor into three dimensions, one module after another, and solidify into a precise modular aluminum truss structure with matte white panels: a temporary exhibition pavilion assembling itself from its own drawing. By the last second the pavilion is complete, the cyan lines remain only as thin edges at its base. Neutral white light from above, light haze, deep blacks, crisp reflections on the concrete. Calm, deliberate, engineering precision. 35mm anamorphic look, 24 fps, natural motion blur. Palette: charcoal, graphite, brushed aluminum, matte white, a single accent of technical cyan.
Negative: no text, no letters, no numbers, no logos, no people, no orange or amber light, no purple, no neon glow, no lens flares, no sparks, no fast camera moves, no zoom, no warping or melting geometry, no cartoon or video-game look.
```

---

#### Ficha 02 · Ensamble modular · Horizontal

| | |
|---|---|
| Uso | Toma 2 del teaser de escritorio (eco de las tres piezas del símbolo) |
| Relación de aspecto | 16:9 |
| Lleva animación | Sí, 8 s |

**Paso A · Guardar como:** `flow/hero/02-A_ensamble_inicio_16x9.png`

Prompt de imagen fija:
```
Macro product-engineering photograph in a pitch-black studio. Three large, heavy geometric modules with chamfered edges float in an exploded view, separated from each other by a clear gap of air, as if a sculptural object had been pulled apart along its joints: one module in matte white, one in matte graphite, one in matte white with a thin technical cyan edge inlay. Their joining faces are visible and clearly designed to fit together. Single soft neutral white key light from above-left, subtle rim light, deep shadows, fine visible surface texture of powder-coated metal and matte polymer. Centered composition with generous black negative space. 85mm macro lens, f/5.6. Calm, precise, industrial design aesthetic. Palette: black, graphite, matte white, a single accent of technical cyan (#4FD1FF).
Negative: no text, no numbers, no logos, no people, no table or floor visible, no orange or amber light, no purple, no neon, no glowing particles, no smoke, no plastic toy look.
```

**Paso B · Guardar como:** `flow/hero/02_ensamble_16x9.mp4`

Prompt de animación:
```
Starting exactly from the first frame: three large geometric modules with chamfered edges (matte white, matte graphite, and matte white with a thin technical cyan edge inlay) float apart in an exploded view in a pitch-black studio. Over eight seconds they glide slowly and precisely toward each other along straight axes and lock into a single sculptural volume with a firm, mechanical fit, no bounce. At the same time the camera performs a slow, smooth 20-degree orbit around the assembly. Single soft neutral white key light from above-left, subtle rim light, deep shadows, visible texture of powder-coated metal and matte polymer. Calm, deliberate, industrial design engineering. 85mm macro look, 24 fps.
Negative: no text, no numbers, no logos, no people, no orange or amber light, no purple, no neon, no glowing particles, no explosion effects, no smoke bursts, no morphing or melting shapes, no shapes changing form, no fast motion.
```

---

#### Ficha 03 · Luz escénica · Horizontal

| | |
|---|---|
| Uso | Toma 3 y cierre del loop de escritorio |
| Relación de aspecto | 16:9 |
| Lleva animación | Sí, 8 s |

**Paso A · Guardar como:** `flow/hero/03-A_luz_escenica_inicio_16x9.png`

Prompt de imagen fija:
```
Wide, elevated view from a high angle inside an empty large-scale event venue before the doors open. A finished minimalist stage of matte white geometric panels framed by aluminum truss, a long runway extending toward the camera, rows of unlit stage fixtures hanging overhead. The venue is almost dark: a single cold white moving-head beam cuts through light haze and lands on the floor at the far left side of the stage. A thin line of technical cyan LED barely glows along the stage edge. Silent, anticipatory atmosphere, the moment before the show. Deep charcoal blacks, crisp highlights, polished floor reflections. 24mm lens, f/4. Palette: charcoal, graphite, brushed aluminum, matte white, a single accent of technical cyan (#4FD1FF).
Negative: no text, no screens with content, no logos, no audience, no people, no confetti, no orange or amber light, no purple or pink stage wash, no rainbow beams, no lasers, no lens flares.
```

**Paso B · Guardar como:** `flow/hero/03_luz_escenica_16x9.mp4`

Prompt de animación:
```
Starting exactly from the first frame: an empty, almost dark large-scale event venue with a minimalist stage of matte white geometric panels framed by aluminum truss and a long runway. The camera performs a slow, steady crane-down from the high angle toward stage height. During the move, the single cold white moving-head beam sweeps slowly from the far left side of the stage to the center and comes to rest center stage; as it arrives, the thin technical cyan LED line along the stage edge brightens gently. Light haze drifts through the beam. Silent, anticipatory, the moment before the show. Deep charcoal blacks, crisp highlights, polished floor reflections. 24mm lens look, 24 fps.
Negative: no text, no screens with content, no logos, no audience, no people, no confetti, no orange or amber light, no purple or pink wash, no rainbow beams, no lasers, no lens flares, no flicker, no fast motion.
```

---

#### Ficha 04 · Del plano al volumen · Vertical

| | |
|---|---|
| Uso | Toma 1 del teaser móvil |
| Relación de aspecto | 9:16 |
| Lleva animación | Sí, 8 s |

**Paso A · Guardar como:** `flow/hero/04-A_plano_a_volumen_inicio_9x16.png`

Prompt de imagen fija:
```
Vertical portrait cinematic frame inside a vast, dark, empty industrial exhibition hall at night, camera low and tilted down toward the floor. On the polished charcoal concrete floor, thin glowing technical cyan lines are drawn perfectly flat on the ground, tracing the precise architectural floor plan of a modular exhibition pavilion, like a plotter drawing: rectangles, grid modules and construction axes, all lying on the floor with nothing built yet. The drawing is centered in the frame, with dark empty space above it where the structure will rise. Neutral white light from high above, light atmospheric haze, deep blacks, crisp specular reflections on the concrete. Restrained, architectural, engineering precision. 35mm lens, f/4. Color palette: near-black charcoal, graphite grey, brushed aluminum, a single accent of technical cyan (#4FD1FF) only in the drawn lines.
Negative: no text, no letters, no numbers, no dimensions written, no logos, no brand names, no people, no built structure yet, no orange or amber light, no purple, no neon glow, no lens flares, no sparks, no cartoon or video-game look.
```

**Paso B · Guardar como:** `flow/hero/04_plano_a_volumen_9x16.mp4`

Prompt de animación:
```
Starting exactly from the first frame, in vertical portrait format: thin technical cyan floor-plan lines drawn flat on the polished charcoal concrete floor of a vast dark exhibition hall. The camera performs a slow, perfectly steady tilt-up while rising gently. As it moves, the cyan lines rise vertically from the floor into three dimensions, one module after another, and solidify into a precise modular aluminum truss structure with matte white panels, a temporary exhibition pavilion assembling itself from its own drawing, always centered in the frame. By the last second the pavilion is complete, the cyan lines remain only as thin edges at its base. Neutral white light from above, light haze, deep blacks, crisp reflections. Calm, deliberate, engineering precision. 24 fps, natural motion blur. Palette: charcoal, graphite, brushed aluminum, matte white, a single accent of technical cyan.
Negative: no text, no letters, no numbers, no logos, no people, no orange or amber light, no purple, no neon glow, no lens flares, no sparks, no fast camera moves, no zoom, no warping or melting geometry, no cartoon or video-game look.
```

---

#### Ficha 05 · Ensamble modular · Vertical

| | |
|---|---|
| Uso | Toma 2 del teaser móvil |
| Relación de aspecto | 9:16 |
| Lleva animación | Sí, 8 s |

**Paso A · Guardar como:** `flow/hero/05-A_ensamble_inicio_9x16.png`

Prompt de imagen fija:
```
Vertical portrait macro product-engineering photograph in a pitch-black studio. Three large, heavy geometric modules with chamfered edges are stacked vertically in an exploded view, one above the other, separated by clear gaps of air, as if a sculptural object had been pulled apart along its joints: the top module in matte white, the middle one in matte graphite, the bottom one in matte white with a thin technical cyan edge inlay. Their joining faces are visible and clearly designed to fit together. Single soft neutral white key light from above-left, subtle rim light, deep shadows, fine visible surface texture of powder-coated metal and matte polymer. Centered, with generous black negative space above and below. 85mm macro lens, f/5.6. Calm, precise, industrial design aesthetic. Palette: black, graphite, matte white, a single accent of technical cyan (#4FD1FF).
Negative: no text, no numbers, no logos, no people, no table or floor visible, no orange or amber light, no purple, no neon, no glowing particles, no smoke, no plastic toy look.
```

**Paso B · Guardar como:** `flow/hero/05_ensamble_9x16.mp4`

Prompt de animación:
```
Starting exactly from the first frame, in vertical portrait format: three large geometric modules with chamfered edges stacked vertically in an exploded view in a pitch-black studio (matte white on top, matte graphite in the middle, matte white with a thin technical cyan edge inlay at the bottom). Over eight seconds they glide slowly and precisely together along the vertical axis, top to bottom, and lock into a single sculptural volume with a firm, mechanical fit, no bounce, staying centered in the frame. At the same time the camera performs a slow, smooth 15-degree orbit around the assembly. Single soft neutral white key light from above-left, subtle rim light, deep shadows, visible texture of powder-coated metal and matte polymer. Calm, deliberate, industrial design engineering. 85mm macro look, 24 fps.
Negative: no text, no numbers, no logos, no people, no orange or amber light, no purple, no neon, no glowing particles, no explosion effects, no smoke bursts, no morphing or melting shapes, no shapes changing form, no fast motion.
```

---

#### Ficha 06 · Luz escénica · Vertical

| | |
|---|---|
| Uso | Toma 3 y cierre del loop móvil |
| Relación de aspecto | 9:16 |
| Lleva animación | Sí, 8 s |

**Paso A · Guardar como:** `flow/hero/06-A_luz_escenica_inicio_9x16.png`

Prompt de imagen fija:
```
Vertical portrait view from high up beside a tall aluminum truss tower at the side of a stage, inside an empty large-scale event venue before the doors open. Below, a finished minimalist stage of matte white geometric panels and a long runway; above, rows of unlit stage fixtures. The venue is almost dark: a single cold white moving-head beam cuts vertically through light haze and lands on the floor at the far edge of the stage. A thin line of technical cyan LED barely glows along the stage edge. Silent, anticipatory atmosphere, the moment before the show. Deep charcoal blacks, crisp highlights, polished floor reflections. 24mm lens, f/4. Palette: charcoal, graphite, brushed aluminum, matte white, a single accent of technical cyan (#4FD1FF).
Negative: no text, no screens with content, no logos, no audience, no people, no confetti, no orange or amber light, no purple or pink stage wash, no rainbow beams, no lasers, no lens flares.
```

**Paso B · Guardar como:** `flow/hero/06_luz_escenica_9x16.mp4`

Prompt de animación:
```
Starting exactly from the first frame, in vertical portrait format: an empty, almost dark event venue seen from high up beside a tall aluminum truss tower, with a minimalist stage of matte white geometric panels below. The camera performs a slow, steady crane-down along the truss tower toward stage height. During the move, the single cold white moving-head beam sweeps slowly from the edge of the stage to the center and comes to rest center stage; as it arrives, the thin technical cyan LED line along the stage edge brightens gently. Light haze drifts through the beam. Silent, anticipatory, the moment before the show. Deep charcoal blacks, crisp highlights, polished floor reflections. 24 fps.
Negative: no text, no screens with content, no logos, no audience, no people, no confetti, no orange or amber light, no purple or pink wash, no rainbow beams, no lasers, no lens flares, no flicker, no fast motion.
```

---

### Bloque B · Lámina 05 · Sistema de trabajo

Dos texturas de material que van detrás de las Fases 01 y 02, recortadas por la retícula y con baja opacidad. **Solo imagen fija, sin animación:** en esta lámina el único movimiento es el de la tipografía; un video aquí competiría con ella y sumaría peso en móvil.

---

#### Ficha 07 · Maqueta de estudio (Fase 01 · Diseño)

| | |
|---|---|
| Uso | Fondo de la Fase 01 |
| Relación de aspecto | 3:4 (o 4:5 si Flow lo ofrece) |
| Lleva animación | No |

**Paso A · Guardar como:** `flow/metodo/07_fase01_maqueta_estudio_3x4.png`

Prompt de imagen fija:
```
Editorial still life, top-down 3/4 angle: a crisp matte white architectural foam-board maquette of an abstract modular pavilion on a dark graphite drafting surface, beside a steel ruler, a mechanical pencil and a precision caliper. Single raking neutral white light from the left creating long, sharp shadows that reveal the model's geometry. Very shallow depth of field, 100mm macro lens, f/2.8. Minimal, quiet, museum-grade product photography. Palette: charcoal, graphite, matte white, brushed steel; one tiny accent of technical cyan (#4FD1FF) on the pencil tip.
Negative: no text, no numbers, no measurements written, no paper drawings, no logos, no hands, no people, no warm or orange light, no wood, no clutter, no colorful objects.
```

---

#### Ficha 08 · Unión de ingeniería (Fase 02 · Ingeniería)

| | |
|---|---|
| Uso | Fondo de la Fase 02 |
| Relación de aspecto | 3:4 (o 4:5 si Flow lo ofrece) |
| Lleva animación | No |

**Paso A · Guardar como:** `flow/metodo/08_fase02_union_ingenieria_3x4.png`

Prompt de imagen fija:
```
Extreme macro photograph of an industrial joint: a CNC-milled anodized aluminum node connecting three square tubes of a modular display structure, precision bolts and clean chamfers, tiny machining marks visible. Pitch-black background, single neutral white strip light producing a crisp highlight along the edges, a fine technical cyan (#4FD1FF) reflection on one bevel. 100mm macro, f/8, tack sharp. Industrial design catalog aesthetic, cold, exact, restrained.
Negative: no text, no engravings, no numbers, no logos, no rust, no dirt, no hands, no orange or amber tones, no purple, no glow effects, no fantasy or sci-fi elements.
```

---

### Bloque C · Lámina 04 · Sala de premios

Fondo tipo museo sobre el que flotan los renders transparentes de cada año. **Solo imagen fija, sin animación:** el movimiento de esta lámina es el cambio Render ↔ Premiación; el fondo debe quedarse quieto para no competir.

---

#### Ficha 09 · Sala museo · Horizontal

| | |
|---|---|
| Uso | Fondo de la Lámina 04 en escritorio |
| Relación de aspecto | 16:9 |
| Lleva animación | No |

**Paso A · Guardar como:** `flow/premios/09_sala_museo_16x9.png`

Prompt de imagen fija:
```
Empty contemporary design museum gallery at night, ultra-minimal: five low matte charcoal plinths arranged in a slow diagonal receding into darkness, polished dark concrete floor, high black walls. Each plinth is lit by a narrow neutral white pinspot from above, with soft falloff; the space between them falls into deep shadow. A thin technical cyan (#4FD1FF) line runs along the floor joint at the base of the wall. Symmetrical, calm, reverent. 35mm lens, eye level, f/5.6. Architectural photography, high contrast, large areas of empty dark space in the upper part of the frame.
Negative: no objects on the plinths, no artwork, no text, no signage, no logos, no people, no warm or orange light, no purple, no neon, no windows, no plants.
```

---

#### Ficha 10 · Sala museo · Vertical

| | |
|---|---|
| Uso | Fondo de la Lámina 04 en móvil |
| Relación de aspecto | 9:16 |
| Lleva animación | No |

**Paso A · Guardar como:** `flow/premios/10_sala_museo_9x16.png`

Prompt de imagen fija:
```
Vertical portrait view of an empty contemporary design museum gallery at night, ultra-minimal: three low matte charcoal plinths placed one behind the other in deep perspective, receding upward in the frame into darkness, polished dark concrete floor, high black walls. Each plinth is lit by a narrow neutral white pinspot from above, with soft falloff; the space between them falls into deep shadow. A thin technical cyan (#4FD1FF) line runs along the floor joint at the base of the wall. Symmetrical, calm, reverent. 35mm lens, eye level, f/5.6. Architectural photography, high contrast, a tall area of empty dark space in the upper third of the frame.
Negative: no objects on the plinths, no artwork, no text, no signage, no logos, no people, no warm or orange light, no purple, no neon, no windows, no plants.
```

---

### Bloque D · Lámina 06 · “El Pedestal” (cierre)

Sustituye la imagen ámbar actual. Encima corre un shader ligero con trazos cian que reaccionan al puntero, por eso el piso debe quedar limpio y oscuro. **La versión horizontal lleva imagen fija + animación; la vertical, solo imagen fija** (en móvil el video no compensa su peso).

---

#### Ficha 11 · Pedestal · Horizontal

| | |
|---|---|
| Uso | Fondo del cierre en escritorio (imagen de carga y primer fotograma del video) |
| Relación de aspecto | 16:9 |
| Lleva animación | Sí, 8 s (loop casi imperceptible) |

**Paso A · Guardar como:** `flow/pedestal/11-A_pedestal_16x9.png`

Prompt de imagen fija:
```
A single monolithic matte white pedestal, perfectly rectangular, standing alone in the exact center of a vast dark empty theater stage, seen from a low frontal eye level. One narrow cold white spotlight from directly above draws a crisp pool of light around its base; faint haze makes the beam barely visible. The polished charcoal floor is clean and dark, with a very subtle reflection of the pedestal. Aluminum truss silhouettes barely visible high in the darkness. Generous empty space above the pedestal. Quiet, anticipatory, gallery-like. 50mm lens, f/5.6, architectural photography. Palette: charcoal, graphite, matte white, neutral white light only.
Negative: no object on the pedestal, no text, no logos, no drawings or lines on the floor, no people, no orange, amber or warm light, no purple, no neon, no colored lighting, no lens flare.
```

**Paso B · Guardar como:** `flow/pedestal/11_pedestal_respiro_16x9.mp4`

Prompt de animación:
```
Starting exactly from the first frame: a single matte white rectangular pedestal in the exact center of a vast dark empty theater stage under one narrow cold white spotlight from directly above. Locked-off static camera, absolutely no camera movement. The only motion: thin layers of haze drift very slowly from left to right through the light beam, and the light intensity breathes almost imperceptibly. The pedestal, floor and framing stay perfectly still. Seamless, hypnotic, calm. 50mm frontal eye-level framing, 24 fps.
Negative: no camera motion, no zoom, no pan, no objects appearing, no people, no text, no logos, no orange or warm light, no colored light, no flicker, no sparks, no change in the pedestal shape.
```

---

#### Ficha 12 · Pedestal · Vertical

| | |
|---|---|
| Uso | Fondo del cierre en móvil |
| Relación de aspecto | 9:16 |
| Lleva animación | No |

**Paso A · Guardar como:** `flow/pedestal/12_pedestal_9x16.png`

Prompt de imagen fija:
```
Vertical portrait composition: a single monolithic matte white pedestal, perfectly rectangular, standing alone in the center of a vast dark empty theater stage, placed in the lower third of the frame, seen from a low frontal eye level. One narrow cold white spotlight from directly above draws a crisp pool of light around its base; faint haze makes the tall vertical beam barely visible above it, filling the upper part of the frame with dark empty space. The polished charcoal floor is clean and dark, with a very subtle reflection of the pedestal. Aluminum truss silhouettes barely visible high in the darkness. Quiet, anticipatory, gallery-like. 50mm lens, f/5.6, architectural photography. Palette: charcoal, graphite, matte white, neutral white light only.
Negative: no object on the pedestal, no text, no logos, no drawings or lines on the floor, no people, no orange, amber or warm light, no purple, no neon, no colored lighting, no lens flare.
```

---

## 3. Lista de control de archivos

Marca cada archivo conforme lo guardes. Son **19 archivos: 12 imágenes fijas y 7 animaciones** (las imágenes con «-A» son el primer fotograma de su animación).

```
flow/
├─ hero/
│  ├─ 01-A_plano_a_volumen_inicio_16x9.png   → 01_plano_a_volumen_16x9.mp4
│  ├─ 02-A_ensamble_inicio_16x9.png          → 02_ensamble_16x9.mp4
│  ├─ 03-A_luz_escenica_inicio_16x9.png      → 03_luz_escenica_16x9.mp4
│  ├─ 04-A_plano_a_volumen_inicio_9x16.png   → 04_plano_a_volumen_9x16.mp4
│  ├─ 05-A_ensamble_inicio_9x16.png          → 05_ensamble_9x16.mp4
│  └─ 06-A_luz_escenica_inicio_9x16.png      → 06_luz_escenica_9x16.mp4
├─ metodo/
│  ├─ 07_fase01_maqueta_estudio_3x4.png
│  └─ 08_fase02_union_ingenieria_3x4.png
├─ premios/
│  ├─ 09_sala_museo_16x9.png
│  └─ 10_sala_museo_9x16.png
└─ pedestal/
   ├─ 11-A_pedestal_16x9.png                 → 11_pedestal_respiro_16x9.mp4
   └─ 12_pedestal_9x16.png
```

Cuando estén todos, avísame y arranco el bucle autónomo (Fase 1) sin más pausas.
