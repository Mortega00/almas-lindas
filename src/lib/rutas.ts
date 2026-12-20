/**
 * Rutas internas del sitio. La base (`/almas-lindas` en GitHub Pages, vacía en el dominio propio) sale de
 * astro.config.mjs, así que ningún componente escribe la carpeta a mano.
 */
export type Op = 'D';
const BASE = import.meta.env.BASE_URL.replace(/\/$/, '');
/** Prefija una ruta interna con la base del sitio. */
export const u = (p = '/') => `${BASE}${p.startsWith('/') ? p : '/' + p}`;
export const rutas = {
  inicio: u('/'),
  tratamientos: u('/tratamientos/'),
  formacion: u('/formacion/'),
  ficha: (slug: string) => u(`/formacion/${slug}/`),
  gaby: u('/nosotros/'),
  trabajos: u('/#trabajos'),
  contacto: u('/#visita'),
  legal: (slug: string) => u(`/${slug}/`),
};
/** Compatibilidad con los componentes que todavía reciben `op`: hay una sola versión del sitio. */
export const rutasOp = (_op?: Op) => rutas;
