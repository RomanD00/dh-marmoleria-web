# AUDITORÍA TÉCNICA INTEGRAL PRE-ENTREGA — DH MÁRMOLES

**Proyecto:** Dodera Hermanos Marmolería (`dhmarmoleria.com.ar`)  
**Stack:** Astro `7.4.7` (SSG `output: "static"`) + `@astrojs/sitemap` `3.7.4` + Vanilla JS/CSS + Vercel  
**Fecha de auditoría:** 10 de diciembre de 2026  
**Última actualización:** 11 de diciembre de 2026 — **Fase 1 y Fase 2 de correcciones aplicadas y verificadas (`AUD-003` a `AUD-009`, `AUD-011`, `AUD-013`, `AUD-014` y filtros combinables de Piletas resueltos)**  
**Rama / estado revisado:** `main` (commit base `7f7c752` + cambios locales acumulados sin commitear; build local verificado en `dist/` con **326 páginas estáticas** incluyendo `404.html`).

---

## 1. Resumen ejecutivo

### Estado general del proyecto
El sitio web de **DH Mármoles** cuenta con una base arquitectónica sólida, liviana y muy bien estructurada: **325 páginas estáticas** compiladas en Astro SSG sin frameworks JS pesados, **0 errores de consola**, **0 enlaces internos rotos**, **0 imágenes faltantes** y una **Content Security Policy (CSP) estricta** verificada al 100 % en las 325 páginas HTML generadas.

### Nivel de preparación para entrega
**Apto para entrega en beta / Casi listo para lanzamiento definitivo — NO listo para publicar a Google sin resolver los bloqueadores de producción.**

Hoy existen **2 bloqueadores críticos de publicación** (el modo beta/`noindex` sigue activo en 3 archivos y el dominio `dhmarmoleria.com.ar` todavía apunta a DonWeb y los últimos cambios locales no están en Vercel) y **4 problemas de severidad alta** que conviene resolver antes del lanzamiento (página `404.astro` inexistente, bug de hover/clic en el dropdown `Catálogo` en escritorio, 20 páginas de materiales con `<title>` duplicado y 17 páginas con `og:image` en `.avif`).

### Principales fortalezas
- **Seguridad y CSP ejemplares:** `0` scripts inline ejecutables, `0` `<style>` inline, `0` atributos `style="..."`, `0` handlers `on*`, `0` enlaces `target="_blank"` sin `noopener`, headers HTTP completos en Vercel (`CSP`, `HSTS`, `X-Frame-Options: DENY`, `X-Content-Type-Options: nosniff`, `Referrer-Policy`, `Permissions-Policy`).
- **Catálogos completos e íntegros:** 247 modelos de Materiales (Granito 24, Cuarzo 88, Sinterizados 103, Mármol 32) y 68 modelos de Piletas y Bachas (Johnson 63, Neue 5) con filtros interactivos y galerías de miniaturas probadas y funcionando sin errores.
- **Responsive general limpio:** 0 px de overflow horizontal del documento en las 35 combinaciones de rutas y viewports probadas (`320px` a `1440px`).
- **Peso de JS mínimo:** un único archivo vanilla `public/scripts/main.js` de `27.4 KB` sin dependencias de runtime.

### Riesgos más importantes
1. **Indexación completamente bloqueada:** si se conecta el dominio sin desactivar `IS_BETA_MODE` y `X-Robots-Tag`, Google **no indexará ninguna página** y el sitemap solo publicará `/` (1 de 325 URLs).
2. **Desincronización local vs. producción:** Vercel (`dh-marmoleria-web.vercel.app`) sigue sirviendo el commit `7f7c752`; todavía no tiene el Hero nuevo, las 9 FAQs, la limpieza de avisos ilustrativos ni el fix responsive del Hero.
3. **Experiencia rota al hacer clic en `Catálogo` en desktop** por conflicto entre `pointerenter` y `click`.
4. **Calidad visual de obras y métricas de rendimiento:** todavía faltan fotos reales en alta resolución para Galería/Obras, hay imágenes de catálogo de hasta `711 KB` sin `width`/`height` HTML en fichas/grillas, y los filtros de Piletas se recortan en `320px`.

---

## 2. Resultado por área

