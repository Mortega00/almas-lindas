# Informe SEO: técnico y local

Fecha: 20/12/2026.

- **Sitio:** https://mortega00.github.io/almas-lindas/ (versión oficial, en revisión, con `noindex`).
- **Cómo se revisó:**
  - `qa/propuestas/seo.cjs`;
  - `qa/propuestas/tmp/seo-dist.cjs`, que recorre el HTML generado;
  - Lighthouse (celular);
  - mediciones de LCP y CLS con red y CPU limitadas;
  - revisión manual.
- **Documentos relacionados:** `geo-aeo.md` (asistentes de IA) y `guia-lanzamiento.md` (dominio propio).

## SEO técnico

| Punto | Estado |
| --- | --- |
| Títulos | Únicos en las 18 páginas y de hasta 70 caracteres. Las fichas usan el título SEO de cada programa (`formacion.ts → seo.titulo`). |
| Metadescripciones | Una por página, todas distintas, de 93 a 160 caracteres (la 404, 46). Se acortaron dos que pasaban de 165. |
| Encabezados | Un solo `h1` por página y sin saltos de nivel. |
| Canonical | Cada página apunta a su propia URL en la raíz: ya no hay `/opcionD/`. Se calcula desde `astro.config.mjs`. |
| Rutas antiguas | Las 60 direcciones de `/opcionA/` … `/opcionD/` redirigen a su equivalente, con `noindex, follow` y canonical a la URL nueva. |
| Sitemap | `/sitemap.xml` con 17 URL, con Términos y Privacidad. Sin las rutas antiguas. |
| robots.txt | Separa buscadores de entrenamiento de IA (ver `geo-aeo.md`). Anuncia el sitemap solo con `INDEXAR=1`. |
| Indexabilidad | `noindex, nofollow, noarchive` en todas las páginas hasta que se autorice el lanzamiento. En producción será `index, follow, max-image-preview:large`. |
| Enlaces internos | 23 URL revisadas, 0 rotas. Ningún enlace lleva al antiguo selector. |
| Textos alternativos | Todas las imágenes tienen `alt`; las decorativas, vacío. |
| Open Graph | Título, descripción, URL, imagen de 1200×630 con URL absoluta (`public/og/almas-lindas-logo.jpg`: logo circular original centrado, generado con `docs/marca/imagen-compartir.py`) y etiquetas de Twitter Cards (`src/components/Compartir.astro`). Cada página y cada ficha de curso o taller tiene título y descripción propios. Los tratamientos comparten una sola página. Si se cambia la imagen, cambiar también el nombre: WhatsApp y Facebook guardan la anterior. |
| Favicon | `favicon.ico`, PNG de 32 px y `apple-touch-icon` (180 px, fondo blanco sólido porque iOS pinta de negro las transparencias), con el logo circular original. |
| 404 | Propia, con el diseño del sitio y enlaces al inicio, tratamientos, formación y contacto. Responde 404. |
| Lighthouse (celular, inicio) | Accesibilidad 100, Buenas prácticas 100. SEO 66: la única falla es el `noindex`, que es intencional. |
| Datos estructurados | Ver la tabla de abajo. Todo coincide con lo visible: sin precios, horarios, coordenadas ni reseñas. |

### Datos estructurados

| Página | Tipos |
| --- | --- |
| Inicio | `BeautySalon` + `EducationalOrganization` (con `areaServed` Lomas de Zamora y su fundadora), `WebSite` |
| Tratamientos | `ItemList` de `Service` (cada tratamiento con su área), `BreadcrumbList` |
| Cursos y talleres, Nosotros | `BreadcrumbList` |
| Fichas (11) | `Course` (temario y certificación), `BreadcrumbList` |

### Rendimiento

Medido en el celular de 390 px, con red de 1,6 Mbps, 150 ms de latencia y la CPU 4 veces más lenta. Son mediciones de laboratorio, no de usuarios reales.

