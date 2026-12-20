# Típicos Victoria's

Base inicial del sitio comercial en Astro. El contenido comercial, la identidad y los canales deben ser aprobados antes de publicar.

## Desarrollo

Requiere Node.js según `package.json` y pnpm. Ejecutar `pnpm install`, `pnpm dev` o `pnpm build`. Para iniciar el servidor en segundo plano, usar `pnpm astro dev --background`; se administra con `pnpm astro dev status`, `pnpm astro dev logs` y `pnpm astro dev stop`.

La paleta y la utilidad `bg-patron-tipico` están en `src/styles/global.css`; `GuardaTextil.astro` reutiliza el motivo SVG en cenefas laterales y horizontales. Los motivos son interpretaciones gráficas, no reproducciones de un brocado documentado. `src/scripts/editorial-motion.ts` usa Motion sin React, reinicia efectos en `astro:page-load`, los libera antes de cada cambio de página y no anima con movimiento reducido.

Las cinco fichas documentales tienen importes ilustrativos en GTQ para revisar la presentación del catálogo. No son cotizaciones, precios de venta ni estimaciones de valor de las prendas fotografiadas.

## Catálogo

Los archivos `src/content/products.json` y `src/content/collections.json` contienen cinco fichas y dos colecciones documentales temporales, marcadas con `reference: true`. No son inventario, no tienen precios ni tallas inventados y pueden retirarse cambiando `published` a `false`. Sus imágenes de Wikimedia Commons indican autor, fuente y licencia en la interfaz. Al cargar inventario real, usar fotografías autorizadas con texto alternativo. Los esquemas están en `src/content.config.ts`. Cada entrada necesita un `id` único en formato slug. Las referencias `collections` son los identificadores de colecciones existentes. Solo se muestran entradas con `published: true`; las colecciones sin productos publicados se ocultan. El contenido se actualiza al recompilar.

El esquema comprueba formato y campos, pero todavía no verifica automáticamente archivos de imagen, referencias existentes ni duplicados. Hay que revisar estos puntos manualmente antes de publicar. Las imágenes actuales no usan Astro Assets.

Para cada producto, coloca primero una fotografía autorizada de la prenda completa en `images` y después los acercamientos al tejido. El campo opcional `includes` acepta una lista de piezas incluidas. Una prenda publicada y marcada `featured: true` puede aparecer en la portada; sin productos destacados se muestra una presentación sin fotografía.

En `src/config/site.ts` se configuran el teléfono, WhatsApp, correo, Facebook, Messenger, ubicación, dirección y horario. Los datos comerciales vacíos no se muestran. Las fichas pueden abrir WhatsApp sin un dominio canónico; cuando se configure `site` en Astro, el mensaje incluirá el enlace al detalle.

El original `public/logo.png` se conserva intacto. El encabezado y el pie usan su versión ligera `public/images/logo-victorias-web.png`, y el favicon usa el recorte `public/images/favicon-victorias.png`. Si se añade `public/images/logo-oficial.png`, ese archivo tiene prioridad al recompilar con `pnpm build`. El SVG recreado queda como alternativa si no hay PNG de marca.

## Pendiente antes de producción

- Obtener y aprobar logotipo, fotografías, contenido, productos y datos comerciales. La presentación y el eslogan son provisionales.
- Confirmar el dominio y configurarlo en `astro.config.mjs` como `site` para activar las URL canónicas; configurar sitemap, robots y metadatos completos.
- Confirmar la dirección exacta y el horario antes de publicarlos.
- Implementar formulario, endpoint, adaptador de Vercel, Turnstile, Resend, validación, protección contra abuso y cabeceras de seguridad. El formulario no está disponible actualmente.
- Publicar la política de privacidad y las preguntas frecuentes únicamente cuando estén aprobadas.
- Verificar rutas dinámicas y filtros con contenido real; probar accesibilidad, navegación móvil, rendimiento, SEO, enlaces, despliegue y 404 en el hosting.
- Agregar comprobación de tipos, pruebas automatizadas y CI. La compilación por sí sola no valida los criterios de aceptación.

No se ha configurado el despliegue ni se han verificado integraciones externas.

El diseño de las tarjetas adapta un patrón de Botly de Aymu; se conserva su licencia en `THIRD-PARTY-AYMU-LICENSE.txt`. La página de contacto se inspira en su distribución, pero no utiliza su formulario de demostración.
# tipicos
