# Checklist para publicar en el dominio definitivo

No ejecutar hasta que la clienta apruebe la propuesta y el dominio. Hoy: vista previa sin indexación.

## Antes de migrar
- [ ] Dominio definitivo confirmado y comprado a nombre de la clienta.
- [ ] Dirección corregida en Google Maps (hoy figura Antonio Sáenz 122) y nombre de la calle unificado.
- [ ] Teléfono, horario y sitio web cargados en el Perfil de Empresa de Google (con autorización de la clienta).
- [ ] Fotos ilustrativas reemplazadas por fotos propias donde sea posible; autorizaciones de las personas que aparecen.

## En el código
- [ ] Hacer que la propuesta D sea la raíz del sitio (mover `src/pages/opcionD/*` a `src/pages/`) y retirar A, B, C y el selector del build público.
- [ ] `src/data/sitio.ts`: `urlBase` = dominio definitivo, `rutaD` = `''`, `indexar` = `true`.
- [ ] `astro.config.mjs`: `site` = dominio definitivo y quitar `base`.
- [ ] Revisar que `robots.txt` anuncie `Sitemap: https://<dominio>/sitemap.xml`.
- [ ] Revisar canonical y `og:url` de cada página (deben usar el dominio nuevo).
- [ ] Probar la 404 en el hosting definitivo.

## Después de publicar
- [ ] Verificar el dominio en Google Search Console (propiedad de dominio, registro DNS).
- [ ] Enviar `https://<dominio>/sitemap.xml`.
- [ ] Inspeccionar el inicio y una ficha con la herramienta de inspección de URL y pedir indexación.
- [ ] Validar los datos estructurados con la Prueba de resultados enriquecidos.
- [ ] Cargar el sitio web en el Perfil de Empresa de Google.
- [ ] Revisar Core Web Vitals en Search Console a las 4 semanas.