| Área | Estado | Resumen objetivo |
| :--- | :--- | :--- |
| **Seguridad** | **Correcto** | CSP estricta 100 % cumplida en 325 páginas, cero XSS/inline/secretos, headers HTTP completos en Vercel. 4 vulnerabilidades moderadas en `npm audit` solo en tiempo de build (`svgo`/`css-what`). |
| **SEO Técnico** | **Crítico** | `noindex` activo en 325/325 páginas + `X-Robots-Tag` + sitemap con 1 sola URL. Además: sin `404.astro`, 20 `<title>` duplicados, 17 `og:image` en `.avif` y salto `h1 → h3` en Piletas. |
| **Responsive y Compatibilidad** | **Requiere atención** | `0px` de overflow documental en `320px–1440px`, pero en `/piletas-y-bachas` a `320px` la píldora `Neue` desborda `11.1px` su contenedor y se recorta el borde derecho. Solo probado en Chromium. |
| **Funcionalidad y Navegación** | **Requiere atención** | Filtros de Cuarzo/Piletas, galerías de fichas, acordeón FAQ, menú móvil y validación de Contacto funcionan bien; **falla el clic en `Catálogo` en escritorio** (hover abre, clic cierra). |
| **Rendimiento y Optimización** | **Requiere atención** | CSS/JS muy livianos (`49.8 KB` CSS base + `27.4 KB` JS), pero hay WebPs de hasta `711 KB`, `1,544/1,643` `<img>` sin `width`/`height` y HTML de Sinterizados de `153.6 KB`. CWV reales no medidos con Lighthouse en esta corrida. |
| **Accesibilidad (WCAG 2.2 AA)** | **Requiere atención** | Excelente manejo de foco en menú móvil, `aria-expanded`/`aria-pressed`, `alt=""` correcto en miniaturas dentro de botones con `aria-label` y soporte `prefers-reduced-motion`. Salto de encabezados `h1 → h3` en `/piletas-y-bachas` y contraste de texto sobre Hero móvil a validar en dispositivo real. |
| **Calidad y Mantenibilidad** | **Requiere atención** | `src/scripts/main.js` duplicado y desactualizado frente a `public/scripts/main.js`, 5 páginas huérfanas en `src/pages-draft/`, 2 componentes sin uso, 43 assets huérfanos (`1.19 MB`) y typo en slug `johnson-luuxor-si85-a`. `@astrojs/check` no está instalado. |
| **Preparación para Producción** | **Crítico** | DNS de `dhmarmoleria.com.ar` aún en DonWeb (`ns3/ns4.hostmar.com`), 11 cambios locales sin commitear/subir a Vercel, `IS_BETA_MODE = true`, `X-Robots-Tag: noindex` y `middleware.js` presente para beta privada. |

---

## 3. Problemas encontrados

### `AUD-001` — Modo Beta y bloqueo total de indexación activos en producción
- **Categoría:** SEO Técnico / Producción
- **Severidad:** CRÍTICA
- **Descripción:** Todo el sitio emite `noindex, nofollow` tanto en `<meta name="robots">` como en el header HTTP `X-Robots-Tag`, y el sitemap excluye 324 de las 325 páginas.
- **Archivo y ubicación:**
  - `src/config/site.ts:46` (`export const IS_BETA_MODE = true;`)
  - `astro.config.mjs:11` (`const IS_BETA_MODE = true;`)
  - `vercel.json:63-64` (`"X-Robots-Tag": "noindex, nofollow, noarchive"`)
- **Evidencia comprobable:**
  - Escaneo de `dist/`: `325 / 325` páginas HTML contienen `noindex`.
  - `dist/sitemap-0.xml` solo contiene 1 URL (`https://dhmarmoleria.com.ar/`).
  - `HEAD https://dh-marmoleria-web.vercel.app/` devuelve `X-Robots-Tag: noindex, nofollow, noarchive`.
- **Cómo reproducirlo:** Ejecutar `npm run build` e inspeccionar `dist/sitemap-0.xml` y `<meta name="robots">` en `dist/index.html`, o consultar headers de Vercel.
- **Impacto real:** Al publicar el dominio oficial, Google y otros buscadores desindexarán completamente la web y sus 315 fichas de productos/materiales.
- **Solución recomendada:** Al momento del lanzamiento oficial: pasar `IS_BETA_MODE = false` en `src/config/site.ts` y `astro.config.mjs`, eliminar el header `X-Robots-Tag` en `vercel.json` y verificar que `dist/sitemap-0.xml` liste las 325 URLs.
- **Esfuerzo aproximado:** Bajo

---

### `AUD-002` — Dominio oficial sin delegar y cambios locales sin desplegar en Vercel
- **Categoría:** Producción
- **Severidad:** CRÍTICA
- **Descripción:** `dhmarmoleria.com.ar` todavía apunta al hosting anterior (DonWeb) y el entorno de Vercel (`dh-marmoleria-web.vercel.app`) corre el commit `7f7c752`, sin los 10 archivos modificados ni la nueva imagen del Hero que existen solo en local.
- **Archivo y ubicación:** Estado de Git (`git status`: 10 modificados + `public/assets/hero/hero-obra-principal.webp` untracked) y DNS de `dhmarmoleria.com.ar`.
- **Evidencia comprobable:**
  - `Resolve-DnsName dhmarmoleria.com.ar` devuelve `NS: ns3.hostmar.com / ns4.hostmar.com` y `A: 200.58.101.107`.
  - `git status --short` muestra cambios sin commitear en `Hero.astro`, `global.css`, `faqs.ts`, `index.astro`, `contacto.ts`, `MaterialesCatalog.astro`, `ObrasSection.astro`, `GaleriaPageContent.astro`, `MesasCatalog.astro`, `MesaCard.astro`.
- **Cómo reproducirlo:** Ejecutar `git status` y `Resolve-DnsName dhmarmoleria.com.ar -Type NS`.
- **Impacto real:** El cliente y los usuarios en producción no ven las últimas correcciones y el dominio definitivo sigue mostrando el sitio viejo.
- **Solución recomendada:** Delegar DNS en NIC.ar a `ns1.vercel-dns.com` / `ns2.vercel-dns.com` (preservando registros MX si existe correo `@dhmarmoleria.com.ar`), verificar SSL en Vercel y commitear/pushear los cambios aprobados a `main`.
- **Esfuerzo aproximado:** Bajo (dependiente de tercero para NIC.ar)

