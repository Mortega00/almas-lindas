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
| instalaciones-salon-ventanal | Salón con ventanal | Nosotros |
| servicio-cejas-perfilado | Cejas con diseño y perfilado | Inicio B y C, Nosotros, tratamientos |
| servicio-cejas-laminado | Cejas con laminado | Inicio A y C, fichas |
| servicio-capilar-resultado | Resultado de tratamiento capilar | Inicio A, B y C, Nosotros, tratamientos, fichas |
| hero-practica-celular | Recorte vertical de `practica-color-grupo` (cartel luminoso arriba) | Hero de D en celulares |
| gaby-coronel-retrato | Retrato de Gaby con el delantal del centro (material-nuevo, dic. 2026) | Encabezado de Nosotros (D) |
| fachada-saenz-114 | Frente del local en Sáenz 114 (material-nuevo, dic. 2026) | Inicio D (#visita), Nosotros D |
| colorimetria-formula-balanza | Fotograma del video de la fórmula de decoloración (8,3 s, cuadro 121): bowl sobre la balanza mientras se vierte el oxidante. Recorte 6:5, ampliación ×2 (Lanczos), contraste y nitidez suaves; sin IA ni cambios de contenido | Tarjeta y ficha del Máster en Colorimetría Avanzada |
| alisado-fotonico-aplicacion | Fotograma del video de alisado (17,6 s, cuadro 481): equipo de luz, mano con guante y cabello. Mismo tratamiento | Tarjeta y ficha del Taller de Alisado Fotónico Láser, hero de D (escritorio) |
| colorimetria-barberia-platinado | `material-nuevo/WhatsApp Image 2026-12-17 at 19.31.41.jpeg`: corte masculino con platinado, de costado y con anteojos. Sólo recorte (860×1075), sin cambios de color | Tarjeta y ficha de Colorimetría para Barberos y Lady Barber (reemplaza la foto de Pexels) |
| tratamientos-capilares-resultado-lacio | `material-nuevo/WhatsApp Image 2026-12-17 at 19.33.17.jpeg`: cabello largo, lacio, castaño rojizo. Sólo recorte (960×1200), sin tocar brillo, color ni textura | Tarjeta y ficha del Taller de Tratamientos Capilares, galería de trabajos (prácticas) |
| alisado-fotonico-equipo-salon | Fotograma (50 s) del video `WhatsApp Video 2026-12-17 at 18.05.49.mp4`: equipo con luz azul sobre el cabello. Recorte vertical, ampliación Lanczos y nitidez suave | Ficha del Alisado (foto adicional), hero de D (celular) |

### Hero del inicio de D (`src/assets/hero`)

Cuatro fotos reales que se funden entre sí, cada una con recorte propio para escritorio (`-esc`) y celular (`-cel`): práctica de color en grupo, alisado fotónico, salón con ventanal y práctica de peluquería. La lista está en `src/data/hero.ts`: para cambiar una foto se reemplaza el archivo o se edita la lista, sin tocar el componente.

**No publicadas:** `WhatsApp Image 2026-12-17 at 133.31.41.jpeg` y `19.34.41.jpeg` (platinados sobre chicos que podrían ser menores de edad) quedan fuera hasta tener autorización expresa.

Las fotos de cejas son de baja resolución (819×337 y 832×329). Conviene pedir originales de mayor calidad.

## Fotos ilustrativas (`src/assets/editorial`)

Descargadas de Unsplash y Pexels. Se rigen por la [Licencia Unsplash](https://unsplash.com/license): uso comercial y no comercial gratuito, sin obligación de atribución, sin permitir revender las fotos tal cual ni armar un servicio competidor. **En el sitio se rotulan "Imagen ilustrativa"** para no confundirlas con trabajos reales del salón. Se reemplazarán por fotos propias cuando estén disponibles.

| Archivo | Autor | Página original |
| --- | --- | --- |
| facial-brocha | Kimia Kazemi | https://unsplash.com/photos/Xxs9WvkUPLo |
| facial-gabinete | Kimia Kazemi | https://unsplash.com/photos/RbIcMsh0NSk |
| facial-espuma | Kimia Kazemi | https://unsplash.com/photos/J6Hg_YH2tFk |
| facial-mascarilla | Kimia Kazemi | https://unsplash.com/photos/2OVrIfOXDDY |
| manicuria | Giorgio Trovato | https://unsplash.com/photos/gb6gtiTZKB8 |
| labios | Tony Litvyak | https://unsplash.com/photos/V1HlnmgS1fM |
| corporal | Mat Kilkeary | https://unsplash.com/photos/yBLLzNcA6GU |

Ya no se usa ninguna foto de Pexels: la de coloración masculina se reemplazó por una foto propia (`colorimetria-barberia-platinado`).

En la propuesta integral (D), el hero del inicio usa una foto real (`practica-color-grupo` en escritorio y su recorte `hero-practica-celular` en celulares); `facial-brocha` acompaña el acceso a tratamientos con el rótulo "Imagen ilustrativa". Nosotros abre con el retrato de Gaby. La ficha de Manicuría usa `manicuria` (ilustrativa) hasta tener una foto propia. La ficha del Máster en Colorimetría Avanzada ya no usa `colorimetria-aplicacion-alumna` (por el cambio de docente) y usa como imagen principal un fotograma real de la preparación de fórmula con balanza, con el video completo en la ficha. Colorimetría Inicial conserva la foto grupal de la clase teórica. La imagen para compartir (`public/og/almas-lindas.jpg`) se arma con `practica-grupal-colorimetria-salon` y la firma (script `qa/propuestas/og.cjs`); su publicación queda sujeta a la misma autorización que las demás fotos con personas.

Pinterest se usó solo como inspiración: no hay ninguna imagen de Pinterest ni de cuentas de terceros en el sitio.

## Videos (`public/video`)

Copias recodificadas (H.264, sin metadatos, `faststart`) de videos entregados por la clienta. Nunca se reproducen solos: portada fotográfica y botón «Ver video».

| Archivo | Origen | Dónde se usa |
| --- | --- | --- |
| entrada-salon.mp4 / .jpg | `material-nuevo/WhatsApp Video 2026-12-17 at 18.41.43.mp4` (26 s, 478×850, orientación corregida). Se quitó el audio; portada = cuadro de 1,2 s (la puerta con el flyer) | Nosotros D, «Nuestro local en Sáenz 114» |
| inauguracion.mp4 / .jpg (**no publicado**) | `material-nuevo/video-inauguracion.mp4` (con sonido). Movido a `preparado/video/`, fuera del sitio y del repositorio, hasta confirmar su origen (cartel «Distribuidor Saphirus») | Preparado para Nosotros D: `publicar: false` en `src/data/videos.ts` |
| alisado-fotonico-laser.mp4 / .jpg | Video de WhatsApp de 17,6 s: aplicación con luz azul en el salón (sin sonido) | Ficha Alisado Fotónico Láser |
| colorimetria-formula-balanza.mp4 / .jpg | Video de WhatsApp de 8,3 s: fórmula de decoloración en balanza (sin sonido) | Ficha Máster en Colorimetría Avanzada |

El tercer video de procedimiento (6,2 s, misma aplicación en el lavacabezas) no se usa: repite lo que muestra el de 17,6 s.

## Fotos de alumnas y alumnos con su certificado (`src/assets/egresados`)

33 copias preparadas a partir de `material-nuevo`. En cada una se taparon con máscaras opacas e irreversibles sólo los datos personales del certificado (nombre, DNI, QR o código de validación, firmas y credenciales), dejando visibles el diseño, la Cámara Argentina, el tipo de certificado y la capacitación; cada copia se revisó a máxima resolución, se encuadró en 3:4, se ajustó levemente luz y nitidez sin tocar rostros ni cuerpos, y se guardó sin metadatos. **Autorización de publicación confirmada el 17/12/2026: las 33 copias anonimizadas se versionan y la galería se publica en Cursos y talleres (D).** Los originales y las 5 fotos descartadas siguen fuera del repositorio. La cantidad de fotos no equivale al número de egresados. Datos (sin nombres) en `src/data/egresados.ts`. Detalle en `docs/material-nuevo-inventario.md`.

## Código de terceros

El contador de «+70 alumnos formados» (inicio D) adapta el comportamiento de Number Ticker, de [Magic UI](https://magicui.design) (licencia MIT), a JavaScript sin dependencias. El aviso está en el script de `src/components/d/Home.astro`.

## Marca

`src/assets/marca` contiene la firma "Almas Lindas" vectorizada a partir del logo de la clienta, y `public/` los favicons circulares originales. No se alteró la marca institucional archivada.

## Tipografías

Albert Sans y Newsreader, vía Fontsource (SIL Open Font License 1.1).

## Material del 18/12/2026

- Recortes de fotos y fotogramas de videos enviados por Almas Lindas. El detalle está en `docs/material-nuevo-inventario.md`.
- Las comparaciones de cejas y labios se publicaron el 18/12, después de que NODO confirmara que son originales.
- No se incorporaron imágenes de bancos ni generadas con IA.
