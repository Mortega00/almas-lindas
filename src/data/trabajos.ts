/**
 * «Trabajos y prácticas» de la opción D.
 * - Resultados: trabajos terminados y transformaciones reales hechas en Almas Lindas (tratamientos y prácticas).
 * - Momentos: cómo se vive y se aprende en el salón.
 * Cada comparación es de la misma persona y el mismo trabajo. Si una foto no está disponible en el build
 * (comparaciones pendientes de verificar), el ítem no aparece.
 * `inicio`: aparece en la selección breve de la página de inicio (sin repetir fotos del hero).
 * `alto`: en la grilla completa de tres columnas ocupa dos filas. El orden de Resultados está pensado para que
 * la grilla cierre pareja: dos comparaciones apaisadas junto a una foto vertical larga, etc.
 */
import { hay, type FotoId } from './fotos';

export type ItemTrabajo =
  | { tipo: 'foto'; id: FotoId; t: string; position?: string; inicio?: boolean; alto?: boolean }
  | { tipo: 'comparacion'; antes: FotoId; despues: FotoId; t: string; modo: 'deslizador' | 'par'; inicio?: boolean; alto?: boolean; chica?: boolean }
  | { tipo: 'evolucion'; fotos: FotoId[]; t: string; d: string; inicio?: false; alto?: false };

// `chica`: material de baja resolución, no se agranda a dos columnas para que no pierda nitidez.
const axilas: ItemTrabajo = { tipo: 'comparacion', antes: 'axilas-antes', despues: 'axilas-despues', t: 'Aclaramiento de axilas: antes y después de la primera sesión', modo: 'deslizador', chica: true };
const evolucionCorporal: ItemTrabajo = {
  tipo: 'evolucion', fotos: ['corporal-sesion-1', 'corporal-sesion-2', 'corporal-sesion-3'],
  t: 'Evolución del tratamiento corporal',
  d: 'Te compartimos el seguimiento de un tratamiento realizado en nuestro salón a lo largo de tres sesiones.',
};

const resultadosTodos: ItemTrabajo[] = [
  { tipo: 'comparacion', antes: 'cejas-1-antes', despues: 'cejas-1-despues', t: 'Cejas peinadas y con más presencia', modo: 'deslizador' },
  { tipo: 'foto', id: 'capilar-resultado-lacio-oscuro', t: 'Lacio profundo, con brillo de punta a punta', position: '50% 30%', alto: true },
  { tipo: 'comparacion', antes: 'labios-antes', despues: 'labios-despues', t: 'Labios más hidratados', modo: 'deslizador' },
  { tipo: 'comparacion', antes: 'cejas-2-antes', despues: 'cejas-2-despues', t: 'Cejas definidas y peinadas hacia arriba', modo: 'par' },
  { tipo: 'foto', id: 'capilar-resultado-castano-brillo', t: 'Castaño largo, lacio y luminoso', position: '50% 30%' },
  { tipo: 'comparacion', antes: 'cejas-3-antes', despues: 'cejas-3-despues', t: 'Cejas con forma y prolijas', modo: 'deslizador', alto: true },
  { tipo: 'foto', id: 'servicio-cejas-laminado', t: 'Laminado de cejas' },
  { tipo: 'foto', id: 'servicio-cejas-perfilado', t: 'Diseño y perfilado de cejas' },
  { tipo: 'comparacion', antes: 'capilar-alisado-antes', despues: 'capilar-alisado-despues', t: 'De ondas con frizz a un lacio con brillo', modo: 'deslizador', inicio: true },
  { tipo: 'foto', id: 'barberia-fade-terminacion', t: 'Degradado con terminación prolija', position: '50% 30%', inicio: true },
  { tipo: 'foto', id: 'colorimetria-barberia-platinado', t: 'Platinado en un corte masculino', position: '50% 35%', inicio: true },
  evolucionCorporal,
  axilas,
  { tipo: 'foto', id: 'servicio-capilar-resultado', t: 'Largo y lacio, con reflejos cobrizos', position: '50% 35%' },
];