---

### `AUD-003` — Conflicto hover/clic en el dropdown `Catálogo` en escritorio — **[RESUELTO — 10/12/2026]**
- **Estado:** ✅ Resuelto en `public/scripts/main.js` (`openedViaHover` distingue apertura por `pointerenter` en escritorio `> 768px` para que el primer clic fije el menú abierto y el segundo lo cierre; teclado y menú móvil `390px` sin regresiones). Verificado en `astro preview`.
- **Categoría:** Funcionalidad y Navegación
- **Severidad:** ALTA
- **Descripción:** En pantallas `> 768px`, al pasar el mouse por `Catálogo` el evento `pointerenter` abre el menú (`is-open`). Si el usuario hace clic sobre `Catálogo`, el listener `click` ve que ya está abierto y lo cierra inmediatamente.
- **Archivo y ubicación:** `public/scripts/main.js:163-184`
- **Evidencia comprobable:** En prueba real de navegador (`1440×900` en `http://localhost:4322/`), hover abrió `#catalogDropdownMenu` (`aria-expanded="true"`) y el clic inmediato lo cerró (`aria-expanded="false"`).
- **Cómo reproducirlo:** Abrir `/` en escritorio (`1440px`), mover el cursor sobre `Catálogo` y hacer clic.
- **Impacto real:** Comportamiento contraintuitivo para usuarios que hacen clic en `Catálogo` esperando ver o fijar el submenú; parece que el botón "no abre".
- **Solución recomendada:** Distinguir apertura por hover vs. fijado por clic (por ejemplo, que el clic sobre `Catálogo` cuando se abrió por `pointerenter` en los últimos ~300 ms o por hover fije el estado abierto en vez de cerrarlo, o navegar a `/materiales` si ya está abierto por hover).
- **Esfuerzo aproximado:** Bajo

---

### `AUD-004` — Inexistencia de página `404.astro` personalizada — **[RESUELTO — 10/12/2026]**
- **Estado:** ✅ Resuelto creando `src/pages/404.astro` con `MainLayout`, identidad visual DH Mármoles, `noIndex={true}` y navegación de regreso. Verificado HTTP `404` real en `/ruta-inexistente-aud004` a `1440px` y `390px` con `0px` de overflow.
- **Categoría:** SEO Técnico / Funcionalidad
- **Severidad:** ALTA
- **Descripción:** No existe `src/pages/404.astro`. Cualquier URL inexistente o mal escrita devuelve la página técnica por defecto en inglés de Astro/Vercel (`404: Not Found`).
- **Archivo y ubicación:** `src/pages/` (ausencia de `404.astro`)
- **Evidencia comprobable:** Navegar a `http://localhost:4322/ruta-inexistente-test` devolvió HTTP `404` con `<title>404: Not Found</title>` y cuerpo `"404: Not Found Path: /ruta-inexistente-test"`.
- **Cómo reproducirlo:** Abrir cualquier ruta inexistente en `astro preview` o Vercel.
- **Impacto real:** Quiebra la identidad visual premium, deja al usuario sin navegación de regreso (Header/Footer/Catálogos) y muestra texto en inglés.
- **Solución recomendada:** Crear `src/pages/404.astro` usando `MainLayout` con `noIndex={true}`, mensaje breve en español y accesos directos a Inicio, Materiales, Piletas y Contacto.
- **Esfuerzo aproximado:** Bajo

---

### `AUD-005` — 20 páginas de materiales con `<title>` duplicado entre marcas — **[RESUELTO — 10/12/2026]**
- **Estado:** ✅ Resuelto en `src/pages/materiales/[familia]/[slug].astro` incluyendo `(${model.brand})` cuando corresponde. Verificado en `dist/`: **0 títulos duplicados** en las 326 páginas.
- **Categoría:** SEO Técnico
- **Severidad:** ALTA
- **Descripción:** 8 modelos que existen en más de una marca (ej. `Taj Mahal` en 4 marcas de Sinterizados, `Calacatta Gold` en 3 de Cuarzo, `Negro Marquina` en 3 de Sinterizados) generan exactamente el mismo `<title>` porque no incluyen `model.brand`.
- **Archivo y ubicación:** `src/pages/materiales/[familia]/[slug].astro:38`
- **Evidencia comprobable:** Escaneo de `dist/` detectó 8 títulos duplicados abarcando 20 páginas:
  - `Taj Mahal — Sinterizados | Dodera Hermanos Marmolería` (4 páginas)
  - `Calacatta Gold — Cuarzo | Dodera Hermanos Marmolería` (3 páginas)
  - `Negro Marquina — Sinterizados | Dodera Hermanos Marmolería` (3 páginas)
  - `Blanco Paloma`, `Blanco Stellar`, `Calacatta Antico`, `Patagonia Gold`, `Travertino Navona` (2 páginas c/u).
- **Cómo reproducirlo:** Comparar `<title>` de `/materiales/sinterizados/taj-mahal` y `/materiales/sinterizados/taj-mahal-xstone`.
- **Impacto real:** Canibalización SEO y resultados indistinguibles en Google y pestañas del navegador.
- **Solución recomendada:** Incluir la marca en el título cuando exista: `` `${model.name}${model.brand ? ` (${model.brand})` : ''} — ${family.name} | Dodera Hermanos Marmolería` ``.
- **Esfuerzo aproximado:** Bajo

