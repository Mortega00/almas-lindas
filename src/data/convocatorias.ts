/** Próximos inicios publicados por Almas Lindas. Se muestran como información dentro de cada capacitación. */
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
    inicio: null,
    dias: ['lunes', 'miércoles'],
    horario: '18:00',
    estado: 'a-confirmar',
    publicar: true,
  },
  {
    id: 'capilares-2027-01',
    capacitacion: 'tratamientos-capilares',
    inicio: '2027-01-08',
    dias: ['viernes'],
    horario: '17:00',
    estado: 'abierta',
    publicar: true,
  },
  {
    id: 'peluqueria-intensivo-2027-01',
    capacitacion: 'peluqueria-integral-intensivo',
    inicio: '2027-01-12',
    dias: ['martes', 'jueves'],
    horario: '13:00',
    estado: 'abierta',
    publicar: true,
  },
  {
    id: 'cosmetologia-2027-01-mie',
    capacitacion: 'cosmetologia-inicial',
    inicio: '2027-01-13',
    dias: ['miércoles'],
    horario: '14:00',
    estado: 'abierta',
    observaciones: 'Hay otra comisión los viernes a las 10 h.',
    publicar: true,
  },
  {
    id: 'colorimetria-2027-01',
    capacitacion: 'colorimetria-inicial',
    inicio: '2027-01-14',
    dias: ['jueves'],
    horario: '17:00',
    estado: 'abierta',
    publicar: true,
  },
  {
    id: 'cosmetologia-2027-01-vie',
    capacitacion: 'cosmetologia-inicial',
    inicio: '2027-01-15',
    dias: ['viernes'],
    horario: '10:00',
    estado: 'abierta',
    observaciones: 'Hay otra comisión los miércoles a las 14 h.',
    publicar: true,
  },
  {
    id: 'master-2027-01',
    capacitacion: 'master-colorimetria-avanzada',
    inicio: '2027-01-16',
    dias: ['sábado'],
    horario: '13:00',
    estado: 'abierta',
    publicar: true,
  },
  {
    id: 'peluqueria-2027-01',
    capacitacion: 'peluqueria-integral-profesional',
    inicio: '2027-01-16',
    dias: ['sábado'],
    horario: '17:00',
    estado: 'abierta',
    publicar: true,
  },
  // Anunciados para enero de 2027 sin fecha ni horario publicados:
  {
    id: 'cejas-2027',
    capacitacion: 'taller-de-cejas',
    inicio: null,
    dias: [],
    estado: 'a-confirmar',
    publicar: true,
  },
  {
    id: 'alisado-2027',
    capacitacion: 'alisado-fotonico-laser',
    inicio: null,
    dias: [],
    estado: 'a-confirmar',
    publicar: true,
  },
  {
    id: 'manicuria-2027',
    capacitacion: 'manicuria-inicial',
    inicio: null,
    dias: [],
    estado: 'a-confirmar',
    publicar: true,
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
  const limite = new Date(hoy.getFullYear(), hoy.getMonth(), hoy.getDate() - 1);
  return convocatorias
    .filter((c) => c.publicar && (!c.inicio || parseFecha(c.inicio) >= limite))
    .sort((a, b) => (a.inicio ?? '9999').localeCompare(b.inicio ?? '9999'));
}
export function convocatoriasDe(slug: string, hoy = new Date()): Convocatoria[] {
  return proximas(hoy).filter((c) => c.capacitacion === slug);
}
