/**
 * Términos y condiciones y Política de privacidad de Almas Lindas — BORRADORES PARA REVISIÓN.
 *
 * - Redactados a partir de lo que el sitio hace hoy (informativo, sin formularios, cuentas, pagos, reservas,
 *   analítica ni cookies). No inventan datos fiscales, condiciones comerciales, cancelaciones, devoluciones ni
 *   plazos de conservación: todo eso figura como `pendientes`.
 * - Mientras `publicar` sea false la página se genera como BORRADOR: con aviso visible, noindex, fuera del sitemap
 *   y sin enlace en el pie. Solo se llega con la dirección directa, para revisarla.
 * - Para publicar: completar los pendientes con datos confirmados por Almas Lindas, hacer revisar el texto por un
 *   profesional y pasar `publicar` a true. El build se detiene si un documento publicado tiene pendientes.
 * Fuentes normativas y estado: docs/legales-pendientes.md.
 */
export interface SeccionLegal { titulo: string; parrafos: string[]; pendientes?: string[] }
export interface DocumentoLegal { slug: 'terminos' | 'privacidad'; titulo: string; publicar: boolean; actualizado?: string; intro: string; secciones: SeccionLegal[] }

const titular = 'Almas Lindas — Estética & Formación, centro de estética y formación profesional dirigido por Gaby Coronel, con domicilio comercial en Sáenz 114 (entre Pellegrini y Alem), Lomas de Zamora, provincia de Buenos Aires';
const pendTitular = 'Nombre completo o razón social del titular, CUIT y domicilio legal (si es distinto del comercial).';
const pendCorreo = 'Un correo electrónico para consultas sobre datos personales y reclamos (hoy el único canal publicado es WhatsApp).';

