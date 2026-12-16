import { convocatoriasDe, fechaLarga, diasTexto, horaTexto } from '../data/convocatorias';
import type { Capacitacion } from '../data/formacion';

/** Texto breve del próximo inicio publicado (sólo información; se confirma por WhatsApp). */
export function proximoTexto(slug: string): string | null {
  const cs = convocatoriasDe(slug, new Date(2026, 11, 16));
  if (!cs.length) return null;
  const c = cs[0];
  if (!c.inicio) return 'Próximo inicio: fecha a confirmar';
  return `Próximo inicio: ${fechaLarga(c.inicio)}${c.horario ? ` · ${horaTexto(c.horario)}` : ''}`;
}
export function inicios(slug: string) {
  return convocatoriasDe(slug, new Date(2026, 11, 16)).map((c) => ({
    id: c.id,
    fecha: c.inicio ? fechaLarga(c.inicio) : null,
    dias: diasTexto(c.dias),
    hora: horaTexto(c.horario),
    obs: c.observaciones,
  }));
}
/** Línea de datos para índices: duración · frecuencia. */
export function datosCortos(c: Capacitacion): string {
  return [c.duracion, c.frecuencia].filter(Boolean).join(' · ') || (c.programaCompleto ? '' : 'Programa en preparación');
}

import { proximas } from '../data/convocatorias';
import { porSlug } from '../data/formacion';
/** Próximos inicios publicados de todas las capacitaciones (información, no agenda). */
export function listaFechas() {
  return proximas(new Date(2026, 11, 16)).map((c) => {
    const cap = porSlug(c.capacitacion);
    return {
      id: c.id,
      slug: cap.slug,
      nombre: cap.nombreCorto ?? cap.nombre,
      tipo: cap.tipo,
      fecha: c.inicio ? fechaLarga(c.inicio) : null,
      dia: c.inicio ? Number(c.inicio.slice(8, 10)) : null,
      mes: c.inicio ? ['ene', 'feb', 'mar', 'abr', 'may', 'jun', 'jul', 'ago', 'sep', 'oct', 'nov', 'dic'][Number(c.inicio.slice(5, 7)) - 1] : null,
      detalle: [diasTexto(c.dias), horaTexto(c.horario)].filter(Boolean).join(' · '),
    };
  });
}