const momentosTodos: ItemTrabajo[] = [
  { tipo: 'foto', id: 'barberia-practica-dos-alumnos', t: 'Primeros cortes con modelos reales', inicio: true },
  { tipo: 'foto', id: 'practica-guiada-docente-color', t: 'La docente al lado, en cada paso', inicio: true },
  { tipo: 'foto', id: 'alisado-fotonico-equipo-salon', t: 'Luz azul y guantes: el alisado fotónico de cerca' },
  { tipo: 'foto', id: 'practica-peluqueria-salon', t: 'Trabajando juntas un mismo cabello' },
  { tipo: 'foto', id: 'colorimetria-clase-teorica-estrella', t: 'La mesa de color, antes de pasar a la práctica' },
  { tipo: 'foto', id: 'peluqueria-corte-modelos', t: 'Tijera en mano, bajo nuestro cartel' },
  { tipo: 'foto', id: 'colorimetria-apuntes-colores-frios', t: 'Apuntes para repasar en casa', inicio: true },
  { tipo: 'foto', id: 'colorimetria-aplicacion-alumna', t: 'Preparando la primera aplicación de color' },
  { tipo: 'foto', id: 'facial-cabezal-frente', t: 'Aparatología facial en el gabinete, con guantes y gel' },
];

const disponible = (x: ItemTrabajo) => (x.tipo === 'foto' ? hay(x.id) : x.tipo === 'evolucion' ? x.fotos.every(hay) : hay(x.antes) && hay(x.despues));
export const resultados = resultadosTodos.filter(disponible);
export const momentos = momentosTodos.filter(disponible);

/** Tratamientos (D): resultados reales debajo de cada área. Sin indicar si fue un servicio o una práctica. */
const porCategoria: Record<string, ItemTrabajo[]> = {
  cejas: [
    { tipo: 'comparacion', antes: 'cejas-1-antes', despues: 'cejas-1-despues', t: 'Cejas peinadas y con más presencia', modo: 'deslizador' },
    { tipo: 'comparacion', antes: 'cejas-2-antes', despues: 'cejas-2-despues', t: 'Cejas definidas y peinadas hacia arriba', modo: 'par' },
    { tipo: 'comparacion', antes: 'cejas-3-antes', despues: 'cejas-3-despues', t: 'Cejas con forma y prolijas', modo: 'deslizador' },
  ],
  // Facial: procedimiento en el gabinete (no es un resultado). Técnica a confirmar: no se asocia a un tratamiento puntual
  facial: [
    { tipo: 'foto', id: 'facial-cabezal-frente', t: 'Cabezal redondo sobre la frente, con gel conductor', position: '50% 30%' },
    { tipo: 'foto', id: 'facial-cabezal-mejilla', t: 'El cabezal sobre la mejilla, siempre con guantes', position: '80% 50%' },
  ],
  capilar: [
    { tipo: 'comparacion', antes: 'capilar-alisado-antes', despues: 'capilar-alisado-despues', t: 'De ondas con frizz a un lacio con brillo', modo: 'deslizador' },
    { tipo: 'foto', id: 'capilar-resultado-lacio-oscuro', t: 'Lacio profundo, con brillo de punta a punta', position: '50% 30%' },
    { tipo: 'foto', id: 'capilar-resultado-castano-brillo', t: 'Castaño largo, lacio y luminoso', position: '50% 30%' },
  ],
  corporal: [evolucionCorporal, axilas],
};
export const resultadosCategoria = (id: string) => (porCategoria[id] ?? []).filter(disponible);
/** Áreas cuyo bloque muestra el procedimiento y no resultados terminados. */
export const esProcedimiento = (id: string) => id === 'facial';

/** Comparación que reemplaza a la foto ilustrativa del área, si está disponible. */
const ladoCategoria: Record<string, ItemTrabajo> = {
  labios: { tipo: 'comparacion', antes: 'labios-antes', despues: 'labios-despues', t: 'Labios más hidratados, antes y después', modo: 'deslizador' },
};
export const comparacionCategoria = (id: string) => { const x = ladoCategoria[id]; return x && disponible(x) && x.tipo === 'comparacion' ? x : undefined; };

/** Foto propia de un tratamiento puntual (laminado y perfilado no comparten foto). */
export const fotoServicio: Record<string, FotoId> = {
  'diseno-perfilado': 'servicio-cejas-perfilado',
  'brow-lamination': 'servicio-cejas-laminado',
};

/** Resultado real que se muestra dentro de la ficha de un tratamiento puntual. */
export const resultadoServicio = (id: string): ItemTrabajo | undefined => {
  const x = ({ 'aclaramiento-axilas': axilas, 'reductor-corporal': evolucionCorporal } as Record<string, ItemTrabajo>)[id];
  return x && disponible(x) ? x : undefined;
};
