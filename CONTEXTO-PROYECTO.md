# Contexto del proyecto — Típicos Victoria's

**Fecha de elaboración:** 19 de diciembre de 2026  
**Estado:** base inicial de desarrollo; no lista para producción.

> Actualización de la vitrina: el catálogo ya contiene cinco fichas y dos colecciones de referencia temporal, con créditos de Wikimedia Commons. No representan inventario de Victoria's. Las menciones a colecciones vacías y a seis páginas compiladas más abajo describen el estado anterior a este cambio.

## 1. Objetivo

Construir un sitio comercial en español para Típicos Victoria's, negocio dedicado a la venta de trajes e indumentaria típica en Comitancillo, San Marcos, Guatemala. El sitio debe presentar el catálogo y facilitar consultas comerciales.

El documento original de alcance se encuentra en `/Users/andre_sn/Downloads/requerimientos-tipicos-victorias.md`. Sus textos promocionales, categorías e información comercial están sujetos a aprobación. El eslogan provisional es «La belleza de nuestras raíces».

La primera fase no incluye carrito, pagos, inventario en tiempo real, gestión de clientes ni administración autenticada. Una futura integración con un POS mediante una API de Django es una posibilidad, no una integración existente.

## 2. Tecnologías

- **Astro 7** con TypeScript y generación estática.
- **Tailwind CSS 4**, integrado mediante `@tailwindcss/vite`.
- **Astro Content Collections** y esquemas Zod para productos y colecciones.
- **pnpm** como gestor de paquetes. `package.json` exige Node.js `>=22.23.4`.
- HTML, CSS y JavaScript de cliente para la navegación y el filtrado. No se instaló React.

Las versiones declaradas utilizan rangos en `package.json`; consultar `pnpm-lock.yaml` para las versiones instaladas.

## 3. Estado visual

Se trabajó una presentación comercial con fondo marfil, texto oscuro, acentos fucsia y berenjena, y tipografías Cormorant Garamond y Manrope. La portada incorpora un titular de alto contraste y está preparada para mostrar la fotografía de un producto destacado.

La dirección visual tomó como referencia una composición comercial compartida durante el desarrollo. La presentación de tarjetas adapta un patrón de Botly, del repositorio `aymu-dev/free-astro-themes`. El aviso de licencia MIT de Aymu está en `THIRD-PARTY-AYMU-LICENSE.txt`. La página de contacto se inspira en la distribución de Botly; no usa su formulario de demostración.

**Limitación importante:** sin fotografías reales de prendas ni logotipo original, la identidad visual aún no puede evaluarse como definitiva. No se han publicado productos o imágenes ficticias.

## 4. Rutas implementadas

| Ruta | Estado |
|---|---|
| `/` | Portada comercial; puede mostrar un producto destacado publicado. |
| `/catalogo` | Catálogo con búsqueda y filtros cuando hay productos. |
| `/catalogo/[slug]` | Páginas estáticas para productos publicados. |
| `/colecciones` | Listado de colecciones publicadas con productos publicados asociados. |
| `/colecciones/[slug]` | Página estática individual de cada colección visible. |
| `/nosotros` | Presentación breve; contenido sujeto a aprobación. |
| `/contacto` | Información general y enlace a Facebook; datos adicionales condicionales. |
| `/404` | Página de error personalizada. |

Las rutas dinámicas se generan durante la compilación. Como actualmente no hay productos ni colecciones, no existen páginas individuales generadas. El comportamiento 404 definitivo para rutas inexistentes debe comprobarse en el alojamiento elegido.

**No implementadas:** `/preguntas-frecuentes`, `/privacidad` y `/api/contacto`.

## 5. Catálogo y contenido

- `src/content/products.json`: arreglo de productos; actualmente vacío.
- `src/content/collections.json`: arreglo de colecciones; actualmente vacío.
- `src/content.config.ts`: definición y validación de esquemas.
- `src/components/ProductCard.astro`: tarjeta reutilizable.
- `src/pages/catalogo/`: listado y detalle de productos.
- `src/pages/colecciones/`: listado y detalle de colecciones.

El modelo de producto permite nombre, descripción, categoría, imágenes con texto alternativo, precio opcional en GTQ, colores, tallas, estado destacado, disponibilidad opcional, estado de publicación, referencias a colecciones y lista opcional de piezas incluidas.

Solo se muestran productos publicados. Las colecciones deben estar publicadas y tener al menos un producto publicado asociado. Si un producto publicado está marcado como destacado, puede aparecer en la portada. El catálogo se actualiza al recompilar.

La búsqueda del catálogo ignora mayúsculas y acentos; existen filtros combinables y una opción para limpiarlos. **Estos flujos aún deben probarse en navegador con datos reales.**

Las imágenes se referencian desde `public/images/` y actualmente no se optimizan con Astro Assets. Los esquemas no comprueban automáticamente la existencia de los archivos, todas las referencias entre colecciones ni los identificadores duplicados: deben revisarse antes de publicar.