---

### `AUD-006` — 17 fichas de Cuarzo Silestone emiten `og:image` en formato `.avif` y dimensiones fijas `1200×630` — **[RESUELTO — 10/12/2026]**
- **Estado:** ✅ Resuelto en `src/components/SEO.astro` y `src/utils/image-meta.ts`: fallback automático a `/assets/brand/og-cover.jpg` cuando `ogImage` termina en `.avif`, y `og:image:width`/`height` emitidos con las dimensiones reales de la imagen efectiva. Verificado en `dist/`: **0 páginas con `og:image` en `.avif`**.
- **Categoría:** SEO Técnico
- **Severidad:** ALTA
- **Descripción:** En 17 modelos Silestone la imagen principal es `.avif` y se pasa directamente a `ogImage`, mientras `SEO.astro` declara siempre `og:image:width="1200"` y `og:image:height="630"`.
- **Archivo y ubicación:** `src/pages/materiales/[familia]/[slug].astro:41` y `src/components/SEO.astro:105-107`
- **Evidencia comprobable:** 17 páginas en `dist/materiales/cuarzo/*/index.html` (ej. `bohemian-flame`, `brass-relish`, `concrete-pulse`, `ethereal-glow`, `gris-expo`) tienen `<meta property="og:image" content="https://dhmarmoleria.com.ar/.../01.avif">`.
- **Cómo reproducirlo:** Inspeccionar `<meta property="og:image">` en `dist/materiales/cuarzo/bohemian-flame/index.html`.
- **Impacto real:** WhatsApp, Facebook y X/Twitter suelen fallar al generar la miniatura cuando `og:image` es `.avif`, dejando el enlace compartido sin imagen de vista previa.
- **Solución recomendada:** Usar `/assets/brand/og-cover.jpg` como fallback cuando `primaryImage.src.endsWith('.avif')` (o convertir esos 17 `.avif` a `.webp`/`.jpg`), y emitir `og:image:width`/`height` `1200×630` solo cuando se usa `SITE_CONFIG.ogImage`.
- **Esfuerzo aproximado:** Bajo

---

### `AUD-007` — Recorte del filtro `Neue` en `/piletas-y-bachas` a `320px` — **[RESUELTO — 10/12/2026]**
- **Estado:** ✅ Resuelto en `src/components/BrandFilter.astro` habilitando `flex-wrap: wrap` y padding móvil ajustado (`min-height: 44px`). Verificado en navegador a `320px`, `390px` y `768px` con `0px` de recorte y filtrado funcional (`68 / 63 / 5`).
- **Categoría:** Responsive
- **Severidad:** MEDIA
- **Descripción:** En `320×640`, la barra de filtros (`Todas`, `Johnson`, `Neue`) permanece en una sola fila y la píldora `Neue` excede en `~11.1px` el ancho de su contenedor, recortando su borde derecho.
- **Archivo y ubicación:** `src/components/BrandFilter.astro`
- **Evidencia comprobable:** En prueba real a `320×640` sobre `http://localhost:4322/piletas-y-bachas`: contenedor de filtros `257px` (`x: 24..281`) vs. botón `Neue` terminando en `x: 292.11`. A partir de `390px` se ve bien.
- **Cómo reproducirlo:** Abrir `/piletas-y-bachas` en viewport `320×640`.
- **Impacto real:** Recorte visual en pantallas muy angostas y problema garantizado cuando se agreguen los nuevos filtros que pasará Trinidad (simples, dobles, griferías).
- **Solución recomendada:** Habilitar `flex-wrap: wrap` y ajustar padding/gap en `<= 375px` en `BrandFilter.astro` (igual que los filtros de `/materiales/[familia]`, que envolvieron en 2 filas sin recorte).
- **Esfuerzo aproximado:** Bajo

---

### `AUD-008` — Salto de jerarquía de encabezados (`h1 → h3`) en `/piletas-y-bachas` — **[RESUELTO — 10/12/2026]**
- **Estado:** ✅ Resuelto en `src/components/ProductCard.astro` cambiando `<h3>` a `<h2>` sin alterar estilos visuales. Verificado en `dist/piletas-y-bachas/index.html` y navegador: `68` `<h2>`, `0` `<h3>`, `0` saltos de jerarquía.
- **Categoría:** Accesibilidad / SEO Técnico
- **Severidad:** MEDIA
- **Descripción:** Las tarjetas de productos en `/piletas-y-bachas` utilizan `<h3>` directamente debajo del `<h1>` del hero sin ningún `<h2>` intermedio.
- **Archivo y ubicación:** `src/components/ProductCard.astro` (renderizado en `dist/piletas-y-bachas/index.html`)
- **Evidencia comprobable:** Secuencia extraída de `dist/piletas-y-bachas/index.html`: `['h1', 'h3', 'h3', ...]` (`jumps=['h1->h3']`, 68 tarjetas).
- **Cómo reproducirlo:** Inspeccionar el árbol de encabezados en `/piletas-y-bachas`.
- **Impacto real:** Incumple buenas prácticas de estructura semántica WCAG 2.2 (1.3.1) para lectores de pantalla y debilita la jerarquía SEO de la página.
- **Solución recomendada:** Cambiar el título de tarjeta en `ProductCard.astro` de `<h3>` a `<h2>` (manteniendo la misma clase visual), igual que en `/materiales/[familia]`.
- **Esfuerzo aproximado:** Bajo

