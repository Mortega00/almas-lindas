/**
 * Términos y condiciones y Política de privacidad de Almas Lindas.
 *
 * ESTADO: textos terminados, pendientes de la aprobación de Gabriela y de la revisión jurídica final.
 *
 * PARA PUBLICAR un documento, una vez aprobado: escribir en `vigencia` (abajo) la fecha de publicación.
 * Con ese único cambio se quita el aviso de versión para validar, aparece la fecha de vigencia, se activa el enlace
 * en el pie y la página entra en el sitemap. Sin fecha no se publica.
 *
 * - Datos del establecimiento confirmados por Gabriela el 20/12/2026.
 * - La privacidad describe solo lo que el sitio hace (auditado en el código): no agregar tratamientos de datos ni
 *   procedimientos internos que no existan.
 * - Términos no fija condiciones comerciales (inscripción, cancelación, devolución): no están definidas.
 * Fuentes normativas y estado: docs/legales-pendientes.md.
 */
export interface SeccionLegal { titulo: string; parrafos: string[]; lista?: string[]; cierre?: string[] }
export interface DocumentoLegal { slug: 'terminos' | 'privacidad'; titulo: string; vigencia?: string; intro: string; secciones: SeccionLegal[] }

const negocio = 'Almas Lindas — Estética & Formación';
const titular = 'Gabriela Gisela Coronel';
const cuit = '27-36532642-3';
const domicilio = 'Sáenz 114, Lomas de Zamora, Buenos Aires, Argentina';
const whatsapp = '+54 9 11 2873-8528';
/** Alojamiento actual. Actualizar al migrar al hosting definitivo (también revisar qué datos técnicos registra). */
const alojamiento = 'GitHub Pages (GitHub, Inc.)';
/** Fecha de publicación definitiva de cada documento aprobado, por ejemplo '15 de enero de 2027'. Vacía = sin publicar. */
const vigencia: Record<DocumentoLegal['slug'], string | undefined> = { terminos: undefined, privacidad: undefined };

