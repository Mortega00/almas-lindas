/**
 * Servicios de estética — fuente: catálogo de servicios de la clienta.
 * SIN PRECIOS. Sin promesas de resultados garantizados ni beneficios médicos.
 */
import type { FotoId } from './fotos';

export interface Servicio {
  id: string;
  nombre: string;
  /** Nombre en minúscula para el mensaje de WhatsApp */
  nombreMensaje: string;
  incluye: string;
  beneficios: string[];
  nota?: string;
}

export interface CategoriaServicio {
  id: string;
  titulo: string;
  bajada: string;
  foto?: FotoId;
  servicios: Servicio[];
}

const notaPiel = 'Los tratamientos estéticos no reemplazan la consulta médica o dermatológica.';

export const categoriasServicios: CategoriaServicio[] = [
  {
    id: 'facial',
    titulo: 'Estética facial',
    bajada: 'Limpiezas y tratamientos de gabinete según el tipo y el momento de tu piel.',
    servicios: [
      {
        id: 'limpieza-profunda-basica',
        nombre: 'Limpieza profunda básica',
        nombreMensaje: 'limpieza facial profunda básica',
        incluye: 'Limpieza facial, higiene, extracción de comedones y filamentos sebáceos, exfoliación, hidratación y protector solar.',
        beneficios: ['Piel más limpia y descongestionada', 'Ideal como mantenimiento periódico'],
      },
      {
        id: 'limpieza-premium',
        nombre: 'Limpieza premium',
        nombreMensaje: 'limpieza facial premium',
        incluye: 'Todo lo de la limpieza profunda, más aparatología específica, hidratación y protector solar.',
        beneficios: ['Una limpieza más completa', 'Suma aparatología según tu piel'],
      },
      {
        id: 'limpieza-dermaplaning',
        nombre: 'Limpieza con dermaplaning',
        nombreMensaje: 'limpieza con dermaplaning',
        incluye: 'Limpieza facial, higiene, extracciones, exfoliación con dermaplaning para retirar vello fino y células muertas, hidratación y protector solar.',
        beneficios: ['Textura más suave al tacto', 'Mejor base para el maquillaje'],
      },
      {
        id: 'tratamiento-acne',
        nombre: 'Tratamiento para acné',
        nombreMensaje: 'tratamiento para acné',
        incluye: 'Limpieza profunda, higiene, extracciones, exfoliación específica, aparatología indicada para pieles con acné, hidratación y protector solar.',
        beneficios: ['Acompaña el cuidado de pieles con tendencia acneica'],
        nota: notaPiel,
      },
      {
        id: 'tratamiento-piel-sensible',
        nombre: 'Tratamiento para piel sensible o con rosácea',
        nombreMensaje: 'tratamiento para piel sensible / rosácea',
        incluye: 'Limpieza suave, higiene, exfoliación ligera, aparatología indicada para piel sensible, hidratación profunda y protector solar.',
        beneficios: ['Protocolo suave pensado para pieles reactivas', 'Hidratación profunda'],
        nota: notaPiel,
      },
      {
        id: 'anti-age-premium',
        nombre: 'Tratamiento anti-age premium',
        nombreMensaje: 'tratamiento anti-age premium',
        incluye: 'Limpieza facial, exfoliación, aparatología con radiofrecuencia, microneedling, exosomas, hidratación profunda y protector solar.',
        beneficios: ['Busca estimular colágeno y elastina', 'Piel con aspecto más firme y luminoso'],
      },
      {
        id: 'peeling-facial',
        nombre: 'Peeling facial',
        nombreMensaje: 'peeling facial',
        incluye: 'Limpieza facial, exfoliación química profesional, hidratación y protector solar.',
        beneficios: ['Trabaja la textura de la piel', 'Ayuda a mejorar el aspecto de manchas y líneas finas'],
        nota: notaPiel,
      },
    ],
  },
  {
    id: 'cejas',
    titulo: 'Cejas',
    bajada: 'Diseño a medida de tu rostro, con visagismo, y técnicas para definir y fijar.',
    foto: 'servicio-cejas-perfilado',
    servicios: [
      {
        id: 'diseno-perfilado',
        nombre: 'Diseño y perfilado',
        nombreMensaje: 'diseño y perfilado de cejas',
        incluye: 'Diseño, visagismo, depilación con pinza y perfilador.',
        beneficios: ['Cejas proporcionadas a tu rostro'],
      },
      {
        id: 'brow-lamination',
        nombre: 'Brow lamination',
        nombreMensaje: 'brow lamination (laminado de cejas)',
        incluye: 'Diseño, visagismo, depilación con pinza y perfilador, y laminado de cejas.',
        beneficios: ['Cejas peinadas, prolijas y con más volumen visual'],
      },
      {
        id: 'henna',
        nombre: 'Laminado + henna',
        nombreMensaje: 'laminado de cejas con henna',
        incluye: 'Diseño, visagismo, depilación con pinza y perfilador, laminado de cejas y aplicación de henna (tinte).',
        beneficios: ['Suma color y definición al laminado'],
      },
    ],
  },
  {
    id: 'capilar',
    titulo: 'Tratamientos capilares',
    bajada: 'Para devolverle al cabello suavidad, brillo y manejo. El valor depende del largo y la cantidad de cabello.',
    foto: 'servicio-capilar-resultado',
    servicios: [
      {
        id: 'hidratacion-capilar',
        nombre: 'Hidratación capilar',
        nombreMensaje: 'hidratación capilar',
        incluye: 'Tratamiento que repone el agua del cabello.',
        beneficios: ['Suavidad, brillo y elasticidad', 'Cabello más manejable'],
      },
      {
        id: 'nutricion-capilar',
        nombre: 'Nutrición capilar',
        nombreMensaje: 'nutrición capilar',
        incluye: 'Aporte de lípidos y nutrientes esenciales, ideal para cabellos secos o dañados.',
        beneficios: ['Ayuda a sellar la cutícula', 'Menos frizz'],
      },
      {
        id: 'alisado-capilar',
        nombre: 'Alisado capilar',
        nombreMensaje: 'alisado capilar',
        incluye: 'Tratamiento que reduce el frizz y el volumen y deja el cabello más lacio.',
        beneficios: ['Facilita el peinado', 'Aporta brillo'],
      },
    ],
  },
  {
    id: 'labios',
    titulo: 'Labios',
    bajada: 'Hidratación y definición sin agujas.',
    servicios: [
      {
        id: 'hydralips',
        nombre: 'Hydralips',
        nombreMensaje: 'Hydralips',
        incluye:
          'Tratamiento no invasivo que, con aparatología como dermapen o electroporación, introduce activos como ácido hialurónico, vitaminas y péptidos. Sin agujas.',
        beneficios: ['Labios más hidratados', 'Ayuda a definir el contorno y suavizar líneas', 'Resultado natural, sin tiempo de recuperación'],
      },
    ],
  },
  {
    id: 'corporal',
    titulo: 'Estética corporal',
    bajada: 'Tratamientos de gabinete combinando técnicas manuales y aparatología.',
    servicios: [
      {
        id: 'reductor-corporal',
        nombre: 'Tratamiento reductor corporal',
        nombreMensaje: 'tratamiento reductor corporal',
        incluye: 'Combina maderoterapia (técnica con utensilios de madera), ultrasonido y radiofrecuencia. Se realiza por zonas.',
        beneficios: ['Busca modelar la figura y mejorar la firmeza de la piel', 'Estimula la circulación'],
        nota: 'Los resultados varían según cada persona y la constancia en las sesiones.',
      },
      {
        id: 'power-gluteos',
        nombre: 'Power Glúteos',
        nombreMensaje: 'Power Glúteos',
        incluye: 'Combina péptonas aplicadas con dermapen, radiofrecuencia, ultrasonido y maderoterapia.',
        beneficios: ['Trabaja la firmeza y el contorno de la zona'],
        nota: 'Los resultados varían según cada persona y la constancia en las sesiones.',
      },
      {
        id: 'peeling-corporal',
        nombre: 'Peeling corporal (glúteos)',
        nombreMensaje: 'peeling corporal de glúteos',
        incluye: 'Tratamiento exfoliante que elimina células muertas y desobstruye poros, pensado para glúteos con foliculitis.',
        beneficios: ['Piel más suave y uniforme', 'Ayuda a mejorar el aspecto de granitos y manchas'],
      },
      {
        id: 'aclaramiento-axilas',
        nombre: 'Aclaramiento de axilas',
        nombreMensaje: 'aclaramiento de axilas',
        incluye: 'Tratamiento despigmentante para manchas por roce o depilación.',
        beneficios: ['Ayuda a unificar el tono de la zona'],
      },
    ],
  },
];
