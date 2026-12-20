# GEO/AEO: cómo encuentran el sitio los asistentes de IA

Fecha: 20/12/2026.

**Objetivo:** que ChatGPT, Claude, Gemini, Perplexity y Copilot puedan encontrar, entender y citar a Almas Lindas como fuente confiable. No se busca forzar apariciones con contenido de relleno.

## Lo que dicen las fuentes oficiales

| Plataforma | Rastreador de búsqueda o respuesta (con cita) | Rastreador de entrenamiento | Fuente |
| --- | --- | --- | --- |
| ChatGPT (OpenAI) | `OAI-SearchBot`: muestra sitios en la búsqueda de ChatGPT y respeta robots.txt (el cambio tarda unas 24 h). `ChatGPT-User`: lo dispara una persona; robots.txt «puede no aplicar». | `GPTBot` | [developers.openai.com/api/docs/bots](https://developers.openai.com/api/docs/bots) |
| Claude (Anthropic) | `Claude-SearchBot`: mejora las respuestas de búsqueda. `Claude-User`: lo dispara una persona. Bloquearlos «puede reducir la visibilidad». | `ClaudeBot` | [support.claude.com — crawlers](https://support.claude.com/en/articles/8896518-does-anthropic-crawl-data-from-the-web-and-how-can-site-owners-block-the-crawler) |
| Perplexity | `PerplexityBot`: muestra y enlaza sitios; no se usa para entrenar. `Perplexity-User`: lo dispara una persona y en general ignora robots.txt. | — (declaran que no entrenan modelos fundacionales con él) | [docs.perplexity.ai/guides/bots](https://docs.perplexity.ai/guides/bots) |
| Gemini y AI Overviews (Google) | `Googlebot`: Google Search y sus funciones. | `Google-Extended`: un token de control en robots.txt, sin rastreador propio. | [developers.google.com — Google crawlers](https://developers.google.com/search/docs/crawling-indexing/google-common-crawlers) |
| Copilot (Microsoft) | `Bingbot`. Copilot usa el índice de Bing. No hay token separado para Copilot. | Microsoft anunció en octubre de 2026 preferencias separadas para entrenamiento y para *grounding*. | [Bing Webmaster Guidelines](https://www.bing.com/webmasters/help/webmaster-guidelines-30fba23a) |

Más sobre Microsoft:
- Según sus pautas, `noindex` saca la página de Bing y de Copilot, y `noarchive` evita que se use en las respuestas de Copilot.
- Los detalles del anuncio de octubre de 2026 solo aparecieron en fuentes secundarias. Hay que confirmarlos en el blog oficial de Bing antes de configurarlos.

Además, Anthropic y Google mencionan una señal estándar de «no entrenar con IA» basada en un borrador del IETF, que se está implementando. Todavía no se usa en el sitio: se revisará en el lanzamiento.

## Decisiones aplicadas

**1. Buscar y citar está permitido; entrenar, no** (`src/pages/robots.txt.ts`):

| Grupo | Rastreadores | Regla en robots.txt |
| --- | --- | --- |
| Buscadores y asistentes que citan la fuente | `Googlebot`, `Bingbot`, `OAI-SearchBot`, `ChatGPT-User`, `Claude-SearchBot`, `Claude-User`, `PerplexityBot`, `Perplexity-User` | `Allow: /` |
| Entrenamiento de modelos | `GPTBot`, `ClaudeBot`, `Google-Extended`, `Applebot-Extended`, `CCBot` | `Disallow: /` |

- No se autoriza a todos por igual.
- Si Almas Lindas prefiere permitir el entrenamiento, se cambia `permitirEntrenamientoIA` en `src/data/sitio.ts`.
- Bloquear `Google-Extended` **no** afecta la aparición en Google Search.

**2. Hoy no se indexa nada.**
- Todas las páginas llevan `noindex, nofollow, noarchive`.
- En GitHub Pages el robots.txt no rige, porque no está en la raíz del dominio.
- Todo esto se activa con el lanzamiento (ver `guia-lanzamiento.md`).

**3. En producción la directiva es `index, follow, max-image-preview:large`, sin `noarchive`.** Con `noarchive`, Copilot no podría usar el contenido para responder.

**4. El contenido no depende de JavaScript.** Todo el texto (programas, temarios, tratamientos, dirección) está en el HTML generado. Con JavaScript solo se suman los filtros, las pestañas, los comparadores y el globo de WhatsApp. Sin JavaScript, las pestañas de Tratamientos muestran todas las áreas.

**5. Identidad inequívoca.** Nombre, dirección, teléfono, Instagram y mapa salen de una sola fuente, `src/data/negocio.ts`. Se repiten igual en:
- el pie;
- la sección Visitanos;
- los datos estructurados;
- el mensaje de WhatsApp.

**6. Datos estructurados coherentes con lo visible:**

| Tipo | Página | Qué declara |
| --- | --- | --- |
| `BeautySalon` + `EducationalOrganization` | Inicio | Nombre, dirección, teléfono, Instagram, mapa, ciudad y fundadora |
| `WebSite` | Inicio | El sitio y quién lo publica |
| `Course` | Cada ficha (11) | Temario por módulos y certificación |
| `ItemList` de `Service` | Tratamientos | Cada tratamiento con su área |
| `BreadcrumbList` | Páginas interiores | La ubicación de cada página |

No hay precios, horarios, coordenadas, reseñas ni puntuaciones, porque no están confirmados o no se publican.

## `llms.txt`: evaluado, no implementado

- Es una propuesta comunitaria, no un estándar.
- Ninguna de las cinco plataformas dice oficialmente que lo use para buscar o citar.
- El sitio es chico, semántico y legible sin JavaScript, así que agregaría poco.
- Si NODO quiere probarlo después del lanzamiento, alcanza con un archivo breve: quiénes son, dirección y contacto, y la lista de URL de cursos, tratamientos y nosotros. No hay que presentarlo como garantía de posicionamiento.

## Pendientes para mejorar cómo responden los asistentes

Requieren datos de Almas Lindas; no se inventan.
- **Preguntas frecuentes reales**, con respuestas aprobadas por Gabriela. Por ejemplo:
  - ¿Necesito experiencia previa?
  - ¿Qué incluye el certificado?
  - ¿Cómo me inscribo?
  - ¿Atienden con turno?

  Podrían ir al final de Cursos y talleres y en Tratamientos, sin cambiar el diseño aprobado. Solo entonces correspondería sumar `FAQPage`.
- **Horario de atención confirmado:** para el sitio, el Perfil de Empresa y `openingHours`.
- **Dirección unificada en Google Maps:** hoy figura «Antonio Sáenz 122». Los asistentes cruzan fuentes, y una dirección distinta resta confianza.
- **Reseñas reales en Google:** nunca inventadas ni copiadas al sitio como datos estructurados.

## Lo que no se hace

- No se crean páginas por localidad donde Almas Lindas no presta servicios.
- No hay textos de relleno ni contenido masivo.
- No se ocultan textos para los rastreadores.
- No hay datos estructurados que contradigan lo visible.
