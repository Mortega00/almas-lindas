/**
 * Términos y condiciones y Política de privacidad de Almas Lindas — ESTRUCTURA PREPARADA, NO PUBLICADA.
 *
 * Cada documento tiene sus secciones previstas según lo que hace realmente el sitio. Ningún texto legal está
 * redactado ni aprobado: las secciones quedan con `pendiente` (qué dato falta) y SIN contenido.
 * Mientras `publicar` sea false, la página no se genera (src/pages/opcionD/[legal].astro devuelve cero rutas)
 * y el footer no muestra el enlace. Para publicar: completar `texto` de cada sección con el contenido aprobado
 * y pasar `publicar` a true. Ver docs/legales-pendientes.md.
 */
export interface SeccionLegal { titulo: string; texto?: string[]; pendiente: string }
export interface DocumentoLegal { slug: 'terminos' | 'privacidad'; titulo: string; publicar: boolean; actualizado?: string; secciones: SeccionLegal[] }

export const legales: DocumentoLegal[] = [
  {
    slug: 'terminos',
    titulo: 'Términos y condiciones',
    publicar: false,
    secciones: [
      { titulo: 'Quiénes somos', pendiente: 'Razón social o titular, CUIT y domicilio legal (Gaby debe indicarlos).' },
      { titulo: 'Uso del sitio', pendiente: 'Alcance informativo del sitio; aprobación del texto.' },
      { titulo: 'Información de cursos, talleres y tratamientos', pendiente: 'Cómo se informan y actualizan programas, cupos y fechas; quién confirma cada dato.' },
      { titulo: 'Consultas por WhatsApp', pendiente: 'Qué se resuelve por WhatsApp y qué no (el sitio no toma reservas ni pagos).' },
      { titulo: 'Inscripciones', pendiente: 'Condiciones reales de inscripción, seña, cambios y bajas (no inventar: lo define Almas Lindas).' },
      { titulo: 'Certificaciones', pendiente: 'Condiciones de aprobación y asistencia por programa y alcance del aval de la Cámara Argentina.' },
      { titulo: 'Derechos de imagen', pendiente: 'Uso de fotos y videos de alumnas, alumnos, modelos y clientas; cómo pedir que se retire una imagen.' },
      { titulo: 'Contacto', pendiente: 'Canal oficial para reclamos y consultas legales.' },
    ],
  },
  {
    slug: 'privacidad',
    titulo: 'Política de privacidad',
    publicar: false,
    secciones: [
      { titulo: 'Responsable de los datos', pendiente: 'Titular, CUIT, domicilio y correo de contacto para datos personales.' },
      { titulo: 'Qué datos recibimos', pendiente: 'Datos que llegan por WhatsApp, Instagram y en la inscripción (el sitio no tiene formularios ni cuentas).' },
      { titulo: 'Para qué los usamos', pendiente: 'Finalidades reales: responder consultas, gestionar inscripciones y emitir certificados.' },
      { titulo: 'Fotos y certificados', pendiente: 'Autorizaciones de imagen y criterio de ocultamiento de datos en certificados publicados.' },
      { titulo: 'Servicios externos', pendiente: 'Listado definitivo: alojamiento del sitio, WhatsApp, Instagram y Google Maps (enlaces). Hoy el sitio no usa analítica ni cookies propias.' },
      { titulo: 'Tus derechos', pendiente: 'Acceso, rectificación y supresión (Ley 25.326) y el canal para ejercerlos.' },
      { titulo: 'Cambios en esta política', pendiente: 'Fecha de vigencia y aprobación.' },
    ],
  },
];

export const legalesPublicados = legales.filter((l) => l.publicar);
