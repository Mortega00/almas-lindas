# Términos y condiciones · Política de privacidad: estado

Al 20/12/2026: **textos completos con los datos confirmados, listos para la validación final.** Todavía no están aprobados ni enlazados.

La aprobación del diseño por parte de Gabriela no incluye estos documentos. El texto definitivo se publica solo cuando se cumplen los pasos de «Para publicar».

## Qué está implementado

- **Contenido:** `src/data/legales.ts`. Cada sección tiene su texto (`parrafos`, `lista`, `cierre`) y, si corresponde, lo que falta confirmar (`pendientes`).
- **Página:** `src/pages/[legal].astro`. Usa el mismo diseño, navegación, tipografías, footer y WhatsApp que el resto del sitio.
- **Direcciones para revisar:**
  - https://mortega00.github.io/almas-lindas/terminos/
  - https://mortega00.github.io/almas-lindas/privacidad/
- **Mientras `publicar` sea `false`:**
  - aparece un aviso de «Borrador para revisión»;
  - lo pendiente se ve en recuadros «A confirmar»;
  - la página lleva `noindex` y no figura en el sitemap;
  - **el pie no la enlaza**.
- **Acceso en el pie (preparado):** al pasar un documento a `publicar: true`, su enlace aparece en la parte inferior del pie, junto a «Un proyecto de NODO».
- **Control:** el build se detiene si se intenta publicar un documento con pendientes.

## Datos confirmados (Gabriela, 20/12/2026)

| Dato | Valor |
| --- | --- |
| Nombre comercial | Almas Lindas — Estética & Formación |
| Titular | Gabriela Gisela Coronel |
| CUIT | 27-36532642-3 |
| Dirección comercial | Sáenz 114, Lomas de Zamora, Buenos Aires, Argentina |
| WhatsApp (canal oficial) | +54 9 11 2873-8528 |
| Instagram | @almas__lindas |
| Correo comercial | No hay. No se inventó ninguno |
| Uso de imágenes | Autorizado para el material aprobado. Excepto posibles menores (autorización de su responsable) y el tramo con rostro del video facial |

## Auditoría técnica del sitio (20/12/2026)

Revisado en el código y en el build publicado. La Política de privacidad describe solo esto:

- **No hay** registro de usuarios, cuentas, formularios, base de datos propia, pagos ni inscripción automática.
- **No hay** cookies, analítica, publicidad, scripts ni tipografías de terceros, ni mapas o videos incrustados.
- **Almacenamiento de sesión** (`sessionStorage`, se borra al cerrar la pestaña, no se envía a ningún servidor):
  - `al-wa-vistos` y `al-wa-cerrado`: si ya se mostró o se cerró la invitación flotante de WhatsApp;
  - `d-formacion`: el último filtro de la página de cursos y talleres.
- **La intro** decide si se muestra según el tipo de navegación y la página de origen. No guarda nada.
- **Servicios externos:**
  - **Proveedor que procesa datos durante la navegación:** el alojamiento, GitHub Pages (GitHub, Inc.), que puede registrar la IP. El sitio se sirve por HTTPS; `http` redirige con 301.
  - **Solo enlaces, que se usan si la persona los abre:** WhatsApp (`wa.me`), Instagram, Google Maps y nododigital.com.ar.
- **Banner de cookies:** no hace falta, porque no hay cookies ni herramientas de seguimiento. Si en el futuro se agrega analítica o cualquier recurso de terceros, hay que revisar la sección 8 de Privacidad y la necesidad de un aviso.

## Normativa consultada (fuentes oficiales)

