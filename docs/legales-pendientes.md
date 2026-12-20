# Términos y condiciones · Política de privacidad: estado

Al 20/12/2026: **borradores listos para revisar. No están aprobados ni enlazados.**

La aprobación del diseño por parte de Gabriela no incluye estos documentos. El texto definitivo se publica solo cuando se cumplen los tres pasos de «Para publicar».

## Qué está implementado

- **Contenido:** `src/data/legales.ts`. Cada sección tiene el texto propuesto (`parrafos`) y lo que falta confirmar (`pendientes`).
- **Página:** `src/pages/[legal].astro`. Usa el mismo diseño, navegación, tipografías, footer y WhatsApp que el resto del sitio.
- **Direcciones para revisar:**
  - https://mortega00.github.io/almas-lindas/terminos/
  - https://mortega00.github.io/almas-lindas/privacidad/
- **Mientras `publicar` sea `false`:**
  - aparece un aviso de «Borrador para revisión»;
  - cada sección muestra en un recuadro lo que está «A confirmar»;
  - la página lleva `noindex`;
  - no figura en el sitemap;
  - **el pie no la enlaza**.
- **Acceso en el pie:** el enlace a cada documento aparece solo cuando ese documento pasa a `publicar: true`.
- **Control:** el build se detiene si se intenta publicar un documento con pendientes.

## En qué se basan los borradores

Solo en lo que el sitio hace hoy:
- es informativo: sin formularios, cuentas, reservas, pagos, analítica, publicidad ni cookies;
- las consultas se hacen por WhatsApp e Instagram;
- el sitio guarda en el navegador, solo durante la visita, el estado de la invitación de WhatsApp y el último filtro de cursos;
- usa servicios externos: alojamiento (hoy GitHub Pages), WhatsApp, Instagram y Google Maps (solo enlaces, sin mapas incrustados);
- las condiciones académicas confirmadas son las de cada ficha: duración, frecuencia, requisitos, temario y certificación avalada por la Cámara Argentina según cada programa.

**No se inventó:**
- datos fiscales;
- condiciones de inscripción, seña, cancelación o devolución;
- plazos de conservación de datos;
- jurisdicción;
- correo.

Todo eso figura como «A confirmar».

## Normativa consultada

| Norma | Para qué se tuvo en cuenta | Fuente |
| --- | --- | --- |
| Ley 25.326 de Protección de los Datos Personales | Información al titular (art. 6), consentimiento (art. 5), seguridad (art. 9), acceso gratuito cada 6 meses y respuesta en 10 días corridos (art. 14), rectificación y supresión en 5 días hábiles (art. 16) | [argentina.gob.ar, texto de la ley](https://www.argentina.gob.ar/normativa/nacional/ley-25326-64790/texto) |
| Resolución AAIP 14/2018 | Leyenda sobre la Agencia de Acceso a la Información Pública como órgano de control (reemplazó a la Disposición DNPDP 10/2008). El texto incluido sale de fuentes secundarias: **un profesional debe confirmarlo**. | No se encontró el texto oficial en Infoleg durante la revisión |
| Código Civil y Comercial, art. 53 | Derecho a la propia imagen: hace falta el consentimiento para publicar fotos o videos de personas | Infoleg / SAIJ |
| Ley 24.240 de Defensa del Consumidor y Resolución 424/2020 (botón de arrepentimiento) | Evaluadas: hoy **no aplican al sitio**, porque no vende ni contrata en línea. Habría que revisarlas si en el futuro se cobra o inscribe en línea. | — |

## Datos que faltan

Los aporta Almas Lindas.
1. Nombre completo o razón social del titular, CUIT y domicilio legal.
2. Un correo para datos personales y reclamos.
3. Cómo se formaliza la inscripción (seña, documentación) y las condiciones de cambios, bajas y recuperación de clases, si existen.
4. Si los términos deben mencionar valores y formas de pago, o remitir a la consulta personal. Hoy no se publican precios.
5. Condiciones de aprobación y asistencia por programa, y alcance exacto del aval de la Cámara.
6. Confirmación de que todas las personas de las fotos y los videos dieron su autorización, y de cómo se registra (en menores, la de su responsable).
7. Plazo para retirar una imagen cuando se pide.
8. Qué datos se piden en la inscripción, dónde se guardan, por cuánto tiempo y si se comparten con la Cámara para emitir certificados.
9. Hosting definitivo, cuando se pase al dominio propio.
10. Fecha de vigencia.
11. La jurisdicción y la ley aplicable las define el profesional que revise.

## Para publicar

1. Completar los pendientes en `src/data/legales.ts` y borrar la lista `pendientes` de cada sección.
2. Hacer revisar el texto completo por un profesional matriculado.
3. Poner `publicar: true` y `actualizado: '<fecha>'` y compilar. Al hacerlo:
   - se quita el aviso de borrador;
   - aparecen los enlaces en el pie;
   - las páginas pasan al sitemap;
   - se aplica la misma regla de indexación que al resto del sitio.
