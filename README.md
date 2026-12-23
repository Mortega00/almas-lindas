# Almas Lindas · Estética & Formación

Sitio oficial de Almas Lindas, centro de estética y formación profesional en Lomas de Zamora. Lo desarrolló NODO Digital con Astro.

- **Revisión:** https://mortega00.github.io/almas-lindas/ (con `noindex` hasta que se autorice el lanzamiento).
- **Direcciones antiguas:** las de la etapa de propuestas (`/opcionA/` … `/opcionD/`) redirigen a su página equivalente.
- **Propuestas anteriores:** A, B, C, el selector y D en su carpeta original se conservan en la rama `propuestas-abcd` y en el tag `respaldo-propuestas-2026-12-20`. No se publican.

## Desarrollo

```
npm install
npm run dev            # http://localhost:4340/almas-lindas/
npm run build          # GitHub Pages → dist/
npm run build:dominio  # dominio propio en la raíz (requiere SITIO_URL); ver docs/guia-lanzamiento.md
npm run preview        # http://localhost:4341/almas-lindas/
```

GitHub Actions (`.github/workflows/deploy.yml`) publica en GitHub Pages en cada push a `main`.

## Dónde se edita cada cosa

| Qué | Archivo |
| --- | --- |
| Dominio, ruta base e indexación | `astro.config.mjs` y `src/data/sitio.ts` |
| Dirección, teléfono, Instagram y Maps | `src/data/negocio.ts` |
| Mensajes e invitaciones de WhatsApp | `src/lib/whatsapp.ts`; el botón flotante está en `src/components/WaFlotante.astro` |
| Cursos y talleres | `src/data/formacion.ts` |
| Tratamientos | `src/data/servicios.ts` |
| Términos y Privacidad (vigentes desde el 23/12/2026) | `src/data/legales.ts`; al cambiar el texto, actualizar `vigencia` |
| Datos estructurados | `src/lib/schema.ts` |
| robots.txt y sitemap | `src/pages/robots.txt.ts`, `src/pages/sitemap.xml.ts` |
| Fecha de convocatorias | `src/data/convocatorias.ts` (`publicarFechas = false`) |
| Video del hero | `public/video/hero/`; el script está en `docs/hero/` y la versión anterior en `respaldo/hero-v1/` |

Los componentes del sitio están en `src/components/d/` y su sistema visual en `src/styles/opcion-d.css`. Los nombres internos con «d» vienen de la etapa de propuestas y no se ven en el sitio.

## Documentación

`docs/`:
- **`guia-lanzamiento.md`:** dominio, hosting, DNS, indexación y rollback.
- **`seo-auditoria.md`:** informe SEO técnico y local.
- **`geo-aeo.md`:** asistentes de IA y rastreadores.
- **`legales-pendientes.md`:** estado, fuentes y datos de los documentos legales.
- **`pendientes-reunion-gabriela.md`:** estado del proyecto, dato pendiente y acciones del lanzamiento.
- **`FUENTES.md`:** origen y licencia de cada imagen y video.

## Reglas del contenido

- Sin precios, aranceles, cuotas ni valores de inscripción en ningún archivo.
- Sin agenda, reservas, pagos ni cuentas: el canal de contacto es WhatsApp.
- `noindex` en todas las páginas hasta la autorización expresa del lanzamiento.
- Las fotos de banco de imágenes no llevan rótulo encima, no se presentan como trabajos propios y están registradas en `FUENTES.md`. No se publican documentos de la clienta.
