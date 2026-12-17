/**
 * Configuración de publicación. Hoy: vista previa en GitHub Pages, sin indexación.
 * Al migrar al dominio definitivo ver docs/seo-checklist-publicacion.md (cambiar `indexar`, `urlBase` y `rutaD`).
 */
export const sitio = {
  /** false en la vista previa: todas las páginas llevan noindex y el sitemap no se anuncia en robots.txt. */
  indexar: false,
  /** URL pública sin barra final. En el dominio definitivo, p. ej. 'https://www.almaslindas.com.ar' (a confirmar). */
  urlBase: 'https://mortega00.github.io/almas-lindas',
  /** Carpeta de la propuesta D dentro del sitio. En el sitio definitivo, D pasa a ser la raíz (''). */
  rutaD: '/opcionD',
  /** Imagen para compartir (Open Graph), relativa a la base. */
  imagenSocial: '/og/almas-lindas.jpg',
};
