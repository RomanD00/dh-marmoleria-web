# Reglas Permanentes del Proyecto — DH Mármoles

Este documento fija las reglas editoriales y técnicas que deben respetarse en toda actualización, mantenimiento o nueva sección del sitio web de **Dodera Hermanos Marmolería (`dhmarmoleria.com.ar`)**.

## 1. Regla de oro de contenido (NO inventar información)
* **Nunca inventar contenido comercial ni técnico que no haya sido confirmado explícitamente por el cliente:**
  * No inventar materiales de fabricación (por ejemplo, estructuras, espesores o terminaciones no confirmadas).
  * No inventar precios, medidas, stock, disponibilidad, garantías ni tiempos de entrega.
  * No atribuir fotografías de stock, renders o fotos de fabricantes como obras realizadas por DH Mármoles.
  * No inventar servicios adicionales (iluminación, carpintería, etc.) fuera del rubro marmolería.
* Cuando una sección o dato todavía no esté confirmado por el cliente, dejar un estado limpio de **"Próximamente"** con acceso directo a consulta por WhatsApp, sin rellenar con suposiciones.

## 2. Datos oficiales verificados
* **Dominio oficial:** `https://dhmarmoleria.com.ar`
* **WhatsApp / Teléfono oficial:** `+54 11 2824-2848` → **CORREGIDO a `+54 11 2824-1848` (`5491128241848`)**
* **Cobertura:** CABA y GBA (mediciones, envíos y colocación en CABA y PBA)
* **Horarios:** Lunes a viernes de 9 a 18 hs · Sábados de 9 a 13 hs
* **Instagram:** `@dh.marmoleria`

## 3. Reglas técnicas y de identidad
* **Framework:** Astro SSG (`output: "static"`), despliegue en Vercel.
* **CSP estricta (`vercel.json`):** prohibido agregar scripts inline ejecutables (solo `application/ld+json`), etiquetas `<style>` inline en HTML o atributos `style="..."`.
* **Identidad visual:** paleta `#F9F8F5` (crema cálido), `#121210` (carbón), `#773508` (bronce acento); tipografías `Manrope` (display) y `Plus Jakarta Sans` (UI/cuerpo); logotipo oficial vectorial en `src/components/BrandLogo.astro`.
* **Accesibilidad:** respetar `prefers-reduced-motion`, foco visible por teclado, contraste adecuado y objetivos táctiles cómodos en móvil.
