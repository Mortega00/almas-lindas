# Pendientes para el lanzamiento definitivo

Actualizado el 23/12/2026. El desarrollo está cerrado y el sitio, listo para presentar en https://mortega00.github.io/almas-lindas/ (entorno temporal, con `noindex`).

## Pendientes técnicos del desarrollo
**Ninguno.** El diseño y las funcionalidades están aprobados y terminados.

## Para conversar con Gabriela en la presentación
Son datos de contenido. El sitio funciona sin ellos: lo que no está confirmado no se publica o se redactó sin afirmarlo. El número entre corchetes identifica cada punto y no indica prioridad.

### Datos que conviene confirmar primero, porque ya se ven en el sitio
- **[1]** **Cantidad de alumnos formados.** El inicio muestra «+70». Falta que Gabriela confirme el número; se cambia en `src/data/negocio.ts`. La cantidad de fotos de la galería (33) no es un dato de egresados y no se usa como tal.
- **[4]** **Colorimetría Inicial para Barberos y Lady Barber: requisitos de ingreso.**
  - Gabriela indicó que está pensado sobre todo para barberos ya recibidos.
  - El PDF dice «Nivel inicial · sin conocimientos previos».
  - Mientras no se valide, la ficha no publica requisitos y omite la frase «no se necesitan conocimientos previos». En el campo Requisitos se lee: «Sin requisitos previos publicados. Consultá por WhatsApp».
- **[6]** **Certificación de Manicuría.** El flyer dice «avalados por la Cámara Argentina», pero el programa sólo menciona «certificación de la formación». La ficha no menciona la Cámara.
- **[8]** **Carga horaria de Peluquería Integral.** Los certificados dicen 96 h y el programa intensivo, 108 h.
- **[16]** **Comparaciones de cejas y labios (entrega del 18/12).** **Publicadas el 18/12/2026** con la aprobación de NODO, que confirmó que son las fotos originales y que no fueron procesadas con IA.
  - Todavía falta saber qué técnica muestra cada comparación (perfilado, laminado o laminado + henna). Hasta entonces los pies de foto describen el resultado sin nombrar la técnica.
- **[19]** **Video `1905.49`.** Se usa un fotograma como resultado capilar («Castaño largo, lacio y luminoso») sin decir si fue un servicio o una práctica. Confirmar.
- **[24]** **Video facial del 18/12 (`WhatsApp Video 2026-12-18 at 16.43.58.mp4`).**
  - **Técnica:** confirmar qué aparatología es (¿la misma radiofrecuencia, con dos cabezales?). Mientras tanto el sitio dice «aparatología facial» y no lo asocia a ningún tratamiento de la lista.
  - **Rostro:** entre los segundos 8 y 30 (y desde el 31) se ve el rostro completo de la clienta. Sólo se publicaron tramos sin rostro. Para usar el tramo 18–30 s hace falta su autorización.
  - **Calidad:** el archivo llegó en 352×624 (comprimido por WhatsApp). Si existe el original del teléfono, conviene pedirlo.
- **[26]** **Mensajes de WhatsApp.** Las fichas de cursos y talleres arman el mensaje «¡Hola, Gaby! … información sobre el curso de …». Los demás empiezan con «¡Hola!». Confirmar que Gaby responde ese número y que está conforme con los textos del globo (`src/lib/whatsapp.ts`).

### Otros datos de cursos y material
- **[2]** **Docente actual del Máster en Colorimetría Avanzada.** El sitio no nombra a ninguna docente para este curso.
- **[3]** **Alisado Fotónico Láser: distribución de las 6 horas.**
  - Gabriela comentó que el taller se hace en dos días.
  - El PDF indica 6 horas: 2 de teoría y 4 de práctica.
  - La ficha dice «6 horas» y no afirma que sea una sola jornada. Hay que confirmar cómo se reparten antes de publicar la modalidad.
  - También falta confirmar que el video de la luz azul corresponde a esta técnica.
- **[5]** **Manicuría Inicial: posible convocatoria del miércoles 13 de enero de 2027, a las 10 h.**
  - Confirmar que corresponde a Manicuría Inicial.
  - Confirmar si convive con la del flyer (martes 12, 11 h) o la reemplaza.
  - Está cargada en `src/data/convocatorias.ts` como «a confirmar». No se publica, porque `publicarFechas = false`.
