/**
 * Convocatorias (inicios, días y horarios) de cada capacitación.
 *
 * Por ahora NO se publican: las fechas conocidas salen de posteos históricos de Instagram y no están
 * confirmadas como próximas convocatorias. Las fechas y horarios se consultan por WhatsApp.
 *
 * Fuentes (dic. 2026): flyers de WhatsApp de diciembre de 2026 (Tratamientos Capilares, Barbería N1, Cosmetología,
 * Colorimetría Inicial, Peluquería Integral y Manicuría). Los flyers no indican el año: se asume enero de 2027
 * porque los días de la semana coinciden con ese mes (salvo la discrepancia de Barbería, ver abajo). A confirmar con Gabriela.
 * Máster en Colorimetría Avanzada: la fecha sale de un posteo anterior y no figura en los flyers nuevos.
 *
 * Para publicar una convocatoria cuando la clienta lo pida:
 *   1. Cargar o editar la entrada en `convocatorias` (inicio en formato AAAA-MM-DD, días, horario).
 *   2. Marcarla con `publicar: true`.
 *   3. Cambiar `publicarFechas` a `true`.
 * Las convocatorias vencidas quedan fuera del build automáticamente. Si no hay ninguna publicable,
 * la sección no aparece (no se muestran campos vacíos).
 */
export const publicarFechas = false;

export type EstadoConvocatoria = 'abierta' | 'ultimos-lugares' | 'completa' | 'a-confirmar';

export interface Convocatoria {
  id: string;
  capacitacion: string;
  inicio: string | null;
  dias: string[];
  horario?: string;
  cupoMaximo?: number;
  estado: EstadoConvocatoria;
  observaciones?: string;
  publicar: boolean;
}


export const convocatorias: Convocatoria[] = [
  {
    id: 'barberia-2027-01',
    capacitacion: 'barberia-nivel-1',
    inicio: '2027-01-04',
    dias: ['lunes', 'miércoles'],
    horario: '18:00',
    estado: 'a-confirmar',
    // El flyer dice «Lunes 4 y Miércoles 7»: el 7 de enero de 2027 es jueves (el miércoles es el 6). Confirmar.
    observaciones: 'Fecha del segundo encuentro a confirmar.',
    publicar: false,
  },
  {
    id: 'capilares-2027-01',
    capacitacion: 'tratamientos-capilares',
    inicio: '2027-01-08',
    dias: ['viernes'],
    horario: '17:00',
    estado: 'abierta',
    publicar: false,
  },
  {
    id: 'peluqueria-intensivo-2027-01',
    capacitacion: 'peluqueria-integral-intensivo',
    inicio: '2027-01-12',
    dias: ['martes', 'jueves'],
    horario: '13:00',
    estado: 'abierta',
    publicar: false,
  },
  {
    id: 'cosmetologia-2027-01-mie',
    capacitacion: 'cosmetologia-inicial',
    inicio: '2027-01-13',
    dias: ['miércoles'],
    horario: '14:00',
    estado: 'abierta',
    observaciones: 'Hay otra comisión los viernes a las 10 h.',
    publicar: false,
  },
  {
    id: 'colorimetria-2027-01',
    capacitacion: 'colorimetria-inicial',
    inicio: '2027-01-14',
    dias: ['jueves'],
    horario: '17:00',
    estado: 'abierta',
    publicar: false,
  },
  {
    id: 'cosmetologia-2027-01-vie',
    capacitacion: 'cosmetologia-inicial',
    inicio: '2027-01-15',
    dias: ['viernes'],
    horario: '10:00',
    estado: 'abierta',
    observaciones: 'Hay otra comisión los miércoles a las 14 h.',
    publicar: false,
  },
  {
    id: 'master-2027-01',
    capacitacion: 'master-colorimetria-avanzada',
    inicio: '2027-01-16',
    dias: ['sábado'],
    horario: '13:00',
    estado: 'abierta',
    publicar: false,
  },
  {
    id: 'peluqueria-2027-01',
    capacitacion: 'peluqueria-integral-profesional',
    inicio: '2027-01-16',
    dias: ['sábado'],
    horario: '17:00',
    estado: 'abierta',
    publicar: false,
  },
  // Sin fecha ni horario en las fuentes disponibles:
  {
    id: 'cejas-2027',
    capacitacion: 'taller-de-cejas',
    inicio: null,
    dias: [],
    estado: 'a-confirmar',
    publicar: false,
  },
  {
    id: 'alisado-2027',
    capacitacion: 'alisado-fotonico-laser',
    inicio: null,
    dias: [],
    estado: 'a-confirmar',
    publicar: false,
  },
  {
    id: 'manicuria-2027-01',
    capacitacion: 'manicuria-inicial',
    inicio: '2027-01-12',
    dias: ['martes'],
    horario: '11:00',
    estado: 'abierta',
    // Flyer: «Comienza Martes 12/1 a las 11 hs · Duración 2 Meses · 1 vez por semana».
    publicar: false,
  },
  {
    id: 'manicuria-2027-01-mie',
    capacitacion: 'manicuria-inicial',
    inicio: '2027-01-13',
    dias: ['miércoles'],
    horario: '10:00',
    estado: 'a-confirmar',
    // Informada por NODO el 17/12/2026 como posible convocatoria: miércoles 13 de enero de 2027, 10 h.
    // A confirmar con Gabriela: que sea de Manicuría Inicial y si es un segundo grupo o reemplaza al del martes 12, 11 h.
    // No se sobrescribe la entrada del flyer hasta tener esa confirmación.
    observaciones: 'Posible convocatoria: confirmar capacitación y si convive con la del martes 12.',
    publicar: false,
  },
];

