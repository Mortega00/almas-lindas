# Términos y condiciones · Política de privacidad — pendientes

Estado al 18/12/2026: **sin publicar**.

## Qué está preparado
- **Estructura de secciones:** `src/data/legales.ts`.
- **Página:** `src/pages/opcionD/[legal].astro`. Solo genera los documentos con `publicar: true`; hoy no genera ninguno.
- **Pie:** el enlace aparece solo cuando hay al menos un documento publicado.

No hay texto legal redactado. No se inventaron condiciones comerciales, políticas de devolución, datos fiscales ni declaraciones genéricas.

## Datos que faltan

### Términos y condiciones
Los aporta Almas Lindas.
- Titular o razón social, CUIT y domicilio legal.
- Alcance informativo del sitio.
- Cómo se informan y actualizan programas, cupos y fechas.
- Qué se resuelve por WhatsApp. El sitio no toma reservas ni pagos.
- Condiciones reales de inscripción, seña, cambios y bajas.
- Condiciones de certificación por programa y alcance del aval de la Cámara Argentina.
- Uso de imágenes de alumnas, alumnos, modelos y clientas, y cómo pedir que se retire una imagen.
- Canal oficial para reclamos.

### Política de privacidad
- Responsable de los datos: titular, CUIT, domicilio y correo.
- Datos que se reciben por WhatsApp, Instagram y en la inscripción. El sitio no tiene formularios ni cuentas.
- Para qué se usan esos datos.
- Autorizaciones de imagen y criterio para ocultar datos en los certificados.
- Servicios externos: alojamiento, WhatsApp, Instagram y Google Maps. Hoy no hay analítica ni cookies propias.
- Derechos de acceso, rectificación y supresión según la Ley 25.326, y el canal para ejercerlos.
- Fecha de vigencia.

## Para publicar
1. Cargar el texto aprobado en `texto` de cada sección.
2. Pasar `publicar: true` en `src/data/legales.ts`.
3. Compilar: la página y el enlace del pie aparecen solos.

Conviene que un profesional revise el texto antes de publicarlo.
