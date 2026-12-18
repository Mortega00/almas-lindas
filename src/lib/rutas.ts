/** Rutas bajo el directorio base de GitHub Pages (/almas-lindas/). */
export type Op = 'A' | 'B' | 'C' | 'D';
const BASE = import.meta.env.BASE_URL.replace(/\/$/, '');
/** Prefija una ruta interna con el directorio base. */
export const u = (p = '/') => `${BASE}${p.startsWith('/') ? p : '/' + p}`;
export const raizOp = (op: Op) => u(`/opcion${op}/`);
export const rutasOp = (op: Op) => ({
  inicio: u(`/opcion${op}/`),
  tratamientos: u(`/opcion${op}/tratamientos/`),
  formacion: u(`/opcion${op}/formacion/`),
  ficha: (slug: string) => u(`/opcion${op}/formacion/${slug}/`),
  gaby: u(`/opcion${op}/nosotros/`),
  trabajos: u(`/opcion${op}/#trabajos`),
  contacto: u(`/opcion${op}/#visita`),
  legal: (slug: string) => u(`/opcion${op}/${slug}/`),
});
/** Propuestas anteriores, disponibles como referencia */
export const opciones: { op: Op; nombre: string; titulo: string; bajada: string }[] = [
  { op: 'A', nombre: 'Opción A', titulo: 'Editorial', bajada: 'Fotografía protagonista, tipografía elegante y una presencia de marca consolidada.' },
  { op: 'B', nombre: 'Opción B', titulo: 'Contemporánea', bajada: 'Especialidades ordenadas en accesos claros, tarjetas cuidadas e interacción fluida.' },
  { op: 'C', nombre: 'Opción C', titulo: 'Cálida', bajada: 'El vínculo humano primero: Gaby, la comunidad y una experiencia cercana.' },
];
/** Propuesta recomendada */
export const recomendada = {
  op: 'D' as Op,
  nombre: 'Propuesta integral',
  etiqueta: 'Recomendada',
  titulo: 'Una sola dirección, pensada de punta a punta',
  bajada: 'Reúne lo mejor de las tres propuestas en un mismo diseño: la elegancia editorial, un catálogo de formación claro y una presentación cercana de Gaby.',
};
