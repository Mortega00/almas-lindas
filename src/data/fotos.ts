/**
 * Fotografías de las propuestas.
 * - Reales: material de Almas Lindas (copias optimizadas). Publicación sujeta a autorización de la clienta y de quienes aparecen.
 * - Ilustrativas: Unsplash (Licencia Unsplash). Se rotulan "Imagen ilustrativa" donde podrían confundirse con trabajos reales.
 */
import type { ImageMetadata } from 'astro';

const reales = import.meta.glob<{ default: ImageMetadata }>('../assets/fotos/*.jpg', { eager: true });
const editoriales = import.meta.glob<{ default: ImageMetadata }>('../assets/editorial/*.jpg', { eager: true });

export interface Credito { autor: string; url: string }
interface Def { alt: string; ilustrativa?: Credito }

const unsplash = (autor: string, id: string): Credito => ({ autor, url: `https://unsplash.com/photos/${id}` });

export const defs = {
  // Reales
  'practica-grupal-colorimetria-salon': { alt: 'Alumnas aplicando color sobre modelos junto a la docente, en el salón de Almas Lindas' },
  'practica-guiada-docente-color': { alt: 'Docente acompañando a las alumnas durante una práctica de coloración con modelos' },
  'practica-color-grupo': { alt: 'Alumnas trabajando en grupo sobre modelos frente a los espejos redondos del salón' },
  'colorimetria-aplicacion-alumna': { alt: 'Alumna preparando la aplicación de color sobre una modelo' },
  'practica-peluqueria-salon': { alt: 'Docente y alumna trabajando juntas el cabello de una modelo' },
  'colorimetria-clase-teorica-estrella': { alt: 'Clase teórica de colorimetría: alumnas con círculos cromáticos sobre la mesa' },
  'colorimetria-apuntes-colores-frios': { alt: 'Material de estudio sobre colores fríos durante una clase de colorimetría' },
  'barberia-fade-terminacion': { alt: 'Terminación de un degradado realizado en la práctica de barbería' },
  'barberia-practica-dos-alumnos': { alt: 'Alumnos de barbería cortando el cabello a modelos en el salón' },
  'instalaciones-salon-vista-general': { alt: 'Vista general del salón de Almas Lindas durante una clase práctica' },
  'instalaciones-salon-ventanal': { alt: 'Salón de Almas Lindas con ventanal a la calle y puestos de trabajo' },
  'servicio-cejas-perfilado': { alt: 'Cejas con diseño y perfilado realizados en Almas Lindas' },
  'servicio-cejas-laminado': { alt: 'Cejas con laminado realizado en Almas Lindas' },
  'servicio-capilar-resultado': { alt: 'Cabello largo, lacio y con brillo después de un tratamiento capilar en Almas Lindas' },
  'hero-practica-celular': { alt: 'Alumnas trabajando sobre modelos bajo el cartel luminoso de Almas Lindas' },
  'gaby-coronel-retrato': { alt: 'Gaby Coronel, directora de Almas Lindas, con el delantal del centro en el salón' },
  'colorimetria-formula-balanza': { alt: 'Preparación de una fórmula de decoloración: oxidante sobre el polvo decolorante en un bowl apoyado en la balanza' },
  'alisado-fotonico-aplicacion': { alt: 'Aplicación del alisado fotónico: equipo de luz sobre un mechón de cabello, con guantes, en el salón de Almas Lindas' },
  'colorimetria-barberia-platinado': { alt: 'Corte masculino corto con reflejos platinados realizado en Almas Lindas, visto de costado' },
  'tratamientos-capilares-resultado-lacio': { alt: 'Cabello largo, lacio y brillante en tono castaño rojizo, resultado del taller de tratamientos capilares' },
  'alisado-fotonico-equipo-salon': { alt: 'Equipo de alisado fotónico con luz azul sobre el cabello, sostenido con guantes, en nuestro salón' },
  'fachada-saenz-114': { alt: 'Frente de Almas Lindas en Sáenz 114, con el cartel de cursos y talleres avalados' },
  // Ilustrativas (Unsplash)
  'facial-brocha': { alt: 'Esteticista aplicando una máscara facial con pincel', ilustrativa: unsplash('Kimia Kazemi', 'Xxs9WvkUPLo') },
  'facial-gabinete': { alt: 'Tratamiento facial de gabinete: aplicación de máscara con guantes', ilustrativa: unsplash('Kimia Kazemi', 'RbIcMsh0NSk') },
  'facial-espuma': { alt: 'Limpieza facial con espuma durante un tratamiento de gabinete', ilustrativa: unsplash('Kimia Kazemi', 'J6Hg_YH2tFk') },
  'facial-mascarilla': { alt: 'Esteticista aplicando una mascarilla facial', ilustrativa: unsplash('Kimia Kazemi', '2OVrIfOXDDY') },
  manicuria: { alt: 'Manicura profesional trabajando las cutículas', ilustrativa: unsplash('Giorgio Trovato', 'gb6gtiTZKB8') },
  labios: { alt: 'Primer plano de labios hidratados', ilustrativa: unsplash('Tony Litvyak', 'V1HlnmgS1fM') },
  corporal: { alt: 'Masaje corporal de gabinete sobre camilla con toalla blanca', ilustrativa: unsplash('Mat Kilkeary', 'yBLLzNcA6GU') },
} satisfies Record<string, Def>;

export type FotoId = keyof typeof defs;

export interface Foto { id: FotoId; src: ImageMetadata; alt: string; ilustrativa?: Credito }

export function foto(id: FotoId): Foto {
  const d: Def = defs[id];
  const mod = d.ilustrativa ? editoriales[`../assets/editorial/${id}.jpg`] : reales[`../assets/fotos/${id}.jpg`];
  if (!mod) throw new Error(`Foto inexistente: ${id}`);
  return { id, src: mod.default, alt: d.alt, ilustrativa: d.ilustrativa };
}

/** Foto de cada capacitación (las que no tienen foto propia usan una ilustrativa rotulada). */
const porCapacitacion: Record<string, FotoId> = {
  'peluqueria-integral-profesional': 'practica-peluqueria-salon',
  'peluqueria-integral-intensivo': 'practica-guiada-docente-color',
  'barberia-nivel-1': 'barberia-practica-dos-alumnos',
  'colorimetria-inicial': 'colorimetria-clase-teorica-estrella',
  'master-colorimetria-avanzada': 'colorimetria-formula-balanza',
  'colorimetria-barberos-lady-barber': 'colorimetria-barberia-platinado',
  'cosmetologia-inicial': 'facial-gabinete',
  'manicuria-inicial': 'manicuria',
  'tratamientos-capilares': 'tratamientos-capilares-resultado-lacio',
  'alisado-fotonico-laser': 'alisado-fotonico-aplicacion',
  'taller-de-cejas': 'servicio-cejas-laminado',
};
export const fotoDe = (slug: string): FotoId => porCapacitacion[slug] ?? 'instalaciones-salon-vista-general';

/** Foto de cada categoría de tratamientos. */
export const fotoCategoria: Record<string, FotoId> = {
  facial: 'facial-espuma',
  cejas: 'servicio-cejas-perfilado',
  capilar: 'servicio-capilar-resultado',
  labios: 'labios',
  corporal: 'corporal',
};