| Página | LCP | CLS | Transferido |
| --- | --- | --- | --- |
| Inicio | 2,7 s | 0 | 244 KB |
| Cursos y talleres | 2,4 s (antes, 4,7 s) | 0,04 | 693 KB |
| Ficha (Colorimetría Inicial) | 1,9 s | 0 | 300 KB |
| Tratamientos | 1,7 s | 0,02 | 247 KB |
| Nosotros | 1,6 s | 0,01 | 283 KB |

- **Corrección aplicada:** en Cursos y talleres la primera foto del catálogo se cargaba de forma diferida y demoraba el LCP. Ahora se carga con prioridad.
- **Inicio:** el video del hero se descarga recién después de que se muestra la foto inicial, y no se descarga si la persona tiene activado el movimiento reducido o una conexión lenta.
- **Core Web Vitals reales:** se podrán ver en Search Console unas 4 semanas después del lanzamiento.

## SEO local

**Términos trabajados.** Se incorporan en títulos, descripciones y datos estructurados sin cambiar la redacción aprobada:

| Búsqueda | Dónde aparece |
| --- | --- |
| Cursos de peluquería en Lomas de Zamora | Fichas de Peluquería Integral (profesional e intensivo), Cursos y talleres |
| Cursos de barbería en Zona Sur | Barbería Nivel 1, Colorimetría para Barberos, Cursos y talleres |
| Cursos de colorimetría | Colorimetría Inicial (título con «Zona Sur»), Máster en Colorimetría Avanzada, Colorimetría para Barberos |
| Formación profesional en estética | Inicio (título), negocio en los datos estructurados |
| Cursos de cosmetología y manicuría | Fichas de Cosmetología Inicial y Manicuría Inicial, descripción de Cursos y talleres |
| Talleres de tratamientos capilares | Ficha del Taller de Tratamientos Capilares |
| Tratamientos faciales y capilares en Lomas de Zamora | Título de Tratamientos y `Service` por tratamiento |

**Lo que no se hizo, a propósito:**
- No se crearon páginas por localidad (Banfield, Temperley, Adrogué…): Almas Lindas trabaja en un solo local, y esas páginas serían relleno.
- Tampoco se separó Tratamientos en una URL por área. Con el contenido actual serían páginas finas. Se justificaría cuando cada área tenga contenido propio: preguntas frecuentes, cuidados y resultados reales.

### Coherencia de nombre, dirección, teléfono y redes

| Dato | Sitio | Google Maps (Perfil de Empresa) |
| --- | --- | --- |
| Nombre | Almas Lindas — Estética & Formación | «Almas Lindas Estetica y Formación» (sin tilde) |
| Dirección | **Sáenz 114**, entre Pellegrini y Alem, Lomas de Zamora (domicilio oficial, confirmado el 24/12/2026) | **Antonio Sáenz 122** |
| Teléfono | 11 2873-8528 (WhatsApp) | No figura |
| Horario | No se publica (sin confirmar) | No figura |
| Sitio web | — | No figura |
| Instagram | @almas__lindas | — |

**Discrepancia de dirección.**
- Es el principal riesgo de SEO local: buscadores y asistentes cruzan fuentes, y una dirección distinta resta confianza.
- Hay que corregirla en el Perfil de Empresa, junto con el teléfono, el sitio y el horario si se confirma.
- Hay que escribirla igual en todos los canales: «Sáenz 114, entre Pellegrini y Alem, Lomas de Zamora».
- El Perfil de Empresa **no se modificó**: hace falta la autorización de Gabriela.

### Limitaciones conocidas

- **Resultados enriquecidos de cursos:** Google muestra la lista enriquecida de cursos solo si tienen precio y cursada con fechas. Por decisión comercial no se publican, así que `Course` ayuda a entender el contenido pero no va a generar esa lista.
- **Mientras dure la revisión en GitHub Pages:** el robots.txt no rige (no está en la raíz del dominio), así que el control de indexación depende del `noindex` de cada página.

## Próximos pasos

Están detallados en `guia-lanzamiento.md`:
- dominio;
- build con `SITIO_URL`;
- `INDEXAR=1` solo con autorización;
- Search Console y Bing Webmaster Tools;
- Perfil de Empresa corregido;
- reseñas reales de Google.
