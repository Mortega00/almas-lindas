/**
 * Alumnas y alumnos con su certificado (fotos enviadas por el centro, dic. 2026).
 *
 * PRIVACIDAD
 * - Las imágenes viven en src/assets/egresados/. Gabriela confirmó la autorización de las personas retratadas
 *   (17/12/2026), así que las 33 copias anonimizadas se versionan y se publican. Para retirar una foto,
 *   marcarla con `publicar: false` (o borrar el archivo): la galería se arma sólo con las disponibles.
 * - La cantidad de fotos NO equivale al número de egresados: no usarla como dato institucional.
 * - En cada copia se taparon con máscaras opacas e irreversibles sólo los datos personales del certificado
 *   (nombre, DNI, QR o código de validación, firmas y credenciales). Quedan visibles el diseño del certificado,
 *   la institución que lo avala, el tipo (aprobación o asistencia) y la capacitación. Sin metadatos y sin
 *   modificar rostros. Los originales quedan en material-nuevo/ (fuera del repositorio).
 * - No se registran nombres. Excluidas: una foto con un niño, una con una persona que podría ser menor, un
 *   duplicado exacto, una de baja calidad, una grupal de un taller fuera del catálogo y el flyer de Manicuría.
 *
 * certificado: 'aprobacion' (cursos) o 'asistencia' (talleres), según lo que dice cada certificado.
 * curso: slug de la capacitación cuando se pudo leer en el certificado; null si no es legible.
 */
export type TipoCertificado = 'aprobacion' | 'asistencia';
export interface Egresado { id: string; certificado: TipoCertificado; curso: string | null; publicar?: boolean }

export const textoCertificado: Record<TipoCertificado, string> = {
  aprobacion: 'Certificado de aprobación',
  asistencia: 'Certificado de asistencia',
};

export const egresados: Egresado[] = [
  { id: 'egresado-17', certificado: 'aprobacion', curso: 'peluqueria-integral-profesional' },
  { id: 'egresado-20', certificado: 'aprobacion', curso: 'peluqueria-integral-profesional' },
  { id: 'egresado-21', certificado: 'aprobacion', curso: 'peluqueria-integral-profesional' },
  { id: 'egresado-22', certificado: 'aprobacion', curso: 'peluqueria-integral-profesional' },
  { id: 'egresado-42', certificado: 'aprobacion', curso: 'peluqueria-integral-profesional' },
  { id: 'egresado-43', certificado: 'aprobacion', curso: 'peluqueria-integral-profesional' },
  { id: 'egresado-11', certificado: 'aprobacion', curso: 'master-colorimetria-avanzada' },
  { id: 'egresado-12', certificado: 'aprobacion', curso: 'master-colorimetria-avanzada' },
  { id: 'egresado-26', certificado: 'aprobacion', curso: 'master-colorimetria-avanzada' },
  { id: 'egresado-31', certificado: 'aprobacion', curso: 'master-colorimetria-avanzada' },
  { id: 'egresado-33', certificado: 'aprobacion', curso: 'master-colorimetria-avanzada' },
  { id: 'egresado-14', certificado: 'aprobacion', curso: 'colorimetria-inicial' },
  { id: 'egresado-15', certificado: 'aprobacion', curso: 'colorimetria-inicial' },
  { id: 'egresado-28', certificado: 'aprobacion', curso: 'colorimetria-inicial' },
  { id: 'egresado-29', certificado: 'aprobacion', curso: 'colorimetria-inicial' },
  { id: 'egresado-34', certificado: 'aprobacion', curso: 'barberia-nivel-1' },
  { id: 'egresado-37', certificado: 'aprobacion', curso: 'barberia-nivel-1' },
  { id: 'egresado-16', certificado: 'asistencia', curso: 'tratamientos-capilares' },
  { id: 'egresado-18', certificado: 'asistencia', curso: 'tratamientos-capilares' },
  { id: 'egresado-23', certificado: 'asistencia', curso: 'tratamientos-capilares' },
  { id: 'egresado-25', certificado: 'asistencia', curso: 'tratamientos-capilares' },
  { id: 'egresado-32', certificado: 'asistencia', curso: 'tratamientos-capilares' },
  { id: 'egresado-36', certificado: 'asistencia', curso: 'tratamientos-capilares' },
  { id: 'egresado-38', certificado: 'asistencia', curso: 'tratamientos-capilares' },
  { id: 'egresado-39', certificado: 'asistencia', curso: 'tratamientos-capilares' },
  { id: 'egresado-40', certificado: 'asistencia', curso: 'tratamientos-capilares' },
  { id: 'egresado-41', certificado: 'asistencia', curso: 'tratamientos-capilares' },
  { id: 'egresado-07', certificado: 'asistencia', curso: 'taller-de-cejas' },
  { id: 'egresado-09', certificado: 'asistencia', curso: 'taller-de-cejas' },
  { id: 'egresado-10', certificado: 'asistencia', curso: 'taller-de-cejas' },
  { id: 'egresado-27', certificado: 'asistencia', curso: 'taller-de-cejas' },
  { id: 'egresado-19', certificado: 'asistencia', curso: 'alisado-fotonico-laser' },
  { id: 'egresado-13', certificado: 'asistencia', curso: null },
];