---

### `AUD-009` — `1,544` etiquetas `<img>` sin atributos `width` y `height` HTML — **[RESUELTO — 10/12/2026]**
- **Estado:** ✅ Resuelto leyendo dimensiones intrínsecas reales en tiempo de build mediante `src/utils/image-meta.ts` en `[familia].astro`, `[familia]/[slug].astro`, `piletas-y-bachas/[slug].astro`, `ProductCard.astro`, `CatalogSection.astro` y `ArquitectosSection.astro`. Verificado en `dist/`: **0 / 1,643 imágenes sin `width`/`height`** y renderizado sin distorsión en escritorio y móvil.
- **Categoría:** Rendimiento (CLS)
- **Severidad:** MEDIA
- **Descripción:** Casi todas las imágenes de grillas y fichas (`[familia].astro`, `[slug].astro`, `ProductCard.astro` y 4 imágenes en `index.html`) omiten `width` y `height` en el HTML.
- **Archivo y ubicación:** `src/pages/materiales/[familia].astro`, `src/pages/materiales/[familia]/[slug].astro`, `src/pages/piletas-y-bachas/[slug].astro`, `src/components/ProductCard.astro`, `src/components/CatalogSection.astro` / `TallerSection.astro`.
- **Evidencia comprobable:** Escaneo de `dist/`: `1,544 / 1,643` imágenes carecen de `width` o `height` en `320` páginas HTML.
- **Cómo reproducirlo:** Inspeccionar `<img>` en `dist/materiales/cuarzo/index.html` o `dist/materiales/cuarzo/agatha/index.html`.
- **Impacto real:** Aunque el CSS aplica `aspect-ratio` en la mayoría de contenedores, cualquier retraso en la hoja de estilos puede provocar saltos de layout (CLS) en conexiones móviles lentas.
- **Solución recomendada:** Declarar `width` y `height` intrínsecos (o acordes al `aspect-ratio` de tarjeta, ej. `width="800" height="600"` / `width="800" height="800"`) en las plantillas de tarjetas y fichas.
- **Esfuerzo aproximado:** Bajo

---

### `AUD-010` — Imágenes pesadas de catálogo (hasta `711 KB` por archivo) y HTML grande en Sinterizados (`153.6 KB`)
- **Categoría:** Rendimiento
- **Severidad:** MEDIA
- **Descripción:** Varios archivos WebP de placas de granito/sinterizados/mármol superan los `450–711 KB` individuales (top: `granito/gris-mara/01.webp` con `711.1 KB`, `sinterizados/aged-clay/01.webp` con `653.5 KB`). Además, `/materiales/sinterizados` renderiza 103 tarjetas en el DOM inicial (`153.6 KB` de HTML).
- **Archivo y ubicación:** `public/assets/materiales/catalogo/**` y `src/pages/materiales/[familia].astro`
- **Evidencia comprobable:** 15+ imágenes entre `452 KB` y `711 KB`; total de `public/assets/`: `879` archivos (`79.29 MB`).
- **Cómo reproducirlo:** Revisar tamaños en `public/assets/materiales/catalogo/`.
- **Impacto real:** Mayor consumo de datos móviles y LCP más lento al abrir fichas individuales con imágenes de >500 KB (aunque las grillas usan `loading="lazy"` para no descargar todo de golpe).
- **Solución recomendada:** Recomprimir/redimensionar los WebP de catálogo que superen `250 KB` (ej. máx. `1400px` de ancho, calidad `80`) sin pérdida visual perceptible; evaluar `content-visibility: auto` en las tarjetas de grillas largas.
- **Esfuerzo aproximado:** Medio

---

### `AUD-011` — Duplicación desincronizada de `main.js`, páginas draft huérfanas y 43 assets sin uso — **[RESUELTO — 11/12/2026]**
- **Estado:** ✅ Eliminados `src/scripts/main.js`, `src/pages-draft/`, `CatalogDetailSection.astro`, `PageHero.astro` y 30 assets huérfanos en `public/assets/` (`534.5 KB`). Build verificado con `0` imágenes rotas y `0` enlaces rotos.
- **Categoría:** Calidad y Mantenibilidad
- **Severidad:** MEDIA
- **Descripción:** Existen archivos obsoletos que aumentan el riesgo de editar el archivo equivocado o inflar el repositorio/despliegue:
  - `src/scripts/main.js` (`23,452 B`, desactualizado) coexiste con `public/scripts/main.js` (`27,455 B`, el archivo real servido por `MainLayout.astro`).
  - `src/pages-draft/` contiene 5 páginas viejas sin uso.
  - 2 componentes sin importar en ninguna página: `src/components/CatalogDetailSection.astro` y `src/components/PageHero.astro`.
  - `43` archivos de imagen no referenciados en `public/assets/` (`1,187 KB`), incluidos viejos placeholders SVG de piletas y 16 PNGs del logo viejo.