- **[7]** **Barbería Nivel 1: fecha.**
  - El flyer dice «Lunes 4 y Miércoles 7», pero el 7 de enero de 2027 es jueves.
  - Confirmar también el año de los flyers, que se asumió como 2027.
- **[9]** **Nombre institucional de Colorimetría Inicial.** Los certificados dicen «Colorimetría Capilar – Nivel Inicial» y el sitio, «Colorimetría Inicial».
- **[10]** **Video de inauguración.** Sobre la puerta se lee «Distribuidor Saphirus». Confirmar que es la inauguración de Almas Lindas. **Mientras tanto se retiró del sitio** (queda preparado en `preparado/video/`; se activa con `publicar: true` en `src/data/videos.ts`).
- **[12]** **Condiciones de certificación** de cada programa: asistencia o aprobación, y requisitos.

### Decisiones y conformidad
- **[22]** **Hero del inicio de D: video de stock.** El fondo es un video ambiental armado con clips de Pexels y Mixkit (licencias que permiten uso comercial; detalle en `FUENTES.md`). No es el salón ni sus alumnas y no se presenta como propio. Confirmar que Gabriela está conforme con el resultado; si más adelante hay videos propios de buena calidad (horizontales y verticales), se pueden reemplazar las escenas.
- **[25]** **Cierre del hero con el logo.** Desde el 20/12 el video termina con el logo circular original sobre un fondo ciruela, unos 2 s, y vuelve a la primera escena. Confirmar si le gusta. Si no, se vuelve a la versión anterior copiando `respaldo/hero-v1/`.
- **[27]** **Entrenamiento de IA.** Hoy robots.txt permite que ChatGPT, Claude, Perplexity, Google y Bing encuentren y citen el sitio, pero no que lo usen para entrenar modelos. Es una decisión de Almas Lindas: confirmar (`geo-aeo.md`).

### Mejoras opcionales, si hay material nuevo
- **[14]** **Fotos propias para reemplazar las de banco de imágenes** (desde el 20/12 no llevan rótulo sobre la foto; el inicio y Estética corporal muestran la nota «Foto de referencia (banco de imágenes)» debajo):
  - estética facial, labios y corporal (cosmetología ya tiene foto propia; la de manicuría es de Unsplash, aprobada por la clienta);
  - coloración en barbería, para el curso nuevo.
- **[17]** **Video `1000666222`.** Tiene la marca de agua de TikTok de otra cuenta (`@almita_flores29`) y el lugar no parece el salón. No se usa hasta confirmar de quién es y contar con autorización.
- **[18]** **Video `1000666230` (facial).** Gabriela confirmó que es radiofrecuencia (18/12). Se usa un fotograma y un tramo de 3,7 s de la frente con el cabezal, sin el rostro completo, en Cosmetología Inicial. Para mostrar el rostro haría falta la autorización de la clienta.
- **[20]** **Archivo `1000666246`** (captura de referencia mencionada en el pedido): no llegó en la carpeta.
- **[23]** **Más fotos de coloración masculina.** Hay dos fotos de platinado sin publicar (`133.31.41` y `19.34.41`). Se confirmó que no son menores: se pueden sumar si ella quiere. No se agregaron para no cambiar las galerías aprobadas.
- **[28]** **Preguntas frecuentes y horario.** Ayudarían en buscadores y asistentes, pero solo con respuestas que Gabriela confirme: no se inventan.

