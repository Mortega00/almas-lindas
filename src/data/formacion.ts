/**
 * Cursos y talleres de Almas Lindas.
 * Fuente: PDF informativos entregados por la clienta.
 * REGLAS: sin precios, cuotas, aranceles ni importes de bonificaciones.
 * Si un dato no está confirmado, dejar el campo vacío: el diseño lo omite.
 */
import type { FotoId } from './fotos';

export type Tipo = 'curso' | 'taller';
export type Area = 'peluqueria' | 'barberia' | 'color' | 'estetica';

export interface Modulo {
  titulo: string;
  items: string[];
}

export interface Capacitacion {
  slug: string;
  tipo: Tipo;
  area: Area;
  /** Otras especialidades donde también se lista (una sola ficha y URL canónica) */
  areasExtra?: Area[];
  nombre: string;
  /** Nombre corto para tarjetas y mensajes */
  nombreCorto?: string;
  /** Etiqueta breve de nivel */
  nivel: string;
  resumen: string;
  presentacion: string;
  dirigidoA: string[];
  requisitos: string;
  duracion?: string;
  frecuencia?: string;
  cargaHoraria?: string;
  totalClases?: string;
  cupoMaximo?: number;
  /** Docente a cargo, sólo cuando figura en el programa entregado */
  docente?: string;
  aprenderas: string[];
  programa: Modulo[];
  incluye: string[];
  /** Aval documentado en el material de la clienta */
  certificada: boolean;
  certificacionDetalle?: string;
  /** Video corto del procedimiento (reproducción voluntaria, sin audio) */
  video?: { src: string; poster: string; pie: string; ancho: number; alto: number };
  /** Próximo inicio: sólo cuando esté confirmado */
  proximoInicio?: string;
  foto?: FotoId;
  fotosExtra?: FotoId[];
  /** false = programa incompleto; la ficha se publica con noindex */
  programaCompleto: boolean;
  notaPrograma?: string;
  relacionados: string[];
  seo: { titulo: string; descripcion: string };
}

const moduloPeluqueria: Modulo[] = [
  { titulo: 'Introducción a la peluquería profesional', items: ['Rol del peluquero, ética laboral y organización del trabajo.'] },
  { titulo: 'Higiene, bioseguridad y postura laboral', items: ['Normas de higiene, cuidado del profesional y del cliente.', 'Prevención de lesiones.'] },
  {
    titulo: 'Conocimiento del cabello y cuero cabelludo',
    items: [
      'Estructura capilar, tipos de cabello, patologías básicas y estados de la fibra.',
      'pH del cabello y del cuero cabelludo: qué es y cómo influye en los resultados de los servicios.',
    ],
  },
  { titulo: 'Cómo actúan los productos según su pH', items: ['Productos ácidos, neutros y alcalinos.', 'Uso correcto y errores frecuentes.'] },
  { titulo: 'Lavado profesional y masaje capilar', items: ['Técnica correcta de lavado, selección de productos y masajes estimulantes.'] },
  { titulo: 'Uso correcto de productos y cosmética capilar', items: ['Elección según diagnóstico y tipos de tratamientos esenciales.'] },
  { titulo: 'Corte básico', items: ['Líneas, formas, secciones y bases del corte.'] },
  { titulo: 'Brushing y peinados básicos', items: ['Técnicas de secado, manejo de herramientas y terminaciones.'] },
  { titulo: 'Introducción a la colorimetría', items: ['Conceptos básicos para comprender el color y su aplicación.'] },
  {
    titulo: 'Tratamientos capilares esenciales',
    items: ['Nutrición, hidratación y reconstrucción.', 'Botox, keratina, alisado, entre otros.'],
  },
  { titulo: 'Atención al cliente y salida laboral', items: ['Trato profesional, organización y primeros pasos en el ámbito laboral.'] },
];

const incluyePeluqueria = [
  'Práctica desde el inicio',
  'Material de estudio',
  'Acompañamiento personalizado',
  'Certificado avalado por la Cámara Argentina',
];

const dirigidoPeluqueria = [
  'Personas que quieren iniciarse en la peluquería profesional.',
  'Quienes buscan una base sólida para trabajar en un salón o por su cuenta.',
];

