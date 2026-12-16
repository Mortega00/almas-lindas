/**
 * Opiniones reales y verificables. Fuente única: ficha oficial de Google Maps
 * (https://maps.app.goo.gl/ginKD4rqcgpMeGs78), consultada el 15/12/2026.
 * Sólo se citan fragmentos textuales y breves, con nombre de pila e inicial, y el enlace para verificar.
 * NO agregar opiniones inventadas, puntajes ni cantidades. `publicar: false` las oculta.
 * Si no queda ninguna publicable, la sección completa no se muestra.
 */
export interface Resena {
  autor: string;
  rol: 'alumno' | 'clienta';
  texto: string;
  /** Tema que comenta, para contexto */
  sobre: string;
  publicar: boolean;
}

export const resenasFuente = 'https://maps.app.goo.gl/ginKD4rqcgpMeGs78';

export const resenas: Resena[] = [
  {
    autor: 'Sergio B.',
    rol: 'alumno',
    texto: 'Se nota muchísimo la dedicación, la paciencia y el amor que pone en cada clase.',
    sobre: 'Sobre las clases',
    publicar: true,
  },
  {
    autor: 'Rocío M.',
    rol: 'alumno',
    texto: 'Excelente establecimiento para aprender y formarte profesionalmente para emprender.',
    sobre: 'Sobre los cursos y talleres',
    publicar: true,
  },
];

export const resenasPublicas = resenas.filter((r) => r.publicar);