## Acciones del lanzamiento definitivo
Ninguna se inició. Todas necesitan autorización expresa (`guia-lanzamiento.md`).
- **[21]** **Términos y Privacidad.** Los textos están terminados. Falta que Gabriela los apruebe y la **revisión jurídica final, que todavía no se hizo**. Después se pone la fecha de publicación en `vigencia` (`src/data/legales.ts`) y se activan solos los enlaces del pie. Detalle en `legales-pendientes.md`.
- **[29]** **Dominio y hosting.** Elegirlos y registrarlos a nombre de Almas Lindas (`guia-lanzamiento.md`). No se compró ni contrató nada.
- **[34]** **Hosting en Privacidad.** Al migrar, actualizar `alojamiento` en `src/data/legales.ts` y revisar qué datos técnicos registra el nuevo proveedor.
- **[15]** **Dominio definitivo y aprobación para indexar.** Hoy el sitio sigue con `noindex` (ver `seo-checklist-publicacion.md`).
- **[13]** **Dirección en Google Maps.** El perfil figura como «Antonio Sáenz 122», pero la dirección confirmada es Sáenz 114, entre Pellegrini y Alem. Además, el Perfil de Empresa no tiene teléfono, horario ni sitio web.
- **[30]** **Google Maps.** Autorizar la corrección de la dirección (Antonio Sáenz 122 → Sáenz 114) y la carga de teléfono y sitio en el Perfil de Empresa. Es el principal riesgo de SEO local.
- **[32]** **Correo electrónico.** No es obligatorio para un sitio informativo según la normativa revisada, y los documentos usan WhatsApp y el domicilio. Conviene evaluarlo con el profesional: deja constancia escrita de pedidos sobre datos personales y reclamos.

## Resuelto en esta etapa
- **Menores de edad (23/12/2026):** se confirmó que no hay menores en las fotografías proporcionadas. Se cierran las verificaciones pendientes de `133.31.41` y `19.34.41`. En una foto de egresadas descartada, nuestra revisión había anotado «un niño junto a la egresada»: no está publicada y no se usa.
- **Condiciones comerciales:** no hay condiciones de inscripción, señas, cancelación ni devolución definidas. Términos no incluye ninguna y eso no impide publicarlo.
- **Datos legales (20/12/2026):** titular Gabriela Gisela Coronel, CUIT 27-36532642-3, Sáenz 114 (Lomas de Zamora), WhatsApp +54 9 11 2873-8528, Instagram @almas__lindas. Canal oficial: WhatsApp. No hay correo comercial.
- **Autorización de imágenes (20/12/2026):** Gabriela confirmó la autorización de uso del material aprobado (fotos y videos publicados de clases, trabajos, egresados e instalaciones). Excepción: el tramo con rostro del video facial ([24]).
- **Rótulos «Imagen ilustrativa» (20/12/2026):** se quitaron de todas las fotos. Las de banco de imágenes siguen acreditadas en `FUENTES.md`; donde podían confundirse con el salón (inicio y Estética corporal) hay una nota discreta debajo de la foto.
- **Galería de egresados:** el desenfoque total se reemplazó por máscaras localizadas (nombre, DNI, QR o código, firmas y credenciales). Se ven el diseño del certificado, la Cámara Argentina, el tipo y la capacitación.
- **Texto de certificación:** se quitó «No es un título universitario ni una habilitación oficial» en D. Donde el programa confirma examen y aval: «Examen final y certificado avalado por la Cámara Argentina…, según las condiciones del programa». Los talleres dicen «Certificado de asistencia». (La ficha compartida de A, B y C conserva el texto anterior: no se tocó por alcance.)
- **Fotos nuevas:** platinado masculino (Colorimetría para Barberos) y cabello lacio castaño rojizo (Tratamientos Capilares). Ya no hay fotos de Pexels.
- **Video de entrada al salón** publicado en Nosotros, con reproducción voluntaria y sin sonido.
- **Retrato institucional:** el de Gaby de pie, con delantal y la mano en el bolsillo. Se conserva sin cambios.
- **Galería de egresados publicada:**
  - 33 fotos autorizadas;
  - certificados ilegibles de forma irreversible;
  - sin metadatos;
  - sin las 5 descartadas.
- **Máster en Colorimetría Avanzada:**
  - la tarjeta y la ficha usan un fotograma real de la preparación con balanza;
  - el video sigue en la ficha.
- **Taller de Alisado Fotónico Láser:**
  - la tarjeta y la ficha usan un fotograma real de la aplicación con el equipo;
  - el video sigue en la ficha.
- **Colorimetría Inicial:** conserva la foto grupal de la clase.
- **Ficha nueva: Colorimetría Inicial para Barberos y Lady Barber.**
  - Lleva los 4 módulos completos.
  - Tiene una sola URL y aparece en los filtros de Barbería y de Colorimetría.
  - No publica aranceles, cuotas ni costos de examen.
- Programa de Manicuría Inicial completo, sin aranceles.

## Sin cambios en esta etapa
- Sin agenda, reservas, pagos, cuentas, panel ni inscripciones online.
- Sin precios ni documentos originales.
