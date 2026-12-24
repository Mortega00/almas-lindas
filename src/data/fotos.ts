/**
 * Fotografías de las propuestas.
 * - Reales: material de Almas Lindas (copias optimizadas). Publicación sujeta a autorización de la clienta y de quienes aparecen.
 * - De referencia: Unsplash (Licencia Unsplash). Desde el 20/12/2026 no llevan rótulo sobre la foto; donde podrían
 *   confundirse con el salón, la página agrega una nota discreta fuera de la imagen (ver esReferencia).
 */
import type { ImageMetadata } from 'astro';

const reales = import.meta.glob<{ default: ImageMetadata }>('../assets/fotos/*.jpg', { eager: true });
const editoriales = import.meta.glob<{ default: ImageMetadata }>('../assets/editorial/*.jpg', { eager: true });
/**
 * Comparaciones de cejas y labios (src/assets/resultados/). La carpeta NO se versiona hasta confirmar que los archivos
 * recibidos son las fotos originales, sin procesar con IA: sin la carpeta, estas fotos simplemente no aparecen.
 */
const resultados = import.meta.glob<{ default: ImageMetadata }>('../assets/resultados/*.jpg', { eager: true });

export interface Credito { autor: string; url: string }
interface Def { alt: string; ilustrativa?: Credito; verificar?: true }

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
  'capilar-alisado-antes': { alt: 'Antes: cabello largo, ondulado y con frizz, sobre la capa del salón' },
  'capilar-alisado-despues': { alt: 'Después: el mismo cabello, lacio y con brillo, en nuestro salón' },
  'capilar-resultado-lacio-oscuro': { alt: 'Cabello oscuro, lacio y con mucho brillo, terminado en nuestro salón' },
  'capilar-resultado-castano-brillo': { alt: 'Cabello largo castaño, lacio y brillante, terminado en nuestro salón' },
  'cosmetologia-radiofrecuencia': { alt: 'Radiofrecuencia facial en nuestro gabinete: el cabezal sobre la frente, con guantes y gel conductor' },
  // Fotogramas del video facial del 18/12 (WhatsApp 16.43.58), sin el rostro: técnica a confirmar, no se nombra
  'facial-cabezal-frente': { alt: 'Aparatología facial en nuestro gabinete: cabezal redondo sobre la frente, con guantes y gel' },
  'facial-cabezal-mejilla': { alt: 'Aparatología facial en nuestro gabinete: el cabezal sobre la mejilla, con guantes' },
  'facial-aparatologia-gabinete': { alt: 'Tratamiento facial con aparatología en nuestro gabinete: cabezal sobre la frente, con guantes' },
  'peluqueria-corte-modelos': { alt: 'Alumnos cortando el cabello a modelos bajo el cartel luminoso de Almas Lindas, con la docente al lado' },
  'peluqueria-practica-modelo': { alt: 'Alumna trabajando el cabello de una modelo durante una práctica de peluquería' },
  'peluqueria-lavado-tecnica': { alt: 'Enjuague en el lavacabezas durante una técnica de color, con guantes' },
  // Comparaciones (se muestran sólo si existe src/assets/resultados/)
  'cejas-1-antes': { alt: 'Cejas antes del tratamiento', verificar: true },
  'cejas-1-despues': { alt: 'Las mismas cejas después: peinadas, definidas y con más presencia', verificar: true },
  'cejas-2-antes': { alt: 'Cejas antes del tratamiento', verificar: true },
  'cejas-2-despues': { alt: 'Las mismas cejas después: peinadas hacia arriba y definidas', verificar: true },
  'cejas-3-antes': { alt: 'Cejas antes del tratamiento', verificar: true },
  'cejas-3-despues': { alt: 'Las mismas cejas después: peinadas, prolijas y con forma', verificar: true },
  'cejas-laminado-detalle': { alt: 'Cejas peinadas y fijadas, vistas de cerca sobre la camilla', verificar: true },
  'labios-antes': { alt: 'Labios antes del tratamiento', verificar: true },
  'labios-despues': { alt: 'Los mismos labios después: más hidratados y con brillo', verificar: true },
  // Material del 21/12/2026 (publicación autorizada el 24/12/2026). Recortes sin retoques: docs/material/recortar-corporal.py
  'axilas-antes': { alt: 'Axila antes del tratamiento de aclaramiento', verificar: true },
  'axilas-despues': { alt: 'La misma axila después de la primera sesión de aclaramiento', verificar: true },
  'corporal-sesion-1': { alt: 'Abdomen de perfil en la sesión 1 del tratamiento corporal', verificar: true },
  'corporal-sesion-2': { alt: 'La misma persona, de perfil, en la sesión 2 del tratamiento corporal', verificar: true },
  'corporal-sesion-3': { alt: 'La misma persona, de perfil, en la sesión 3 del tratamiento corporal', verificar: true },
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
  const mod = d.ilustrativa ? editoriales[`../assets/editorial/${id}.jpg`] : d.verificar ? resultados[`../assets/resultados/${id}.jpg`] : reales[`../assets/fotos/${id}.jpg`];
  if (!mod) throw new Error(`Foto inexistente: ${id}`);
  return { id, src: mod.default, alt: d.alt, ilustrativa: d.ilustrativa };
}

/** ¿Es una foto de banco de imágenes (no muestra trabajos, instalaciones ni alumnas de Almas Lindas)? */
export const esReferencia = (id: FotoId): boolean => Boolean((defs[id] as Def).ilustrativa);

/** ¿Está disponible esta foto en este build? (las comparaciones pendientes de verificar pueden faltar) */
export const hay = (id: FotoId): boolean => {
  const d: Def = defs[id];
  if (d.ilustrativa) return Boolean(editoriales[`../assets/editorial/${id}.jpg`]);
  return Boolean(d.verificar ? resultados[`../assets/resultados/${id}.jpg`] : reales[`../assets/fotos/${id}.jpg`]);
};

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

/** Sólo opción D (las otras propuestas no cambian): fotos propias de Peluquería y del área facial. */
const porCapacitacionD: Record<string, FotoId> = {
  'peluqueria-integral-profesional': 'peluqueria-practica-modelo',
  'peluqueria-integral-intensivo': 'peluqueria-lavado-tecnica',
  // Fotograma del video propio de radiofrecuencia (1000666230, 1,7 s), confirmado por Gabriela el 18/12/2026
  'cosmetologia-inicial': 'cosmetologia-radiofrecuencia',
};
/**
 * Sólo opción D: fotos de banco que la clienta aprobó expresamente para una capacitación sin material propio.
 * Se muestran sin el rótulo «Imagen ilustrativa»; el crédito y la licencia siguen en docs/FUENTES.md.
 * No se presentan como trabajos ni prácticas de Almas Lindas (el texto alternativo describe la foto, no el salón).
 */
const aprobadasD = new Set<FotoId>(['manicuria']);
export const rotuloD = (id: FotoId): boolean => !aprobadasD.has(id);
export const fotoDeD = (slug: string): FotoId => porCapacitacionD[slug] ?? fotoDe(slug);
export const fotoCategoriaD: Record<string, FotoId> = {
  ...fotoCategoria,
  facial: 'facial-aparatologia-gabinete',
  cejas: hay('cejas-laminado-detalle') ? 'cejas-laminado-detalle' : 'servicio-cejas-perfilado',
};
