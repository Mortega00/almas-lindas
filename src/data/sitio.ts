/**
 * Configuración de publicación. Dominio y base vienen de astro.config.mjs (DESTINO / SITIO_URL).
 * Ver docs/guia-lanzamiento.md antes de cambiar algo.
 */
const base = import.meta.env.BASE_URL.replace(/\/$/, '');
export const sitio = {
  /** false hasta el lanzamiento autorizado: noindex en todas las páginas y sitemap sin anunciar. Se activa con INDEXAR=1. */
  indexar: import.meta.env.INDEXAR === true,
  /** URL pública sin barra final (p. ej. https://mortega00.github.io/almas-lindas). */
  urlBase: `${String(import.meta.env.SITE).replace(/\/$/, '')}${base}`,
  /** Ruta base interna (vacía en el dominio propio). */
  base,
  /** Imagen para compartir (logo oficial, docs/marca/imagen-compartir.py), relativa a la base. Si cambia, cambiar también el nombre. */
  imagenSocial: '/og/almas-lindas-logo.jpg',
  /** Foto real del salón para los datos estructurados del negocio. */
  imagenNegocio: '/og/almas-lindas-estetica-formacion.jpg',
  /**
   * Rastreadores de IA que usan el contenido para ENTRENAR modelos (no los buscadores).
   * false: robots.txt los bloquea. Es una decisión de Almas Lindas; ver docs/geo-aeo.md.
   */
  permitirEntrenamientoIA: false,
};
