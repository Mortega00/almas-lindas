# Pendientes para el lanzamiento definitivo

Actualizado el 18/12/2026, después del refinamiento editorial, visual y funcional de la propuesta D.

## Para confirmar con Gabriela antes del lanzamiento
1. **Cantidad de alumnos formados.** El inicio muestra «+70». Falta que Gabriela confirme el número; se cambia en `src/data/negocio.ts`. La cantidad de fotos de la galería (33) no es un dato de egresados y no se usa como tal.
2. **Docente actual del Máster en Colorimetría Avanzada.** El sitio no nombra a ninguna docente para este curso.
3. **Alisado Fotónico Láser: distribución de las 6 horas.**
   - Gabriela comentó que el taller se hace en dos días.
   - El PDF indica 6 horas: 2 de teoría y 4 de práctica.
   - La ficha dice «6 horas» y no afirma que sea una sola jornada. Hay que confirmar cómo se reparten antes de publicar la modalidad.
   - También falta confirmar que el video de la luz azul corresponde a esta técnica.
4. **Colorimetría Inicial para Barberos y Lady Barber: requisitos de ingreso.**
   - Gabriela indicó que está pensado sobre todo para barberos ya recibidos.
   - El PDF dice «Nivel inicial · sin conocimientos previos».
   - Mientras no se valide, la ficha no publica requisitos y omite la frase «no se necesitan conocimientos previos». En el campo Requisitos se lee: «Sin requisitos previos publicados. Consultá por WhatsApp».
5. **Manicuría Inicial: posible convocatoria del miércoles 13 de enero de 2027, a las 10 h.**
   - Confirmar que corresponde a Manicuría Inicial.
   - Confirmar si convive con la del flyer (martes 12, 11 h) o la reemplaza.
   - Está cargada en `src/data/convocatorias.ts` como «a confirmar». No se publica, porque `publicarFechas = false`.
6. **Certificación de Manicuría.** El flyer dice «avalados por la Cámara Argentina», pero el programa sólo menciona «certificación de la formación». La ficha no menciona la Cámara.
7. **Barbería Nivel 1: fecha.**
   - El flyer dice «Lunes 4 y Miércoles 7», pero el 7 de enero de 2027 es jueves.
   - Confirmar también el año de los flyers, que se asumió como 2027.
8. **Carga horaria de Peluquería Integral.** Los certificados dicen 96 h y el programa intensivo, 108 h.
9. **Nombre institucional de Colorimetría Inicial.** Los certificados dicen «Colorimetría Capilar – Nivel Inicial» y el sitio, «Colorimetría Inicial».
10. **Video de inauguración.** Sobre la puerta se lee «Distribuidor Saphirus». Confirmar que es la inauguración de Almas Lindas. **Mientras tanto se retiró del sitio** (queda preparado en `preparado/video/`; se activa con `publicar: true` en `src/data/videos.ts`).
10b. **Fotos de platinado sobre chicos** (`133.31.41` y `19.34.41`): podrían ser menores. No se publican sin autorización expresa de madre, padre o tutor.
11. **Autorizaciones de las fotos de clases**, incluida la del hero del inicio (docente y alumnas). Las 33 fotos de egresados ya están autorizadas.
12. **Condiciones de certificación** de cada programa: asistencia o aprobación, y requisitos.
13. **Dirección en Google Maps.** El perfil figura como «Antonio Sáenz 122», pero la dirección confirmada es Sáenz 114, entre Pellegrini y Alem. Además, el Perfil de Empresa no tiene teléfono, horario ni sitio web.
14. **Fotos propias para reemplazar las ilustrativas:**
    - estética facial, labios, corporal, cosmetología y manicuría;
    - coloración en barbería, para el curso nuevo.
15. **Dominio definitivo y aprobación para indexar.** Hoy el sitio sigue con `noindex` (ver `seo-checklist-publicacion.md`).
16. **Comparaciones de cejas y labios (entrega del 18/12).**
    - Llegaron como 5 archivos llamados «Imagen de ChatGPT 18 dic 2026…» (webp de 1536 px, sin metadatos).
    - Están recortadas y listas en `src/assets/resultados/`, pero esa carpeta está fuera del repositorio (`.gitignore`) y **no se publican**.
    - Para activarlas hace falta que Gabriela confirme que son las fotos originales, sin retoque ni procesamiento con IA, y que envíe los archivos originales de la cámara si los tiene.
    - Además: qué técnica muestra cada comparación (perfilado, laminado o laminado + henna) y autorización de las clientas.
    - Para publicarlas: quitar la línea de `.gitignore` y sumar los archivos al repositorio. El sitio las muestra solo, sin otros cambios.
17. **Video `1000666222`.** Tiene la marca de agua de TikTok de otra cuenta (`@almita_flores29`) y el lugar no parece el salón. No se usa hasta confirmar de quién es y contar con autorización.
18. **Video `1000666230` (facial).** Se usa solo un recorte de la frente con el cabezal, sin el rostro. Falta confirmar qué técnica es (el sitio dice solo «aparatología») y la autorización de la clienta para mostrar el rostro, si se quisiera.
19. **Video `1905.49`.** Se usa un fotograma como resultado capilar («Castaño largo, lacio y luminoso») sin decir si fue un servicio o una práctica. Confirmar.
20. **Archivo `1000666246`** (captura de referencia mencionada en el pedido): no llegó en la carpeta.
21. **Términos y condiciones y política de privacidad.** Estructura preparada, sin publicar. Faltan los datos listados en `legales-pendientes.md`.

## Resuelto en esta etapa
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