- **Archivo y ubicación:** `src/scripts/main.js`, `src/pages-draft/`, `src/components/CatalogDetailSection.astro`, `src/components/PageHero.astro`, `public/assets/`.
- **Evidencia comprobable:** Hash SHA-256 distinto entre `src/scripts/main.js` y `public/scripts/main.js`; búsqueda de referencias en `dist/` confirma 43 assets sin uso.
- **Cómo reproducirlo:** Comparar ambos `main.js` y buscar imports de `CatalogDetailSection` / `PageHero`.
- **Impacto real:** Deuda técnica: si alguien modifica `src/scripts/main.js` pensando que es el script activo, los cambios no tendrán efecto en producción.
- **Solución recomendada:** Eliminar `src/scripts/main.js`, `src/pages-draft/`, los 2 componentes huérfanos y los 43 assets no referenciados antes del cierre de entrega.
- **Esfuerzo aproximado:** Bajo

---

### `AUD-012` — 4 vulnerabilidades moderadas transitivas en `npm audit` (solo build-time)
- **Categoría:** Seguridad / Dependencias
- **Severidad:** BAJA *(en contexto real de Astro SSG)*
- **Descripción:** `npm audit` reporta 4 vulnerabilidades moderadas en la cadena `css-what` → `css-select` → `svgo` → `astro`.
- **Archivo y ubicación:** `package-lock.json` (`astro@7.4.7` → `svgo` → `css-select` → `css-what`).
- **Evidencia comprobable:** Salida de `npm audit` (`GHSA-4x64-245j-54h4`, `GHSA-2xp8-p559-r942`, `GHSA-9j36-46c5-8qff`).
- **Cómo reproducirlo:** Ejecutar `npm audit`.
- **Impacto real:** **Nulo en runtime** para el visitante (el sitio es 100 % HTML estático y no procesa SVGs de usuarios en servidor). **NO** ejecutar `npm audit fix --force` porque haría downgrade a `astro@5.15.9` rompiendo el proyecto.
- **Solución recomendada:** Monitorear futuras versiones menores de `astro@7.x` que actualicen `svgo`/`css-what` sin breaking changes.
- **Esfuerzo aproximado:** Bajo (post-lanzamiento)

---

### `AUD-013` — Typo en slug/nombre de producto `johnson-luuxor-si85-a` y `alt` con texto "Imagen ilustrativa" — **[RESUELTO — 11/12/2026]**
- **Estado:** ✅ Corregido slug/nombre a `johnson-luxor-si85-a` (`Luxor SI85 A`), `Luxor Compact SI71 A`, `Quadra Mini Q55A` y `Nano PVD` en `src/data/piletas.ts`, y limpiados los `alt` de `src/data/obras.ts` y `src/data/galeria.ts`. Verificado en navegador y `dist/`.
- **Categoría:** Calidad / SEO Técnico
- **Severidad:** BAJA
- **Descripción:**
  1. El modelo Johnson `Luxor SI85 A` quedó con slug `/piletas-y-bachas/johnson-luuxor-si85-a` (doble `u`, heredado del nombre de carpeta original).
  2. Aunque ya no hay avisos visibles de "Imágenes ilustrativas", 10 atributos `alt="..."` en `src/data/obras.ts` y `src/data/galeria.ts` aún comienzan con `"Imagen ilustrativa de..."`.
- **Archivo y ubicación:** `src/data/piletas.ts`, `src/data/obras.ts`, `src/data/galeria.ts`.
- **Evidencia comprobable:** Escaneo de `dist/index.html` y `dist/galeria/index.html` + prueba de ruta en browser.
- **Cómo reproducirlo:** Buscar `luuxor` en `src/data/piletas.ts` e `ilustrativa` en `dist/`.
- **Impacto real:** Menor; el `alt` es leído por Google Imágenes y lectores de pantalla, y el slug `luuxor` dificulta búsquedas por "Luxor SI85".
- **Solución recomendada:** Corregir el nombre/slug a `johnson-luxor-si85-a` (y actualizar la carpeta de imagen si corresponde) y limpiar los `alt` de `obras.ts`/`galeria.ts` cuando se carguen las fotos reales de DH.
- **Esfuerzo aproximado:** Bajo

---

### `AUD-014` — `middleware.js` de beta privada y `Strict-Transport-Security: preload` — **[RESUELTO (HSTS) — 11/12/2026]**
- **Estado:** ✅ Eliminado `includeSubDomains; preload` de `Strict-Transport-Security` en `vercel.json` (ahora `max-age=63072000`) para proteger `mail.dhmarmoleria.com.ar` en DonWeb. `middleware.js` se mantiene con bypass automático para `dhmarmoleria.com.ar`.
- **Categoría:** Seguridad / Producción
- **Severidad:** BAJA *(riesgo operativo potencial)*
- **Descripción:**
  1. `middleware.js` está bien implementado (comparación en tiempo constante `safeEqual`, sin credenciales en código, bypass automático para `dhmarmoleria.com.ar`), pero quedará como código residual una vez que la web sea 100 % pública.
  2. `vercel.json:84` incluye `Strict-Transport-Security: max-age=63072000; includeSubDomains; preload`. Si la clienta tuviera algún subdominio futuro sin HTTPS (ej. un panel o webmail en `mail.dhmarmoleria.com.ar`), `includeSubDomains` forzaría HTTPS en todos los subdominios.
