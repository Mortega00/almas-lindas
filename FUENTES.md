# Fuentes de imágenes y licencias

Registro de procedencia de cada imagen usada en las propuestas. Las imágenes originales de la clienta no se modificaron: el sitio usa copias optimizadas.

## Fotos reales de Almas Lindas (`src/assets/fotos`)

Material entregado por la clienta. **Antes de publicar el sitio definitivo hay que confirmar con Gaby la autorización de las personas que aparecen** (alumnas, alumnos, modelos y clientas).

| Archivo | Contenido | Dónde se usa |
| --- | --- | --- |
| practica-grupal-colorimetria-salon | Práctica grupal de color con modelos | Fichas |
| practica-guiada-docente-color | Docente guiando una práctica de color | Inicio A y B, fichas |
| practica-color-grupo | Alumnas en grupo frente a los espejos | Inicio C, fichas |
| colorimetria-aplicacion-alumna | Alumna aplicando color | Inicio A y C, fichas |
| practica-peluqueria-salon | Docente y alumna trabajando juntas | Inicio B y C, Nosotros, fichas |
| colorimetria-clase-teorica-estrella | Clase teórica con círculos cromáticos | Inicio B y C, Nosotros, fichas |
| colorimetria-apuntes-colores-frios | Material de estudio | Inicio C, fichas |
| barberia-fade-terminacion | Degradado terminado | Inicio A, B y C, Nosotros, fichas |
| barberia-practica-dos-alumnos | Práctica de barbería con modelos | Inicio C, Nosotros, fichas |
| instalaciones-salon-vista-general | Vista general del salón | Nosotros, fichas |
| instalaciones-salon-ventanal | Salón con ventanal | Nosotros, ficha Alisado |
| servicio-cejas-perfilado | Cejas con diseño y perfilado | Inicio B y C, Nosotros, tratamientos |
| servicio-cejas-laminado | Cejas con laminado | Inicio A y C, fichas |
| servicio-capilar-resultado | Resultado de tratamiento capilar | Inicio A, B y C, Nosotros, tratamientos, fichas |
| hero-practica-celular | Recorte vertical de `practica-color-grupo` (cartel luminoso arriba) | Hero de D en celulares |
| gaby-coronel-retrato | Retrato de Gaby con el delantal del centro (material-nuevo, dic. 2026) | Encabezado de Nosotros (D) |
| fachada-saenz-114 | Frente del local en Sáenz 114 (material-nuevo, dic. 2026) | Inicio D (#visita), Nosotros D |

Las fotos de cejas son de baja resolución (819×337 y 832×329). Conviene pedir originales de mayor calidad.

## Fotos ilustrativas (`src/assets/editorial`)

Descargadas de Unsplash. Se rigen por la [Licencia Unsplash](https://unsplash.com/license): uso comercial y no comercial gratuito, sin obligación de atribución, sin permitir revender las fotos tal cual ni armar un servicio competidor. **En el sitio se rotulan "Imagen ilustrativa"** para no confundirlas con trabajos reales del salón. Se reemplazarán por fotos propias cuando estén disponibles.

| Archivo | Autor | Página original |
| --- | --- | --- |
| facial-brocha | Kimia Kazemi | https://unsplash.com/photos/Xxs9WvkUPLo |
| facial-gabinete | Kimia Kazemi | https://unsplash.com/photos/RbIcMsh0NSk |
| facial-espuma | Kimia Kazemi | https://unsplash.com/photos/J6Hg_YH2tFk |
| facial-mascarilla | Kimia Kazemi | https://unsplash.com/photos/2OVrIfOXDDY |
| manicuria | Giorgio Trovato | https://unsplash.com/photos/gb6gtiTZKB8 |
| labios | Tony Litvyak | https://unsplash.com/photos/V1HlnmgS1fM |
| corporal | Mat Kilkeary | https://unsplash.com/photos/yBLLzNcA6GU |

En la propuesta integral (D), el hero del inicio usa una foto real (`practica-color-grupo` en escritorio y su recorte `hero-practica-celular` en celulares); `facial-brocha` acompaña el acceso a tratamientos con el rótulo "Imagen ilustrativa". Nosotros abre con el retrato de Gaby. La ficha de Manicuría usa `manicuria` (ilustrativa) hasta tener una foto propia. La ficha del Máster en Colorimetría Avanzada ya no usa `colorimetria-aplicacion-alumna` (por el cambio de docente) y muestra material de estudio y el video de preparación de fórmula. La imagen para compartir (`public/og/almas-lindas.jpg`) se arma con `practica-grupal-colorimetria-salon` y la firma (script `qa/propuestas/og.cjs`); su publicación queda sujeta a la misma autorización que las demás fotos con personas.

Pinterest se usó solo como inspiración: no hay ninguna imagen de Pinterest ni de cuentas de terceros en el sitio.

## Videos (`public/video`)

Copias recodificadas (H.264, sin metadatos, `faststart`) de videos entregados por la clienta. Nunca se reproducen solos: portada fotográfica y botón «Ver video».

| Archivo | Origen | Dónde se usa |
| --- | --- | --- |
| inauguracion.mp4 / .jpg | `material-nuevo/video-inauguracion.mp4` (con sonido) | Nosotros D, «El local de Sáenz 114» |
| alisado-fotonico-laser.mp4 / .jpg | Video de WhatsApp de 17,6 s: aplicación con luz azul en el salón (sin sonido) | Ficha Alisado Fotónico Láser |
| colorimetria-formula-balanza.mp4 / .jpg | Video de WhatsApp de 8,3 s: fórmula de decoloración en balanza (sin sonido) | Ficha Máster en Colorimetría Avanzada |

El tercer video de procedimiento (6,2 s, misma aplicación en el lavacabezas) no se usa: repite lo que muestra el de 17,6 s.

## Fotos de alumnas y alumnos con su certificado (`src/assets/egresados`, fuera del repositorio)

33 copias preparadas a partir de `material-nuevo`. En cada una se ocultó de forma irreversible el certificado (pixelado, desenfoque y velado: nombre, DNI, QR y firmas ilegibles también al ampliar), se encuadró en 3:4, se ajustó levemente luz y nitidez sin tocar rostros ni cuerpos, y se guardó sin metadatos. **La carpeta está en `.gitignore` y la galería sólo aparece si los archivos existen: el sitio publicado no la muestra hasta que Gaby confirme la autorización de cada persona.** Datos (sin nombres) en `src/data/egresados.ts`. Detalle en `docs/material-nuevo-inventario.md`.

## Código de terceros

El contador de «+70 alumnos formados» (inicio D) adapta el comportamiento de Number Ticker, de [Magic UI](https://magicui.design) (licencia MIT), a JavaScript sin dependencias. El aviso está en el script de `src/components/d/Home.astro`.

## Marca

`src/assets/marca` contiene la firma "Almas Lindas" vectorizada a partir del logo de la clienta, y `public/` los favicons circulares originales. No se alteró la marca institucional archivada.

## Tipografías

Albert Sans y Newsreader, vía Fontsource (SIL Open Font License 1.1).