export const legales: DocumentoLegal[] = [
  {
    slug: 'terminos',
    titulo: 'Términos y condiciones',
    vigencia: vigencia.terminos,
    intro: 'Estas condiciones explican cómo funciona nuestro sitio web y cómo se usa la información que publicamos.',
    secciones: [
      {
        titulo: '1. Información general',
        parrafos: [
          `El presente sitio web pertenece a ${negocio}, cuya titular es ${titular}, CUIT ${cuit}, con establecimiento ubicado en ${domicilio}.`,
          'Nuestro sitio tiene como finalidad brindar información sobre los cursos, talleres y tratamientos que ofrecemos, facilitar las consultas y acercarte a nuestro espacio.',
        ],
      },
      {
        titulo: '2. Información sobre nuestros servicios',
        parrafos: [
          'A través de nuestra página podés conocer las capacitaciones, programas de estudio, tratamientos y demás actividades que ofrecemos.',
          'La disponibilidad, las fechas de inicio, los horarios, los cupos y los aranceles deben confirmarse mediante nuestros canales oficiales antes de contratar un servicio o inscribirse en una capacitación.',
          'Nos comprometemos a brindar información clara y actualizada sobre nuestras propuestas.',
        ],
      },
      {
        titulo: '3. Consultas e inscripciones',
        parrafos: [
          'Las consultas se realizan principalmente a través de nuestro WhatsApp oficial. Los botones del sitio abren WhatsApp con un mensaje sugerido que podés modificar antes de enviarlo; el mensaje no se envía solo.',
          'El envío de una consulta no implica una inscripción, una reserva de turno ni la contratación de un servicio. El sitio no inscribe, no reserva lugares y no procesa pagos.',
          'Las condiciones particulares de cada capacitación o tratamiento se informan antes de concretar su contratación.',
        ],
      },
      {
        titulo: '4. Formación y certificaciones',
        parrafos: [
          'Las características, los contenidos, la duración, las modalidades de evaluación y las condiciones de certificación se detallan en el programa de cada capacitación.',
          'Cuando una capacitación cuenta con certificación avalada por la Cámara Argentina para la Formación Profesional y la Capacitación Laboral, se informa expresamente en su ficha.',
          'La entrega de certificados está sujeta al cumplimiento de las condiciones académicas de cada programa.',
        ],
      },
      {
        titulo: '5. Tratamientos y resultados',
        parrafos: [
          'Los tratamientos se realizan considerando las características y necesidades de cada persona. Los resultados pueden variar según las condiciones individuales y el procedimiento realizado.',
          'Las fotografías de trabajos y las comparaciones de antes y después identificadas como resultados de Almas Lindas corresponden a material real, publicado con autorización. No representan una garantía de resultados idénticos para todas las personas.',
        ],
      },
      {
        titulo: '6. Propiedad intelectual y contenidos',
        parrafos: [
          'La identidad visual, los textos, las fotografías, los videos, los programas y demás contenidos del sitio pertenecen a Almas Lindas o se usan conforme a las autorizaciones y licencias correspondientes.',
          'Algunas fotografías y videos de referencia provienen de bancos de imágenes y se usan según sus respectivas licencias; no muestran trabajos, instalaciones ni alumnas de Almas Lindas.',
          'No se permite la reproducción o explotación no autorizada de contenidos protegidos, sin perjuicio de los usos permitidos por la legislación aplicable.',
        ],
      },
      {
        titulo: '7. Servicios externos',
        parrafos: [
          'Nuestro sitio incluye enlaces hacia WhatsApp, Instagram y Google Maps. Esos servicios tienen sus propias condiciones de uso y políticas de privacidad.',
        ],
      },
      {
        titulo: '8. Derechos del consumidor',
        parrafos: [
          'Estas condiciones no limitan ni excluyen los derechos reconocidos por la normativa argentina de defensa del consumidor (Ley 24.240 y Código Civil y Comercial de la Nación).',
        ],
      },
      {
        titulo: '9. Contacto',
        parrafos: [
          `Para consultas sobre estas condiciones, podés escribirnos a nuestro WhatsApp oficial: ${whatsapp}.`,
          'También podés visitarnos en Sáenz 114, Lomas de Zamora, Buenos Aires.',
        ],
      },
    ],
  },
  {
    slug: 'privacidad',
    titulo: 'Política de privacidad',
    vigencia: vigencia.privacidad,
    intro: 'Nuestro sitio es informativo. Esta política explica qué información podemos recibir cuando nos contactás, para qué la usamos y cómo podés ejercer tus derechos según la Ley 25.326 de Protección de los Datos Personales.',
    secciones: [
      {
        titulo: '1. Responsable',
        parrafos: [`La responsable del tratamiento de los datos personales gestionados por ${negocio} es ${titular}, CUIT ${cuit}, con establecimiento en ${domicilio}.`],
      },
      {
        titulo: '2. Qué información recibimos',
        parrafos: [
          'Navegar el sitio no requiere darnos ningún dato. El sitio no tiene registro de usuarios, cuentas, formularios ni pagos en línea, y no guarda datos de las personas que lo visitan en una base de datos propia.',
          'Las consultas se hacen por WhatsApp o Instagram, fuera de esta página. Si nos escribís, recibimos ahí la información que elegís darnos, por ejemplo:',
        ],
        lista: ['tu nombre;', 'tu número de teléfono o usuario;', 'tu consulta y lo que nos contás para responderla.'],
      },
      {
        titulo: '3. Para qué la usamos',
        parrafos: ['Usamos la información que nos das en esas conversaciones para:'],
        lista: [
          'responder tus consultas;',
          'brindarte información sobre cursos, talleres y tratamientos;',
          'coordinar el servicio o la capacitación que nos pidas;',
          'cumplir las obligaciones legales que correspondan.',
        ],
      },
      {
        titulo: '4. Comunicaciones por WhatsApp',
        parrafos: [
          'WhatsApp es nuestro principal canal de comunicación. Los enlaces del sitio te llevan a esa plataforma, donde podés iniciar voluntariamente una conversación con nosotros.',
          'El tratamiento de la información por parte de WhatsApp (y de Instagram, si nos escribís por ahí) se rige por las políticas y condiciones de esos servicios.',
        ],
      },
      {
        titulo: '5. Fotografías y uso de imagen',
        parrafos: [
          'Las fotografías y los videos de alumnas, clientas, prácticas y resultados que publicamos como material propio cuentan con la autorización de las personas que aparecen.',
          'Si aparecés en una imagen, podés escribirnos para consultar sobre su uso o pedir que revisemos su publicación.',
          'Cuando mostramos certificados u otros documentos, ocultamos los datos personales y los códigos de verificación.',
        ],
      },
      {
        titulo: '6. Conservación',
        parrafos: ['El sitio no conserva datos personales ni de inscripción. Las conversaciones quedan en WhatsApp o Instagram, fuera de esta página. Podés pedirnos la supresión de tus datos como se explica en la sección 10.'],
      },
      {
        titulo: '7. Seguridad',
        parrafos: [
          'El sitio se sirve mediante una conexión cifrada (HTTPS) y no recopila datos personales de sus visitantes. La información que nos das por WhatsApp o Instagram la usamos para los fines indicados en esta política.',
        ],
      },
      {
        titulo: '8. Cookies y almacenamiento en tu navegador',
        parrafos: [
          'El sitio no usa cookies, herramientas de analítica ni publicidad.',
          'Para funcionar, guarda en tu navegador, solo durante la visita (almacenamiento de sesión), dos datos que no te identifican:',
        ],
        lista: [
          'si ya viste o cerraste la invitación flotante de WhatsApp, para no repetírtela;',
          'el último filtro que elegiste en la página de cursos y talleres, para mantenerlo al volver.',
        ],
        cierre: ['Esa información no se envía a ningún servidor y se borra al cerrar la pestaña.'],
      },
      {
        titulo: '9. Servicios de terceros',
        parrafos: [
          `El sitio está alojado en ${alojamiento}, que puede registrar datos técnicos de las visitas, como la dirección IP, para su funcionamiento y seguridad, según su propia política de privacidad.`,
          'Los enlaces a WhatsApp, Instagram, Google Maps y NODO Digital (que desarrolló el sitio) te llevan a páginas externas, con sus propias políticas. El sitio no las incorpora ni les envía información mientras navegás.',
        ],
      },
      {
        titulo: '10. Tus derechos',
        parrafos: [
          'Podés pedir el acceso, la rectificación, la actualización y, cuando corresponda, la supresión de tus datos personales mediante nuestros canales de contacto. El ejercicio de estos derechos se rige por la Ley 25.326 de Protección de los Datos Personales y su normativa complementaria.',
          'LA AGENCIA DE ACCESO A LA INFORMACIÓN PÚBLICA, en su carácter de Órgano de Control de la Ley N° 25.326, tiene la atribución de atender las denuncias y reclamos que interpongan quienes resulten afectados en sus derechos por incumplimiento de las normas vigentes en materia de protección de datos personales.',
        ],
      },
      {
        titulo: '11. Contacto',
        parrafos: [
          `Para consultas sobre privacidad y datos personales, escribinos a nuestro WhatsApp oficial: ${whatsapp}.`,
          `Responsable: ${titular}. ${negocio}. ${domicilio}.`,
        ],
      },
    ],
  },
];

export const legalesPublicados = legales.filter((l) => l.vigencia);