| Norma | Qué se tomó | Fuente |
| --- | --- | --- |
| Ley 25.326 de Protección de los Datos Personales | Información al titular (art. 6), consentimiento (art. 5), seguridad (art. 9), derechos de acceso, rectificación, actualización y supresión (arts. 14 y 16) | [argentina.gob.ar](https://www.argentina.gob.ar/normativa/nacional/ley-25326-64790/texto) |
| Resolución AAIP 14/2018 | Texto oficial de la leyenda (art. 3), copiado literal en Privacidad, sección 10. El art. 2 obliga formalmente a las bases «destinadas a proporcionar informes»; aquí se incluye como buena práctica | [InfoLEG](https://servicios.infoleg.gob.ar/infolegInternet/anexos/305000-309999/307621/norma.htm) · [Boletín Oficial, 09/03/2018](https://www.boletinoficial.gob.ar/detalleAviso/primera/179914/20180309) |
| Ley 24.240 de Defensa del Consumidor | Art. 4 (información), art. 7 (oferta), arts. 19 y 21 (servicios y presupuesto), art. 33 (contratación por medios electrónicos o telecomunicaciones), art. 34 (revocación en 10 días corridos, irrenunciable, informada por escrito) | [InfoLEG](https://servicios.infoleg.gob.ar/infolegInternet/anexos/0-4999/638/texact.htm) |
| Código Civil y Comercial | Art. 53 (derecho a la propia imagen); arts. 1105 a 1111 (contratos a distancia: información, revocación de 10 días e informarla en caracteres destacados); art. 1116 (excepciones) | [InfoLEG, Ley 26.994](https://servicios.infoleg.gob.ar/infolegInternet/anexos/235000-239999/235975/texact.htm) |
| Resolución 424/2020 (botón de arrepentimiento) | No aplica hoy: el sitio no comercializa ni cobra en línea. Revisar si eso cambia | — |

Los textos son borradores orientativos: **no están certificados ni aprobados por un profesional.**

## Obligaciones que dependen de cómo se inscribe y contrata

- **Inscripción concretada a distancia (por WhatsApp):** puede encuadrar como contratación a distancia (Ley 24.240, art. 33; CCyC, art. 1105). En ese caso:
  - existe un derecho de revocación de 10 días que no se puede renunciar (art. 34; CCyC, art. 1110);
  - hay que informarlo por escrito y en caracteres destacados (CCyC, art. 1111).

  Lo debe evaluar el profesional cuando se definan las condiciones. No se agregó ninguna cláusula al respecto.
- **Inscripción concretada en el salón:** aplican las reglas generales de información y de oferta (arts. 4 y 7).
- **Correo electrónico:** la normativa revisada no exige un correo para un sitio informativo, y los documentos ofrecen WhatsApp y el domicilio. Se recomienda evaluarlo con el profesional, porque deja constancia escrita de los pedidos y reclamos.

## Pendientes reales

1. **Condiciones de inscripción, señas, cancelación y devolución.** No está confirmado si existen señas. Se resuelve en la reunión con Gabriela. Es el único pendiente que figura en el texto (Términos, sección 3) y **bloquea la publicación de Términos**.
2. **Revisión de un profesional matriculado** de ambos documentos, incluido el encuadre de la contratación a distancia.
3. **Fecha de vigencia:** hoy dice 20/12/2026; al publicar, poner la fecha real (`fecha` en `src/data/legales.ts`).
4. **Conservación y eliminación de datos (procedimiento interno, no publicado).** La política dice «el tiempo necesario», sin plazos. Falta que Gabriela defina:
   - dónde quedan las conversaciones y los datos de inscripción (teléfono, planilla, papel);
   - cuánto tiempo se guardan;
   - quién los borra;
   - si se envían a la Cámara Argentina para emitir certificados.

   Si se envían datos a la Cámara, hay que agregarlo a Privacidad (sección 3).
5. **Hosting definitivo:** al dejar GitHub Pages, actualizar Privacidad (sección 9).
6. **Menores de edad:** las fotos de posibles menores siguen sin publicarse hasta tener la autorización de su responsable.

## Para publicar

1. Resolver el pendiente 1 en `src/data/legales.ts` y borrar la lista `pendientes` de esa sección.
2. Hacer revisar ambos textos por un profesional matriculado.
3. Poner `publicar: true` y la fecha real, y compilar. Al hacerlo:
   - se quita el aviso de borrador;
   - aparecen los enlaces en el pie;
   - las páginas pasan al sitemap;
   - se aplica la misma regla de indexación que al resto del sitio.

   Privacidad no tiene pendientes en el texto: podría publicarse antes que Términos si el profesional la aprueba.