export const legales: DocumentoLegal[] = [
  {
    slug: 'terminos',
    titulo: 'Términos y condiciones',
    publicar: false,
    intro: 'Estos términos explican cómo funciona este sitio web y cómo se usa la información que publica. Al navegarlo, aceptás estas condiciones.',
    secciones: [
      {
        titulo: 'Quiénes somos',
        parrafos: [`Este sitio pertenece a ${titular}.`],
        pendientes: [pendTitular],
      },
      {
        titulo: 'Para qué sirve este sitio',
        parrafos: [
          'El sitio es informativo: presenta los cursos, talleres y tratamientos de estética de Almas Lindas y los canales para hacer consultas.',
          'Desde el sitio no se venden productos ni servicios, no se toman reservas ni turnos y no se realizan pagos. Tampoco hay cuentas de usuario ni formularios.',
        ],
      },
      {
        titulo: 'Información de cursos, talleres y tratamientos',
        parrafos: [
          'La duración, la frecuencia, los requisitos, los contenidos y la certificación de cada curso o taller se informan en su ficha. Las fechas de inicio y los cupos se confirman por WhatsApp, porque pueden cambiar.',
          'Las descripciones de los tratamientos son orientativas. Cada tratamiento se evalúa de manera personal y los resultados varían según cada persona. Los tratamientos estéticos no reemplazan la consulta médica o dermatológica.',
          'Ante una diferencia entre lo publicado y lo que se informa personalmente, vale lo que Almas Lindas confirme al momento de la consulta.',
        ],
      },
      {
        titulo: 'Consultas por WhatsApp e Instagram',
        parrafos: [
          'Los botones de WhatsApp abren la aplicación con un mensaje sugerido que podés modificar antes de enviarlo. El mensaje no se envía solo.',
          'WhatsApp e Instagram son servicios de terceros, con sus propias condiciones y políticas de privacidad.',
        ],
      },
      {
        titulo: 'Inscripción a cursos y talleres',
        parrafos: ['La inscripción se coordina directamente con Almas Lindas por WhatsApp. El sitio no inscribe ni reserva lugares.'],
        pendientes: [
          'Cómo se formaliza la inscripción (seña, documentación, a quién se entrega).',
          'Condiciones de cambios, bajas y recuperación de clases, si existen. No se publican hasta que Almas Lindas las defina.',
          'Valores y formas de pago: por decisión de Almas Lindas no se publican en el sitio; confirmar si este documento debe mencionarlos o remitir a la consulta personal.',
        ],
      },
      {
        titulo: 'Certificaciones',
        parrafos: ['Las capacitaciones certificadas otorgan un certificado avalado por la Cámara Argentina para la Formación Profesional y la Capacitación Laboral, según las condiciones de cada programa.'],
        pendientes: ['Condiciones de aprobación y asistencia por programa, y alcance exacto del aval (confirmar con la Cámara o con Almas Lindas).'],
      },
      {
        titulo: 'Fotos, videos y contenidos',
        parrafos: [
          'Las fotos y los videos del sitio muestran trabajos, clases e instalaciones de Almas Lindas, publicados con la autorización de las personas que aparecen. Algunos videos ambientales son material de bancos de imágenes con licencia de uso comercial.',
          'Si aparecés en una imagen y querés que la retiremos, escribinos por WhatsApp y la quitamos del sitio.',
          'Los textos, fotos, videos y la marca Almas Lindas no pueden copiarse ni usarse con fines comerciales sin autorización.',
        ],
        pendientes: ['Confirmar que todas las personas que aparecen en fotos y videos dieron su autorización.', 'Plazo con el que se compromete Almas Lindas a retirar una imagen cuando se lo piden.'],
      },
      {
        titulo: 'Enlaces a otros sitios',
        parrafos: ['El sitio enlaza a WhatsApp, Instagram y Google Maps. Almas Lindas no controla esos servicios ni es responsable de su contenido o funcionamiento.'],
      },
      {
        titulo: 'Cambios en estos términos',
        parrafos: ['Almas Lindas puede actualizar estos términos. La fecha de la última actualización figura al principio de esta página.'],
        pendientes: ['Fecha de vigencia de la primera versión aprobada.'],
      },
      {
        titulo: 'Contacto',
        parrafos: ['Para consultas o reclamos sobre el sitio, escribinos por WhatsApp al 11 2873-8528 o acercate a Sáenz 114, Lomas de Zamora.'],
        pendientes: [pendCorreo, 'Jurisdicción y ley aplicable: la debe indicar el profesional que revise el documento.'],
      },
    ],
  },
  {
    slug: 'privacidad',
    titulo: 'Política de privacidad',
    publicar: false,
    intro: 'Esta política explica qué datos personales recibe Almas Lindas, para qué los usa y cómo podés ejercer tus derechos, según la Ley 25.326 de Protección de los Datos Personales.',
    secciones: [
      {
        titulo: 'Responsable de los datos',
        parrafos: [`El responsable de los datos es ${titular}.`],
        pendientes: [pendTitular, pendCorreo],
      },
      {
        titulo: 'Qué datos recibimos',
        parrafos: [
          'El sitio no tiene formularios, cuentas de usuario ni registro: navegarlo no requiere darnos ningún dato.',
          'Recibimos datos solo cuando nos escribís por WhatsApp o Instagram (por ejemplo, tu nombre, tu número o usuario y lo que nos contás en el mensaje) y cuando te inscribís a un curso o taller.',
        ],
        pendientes: ['Qué datos se piden en la inscripción (por ejemplo DNI para el certificado) y dónde se guardan.'],
      },
      {
        titulo: 'Para qué los usamos',
        parrafos: [
          'Usamos tus datos para responder tus consultas, coordinar tratamientos, gestionar inscripciones y, cuando corresponde, emitir certificados.',
          'No vendemos tus datos ni los usamos para publicidad de terceros.',
        ],
        pendientes: ['Si los datos se comparten con la Cámara Argentina (u otra entidad) para emitir certificados, indicarlo acá con su finalidad.', 'Plazo durante el cual se conservan los datos de consultas e inscripciones.'],
      },
      {
        titulo: 'Imágenes y certificados',
        parrafos: [
          'Publicamos fotos y videos de clases y trabajos solo con la autorización de las personas que aparecen. Podés pedir que retiremos una imagen en cualquier momento.',
          'Cuando mostramos certificados, ocultamos los datos personales (como el número de documento) y los códigos de verificación.',
        ],
        pendientes: ['Cómo se registra la autorización de imagen (escrita, por mensaje) y, en menores de edad, la de su responsable.'],
      },
      {
        titulo: 'Servicios externos y almacenamiento en tu navegador',
        parrafos: [
          'El sitio no usa cookies, analítica ni publicidad. Las tipografías, las fotos y los videos se sirven desde el mismo sitio.',
          'El servicio de alojamiento del sitio puede registrar datos técnicos de las visitas (como la dirección IP) para su funcionamiento y seguridad.',
          'Los botones de WhatsApp, Instagram y Google Maps te llevan a esos servicios, que tratan tus datos según sus propias políticas.',
          'El navegador guarda, solo durante la visita (almacenamiento de sesión), si ya viste o cerraste la invitación de WhatsApp y el último filtro de cursos que elegiste. No se envía a ningún servidor y se borra al cerrar la pestaña.',
        ],
        pendientes: ['Nombre del servicio de alojamiento definitivo cuando el sitio pase al dominio propio (hoy, GitHub Pages).'],
      },
      {
        titulo: 'Tus derechos',
        parrafos: [
          'Podés pedir en cualquier momento acceder a tus datos, corregirlos, actualizarlos o pedir que los eliminemos. El acceso es gratuito a intervalos no menores a seis meses, salvo que acredites un interés legítimo (Ley 25.326, art. 14).',
          'Respondemos los pedidos de acceso dentro de los 10 días corridos y los de rectificación o supresión dentro de los 5 días hábiles (Ley 25.326, arts. 14 y 16).',
          'La Agencia de Acceso a la Información Pública, en su carácter de órgano de control de la Ley 25.326, tiene la atribución de atender las denuncias y reclamos que interpongan quienes resulten afectados en sus derechos por incumplimiento de las normas vigentes en materia de protección de datos personales.',
        ],
        pendientes: ['Canal formal para ejercer estos derechos (correo o domicilio), además de WhatsApp.', 'Confirmar con un profesional el texto vigente de la leyenda de la AAIP (Resolución AAIP 14/2018).'],
      },
      {
        titulo: 'Seguridad',
        parrafos: ['Tomamos medidas razonables para que los datos que nos das se usen solo para los fines indicados y no se pierdan ni se divulguen.'],
        pendientes: ['Describir cómo se guardan los datos de inscripción (papel, planilla, teléfono) para que la frase sea verificable.'],
      },
      {
        titulo: 'Cambios en esta política',
        parrafos: ['Si cambia esta política, publicamos la nueva versión en esta página con su fecha de actualización.'],
        pendientes: ['Fecha de vigencia de la primera versión aprobada.'],
      },
    ],
  },
];

for (const l of legales) {
  if (l.publicar && l.secciones.some((s) => s.pendientes?.length)) throw new Error(`«${l.titulo}» no puede publicarse: tiene datos pendientes.`);
}
export const legalesPublicados = legales.filter((l) => l.publicar);
