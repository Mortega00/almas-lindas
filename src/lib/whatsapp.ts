import { negocio } from '../data/negocio';

export const waLink = (mensaje: string) =>
  `https://wa.me/${negocio.whatsapp.numeroInternacional}?text=${encodeURIComponent(mensaje)}`;

/** «el curso de Colorimetría Inicial» / «el taller de Cejas». */
const queCapacitacion = (c: { nombre: string; tipo: 'curso' | 'taller' }) =>
  c.tipo === 'taller'
    ? `el ${/^taller/i.test(c.nombre) ? c.nombre.replace(/^Taller/, 'taller') : `taller de ${c.nombre}`}`
    : `el curso de ${c.nombre}`;

/** Mensajes predefinidos, en voz institucional (no personal). */
export const mensajes = {
  general: () => 'Hola! Estuve viendo la página de Almas Lindas y me gustaría hacer una consulta.',
  capacitacion: (c: { nombre: string; tipo: 'curso' | 'taller' }) =>
    `Hola! Estuve viendo la página de Almas Lindas y me gustaría consultar por ${queCapacitacion(c)}.`,
  servicio: (nombre: string) =>
    `Hola! Estuve viendo la página de Almas Lindas y me gustaría consultar por ${nombre}.`,
  orientacion: () =>
    'Hola! Estuve viendo la página de Almas Lindas y me gustaría empezar a formarme. ¿Me recomiendan por dónde empezar?',
  novedades: (nombre: string) =>
    `Hola! Vi en la página de Almas Lindas que ${nombre} está en preparación. ¿Me avisan cuando esté disponible?`,
};