## 6. Configuración comercial

`src/config/site.ts` centraliza:

- Nombre de la marca.
- Enlace de Facebook: `https://www.facebook.com/tipicosvictorias`.
- Campos para WhatsApp, dirección, horario y logotipo, actualmente vacíos.

Los datos vacíos no se muestran. Para habilitar WhatsApp debe ingresarse el número oficial confirmado con código internacional, usando solo dígitos. Las consultas de producto por WhatsApp requieren también configurar el dominio `site` en `astro.config.mjs`; si no está configurado, el detalle ofrece el enlace a Facebook.

Todavía no se han confirmado el número oficial, la dirección exacta, el horario, el correo comercial ni el dominio. La referencia a Comitancillo, San Marcos, se utiliza como ubicación general; no equivale a una dirección de establecimiento.

## 7. Navegación, accesibilidad y comportamiento

El diseño incluye navegación principal, menú móvil, enlace para saltar al contenido, foco visible, estados vacíos y adaptación a diferentes tamaños de pantalla. Hay transiciones entre páginas mediante View Transitions nativas en navegadores compatibles y una regla para preferencias de movimiento reducido.

Estos elementos son una base; **no se ha certificado WCAG ni se ha completado una revisión de teclado, lectores de pantalla, contraste, navegadores o pantallas de 320 px**. Las transiciones entre páginas dependen del soporte del navegador.

## 8. Formulario e integraciones pendientes

Actualmente **no hay formulario de contacto ni endpoint de envío**. El formulario de demostración de Botly no se integró porque no envía consultas.

Para cumplir el alcance original queda por implementar y probar:

1. Formulario con etiquetas accesibles, consentimiento y validación en cliente y servidor.
2. Endpoint con renderizado bajo demanda y adaptador de alojamiento, inicialmente propuesto para Vercel.
3. Cloudflare Turnstile con validación obligatoria del token en servidor.
4. Proveedor de correo, como Resend, con secretos mantenidos exclusivamente en servidor.
5. Límite de tamaño de solicitud, protección contra abuso y envíos duplicados, validación de origen cuando corresponda y cabeceras de seguridad.
6. Estados de carga, éxito y error, y una alternativa de contacto que funcione si falla el envío.

También faltan la política de privacidad y las preguntas frecuentes aprobadas. No se han verificado integraciones externas ni configurado un entorno de producción.

## 9. SEO y despliegue

El layout incluye título y descripción por página y metadatos Open Graph básicos. Las URL canónicas solo se generan cuando se configura `site` en `astro.config.mjs`; actualmente no está configurado.

Quedan pendientes el dominio definitivo, sitemap, robots adecuado, datos estructurados verificables, revisión de metadatos, HTTPS y redirecciones. Vercel es una propuesta, no un despliegue configurado. Tampoco existe una canalización CI configurada ni un repositorio Git inicializado en el directorio de trabajo observado.

## 10. Verificación realizada y límites

La última ejecución registrada durante el desarrollo de `pnpm build` finalizó correctamente y generó seis páginas estáticas. Astro emitió advertencias porque las colecciones estaban vacías.

La compilación **no demuestra** que funcionen las fichas con contenido real, los filtros en navegador, las integraciones externas ni los criterios de accesibilidad y rendimiento. No consta una revisión visual completa en navegador, una comprobación de tipos independiente, pruebas automatizadas o mediciones Lighthouse.

## 11. Prioridades para continuar

1. Solicitar el logotipo original, fotografías autorizadas de prendas y datos comerciales confirmados.
2. Cargar un primer conjunto de productos y colecciones reales; verificar imágenes, referencias, filtros, rutas y presentación responsive.
3. Ajustar la portada y el catálogo con ese contenido y obtener aprobación comercial y visual.
4. Definir y aprobar la política de privacidad, las preguntas frecuentes y el flujo de atención.
5. Implementar y probar el formulario seguro y los servicios externos.
6. Configurar dominio, SEO, cabeceras de seguridad, despliegue, comprobación de tipos y CI.
7. Revisar accesibilidad, rendimiento, enlaces, 404 y envío de consultas en una compilación de producción.

## 12. Comandos y archivos útiles

```sh
pnpm install
pnpm build
pnpm astro dev --background
pnpm astro dev status
pnpm astro dev logs
pnpm astro dev stop
```

Archivos principales:

- `src/layouts/BaseLayout.astro`: layout, metadatos y navegación.
- `src/styles/global.css`: estilos globales y tokens.
- `src/pages/index.astro`: portada.
- `src/pages/contacto.astro`: página de contacto.
- `src/config/site.ts`: datos y canales comerciales.
- `src/content.config.ts`: esquemas de contenido.
- `astro.config.mjs`: configuración de Astro y Tailwind.
- `README.md`: instrucciones de desarrollo y pendientes de producción.

Para comenzar el servidor de desarrollo, las instrucciones del proyecto indican usar el modo en segundo plano.
