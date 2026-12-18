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
  { clave: '1-formacion', alt: 'Alumnas trabajando sobre modelos frente a los espejos redondos del salón', esc: img('1-formacion-esc'), cel: img('1-formacion-cel'), posEsc: '62% 12%', posCel: '50% 0%' },
  { clave: '2-alisado', alt: 'Aplicación del alisado fotónico con el equipo de luz y guantes, en el salón', esc: img('2-alisado-esc'), cel: img('2-alisado-cel'), posEsc: '70% 40%', posCel: '50% 20%' },
  { clave: '3-salon', alt: 'Nuestro salón: ventanal a la calle, puestos de trabajo y el cartel luminoso de Almas Lindas', esc: img('3-salon-esc'), cel: img('3-salon-cel'), posEsc: '70% 30%', posCel: '50% 10%' },
  { clave: '4-peluqueria', alt: 'Docente y alumna trabajando juntas el cabello de una modelo', esc: img('4-peluqueria-esc'), cel: img('4-peluqueria-cel'), posEsc: '70% 20%', posCel: '50% 0%' },
];
