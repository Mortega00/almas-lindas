/**
 * Fotografías del hero de D (inicio). Para cambiar una foto, reemplazar el archivo en src/assets/hero/ con el
 * mismo nombre, o agregar/quitar una entrada acá: el componente no se toca.
 * Cada foto tiene dos encuadres preparados: -esc (apaisado, escritorio) y -cel (vertical, celular).
 * Todas son fotos reales del salón o fotogramas de videos de Almas Lindas.
 */
import type { ImageMetadata } from 'astro';

const archivos = import.meta.glob<{ default: ImageMetadata }>('../assets/hero/*.jpg', { eager: true });
const img = (n: string) => {
  const m = archivos[`../assets/hero/${n}.jpg`];
  if (!m) throw new Error(`Falta la foto del hero: ${n}`);
  return m.default;
};

export interface FotoHero { clave: string; alt: string; esc: ImageMetadata; cel: ImageMetadata; posEsc?: string; posCel?: string }

export const fotosHero: FotoHero[] = [
  { clave: '1-clase', alt: 'Alumnas y alumnos cortando el cabello a modelos bajo el cartel luminoso de Almas Lindas', esc: img('1-clase-esc'), cel: img('1-clase-cel'), posEsc: '70% 30%', posCel: '40% 20%' },
  { clave: '2-alisado', alt: 'Aplicación del alisado fotónico con el equipo de luz y guantes, en el salón', esc: img('2-alisado-esc'), cel: img('2-alisado-cel'), posEsc: '70% 40%', posCel: '50% 20%' },
  { clave: '3-barberia', alt: 'Práctica de barbería: docente y alumnos trabajando sobre modelos', esc: img('3-barberia-esc'), cel: img('3-barberia-cel'), posEsc: '80% 40%', posCel: '60% 40%' },
  { clave: '4-color', alt: 'Clase de colorimetría: alumnas trabajando con el círculo cromático sobre la mesa', esc: img('4-color-esc'), cel: img('4-color-cel'), posEsc: '75% 55%', posCel: '50% 60%' },
  { clave: '5-peluqueria', alt: 'Docente y alumna trabajando juntas el cabello de una modelo', esc: img('5-peluqueria-esc'), cel: img('5-peluqueria-cel'), posEsc: '70% 20%', posCel: '50% 0%' },
];
