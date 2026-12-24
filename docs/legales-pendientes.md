# Términos y condiciones · Política de privacidad: estado

**Vigentes desde el 23/12/2026.** Gabriela Gisela Coronel, titular de Almas Lindas, aprobó ambos documentos. La aprobación la comunicó NODO el 23/12/2026.

**No hubo revisión jurídica profesional.** La aprobación es de la titular y no equivale a un dictamen: no hay que indicar lo contrario en el sitio ni en la documentación.

- https://mortega00.github.io/almas-lindas/terminos/
- https://mortega00.github.io/almas-lindas/privacidad/

Los dos tienen enlace en el pie, figuran en el sitemap y siguen la misma regla de indexación que el resto del sitio (hoy, `noindex`).

## Para modificar un documento

Editar el texto en `src/data/legales.ts`, actualizar su fecha en `vigencia` y publicar.

## Datos confirmados (Gabriela, 20/12/2026)

| Dato | Valor |
| --- | --- |
| Nombre comercial | Almas Lindas — Estética & Formación |
| Titular | Gabriela Gisela Coronel |
| CUIT | 27-36532642-3 |
| Dirección comercial | Sáenz 114, Lomas de Zamora, Buenos Aires, Argentina (entre Pellegrini y Alem; confirmada el 24/12/2026) |
| WhatsApp (canal oficial) | +54 9 11 2873-8528 |
| Instagram | @almas__lindas |
| Correo comercial | No hay. No se inventó ninguno |
| Uso de imágenes | Autorizado para el material aprobado. No hay menores en las fotos proporcionadas (confirmado el 23/12/2026). Excepto el tramo con rostro del video facial |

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

Los textos se redactaron a partir de estas fuentes. **No están certificados ni aprobados por un profesional.**

## Notas por si se consulta a un profesional

- **Condiciones comerciales:** no están definidas y el documento no incluye ninguna sobre inscripción, señas, cancelación o devolución. Términos (sección 3) dice que las condiciones de cada servicio se informan antes de contratar, y la sección 8, que no se limitan los derechos del consumidor.
- **Contratación por WhatsApp:** si una inscripción se concreta a distancia, evaluar la Ley 24.240 (arts. 33 y 34) y el CCyC (arts. 1105 a 1111): derecho de revocación de 10 días, irrenunciable, que hay que informar por escrito.
- **Datos personales:** Privacidad describe el sitio, que no guarda datos. No describe procedimientos internos del centro, porque no hay ninguno confirmado.
- **Correo electrónico:** en la normativa revisada no se encontró que sea obligatorio para un sitio informativo. Los documentos ofrecen WhatsApp y el domicilio.

## Al migrar de hosting

Actualizar `alojamiento` y la fecha de `vigencia` en `src/data/legales.ts`, y revisar qué datos técnicos registra el nuevo proveedor (Privacidad, sección 9).
