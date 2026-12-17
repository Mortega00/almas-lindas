# Auditoría SEO local · Propuesta integral (D)

Vista previa: https://mortega00.github.io/almas-lindas/opcionD/ (sin indexación). Revisión automática con `qa/propuestas/seo.cjs` más revisión manual.

## Resultado

| Punto | Estado |
| --- | --- |
| Títulos únicos y descriptivos | 14 páginas, todos únicos, de 56 a 66 caracteres. Las fichas usan el título SEO de cada programa (`formacion.ts → seo.titulo`). |
| Meta descriptions | Una por página, todas distintas, de 119 a 169 caracteres. |
| Encabezados | Un solo `h1` por página, sin saltos de nivel. |
| Canonical | En todas las páginas de D, apuntando a su propia URL (`sitio.urlBase`). |
| Open Graph | Título, descripción, URL e imagen 1200×630 (`public/og/almas-lindas.jpg`, foto real del salón). |
| Textos alternativos | Todas las imágenes con `alt`; las decorativas, vacío. Las fotos ilustrativas se rotulan en pantalla. |
| Enlaces internos | 27 URL internas revisadas, 0 rotas. Menú, footer, fichas relacionadas y migas enlazan todo el sitio. |
| URLs | Descriptivas y estables: `/formacion/colorimetria-inicial/`, `/tratamientos/#cejas`. |
| Negocio local (JSON-LD) | `BeautySalon` + `EducationalOrganization` en el inicio: nombre, descripción, dirección, teléfono, Instagram y mapa. Sin horarios ni coordenadas: no están confirmados. |
| Cursos (JSON-LD) | `Course` en las 10 fichas, con proveedor, temario por módulos y certificación cuando corresponde. |
| Breadcrumbs | `BreadcrumbList` en tratamientos, formación, fichas y nosotros; migas visibles en las fichas. |
| Sitemap | `/sitemap.xml` con las 14 páginas de D. |
| robots.txt | Generado; en la vista previa no bloquea (para que los buscadores vean el `noindex`) y no anuncia el sitemap. |
| Indexación | `noindex, nofollow` en todas las páginas, controlado por `sitio.indexar`. |
| NAP | Nombre, dirección, teléfono, Instagram y Maps salen sólo de `src/data/negocio.ts`. Ver discrepancia con Google Maps abajo. |
| Página 404 | `/404.html` con la identidad de D, enlaces al inicio, tratamientos y formación. Responde con estado 404. |
| Rendimiento móvil | Ver la tabla de Lighthouse en el informe de entrega. |

## Limitaciones conocidas

- **Rich results de cursos:** Google muestra la lista enriquecida de cursos sólo si cada curso tiene precio (`offers`) y cursada con fechas (`hasCourseInstance`). Por decisión comercial no se publican precios ni fechas, así que los datos estructurados de curso sirven para que Google entienda el contenido, pero no van a generar esa lista enriquecida.
- **Google Maps muestra otra numeración:** la ficha a la que lleva el enlace oficial (https://maps.app.goo.gl/ginKD4rqcgpMeGs78) es la de «Almas Lindas Estetica y Formación», pero figura como **Antonio Sáenz 122**. La dirección confirmada es **Sáenz 114, entre Pellegrini y Alem**. Hay que corregirla en el Perfil de Empresa con la clienta (no se modificó). La ficha tampoco tiene teléfono, horario ni sitio web cargados.
- **Nombre de la calle:** Google la registra como «Antonio Sáenz». En el sitio figura «Sáenz». Conviene unificar con la clienta cómo se escribe en todos los canales.

## Oportunidades sin crear páginas vacías

- Cada capacitación ya tiene su propia página con temario real: son las páginas que pueden posicionar por «curso de colorimetría», «curso de barbería», etc. No hace falta crear más.
- Tratamientos hoy es una sola página con cinco áreas. Separar cada área en su propia URL (`/tratamientos/cejas/`) se justificaría sólo si cada una suma contenido propio (preguntas frecuentes, cuidados, fotos de resultados reales). Con el contenido actual serían páginas finas: se recomienda esperar a tener ese material.
- Las reseñas de Google son la señal local más fuerte: conviene pedir reseñas a quienes terminan un curso o un tratamiento, una vez corregida la dirección del perfil.