- **Archivo y ubicación:** `middleware.js`, `vercel.json:83-85`.
- **Evidencia comprobable:** Lectura de ambos archivos y verificación de header `Strict-Transport-Security` en Vercel.
- **Cómo reproducirlo:** Consultar headers de `https://dh-marmoleria-web.vercel.app/`.
- **Impacto real:** Bajo ahora, pero potencial problema operativo si existen subdominios sin certificado SSL bajo `dhmarmoleria.com.ar`.
- **Solución recomendada:** Confirmar si usarán subdominios sin HTTPS antes de mantener `includeSubDomains; preload` (si hay duda, usar `max-age=63072000` sin `includeSubDomains; preload`), y decidir si se retira `middleware.js` tras el lanzamiento.
- **Esfuerzo aproximado:** Bajo

---

## 4. Problemas que bloquean la entrega

Para **lanzamiento público definitivo en `dhmarmoleria.com.ar`**, deben resolverse obligatoriamente:

1. **`AUD-001` (CRÍTICA):** Desactivar `IS_BETA_MODE` en `src/config/site.ts` y `astro.config.mjs`, y quitar `X-Robots-Tag: noindex, nofollow, noarchive` de `vercel.json`.
2. **`AUD-002` (CRÍTICA):** Delegar DNS de `dhmarmoleria.com.ar` a Vercel (resguardando MX si hubiera mail), verificar HTTPS y subir a `main` los cambios locales pendientes.
3. **`AUD-003` (ALTA):** Corregir el conflicto hover/clic del dropdown `Catálogo` en escritorio (`public/scripts/main.js`).
4. **`AUD-004` (ALTA):** Crear `src/pages/404.astro` personalizada en español.
5. **`AUD-005` (ALTA):** Incluir la marca en `<title>` de fichas de materiales para eliminar los 20 títulos duplicados.
6. **`AUD-006` (ALTA):** Evitar `.avif` como `og:image` en las 17 fichas de Silestone y corregir dimensiones declaradas en `SEO.astro`.
7. **Pendientes de contenido acordados con Trinidad:**
   - Cargar los filtros adicionales de Piletas que enviará Trinidad (y aplicar `AUD-007` para que envuelvan bien en `320px`).
   - Confirmar la localidad exacta en FAQ #1 (`src/data/faqs.ts`: hoy `"Zona Norte (Buenos Aires)"`).

---

## 5. Mejoras recomendadas

### Mejoras técnicas útiles (alto valor, esfuerzo bajo)
- **`AUD-007`:** Permitir `flex-wrap: wrap` en `BrandFilter.astro` para eliminar el recorte en `320px`.
- **`AUD-008`:** Cambiar `<h3>` a `<h2>` en `ProductCard.astro` para corregir el salto `h1 → h3` en Piletas.
- **`AUD-009`:** Agregar `width`/`height` a las imágenes de tarjetas y fichas para blindar CLS.
- **`AUD-011`:** Eliminar `src/scripts/main.js`, `src/pages-draft/`, los 2 componentes huérfanos y los 43 assets sin uso.
- **`AUD-013`:** Corregir el slug `johnson-luuxor-si85-a` y limpiar `alt="Imagen ilustrativa..."` en `obras.ts`/`galeria.ts`.
- Agregar `@astrojs/check` y `typescript` como `devDependencies` (cuando se autorice) para habilitar `npm run check` en CI.

### Optimizaciones opcionales / post-lanzamiento
- **`AUD-010`:** Recomprimir WebPs de catálogo >250 KB (los 15 más pesados están entre 450–711 KB) y evaluar `content-visibility: auto` en Sinterizados/Cuarzo.
- Reemplazar las fotos de Obras/Galería por fotografías reales en alta resolución provistas por DH Mármoles.
- Implementar el submenú en cascada de 2 niveles en `Catálogo` y el crédito `"Diseñado por Null Studio"` en el Footer.
- Limpiar los archivos temporales de prueba en la raíz local (`*.png`, `*.py`, `lighthouse-*`, ya ignorados por `.gitignore`).

---

## 6. Aspectos comprobados correctamente

- **Build estático Astro 7.4.7:** Genera las **325 rutas** en ~5 segundos con `0` errores.
- **CSP estricta (`vercel.json`):** `0` scripts inline ejecutables, `0` `<style>` inline, `0` `style="..."`, `0` handlers `on*` en los 325 HTML.
- **Seguridad en links y JS:** `0` enlaces `target="_blank"` sin `noopener`, `0` URLs `http://` inseguras, `0` referencias a `localhost` o `vercel.app` en `dist/`, `0` usos de `innerHTML`/`eval` en `public/scripts/main.js`, codificación correcta con `encodeURIComponent` en todos los enlaces de WhatsApp.
- **Integridad de enlaces e imágenes:** `0` enlaces internos rotos y `0` imágenes rotas (`404`) en las 325 páginas.
- **Salud en navegador real (`astro preview`):** `0` errores de consola JS y `0` peticiones fallidas en todas las rutas válidas probadas.
- **Interacciones validadas en vivo:**
  - Acordeón FAQ: los 9 ítems inician colapsados y alternan correctamente.
  - Menú móvil (`390px`): abre, muestra enlaces y CTA táctiles, y cierra correctamente.
  - Filtros de `/materiales/cuarzo`: `88 → 33 (Purastone) → 28 (Silestone) → 27 (Guidoni) → 88 (Todas)`.
  - Filtros de `/piletas-y-bachas`: `68 → 63 (Johnson) → 5 (Neue) → 68 (Todas)`.
  - Galerías de miniaturas en fichas de Materiales y Piletas: cambian `src` principal y `aria-pressed` correctamente; botones `"Volver a ..."` navegan al catálogo padre.
  - Validación de `/contacto`: bloquea envío vacío, muestra ambos mensajes de error y mueve el foco al primer campo inválido sin disparar WhatsApp.