export const capacitaciones: Capacitacion[] = [
  {
    slug: 'peluqueria-integral-profesional',
    tipo: 'curso',
    area: 'peluqueria',
    nombre: 'Peluquería Integral Profesional',
    nombreCorto: 'Peluquería Integral',
    nivel: 'Formación inicial',
    resumen: 'La formación completa para empezar en la peluquería: del diagnóstico del cabello al corte, el brushing y los tratamientos.',
    presentacion:
      'Un curso para quienes quieren iniciarse en la peluquería con bases sólidas. Practicás desde el comienzo y aprendés a entender el cabello y los productos, para trabajar con criterio, higiene, técnica y responsabilidad.',
    dirigidoA: dirigidoPeluqueria,
    requisitos: 'No se requiere experiencia previa.',
    duracion: '9 meses',
    frecuencia: '1 clase por semana',
    cargaHoraria: '3 horas por clase',
    cupoMaximo: 8,
    aprenderas: [
      'Diagnosticar el cabello y el cuero cabelludo antes de cada servicio.',
      'Elegir y usar productos según su pH y el estado de la fibra.',
      'Realizar lavado profesional, corte básico, brushing y peinados.',
      'Aplicar tratamientos capilares esenciales.',
      'Atender clientes y dar los primeros pasos en el ámbito laboral.',
    ],
    programa: moduloPeluqueria,
    incluye: incluyePeluqueria,
    certificada: true,
    foto: 'practica-peluqueria-salon',
    fotosExtra: ['colorimetria-aplicacion-alumna'],
    programaCompleto: true,
    relacionados: ['peluqueria-integral-intensivo', 'colorimetria-inicial', 'tratamientos-capilares'],
    seo: {
      titulo: 'Curso de Peluquería Integral en Lomas de Zamora',
      descripcion:
        'Curso presencial de peluquería desde cero en Lomas de Zamora: 9 meses, una clase semanal, práctica desde el inicio y certificado avalado.',
    },
  },
  {
    slug: 'peluqueria-integral-intensivo',
    tipo: 'curso',
    area: 'peluqueria',
    nombre: 'Peluquería Integral Profesional — Intensivo',
    nombreCorto: 'Peluquería Intensivo',
    nivel: 'Formación inicial · cursada intensiva',
    resumen: 'El mismo programa de Peluquería Integral, en una cursada más corta con dos clases por semana.',
    presentacion:
      'La alternativa intensiva de Peluquería Integral Profesional: el mismo programa, concentrado en 36 clases con dos encuentros semanales. Pensada para quienes pueden dedicar más días por semana y quieren formarse en menos tiempo.',
    dirigidoA: [...dirigidoPeluqueria, 'Quienes pueden cursar dos veces por semana.'],
    requisitos: 'No se requiere experiencia previa.',
    duracion: '4 meses y medio',
    frecuencia: '2 clases por semana',
    cargaHoraria: '3 horas por clase · 108 horas en total',
    totalClases: '36 clases',
    cupoMaximo: 8,
    aprenderas: [
      'Diagnosticar el cabello y el cuero cabelludo antes de cada servicio.',
      'Elegir y usar productos según su pH y el estado de la fibra.',
      'Realizar lavado profesional, corte básico, brushing y peinados.',
      'Aplicar tratamientos capilares esenciales.',
      'Atender clientes y dar los primeros pasos en el ámbito laboral.',
    ],
    programa: moduloPeluqueria,
    incluye: incluyePeluqueria,
    certificada: true,
    foto: 'practica-guiada-docente-color',
    fotosExtra: ['practica-color-grupo'],
    programaCompleto: true,
    relacionados: ['peluqueria-integral-profesional', 'colorimetria-inicial', 'barberia-nivel-1'],
    seo: {
      titulo: 'Curso intensivo de Peluquería en Lomas de Zamora',
      descripcion:
        'Peluquería Integral Profesional en cursada intensiva: 36 clases presenciales, dos por semana, 108 horas y certificado avalado. Lomas de Zamora.',
    },
  },
  {
    slug: 'barberia-nivel-1',
    tipo: 'curso',
    area: 'barberia',
    nombre: 'Barbería Nivel 1',
    nivel: 'Sin conocimientos previos',
    resumen: 'Herramientas, corte masculino, degradado (fade) básico y perfilado de barba en un mes de práctica.',
    presentacion:
      'Para quienes quieren iniciarse en la barbería desde cero: aprendés el uso correcto de las herramientas, las técnicas básicas de corte masculino y el perfilado de barba, con una base sólida para empezar a trabajar de manera profesional.',
    dirigidoA: [
      'Personas sin conocimientos previos.',
      'Quienes desean iniciarse en la barbería.',
      'Peluqueros que quieran incorporar el servicio de barbería.',
      'Personas que buscan una salida laboral rápida.',
    ],
    requisitos: 'No necesitás experiencia previa.',
    duracion: '1 mes',
    frecuencia: '2 clases por semana',
    cargaHoraria: '3 horas por clase',
    totalClases: '8 clases',
    cupoMaximo: 4,
    aprenderas: [
      'Utilizar correctamente las herramientas de barbería.',
      'Realizar cortes masculinos básicos con seguridad.',
      'Ejecutar un degradado básico.',
      'Diseñar y perfilar barbas.',
      'Brindar un servicio profesional desde el primer día.',
    ],
    programa: [
      { titulo: 'Fundamentos', items: ['Introducción a la barbería.', 'Higiene y bioseguridad.'] },
      {
        titulo: 'Herramientas',
        items: ['Conocimiento y manejo de máquinas, patillera, shaver, tijeras y navaja.', 'Uso correcto de peines guía.'],
      },
      {
        titulo: 'Técnicas de corte',
        items: ['Técnicas básicas de corte masculino.', 'Corte clásico.', 'Degradado (fade) básico.'],
      },
      { titulo: 'Barba y terminaciones', items: ['Perfilado de barba.', 'Terminaciones y presentación profesional del servicio.'] },
    ],
    incluye: ['Material de estudio', 'Prácticas guiadas', 'Acompañamiento docente', 'Certificación avalada por la Cámara Argentina'],
    certificada: true,
    certificacionDetalle:
      'Examen final y certificado avalado por la Cámara Argentina para la Formación Profesional y la Capacitación Laboral, según las condiciones del programa. Para rendir el examen es necesario completar las 8 clases.',
    foto: 'barberia-practica-dos-alumnos',
    fotosExtra: ['barberia-fade-terminacion'],
    programaCompleto: true,
    relacionados: ['colorimetria-barberos-lady-barber', 'peluqueria-integral-profesional', 'peluqueria-integral-intensivo'],
    seo: {
      titulo: 'Curso de Barbería en Lomas de Zamora — Nivel 1',
      descripcion:
        'Curso de barbería desde cero en Lomas de Zamora: 8 clases presenciales en un mes, corte masculino, fade básico y perfilado de barba. Grupos de hasta 4 personas.',
    },
  },
  {
    slug: 'colorimetria-inicial',
    tipo: 'curso',
    area: 'color',
    nombre: 'Colorimetría Inicial',
    nivel: 'Sin conocimientos previos',
    resumen: 'Los fundamentos del color y tus primeras prácticas: teoría aplicada, oxidantes, diagnóstico y aplicaciones paso a paso.',
    presentacion:
      'Un curso para aprender colorimetría desde cero: entender el color del cabello, dejar de “adivinar” y empezar a trabajar con seguridad y criterio profesional.',
    dirigidoA: [
      'Personas sin conocimientos previos.',
      'Principiantes en peluquería.',
      'Quienes quieren aprender color correctamente desde la base.',
      'Quienes desean comenzar a formarse profesionalmente.',
    ],
    requisitos: 'No necesitás experiencia previa.',
    duracion: '4 meses',
    frecuencia: '1 clase por semana',
    cargaHoraria: '3 horas por clase',
    cupoMaximo: 8,
    aprenderas: [
      'Entender el color, no copiar fórmulas.',
      'Elegir correctamente tonos y oxidantes.',
      'Evitar errores comunes.',
      'Trabajar cuidando la fibra capilar.',
      'Ganar seguridad para comenzar a aplicar color.',
    ],
    programa: [
      {
        titulo: 'Teoría del color aplicada',
        items: [
          'Introducción a la colorimetría capilar.',
          'Estructura del cabello y melanina.',
          'Teoría del color aplicada al cabello.',
          'Estrella cromática y neutralización de reflejos.',
          'Escala de tonos y reflejos.',
          'Fondos de aclaración.',
        ],
      },
      {
        titulo: 'Productos y lectura del color',
        items: ['Interpretación de cartas de color.', 'Tipos de coloración.', 'Aguas oxigenadas: volúmenes y usos.'],
      },
      {
        titulo: 'Práctica',
        items: [
          'Diagnóstico capilar básico.',
          'Mezclas correctas y proporciones.',
          'Aplicaciones básicas paso a paso.',
          'Cuidados del cabello coloreado.',
        ],
      },
    ],
    incluye: ['Material de estudio', 'Prácticas guiadas', 'Acompañamiento docente', 'Certificación avalada por la Cámara Argentina'],
    certificada: true,
    foto: 'colorimetria-clase-teorica-estrella',
    fotosExtra: ['colorimetria-apuntes-colores-frios'],
    programaCompleto: true,
    relacionados: ['master-colorimetria-avanzada', 'colorimetria-barberos-lady-barber', 'peluqueria-integral-profesional'],
    seo: {
      titulo: 'Curso de Colorimetría Inicial en Zona Sur',
      descripcion:
        'Aprendé colorimetría desde cero en Lomas de Zamora: teoría del color, oxidantes, diagnóstico y aplicaciones. 4 meses presenciales con certificado avalado.',
    },
  },
  {
    slug: 'master-colorimetria-avanzada',
    tipo: 'curso',
    area: 'color',
    nombre: 'Máster en Colorimetría Avanzada',
    nombreCorto: 'Máster en Colorimetría',
    nivel: 'Avanzado',
    resumen: 'Para profesionales que buscan perfeccionar su técnica: formulación precisa, decoloración, rubios, correcciones y color creativo.',
    presentacion:
      'Una formación para especializarse en colorimetría y resolver casos reales sin dañar la fibra capilar. El objetivo es diagnosticar, formular y corregir colores de manera profesional, entendiendo el porqué de cada paso.',
    dirigidoA: [
      'Peluqueros y profesionales del cabello que quieren especializarse en color.',
      'Personas que aprobaron el curso de Colorimetría Inicial.',
    ],
    requisitos: 'Ser peluquero/a o haber aprobado el curso de Colorimetría Inicial.',
    duracion: '4 meses',
    frecuencia: '1 clase por semana',
    cargaHoraria: '3 horas por clase',
    cupoMaximo: 8,
    aprenderas: [
      'Elaborar fórmulas propias y calcular cantidades con balanza.',
      'Planificar el trabajo a partir de un diagnóstico profesional.',
      'Controlar procesos de decoloración y técnicas de iluminación.',
      'Crear rubios y corregir tonalizaciones y resultados no deseados.',
      'Diseñar trabajos de color creativo y color masculino.',
    ],
    programa: [
      {
        titulo: 'Colorimetría avanzada',
        items: [
          'Profundización de la teoría del color aplicada.',
          'Interpretación de alturas de tono, reflejos y fondos de aclaración.',
          'Tabla del 11 y su aplicación en la formulación.',
          'Neutralización y compensación de reflejos.',
          'Elección de oxidantes según el objetivo del trabajo.',
        ],
      },
      {
        titulo: 'Formulación profesional',
        items: [
          'Elaboración de fórmulas propias.',
          'Cálculo de proporciones y cantidades.',
          'Uso de balanza para la preparación precisa de las fórmulas.',
          'Trabajo con gramos según cantidad de cabello y servicio.',
          'Modificación de fórmulas según el diagnóstico y el resultado buscado.',
          'Registro y análisis de las fórmulas utilizadas.',
        ],
      },
      {
        titulo: 'Diagnóstico y planificación',
        items: [
          'Diagnóstico profesional del cabello antes del servicio de color.',
          'Evaluación del estado y antecedentes químicos.',
          'Identificación de posibilidades y limitaciones del cabello.',
          'Plan de trabajo según el diagnóstico.',
          'Resolución de diferentes casos de colorimetría.',
        ],
      },
      {
        titulo: 'Decoloración',
        items: [
          'Principios de la decoloración.',
          'Elección de productos y oxidantes.',
          'Técnicas de decoloración global y localizada.',
          'Control del proceso de aclaración.',
          'Trabajo sobre cabellos previamente coloreados.',
          'Prevención de manchas, bandas y resultados desparejos.',
        ],
      },
      {
        titulo: 'Técnicas de iluminación',
        items: [
          'Diseño y distribución de mechas.',
          'Técnicas de iluminación para diferentes bases.',
          'Selección de técnicas según el resultado buscado.',
          'Combinación de técnicas en un mismo trabajo.',
          'Tonalización posterior a la aclaración.',
        ],
      },
      {
        titulo: 'Rubios y tonalización',
        items: [
          'Creación y mantenimiento de diferentes tipos de rubios.',
          'Elección del tono según el fondo de aclaración obtenido.',
          'Neutralización de reflejos no deseados.',
          'Corrección de tonalizaciones.',
          'Formulación para distintos resultados sobre una misma base.',
        ],
      },
      {
        titulo: 'Correcciones de color',
        items: [
          'Identificación del origen de un resultado incorrecto.',
          'Corrección de manchas y diferencias de tono.',
          'Eliminación o reducción de pigmentos artificiales.',
          'Corrección de excesos de color y de alturas de tono.',
          'Planificación de correcciones en una o varias etapas.',
        ],
      },
      {
        titulo: 'Color creativo',
        items: [
          'Preparación del cabello para colores fantasía.',
          'Aplicación, combinación y distribución de tonos.',
          'Diseño de trabajos creativos.',
          'Mantenimiento y recomendaciones posteriores.',
          'Corrección y eliminación de pigmentos fantasía.',
        ],
      },
      {
        titulo: 'Color masculino',
        items: [
          'Diagnóstico y planificación del color en cabello masculino.',
          'Técnicas de iluminación para hombres.',
          'Decoloración y color adaptados a diferentes cortes.',
          'Diseño de trabajos modernos de color masculino.',
        ],
      },
      {
        titulo: 'Prácticas integradoras',
        items: [
          'Resolución de casos completos de colorimetría.',
          'Elaboración de fórmulas a partir de diferentes diagnósticos.',
          'Cálculo de cantidades y preparación con balanza.',
          'Elección de técnica y productos.',
          'Trabajos de color completos y análisis de resultados.',
        ],
      },
      {
        titulo: 'Evaluación final',
        items: [
          'Evaluación teórica y práctica.',
          'Resolución de un caso completo de colorimetría.',
          'Elaboración y aplicación de una fórmula propia.',
          'Entrega de certificado.',
        ],
      },
    ],
    incluye: ['Formación presencial', 'Material de estudio', 'Acompañamiento docente durante todo el curso', 'Certificación avalada por la Cámara Argentina'],
    certificada: true,
    certificacionDetalle: 'Examen final y certificado avalado por la Cámara Argentina para la Formación Profesional y la Capacitación Laboral, según las condiciones del programa.',
    foto: 'colorimetria-formula-balanza',
    video: { src: '/video/colorimetria-formula-balanza.mp4', poster: '/video/colorimetria-formula-balanza.jpg', pie: 'Pesamos cada fórmula: así se trabaja el color con precisión', ancho: 540, alto: 960 },
    programaCompleto: true,
    relacionados: ['colorimetria-inicial', 'peluqueria-integral-profesional', 'alisado-fotonico-laser'],
    seo: {
      titulo: 'Máster en Colorimetría Avanzada en Lomas de Zamora',
      descripcion:
        'Especializate en color: formulación con balanza, decoloración, iluminación, rubios, correcciones y color creativo. 4 meses presenciales en Lomas de Zamora.',
    },
  },
  {
    // Fuente: Colorimetria_Inicial_Barberos_Lady_Barber_Almas_Lindas_FINAL.pdf (material-nuevo, 17/12/2026).
    // Requisitos y destinatarios según el PDF: «No se necesitan conocimientos ni experiencia previa».
    slug: 'colorimetria-barberos-lady-barber',
    tipo: 'curso',
    area: 'color',
    areasExtra: ['barberia'],
    nombre: 'Colorimetría Inicial para Barberos y Lady Barber',
    nombreCorto: 'Colorimetría para Barberos y Lady Barber',
    nivel: 'Nivel inicial · sin conocimientos previos',
    resumen: 'Color aplicado a la barbería: aclaraciones, rubios, platinados, matización y colores fantasía sobre cabello corto.',
    presentacion:
      'Una capacitación para aprender colorimetría desde cero y aplicarla al rubro de la barbería. Se trabajan los fundamentos del color, las mezclas, las aclaraciones y las técnicas de coloración orientadas a cabellos cortos, estilos masculinos y tendencias actuales, combinando teoría con prácticas guiadas para ganar seguridad y criterio profesional.',
    dirigidoA: [
      'Barberos principiantes que quieran incorporar servicios de color.',
      'Lady Barbers.',
      'Personas interesadas en aprender colorimetría aplicada a la barbería.',
      'Personas sin conocimientos previos que deseen comenzar su formación.',
    ],
    requisitos: 'No se necesitan conocimientos ni experiencia previa.',
    duracion: '4 meses',
    frecuencia: '1 clase por semana',
    cargaHoraria: '3 horas por clase',
    docente: 'Gabriela Coronel',
    aprenderas: [
      'Comprender la teoría del color y aplicarla en trabajos de barbería.',
      'Interpretar tonos, reflejos y fondos de aclaración.',
      'Preparar mezclas y proporciones de manera correcta.',
      'Realizar aclaraciones globales, rubios, platinados y tonalizaciones básicas.',
      'Incorporar colores fantasía y cuidar la fibra capilar.',
    ],
    programa: [
      {
        titulo: 'Módulo 1 · Fundamentos de colorimetría',
        items: [
          'Introducción a la colorimetría capilar.',
          'Estructura del cabello y melanina.',
          'Teoría del color y estrella cromática.',
          'Altura de tonos y reflejos.',
          'Neutralización de reflejos.',
        ],
      },
      {
        titulo: 'Módulo 2 · Aclaración y decoloración',
        items: [
          'Fondos de aclaración.',
          'Diagnóstico capilar básico.',
          'Productos decolorantes y aguas oxigenadas: volúmenes y usos.',
          'Técnicas básicas de aclaración.',
          'Cuidados de la fibra capilar durante y después del proceso.',
        ],
      },
      {
        titulo: 'Módulo 3 · Coloración masculina',
        items: [
          'Interpretación de cartas de color.',
          'Tipos de coloración.',
          'Preparación de mezclas y proporciones.',
          'Aplicación de tonos claros y rubios.',
          'Cobertura de canas y correcciones básicas de color.',
        ],
      },
      {
        titulo: 'Módulo 4 · Prácticas y tendencias en barbería',
        items: [
          'Aclaraciones globales en cabello masculino.',
          'Rubios, platinados y tonalización.',
          'Matización de tonos amarillos y anaranjados.',
          'Introducción a colores fantasía: azul, violeta, rosa y rojo.',
          'Diseños de color adaptados al cabello corto.',
          'Prácticas integradoras.',
        ],
      },
    ],
    incluye: ['Material de estudio', 'Prácticas guiadas', 'Acompañamiento docente', 'Evaluación teórica y práctica', 'Certificación avalada por la Cámara Argentina'],
    certificada: true,
    certificacionDetalle:
      'Examen final y certificado avalado por la Cámara Argentina para la Formación Profesional y la Capacitación Laboral, según las condiciones del programa.',
    programaCompleto: true,
    relacionados: ['colorimetria-inicial', 'barberia-nivel-1', 'master-colorimetria-avanzada'],
    seo: {
      titulo: 'Colorimetría para Barberos y Lady Barber en Zona Sur',
      descripcion:
        'Colorimetría aplicada a la barbería: aclaraciones, rubios, platinados, matización y fantasía en cabello corto. 4 meses presenciales en Lomas de Zamora.',
    },
  },
  {
    slug: 'cosmetologia-inicial',
    tipo: 'curso',
    area: 'estetica',
    nombre: 'Cosmetología Inicial',
    nivel: 'Sin conocimientos previos',
    resumen: 'La piel, los cosméticos y la aparatología facial, con protocolos profesionales paso a paso.',
    presentacion:
      'Para iniciarte en la cosmetología facial desde cero: aprendés los fundamentos de la piel, el uso correcto de cosméticos y aparatología y la realización de protocolos faciales profesionales, con una base para trabajar de manera segura.',
    dirigidoA: [
      'Personas sin conocimientos previos.',
      'Quienes desean iniciarse en la cosmetología.',
      'Profesionales de la estética que quieran ampliar sus conocimientos.',
      'Personas que buscan una salida laboral.',
    ],
    requisitos: 'No necesitás experiencia previa.',
    duracion: '6 meses',
    frecuencia: '1 clase por semana',
    cargaHoraria: '2 horas 30 minutos por clase',
    cupoMaximo: 8,
    aprenderas: [
      'Identificar biotipos y estados de la piel.',
      'Realizar una higiene facial profesional completa.',
      'Utilizar correctamente la aparatología estética facial.',
      'Seleccionar los cosméticos adecuados para cada piel.',
      'Elaborar protocolos personalizados de tratamiento.',
      'Brindar un servicio profesional con seguridad y confianza desde el primer día.',
    ],
    programa: [
      {
        titulo: 'Fundamentos de la piel',
        items: [
          'Introducción a la cosmetología.',
          'Higiene, bioseguridad y preparación del gabinete.',
          'Anatomía y fisiología de la piel.',
          'Biología de la piel y anexos cutáneos.',
          'Biotipos y estados cutáneos.',
          'Anamnesis y ficha cosmetológica.',
        ],
      },
      {
        titulo: 'Cosméticos y técnicas manuales',
        items: [
          'Cosméticos: clasificación, principios activos y funciones.',
          'Higiene facial profesional paso a paso.',
          'Exfoliaciones físicas, químicas y enzimáticas.',
          'Extracciones correctas y cuidados posteriores.',
          'Aplicación de máscaras faciales.',
          'Masaje facial estético.',
        ],
      },
      {
        titulo: 'Aparatología facial',
        items: ['Espátula ultrasónica.', 'Punta de diamante.', 'Alta frecuencia.', 'Radiofrecuencia facial.', 'Máscara LED y sus aplicaciones.'],
      },
      {
        titulo: 'Protocolos y atención',
        items: [
          'Protocolos según cada biotipo y necesidad de la piel.',
          'Armado de tratamientos y planificación de sesiones.',
          'Atención al cliente y asesoramiento domiciliario.',
        ],
      },
    ],
    incluye: ['Material de estudio', 'Prácticas guiadas', 'Acompañamiento docente durante toda la cursada', 'Certificación avalada por la Cámara Argentina'],
    certificada: true,
    programaCompleto: true,
    relacionados: ['taller-de-cejas', 'manicuria-inicial', 'tratamientos-capilares'],
    seo: {
      titulo: 'Curso de Cosmetología Inicial en Lomas de Zamora',
      descripcion:
        'Curso de cosmetología facial desde cero en Lomas de Zamora: piel, cosméticos, aparatología y protocolos. 6 meses presenciales con certificado avalado.',
    },
  },
  {
    slug: 'manicuria-inicial',
    tipo: 'curso',
    area: 'estetica',
    nombre: 'Manicuría Inicial',
    nivel: 'Nivel inicial',
    resumen: 'Preparación de la uña natural, esmaltado semipermanente y kapping gel, con demostraciones y prácticas guiadas.',
    presentacion:
      'Una formación para iniciarse en el mundo de la manicuría y adquirir los conocimientos básicos para realizar servicios de esmaltado semipermanente y kapping gel. El objetivo es brindar herramientas teóricas y prácticas para preparar la uña natural, utilizar correctamente los productos y desarrollar ambas técnicas de manera prolija y segura.',
    dirigidoA: ['Personas que desean iniciarse en el mundo de la manicuría.', 'Quienes quieren aprender esmaltado semipermanente y kapping gel.'],
    requisitos: '',
    duracion: '2 meses',
    frecuencia: '1 clase por semana',
    cargaHoraria: '2 horas por clase',
    cupoMaximo: 4,
    aprenderas: [
      'Preparar la uña natural: cutículas, limado y superficie.',
      'Trabajar con higiene y bioseguridad profesional.',
      'Aplicar esmaltado semipermanente y retirarlo de forma segura.',
      'Aplicar, nivelar y mantener kapping gel.',
      'Reconocer y corregir errores, y orientar a la clienta sobre los cuidados.',
    ],
    programa: [
      {
        titulo: 'Introducción a la manicuría',
        items: [
          'Introducción a la manicuría profesional.',
          'Anatomía y estructura de la uña natural.',
          'Tipos y formas de uñas.',
          'Reconocimiento de alteraciones y patologías ungueales.',
          'Herramientas y materiales de trabajo.',
        ],
      },
      {
        titulo: 'Higiene y bioseguridad',
        items: [
          'Higiene y preparación del espacio de trabajo.',
          'Limpieza y desinfección de herramientas.',
          'Medidas de seguridad e higiene profesional.',
          'Prevención de contaminación cruzada.',
        ],
      },
      {
        titulo: 'Preparación de la uña natural',
        items: [
          'Higienización y preparación de manos.',
          'Trabajo de cutículas.',
          'Limado y definición de la forma.',
          'Preparación de la superficie ungueal.',
          'Aplicación de productos preparadores.',
        ],
      },
      {
        titulo: 'Esmaltado semipermanente',
        items: [
          'Conocimiento de productos y materiales.',
          'Preparación de la uña natural.',
          'Aplicación de base, color y top coat.',
          'Uso correcto de lámpara LED/UV.',
          'Técnicas de esmaltado y sellado.',
          'Retiro seguro del producto.',
        ],
      },
      {
        titulo: 'Kapping gel',
        items: [
          'Introducción al sistema de kapping.',
          'Diferencias entre esmaltado semipermanente y kapping.',
          'Preparación de la uña natural.',
          'Aplicación y nivelación del gel.',
          'Construcción y refuerzo de la uña natural.',
          'Limado y terminación del servicio.',
          'Mantenimiento y retiro.',
        ],
      },
      {
        titulo: 'Práctica profesional',
        items: [
          'Práctica de esmaltado semipermanente.',
          'Práctica de kapping gel.',
          'Reconocimiento y corrección de errores.',
          'Cuidados posteriores y recomendaciones para la clienta.',
        ],
      },
    ],
    incluye: ['Formación presencial', 'Material de estudio', 'Demostraciones y prácticas guiadas', 'Acompañamiento docente', 'Certificado otorgado por la Cámara Argentina'],
    // Confirmado por Gabriela el 24/12/2026 (el programa sólo dice «Certificación de la formación»).
    certificada: true,
    certificacionDetalle: 'Certificado otorgado por la Cámara Argentina para la Formación Profesional y la Capacitación Laboral, según las condiciones del programa.',
    programaCompleto: true,
    relacionados: ['cosmetologia-inicial', 'taller-de-cejas'],
    seo: {
      titulo: 'Curso de Manicuría Inicial en Lomas de Zamora',
      descripcion: 'Curso presencial de Manicuría Inicial en Lomas de Zamora: uña natural, esmaltado semipermanente y kapping gel. 2 meses, una clase por semana, con certificado.',
    },
  },
  // ——— TALLERES ———
  {
    slug: 'tratamientos-capilares',
    tipo: 'taller',
    area: 'peluqueria',
    nombre: 'Taller de Tratamientos Capilares',
    nombreCorto: 'Tratamientos Capilares',
    nivel: 'Sin conocimientos previos',
    resumen: 'Hidratación, nutrición, reconstrucción, botox capilar, shock de keratina y alisados, con enfoque comercial.',
    presentacion:
      'Un taller para empezar a trabajar con tratamientos capilares básicos y combinados, con criterio profesional y comercial. Aprendés a diagnosticar el cabello, elegir el tratamiento correcto y ofrecer el servicio.',
    dirigidoA: ['Personas sin experiencia que buscan una salida laboral rápida.', 'Quienes quieren sumar tratamientos capilares a sus servicios.'],
    requisitos: 'No se requieren conocimientos previos.',
    duracion: '1 mes',
    frecuencia: '1 clase por semana',
    cargaHoraria: '3 horas por clase',
    cupoMaximo: 8,
    aprenderas: [
      'Identificar el tipo de cabello y las necesidades del cuero cabelludo.',
      'Elegir el tratamiento correcto y combinar productos.',
      'Aplicar protocolos según el tipo de cabello.',
      'Cómo cobrar y ofrecer el servicio.',
    ],
    programa: [
      {
        titulo: 'Introducción al cabello',
        items: ['Estructura del cabello.', 'Tipos de cabello y diagnósticos básicos.', 'Cuero cabelludo: identificación de necesidades.'],
      },
      {
        titulo: 'Tratamientos capilares',
        items: [
          'Hidratación, nutrición y reconstrucción.',
          'Cómo elegir el tratamiento correcto.',
          'Protocolos según tipo de cabello.',
          'Botox capilar.',
          'Shock de keratina.',
          'Alisados.',
          'Diferentes tratamientos y técnicas de aplicación.',
          'Combinación de productos según las necesidades del cabello.',
        ],
      },
      {
        titulo: 'pH en peluquería',
        items: ['Qué es el pH.', 'Cómo actúa el pH en el cabello.', 'Errores comunes que pueden dañar la fibra capilar.'],
      },
      {
        titulo: 'Práctica real',
        items: [
          'Aplicación correcta de tratamientos.',
          'Combinación de productos.',
          'Diagnóstico previo del cabello.',
          'Cómo cobrar y ofrecer el servicio.',
        ],
      },
    ],
    incluye: ['Práctica guiada', 'Material de apoyo', 'Enfoque en salida laboral', 'Certificado avalado por la Cámara Argentina'],
    certificada: true,
    foto: 'tratamientos-capilares-resultado-lacio',
    fotosExtra: ['servicio-capilar-resultado'],
    programaCompleto: true,
    relacionados: ['alisado-fotonico-laser', 'peluqueria-integral-profesional', 'colorimetria-inicial'],
    seo: {
      titulo: 'Taller de Tratamientos Capilares en Lomas de Zamora',
      descripcion:
        'Taller presencial de tratamientos capilares: hidratación, nutrición, botox, shock de keratina y alisados. 1 mes, sin experiencia previa, en Lomas de Zamora.',
    },
  },
  {
    slug: 'alisado-fotonico-laser',
    tipo: 'taller',
    area: 'peluqueria',
    nombre: 'Taller de Alisado Fotónico Láser',
    nombreCorto: 'Alisado Fotónico Láser',
    nivel: 'Taller intensivo',
    resumen: 'Taller intensivo de 6 horas: diagnóstico capilar, protocolo completo y aplicación paso a paso, con práctica supervisada.',
    presentacion:
      'Un taller intensivo para aprender el protocolo completo del alisado fotónico láser: desde el diagnóstico capilar hasta la aplicación paso a paso y los cuidados posteriores, con recomendaciones para potenciar los resultados y consejos para ofrecer el servicio de manera profesional.',
    dirigidoA: ['Quienes quieren incorporar el alisado fotónico láser a sus servicios.'],
    requisitos: '',
    duracion: '6 horas',
    cargaHoraria: '2 horas de teoría + 4 horas de práctica',
    aprenderas: [
      'Diagnóstico capilar.',
      'Protocolo completo del alisado fotónico láser.',
      'Aplicación correcta paso a paso.',
      'Cuidados posteriores.',
      'Recomendaciones para potenciar resultados.',
      'Consejos para ofrecer el servicio de manera profesional.',
    ],
    programa: [
      {
        titulo: 'Qué vas a aprender',
        items: [
          'Diagnóstico capilar.',
          'Protocolo completo del alisado fotónico láser.',
          'Aplicación correcta paso a paso.',
          'Cuidados posteriores.',
          'Recomendaciones para potenciar resultados.',
          'Consejos para ofrecer el servicio de manera profesional.',
        ],
      },
      {
        titulo: 'Cómo se cursa',
        items: [
          'Taller intensivo de 6 horas: 2 horas de teoría y 4 horas de práctica.',
          'Práctica supervisada y aplicación de la técnica paso a paso.',
          'Material de estudio.',
          'Cupos limitados para acompañar la práctica de cada alumna.',
        ],
      },
    ],
    incluye: ['Material de estudio', 'Práctica supervisada', 'Aplicación de la técnica paso a paso', 'Certificación avalada por la Cámara Argentina'],
    certificada: true,
    certificacionDetalle: 'Certificado de asistencia avalado por la Cámara Argentina para la Formación Profesional y la Capacitación Laboral, según las condiciones del programa.',
    foto: 'alisado-fotonico-aplicacion',
    fotosExtra: ['alisado-fotonico-equipo-salon'],
    video: { src: '/video/alisado-fotonico-laser.mp4', poster: '/video/alisado-fotonico-laser.jpg', pie: 'Así se aplica el alisado fotónico en nuestro salón', ancho: 540, alto: 960 },
    programaCompleto: true,
    relacionados: ['tratamientos-capilares', 'peluqueria-integral-profesional', 'master-colorimetria-avanzada'],
    seo: {
      titulo: 'Taller de Alisado Fotónico Láser en Lomas de Zamora',
      descripcion:
        'Taller intensivo de alisado fotónico láser: diagnóstico capilar, protocolo y aplicación paso a paso con práctica supervisada. 6 horas en Lomas de Zamora.',
    },
  },
  {
    slug: 'taller-de-cejas',
    tipo: 'taller',
    area: 'estetica',
    nombre: 'Taller de Cejas',
    nombreCorto: 'Cejas',
    nivel: 'Desde cero · enfoque laboral',
    resumen: 'Diseño, perfilado, brow lamination y henna: las técnicas más pedidas en el servicio de cejas.',
    presentacion:
      'Una capacitación para aprender las técnicas más solicitadas en el servicio de cejas, con teoría y práctica guiada, para empezar a ofrecer el servicio de manera independiente.',
    dirigidoA: ['Personas que quieren empezar desde cero en el servicio de cejas.', 'Quienes buscan sumar un servicio con salida laboral.'],
    requisitos: 'No se requieren conocimientos previos.',
    duracion: '1 día intensivo o 2 encuentros',
    cargaHoraria: '1 h 30 min de teoría + 3 h de práctica (opción intensiva)',
    cupoMaximo: 8,
    aprenderas: [
      'Diseñar cejas proporcionales con nociones de visagismo.',
      'Perfilar con técnica profesional y uso correcto de pinza.',
      'Realizar brow lamination paso a paso.',
      'Aplicar henna y combinar técnicas.',
      'Atender a la clienta y explicar los cuidados posteriores.',
    ],
    programa: [
      {
        titulo: 'Contenidos',
        items: [
          'Diseño de cejas proporcional y visagismo básico.',
          'Perfilado profesional y uso correcto de pinza.',
          'Brow lamination: procedimiento paso a paso.',
          'Aplicación de henna para cejas.',
          'Técnicas combinadas.',
          'Atención al cliente y cuidados posteriores.',
        ],
      },
      {
        titulo: 'Dos modalidades',
        items: [
          'Opción 1 · Intensivo: 1 día de capacitación con 1 h 30 min de teoría y 3 h de práctica.',
          'Opción 2 · En dos encuentros: día 1 teoría, día 2 práctica guiada.',
        ],
      },
    ],
    incluye: [
      'Materiales e insumos para las prácticas del taller',
      'Práctica guiada y seguimiento',
      'Enfoque comercial para empezar a ofrecer el servicio',
      'Certificado avalado por la Cámara Argentina',
    ],
    certificada: true,
    foto: 'servicio-cejas-laminado',
    programaCompleto: true,
    relacionados: ['cosmetologia-inicial', 'manicuria-inicial', 'tratamientos-capilares'],
    seo: {
      titulo: 'Taller de Cejas: diseño, laminado y henna',
      descripcion:
        'Aprendé diseño, perfilado, brow lamination y henna en un taller presencial en Lomas de Zamora. Incluye insumos para las prácticas y certificado avalado.',
    },
  },
];

export const cursos = capacitaciones.filter((c) => c.tipo === 'curso');
export const talleres = capacitaciones.filter((c) => c.tipo === 'taller');

export const areas: Record<Area, string> = {
  peluqueria: 'Peluquería',
  barberia: 'Barbería',
  color: 'Colorimetría',
  estetica: 'Estética',
};

/** Todas las especialidades en las que se lista una capacitación (la principal primero). */
export const areasDe = (c: Pick<Capacitacion, 'area' | 'areasExtra'>): Area[] => [c.area, ...(c.areasExtra ?? [])];

export function rutaDe(c: Pick<Capacitacion, 'slug' | 'tipo'>): string {
  return `/${c.tipo === 'curso' ? 'cursos' : 'talleres'}/${c.slug}/`;
}

export function porSlug(slug: string): Capacitacion {
  const c = capacitaciones.find((x) => x.slug === slug);
  if (!c) throw new Error(`Capacitación inexistente: ${slug}`);
  return c;
}
