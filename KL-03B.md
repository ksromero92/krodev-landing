# KL-03B · Preparación de Landing 2.0

La ruta local de revisión es http://127.0.0.1:5197/?preview=landing-v2 con `npm run dev -- --host 127.0.0.1 --port 5197 --strictPort`. La raíz sigue mostrando App. El build normal excluye la vista previa.

## Activación tras aprobación

En `src/main.tsx`, sustituir la importación de App por `import Page from "./pages/LandingPreview";` y eliminar la declaración completa de `const Page` con la condición DEV. Conservar index.css, StrictMode y el render de Page. El archivo App.tsx puede permanecer en el repositorio. Para volver a la selección actual, restaurar la importación de App y el selector condicional del bloque KL-03B.

## Revisión editorial y técnica antes de publicar

- En index.html, apuntar el favicon a /src/assets/krodev-icon.png para que Vite lo procese. Mantener una sola referencia. El original de 1024 px sigue en public.
- Alinear title, description, Open Graph y JSON-LD con la oferta de ingeniería, apps, IA, automatización y datos. Usar el mismo título español que en React o ajustar ambos. Propuesta de descripción «Krodev desarrolla software a medida, aplicaciones móviles y sistemas inteligentes. Conoce EnFoco, AviScan y KroBi.»
- Validar el dominio canónico con el fundador. El sitemap y Open Graph usan www.krodev.com y el JSON-LD usa krodev.com. Unificar y añadir canonical. Retirar el sameAs de LinkedIn genérico si no hay perfil confirmado. Corregir og:image:width y height a 1024 por 1024 para el PNG actual o preparar una pieza social aprobada de 1200 por 630.
- robots.txt permite rastreo y referencia el sitemap. Mantener solo la raíz en el sitemap, sin el parámetro de revisión. Actualizar lastmod al publicar o retirarlo. El selector de idioma no crea dos URLs indexables.
- Repetir lint, build, git diff --check y la prueba de la raíz con npm run preview. Comprobar teclado, contraste, movimiento reducido, iOS y Android físicos, enlaces y vigencia de los pilotos. Verificar que el HTML publicado no requiera el parámetro preview.

## Recursos

El robot y logo son la misma imagen de https://krobi.io/logo-krobi.png, copiada de ../krobi/public/logo-krobi.png a src/assets/krobi.png. SHA-256 52BBD9ABC7E5048D9533DE5A8BBCBC2963ECC8E71F17B987255279545E0C35CC. Colores de ../krobi/src/pages/PublicHome.jsx (#03A688, #02886F, #E0F7F3). Los gráficos son conceptuales y no muestran indicadores reales. La página pública no certifica la disponibilidad de sesiones, API ni servicios.

Los iconos de AviScan y EnFoco proceden de krodev-media. El WebP sin pérdida del logo corporativo y el favicon de 64 px derivan de public/logo-krodev.png. Los recursos se sirven localmente.