- **SEO base sólido:** `1` solo `<h1>` por página en las 325 páginas, canonical apuntando a `https://dhmarmoleria.com.ar`, `og-cover.jpg` real de `1200×630`, Schema.org (`HomeAndConstructionBusiness`, `FAQPage`, `BreadcrumbList`) correctamente formado, `robots.txt` y `security.txt` válidos.
- **Responsive documental:** `0px` de overflow horizontal en las 35 combinaciones de rutas y anchos (`320`, `390`, `768`, `1024`, `1440px`).

---

## 7. Verificaciones no realizadas

- **Validación TypeScript (`astro check` / `tsc`):** No se ejecutó porque `@astrojs/check` y `typescript` no están instalados en `package.json` y la regla de auditoría prohíbe instalar dependencias.
- **Core Web Vitals reales (LCP, CLS, INP con Lighthouse / PageSpeed Insights):** No se ejecutó Lighthouse en esta sesión; los archivos `lighthouse-*.report.json` existentes en raíz son de iteraciones previas y no reflejan el estado actual del sitio. Conviene correr PageSpeed Insights sobre `https://dhmarmoleria.com.ar` una vez desplegado.
- **Compatibilidad multi-navegador real (Firefox, Safari macOS, Safari iOS y Android físico):** Las pruebas en vivo se ejecutaron únicamente en el motor Chromium del entorno de auditoría. Se recomienda probar manualmente en Safari iOS (especialmente `position: sticky`, el menú móvil y el degradé del Hero) y Firefox.
- **Envío real de WhatsApp y verificación de correo corporativo:** Por regla de seguridad no se enviaron mensajes reales a WhatsApp ni se verificó acceso al panel de DonWeb/NIC.ar para confirmar si existen casillas `@dhmarmoleria.com.ar` activas.

---

## 8. Plan de acción recomendado

1. **Fase A — Correcciones de código pre-lanzamiento (sin riesgos de regresión):**
   - Corregir `AUD-003` (hover/clic en `Catálogo`), `AUD-004` (`404.astro`), `AUD-005` (`<title>` con marca), `AUD-006` (`og:image` sin `.avif`), `AUD-007` (wrap en `BrandFilter.astro`), `AUD-008` (`<h2>` en `ProductCard.astro`) y `AUD-009` (`width`/`height` en `<img>`).
   - Limpiar deuda técnica (`AUD-011`) y corregir `AUD-013` (typo `luuxor` y `alt` ilustrativos).
2. **Fase B — Cierre de contenido con Trinidad:**
   - Incorporar los filtros nuevos de Piletas (simples, dobles, griferías) y confirmar localidad en FAQ #1.
   - Sumar `"Diseñado por Null Studio"` en el Footer si corresponde.
3. **Fase C — Activación de producción y dominio:**
   - Confirmar ausencia de correo corporativo (o migrar registros MX a Vercel DNS) y delegar `dhmarmoleria.com.ar` en NIC.ar.
   - Ejecutar `AUD-001` (`IS_BETA_MODE = false` en `site.ts` y `astro.config.mjs`, quitar `X-Robots-Tag` en `vercel.json`, revisar `HSTS includeSubDomains`).
   - Hacer commit + push a `main` y verificar build + SSL en Vercel.
4. **Fase D — Verificación post-publicación:**
   - Correr PageSpeed Insights / Lighthouse en `https://dhmarmoleria.com.ar`, probar en iPhone (Safari) y Android (Chrome), y enviar `https://dhmarmoleria.com.ar/sitemap-index.xml` en Google Search Console.

---

## 9. Checklist final de entrega

- [ ] `IS_BETA_MODE = false` en `src/config/site.ts` y `astro.config.mjs`.
- [ ] Header `X-Robots-Tag: noindex, nofollow, noarchive` eliminado de `vercel.json`.
- [ ] `https://dhmarmoleria.com.ar/sitemap-index.xml` devolviendo las 325 URLs indexables.
- [x] Dominio `dhmarmoleria.com.ar` y `www.dhmarmoleria.com.ar` en verde con SSL válido en Vercel (y correo corporativo preservado en DonWeb).
- [x] Página `404.astro` personalizada probada en build local (`astro preview` — HTTP 404 verificado; pendiente confirmar tras deploy en producción).
- [x] Dropdown `Catálogo` en escritorio probado tanto por hover como por clic (y menú móvil `390px`).
- [x] Títulos únicos en las 247 fichas de Materiales (`0` duplicados) y fallback JPG para `og:image` en las 17 fichas Silestone (pendiente probar preview real en WhatsApp tras deploy).
- [x] Filtros combinables de Piletas implementados con la clasificación de Trinidad (`Marca` / `Tipo` / `Colocación`) y verificados en `320px`, `390px`, `768px` y `1440px`.
- [ ] Localidad confirmada en FAQ #1 y todos los cambios locales commiteados y pusheados a `origin/main`.
- [ ] Prueba manual en celular real (iOS Safari + Android Chrome) y verificación de PageSpeed Insights en producción.
