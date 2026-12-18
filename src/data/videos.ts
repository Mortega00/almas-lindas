/**
 * Videos del local para la página Nosotros (D). Reproducción voluntaria, sin autoplay.
 * Los archivos web viven en public/video/ (copias comprimidas, sin metadatos; los originales siguen en material-nuevo/).
 *
 * `publicar: false` deja el video preparado pero fuera del sitio. La inauguración queda así hasta confirmar su
 * origen (en el cartel se lee «Distribuidor Saphirus»). Su archivo está en preparado/video/ (fuera del repositorio):
 * para publicarlo, moverlo a public/video/ y cambiar `publicar` a true.
 */
export interface VideoLocal { clave: string; titulo: string; pie: string; src: string; poster: string; ancho: number; alto: number; sonido: boolean; etiqueta: string; publicar: boolean }

export const videosLocal: VideoLocal[] = [
  {
    clave: 'entrada',
    titulo: 'Entrá, estás en Almas Lindas',
    pie: 'Conocé el lugar donde empieza tu formación',
    src: '/video/entrada-salon.mp4', poster: '/video/entrada-salon.jpg', ancho: 478, alto: 850,
    sonido: false, etiqueta: 'Ver el recorrido', publicar: true,
  },
  {
    clave: 'inauguracion',
    titulo: 'Así abrimos nuestras puertas',
    pie: 'El día que inauguramos el salón de Sáenz 114',
    src: '/video/inauguracion.mp4', poster: '/video/inauguracion.jpg', ancho: 464, alto: 832,
    sonido: true, etiqueta: 'Ver la inauguración', publicar: false,
  },
];

export const videosPublicados = videosLocal.filter((v) => v.publicar);
