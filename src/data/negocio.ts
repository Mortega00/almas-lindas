/**
 * Datos comerciales confirmados de Almas Lindas. Fuente única: dirección, teléfono, Instagram y Maps
 * se leen siempre de acá (textos, footer, enlaces y datos estructurados).
 */
export const negocio = {
  nombre: 'Almas Lindas',
  nombreCompleto: 'Almas Lindas — Estética & Formación',
  descripcion: 'Centro de estética y formación profesional: tratamientos faciales, de cejas, capilares, de labios y corporales, y cursos y talleres presenciales con práctica en el salón.',
  responsable: 'Gaby Coronel',
  whatsapp: { numeroInternacional: '5491128738528', visible: '11 2873-8528', e164: '+5491128738528' },
  instagram: { usuario: 'almas__lindas', url: 'https://www.instagram.com/almas__lindas/' },
  direccion: {
    calle: 'Sáenz 114',
    entreCalles: 'entre Pellegrini y Alem',
    localidad: 'Lomas de Zamora',
    provincia: 'Buenos Aires',
    pais: 'AR',
  },
  mapsUrl: 'https://maps.app.goo.gl/ginKD4rqcgpMeGs78',
  gaby: { nombre: 'Gaby Coronel', rol: 'Directora y docente de Almas Lindas' },
  certificadora: 'Cámara Argentina para la Formación Profesional y la Capacitación Laboral',
  /**
   * Alumnos formados (respaldo bajo el hero). Dato informado por NODO; falta que Gabriela lo confirme
   * antes de publicarlo como afirmación institucional definitiva. Para cambiarlo, editar sólo `valor`.
   */
  alumnosFormados: { valor: 70, prefijo: '+', confirmado: false },
};

/** Dirección en una línea: «Sáenz 114, entre Pellegrini y Alem, Lomas de Zamora, Buenos Aires». */
export const direccionLinea = () => {
  const d = negocio.direccion;
  return `${d.calle}, ${d.entreCalles}, ${d.localidad}, ${d.provincia}`;
};
