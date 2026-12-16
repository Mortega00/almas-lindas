import { negocio } from '../data/negocio';

export const waLink = (mensaje: string) =>
  `https://wa.me/${negocio.whatsapp.numeroInternacional}?text=${encodeURIComponent(mensaje)}`;

export const mensajes = {
  general: () => 'Hola, Gaby! Estuve viendo la página de Almas Lindas y quería hacerte una consulta.',
  capacitacion: (nombre: string, tipo: 'curso' | 'taller') =>
    `Hola, Gaby! Estuve viendo la página de Almas Lindas y me interesa ${tipo === 'taller' ? 'el ' : 'el curso de '}${nombre}. ¿Me pasás la información y las próximas fechas?`,
  servicio: (nombre: string) =>
    `Hola! Estuve viendo la página de Almas Lindas y me gustaría consultar por ${nombre}.`,
  orientacion: () =>
    'Hola, Gaby! Estuve viendo la página de Almas Lindas y quiero empezar a formarme, pero no sé qué me conviene. ¿Me orientás?',
  novedades: (nombre: string) =>
    `Hola, Gaby! Vi en la página de Almas Lindas que ${nombre} está en preparación. ¿Me avisás cuando esté disponible?`,
};
