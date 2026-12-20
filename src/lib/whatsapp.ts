/**
 * WhatsApp: enlaces, mensajes predefinidos e invitaciones del botón flotante.
 * TODO lo que dice el sitio por WhatsApp se edita acá; los componentes solo eligen el contexto.
 * Sin promesas de resultados ni datos comerciales (precios, cupos, fechas).
 */
import { negocio } from '../data/negocio';

export const waLink = (mensaje: string) =>
  `https://wa.me/${negocio.whatsapp.numeroInternacional}?text=${encodeURIComponent(mensaje)}`;

/** «el curso de Colorimetría Inicial» / «el taller de Cejas». */
const queCapacitacion = (c: { nombre: string; tipo: 'curso' | 'taller' }) =>
  c.tipo === 'taller'
    ? `el ${/^taller/i.test(c.nombre) ? c.nombre.replace(/^Taller/, 'taller') : `taller de ${c.nombre}`}`
    : `el curso de ${c.nombre}`;

/** Áreas de Tratamientos (ids de src/data/servicios.ts) dichas en un mensaje. */
const areas: Record<string, string> = {
  facial: 'los tratamientos faciales',
  cejas: 'los tratamientos de cejas',
  capilar: 'los tratamientos capilares',
  labios: 'los tratamientos de labios',
  corporal: 'los tratamientos corporales',
};

/** Mensajes que se cargan en WhatsApp al tocar un botón. */
export const mensajes = {
  general: () => '¡Hola! Estuve viendo la página de Almas Lindas y me gustaría hacer una consulta.',
  capacitacion: (c: { nombre: string; tipo: 'curso' | 'taller' }) =>
    `¡Hola, Gaby! Estuve viendo la página de Almas Lindas y me gustaría recibir información sobre ${queCapacitacion(c)}.`,
  servicio: (nombre: string) => `¡Hola! Estuve viendo la página de Almas Lindas y quisiera consultar por ${nombre}.`,
  area: (id: string) => `¡Hola! Quisiera consultar por ${areas[id] ?? 'los tratamientos de estética'}.`,
  tratamientos: () => '¡Hola! Estuve viendo la página de Almas Lindas y quisiera consultar por un tratamiento.',
  orientacion: () =>
    '¡Hola! Estuve viendo la página de Almas Lindas y me gustaría empezar a formarme. ¿Me recomiendan por dónde empezar?',
  novedades: (nombre: string) =>
    `¡Hola! Vi en la página de Almas Lindas que ${nombre} está en preparación. ¿Me avisan cuando esté disponible?`,
  nosotros: () => '¡Hola! Estuve viendo la página de Almas Lindas y me gustaría conocerlas un poquito más.',
  trabajos: () => '¡Hola! Vi los trabajos en la página de Almas Lindas y me gustaría hacer una consulta.',
};

/** Invitación breve que muestra el globo del botón flotante, con el mensaje que abre al tocarla. */
export interface Invitacion { texto: string; mensaje: string }

/** Contexto de cada página para el botón flotante: la invitación inicial y, opcional, una segunda por sección. */
export interface ContextoWa {
  /** Clave para no repetir la invitación en la misma sesión. */
  clave: string;
  inicial: Invitacion;
  /** Segunda invitación al llegar a una sección (selector CSS → invitación). Como máximo una por visita. */
  secciones?: Record<string, Invitacion>;
  /** En Tratamientos: el flotante consulta por el área que se está mirando. */
  porArea?: boolean;
}

const inv = {
  trabajos: { texto: '¿Te gustaría lograr un resultado así? Escribinos.', mensaje: mensajes.trabajos() },
  contacto: { texto: 'Estamos para ayudarte. ¡Hablemos!', mensaje: mensajes.general() },
};

export const contextos = {
  inicio: (): ContextoWa => ({
    clave: 'inicio',
    inicial: { texto: '¿Necesitás ayuda? ¡Hablemos! 🩷', mensaje: mensajes.general() },
    secciones: { '#trabajos': inv.trabajos, '#visita': inv.contacto },
  }),
  formacion: (): ContextoWa => ({
    clave: 'formacion',
    inicial: { texto: '¿No sabés por dónde empezar? Te ayudamos 🩷', mensaje: mensajes.orientacion() },
  }),
  capacitacion: (c: { slug: string; nombre: string; tipo: 'curso' | 'taller'; programaCompleto?: boolean }): ContextoWa => ({
    clave: `ficha-${c.slug}`,
    inicial: {
      texto: c.tipo === 'curso' ? '¿Querés saber más sobre este curso? Escribinos.' : '¿Te gustaría aprender esta técnica? Hablemos.',
      mensaje: c.programaCompleto === false ? mensajes.novedades(c.nombre) : mensajes.capacitacion(c),
    },
  }),
  tratamientos: (): ContextoWa => ({
    clave: 'tratamientos',
    inicial: { texto: '¿Buscás un tratamiento para vos? Te asesoramos 🩷', mensaje: mensajes.tratamientos() },
    porArea: true,
  }),
  nosotros: (): ContextoWa => ({
    clave: 'nosotros',
    inicial: { texto: '¿Querés conocernos un poquito más?', mensaje: mensajes.nosotros() },
    secciones: { '#trabajos': inv.trabajos, '#visita': inv.contacto },
  }),
  general: (): ContextoWa => ({ clave: 'general', inicial: { texto: 'Estamos para ayudarte. ¡Hablemos!', mensaje: mensajes.general() } }),
};

/** Mensaje por área, para que el flotante de Tratamientos lo use sin repetir textos en el cliente. */
export const mensajesPorArea = () => Object.fromEntries(Object.keys(areas).map((id) => [id, mensajes.area(id)]));