export const estadoTexto: Record<EstadoConvocatoria, string> = {
  abierta: 'Inscripción abierta',
  'ultimos-lugares': 'Últimos lugares',
  completa: 'Cupo completo',
  'a-confirmar': 'Fecha a confirmar',
};

const MESES = ['enero', 'febrero', 'marzo', 'abril', 'mayo', 'junio', 'julio', 'agosto', 'septiembre', 'octubre', 'noviembre', 'diciembre'];
const DIAS = ['domingo', 'lunes', 'martes', 'miércoles', 'jueves', 'viernes', 'sábado'];

export function parseFecha(iso: string): Date {
  const [y, m, d] = iso.split('-').map(Number);
  return new Date(y, m - 1, d, 12);
}
export function fechaLarga(iso: string): string {
  const f = parseFecha(iso);
  return `${DIAS[f.getDay()]} ${f.getDate()} de ${MESES[f.getMonth()]}`;
}
export function mesNombre(mes: number): string {
  return MESES[mes];
}
export function horaTexto(h?: string): string {
  if (!h) return '';
  const [hh, mm] = h.split(':');
  return mm === '00' ? `${Number(hh)} h` : `${Number(hh)}:${mm} h`;
}
export function diasTexto(d: string[]): string {
  if (!d.length) return '';
  if (d.length === 1) return `${d[0]}`;
  return `${d.slice(0, -1).join(', ')} y ${d[d.length - 1]}`;
}

/** Convocatorias publicables, ordenadas; las fechadas que ya pasaron quedan fuera del build. */
export function proximas(hoy = new Date()): Convocatoria[] {
  if (!publicarFechas) return [];
  const limite = new Date(hoy.getFullYear(), hoy.getMonth(), hoy.getDate() - 1);
  return convocatorias
    .filter((c) => c.publicar && (!c.inicio || parseFecha(c.inicio) >= limite))
    .sort((a, b) => (a.inicio ?? '9999').localeCompare(b.inicio ?? '9999'));
}
export function convocatoriasDe(slug: string, hoy = new Date()): Convocatoria[] {
  return proximas(hoy).filter((c) => c.capacitacion === slug);
}
