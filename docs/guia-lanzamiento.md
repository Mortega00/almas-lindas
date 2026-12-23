# Guía de lanzamiento en el dominio propio

**Estado al 23/12/2026:** el desarrollo está cerrado, Gabriela aprobó el sitio y los documentos legales, y la versión oficial está publicada en https://mortega00.github.io/almas-lindas/, con `noindex`.

Ninguno de los pasos de esta guía se ejecutó todavía. Los que implican contratar, comprar o tocar servicios externos (dominio, hosting, DNS, Search Console, Google Maps, Instagram) necesitan la autorización de Almas Lindas y de NODO.

## Qué ya está preparado en el código

| Tema | Dónde | Qué hace |
| --- | --- | --- |
| Dominio y ruta base | `astro.config.mjs` | Es el único lugar que los define. `npm run build` compila para GitHub Pages en `/almas-lindas/`. `npm run build:dominio` compila en la raíz para la URL de `SITIO_URL`, y sin `SITIO_URL` se detiene. |
| Rutas internas | `src/lib/rutas.ts` (`u()`, `rutas`) | Ningún componente escribe `/almas-lindas/` ni `/opcionD/`: todo sale de la base configurada. |
| URL absolutas | `src/data/sitio.ts` (`urlBase`) | Las usan el canonical, `og:url`, `og:image`, el JSON-LD, el sitemap y robots.txt. Salen de `site` + `base`. |
| Indexación | `sitio.indexar` | Solo es `true` si el build se hace con `INDEXAR=1`. Mientras tanto todas las páginas llevan `noindex, nofollow, noarchive`. |
| Sitemap | `/sitemap.xml` | 17 URL, con Términos y Privacidad. Se anuncia en robots.txt recién con `INDEXAR=1`. |
| robots.txt | `src/pages/robots.txt.ts` | Permite buscadores y asistentes que citan la fuente. Bloquea el entrenamiento de IA mientras `permitirEntrenamientoIA = false`. Ver `geo-aeo.md`. |
| Rutas antiguas | `src/pages/[antigua]/[...ruta].astro` | `/opcionA/` … `/opcionD/` redirigen a su equivalente y conservan el ancla. En el dominio propio conviene reemplazarlas por redirecciones 301 del hosting (ver abajo). |
| 404 | `src/pages/404.astro` | Página propia con el diseño del sitio. |

Comandos (PowerShell, desde `propuestas/`):

```powershell
$env:SITIO_URL = "https://DOMINIO-CONFIRMADO"; npm run build:dominio
```

```powershell
$env:SITIO_URL = "https://DOMINIO-CONFIRMADO"; $env:INDEXAR = "1"; npm run build:dominio
```

El segundo comando se usa solo el día del lanzamiento autorizado.

## Hosting compatible con Astro (sitio estático)

| Opción | HTTPS | Redirecciones 301 | Despliegue desde GitHub | Observaciones |
| --- | --- | --- | --- | --- |
| **Cloudflare Pages** | Automático | Archivo `_redirects` | Sí | Plan gratuito amplio y CDN rápida. Recomendado si el DNS también queda en Cloudflare. |
| **Netlify** | Automático (Let's Encrypt) | `_redirects` o `netlify.toml` | Sí | Muy simple de conectar. El plan gratuito tiene límite de minutos de build. |
| **Vercel** | Automático | `vercel.json` | Sí | Pensado para proyectos con servidor. Para un sitio estático alcanza el plan gratuito. Revisar las condiciones de uso comercial del plan Hobby antes de elegirlo. |
| **GitHub Pages + dominio propio** | Automático | No (solo meta refresh) | Ya está | Es la opción más simple para empezar, pero no permite redirecciones 301 ni encabezados propios. |

La recomendación de NODO es Cloudflare Pages o Netlify, para tener redirecciones 301 reales y encabezados de seguridad. La decisión y la cuenta deben quedar a nombre de Almas Lindas.

### Redirecciones a configurar en el hosting

Hay que redirigir con 301 de `/opcionA/*`, `/opcionB/*`, `/opcionC/*` y `/opcionD/*` a `/:splat`, solo si las direcciones de GitHub Pages llegaron a compartirse con clientes.

También conviene mantener el sitio de GitHub Pages publicado unas semanas, con un aviso o una redirección al dominio nuevo.

## Procedimiento

1. **Compra del dominio.** Almas Lindas elige el dominio y lo registra a su nombre, en NIC Argentina si es `.com.ar`. NODO no lo compra.
2. **Selección del hosting.** Elegir con Almas Lindas una opción de la tabla y crear la cuenta a su nombre, o una cuenta de NODO con acceso de la clienta.
3. **Conexión del repositorio.**
   - Conectar `Mortega00/almas-lindas` (rama `main`).
   - Configuración del build:
     - comando: `npm run build:dominio`;
     - carpeta de salida: `dist`;
     - variables: `SITIO_URL=https://<dominio>`, todavía sin `INDEXAR`;
     - Node 22 o superior.
4. **Configuración DNS.** En el proveedor del dominio, apuntar el dominio raíz y `www` al hosting siguiendo sus instrucciones (registros A/ALIAS o CNAME). Elegir una versión principal (con o sin `www`) y redirigir la otra.
5. **Certificado HTTPS.** Lo emite el hosting automáticamente después de que propaga el DNS. Activar la redirección de HTTP a HTTPS.
6. **Validación de la web.** Con `noindex` todavía activo:
   - correr las pruebas de `qa/propuestas` contra el dominio nuevo;
   - revisar el hero, los videos, las fichas, los comparadores, las galerías, el WhatsApp, la 404 y los legales;
   - revisar el canonical y `og:url` (deben mostrar el dominio nuevo).
7. **Activación de la indexación.** Solo con la autorización expresa:
   - agregar la variable `INDEXAR=1` y volver a desplegar;
   - comprobar que las páginas dicen `index, follow`;
   - comprobar que robots.txt anuncia el sitemap.
   - Antes: actualizar `alojamiento` y la fecha de `vigencia` en `src/data/legales.ts` (cambia el proveedor que nombra Privacidad).
8. **Google Search Console.**
   - Crear una propiedad de dominio (verificación por registro TXT en el DNS).
   - Enviar `https://<dominio>/sitemap.xml`.
   - Inspeccionar el inicio y una ficha.
   - Revisar los datos estructurados con la Prueba de resultados enriquecidos.
9. **Bing Webmaster Tools.**
   - Importar la propiedad desde Search Console o verificar por DNS, y enviar el sitemap.
   - Bing alimenta las respuestas de Microsoft Copilot.
10. **Google Maps e Instagram.** Con la clienta:
    - corregir la dirección del Perfil de Empresa (hoy figura «Antonio Sáenz 122»; la confirmada es Sáenz 114, entre Pellegrini y Alem);
    - cargar el sitio web, el teléfono y el horario si se confirma;
    - poner el enlace del sitio en la biografía de Instagram.
11. **Verificación posterior al lanzamiento.**
    - A las 48 h: cobertura en Search Console y errores 404.
    - A las 2 semanas: consultas que traen visitas.
    - A las 4 semanas: Core Web Vitals.
    - Probar que las direcciones antiguas redirigen.

## Rollback

| Problema | Cómo volver atrás |
| --- | --- |
| Falla el despliegue nuevo | En el hosting, volver al despliegue anterior: Cloudflare, Netlify y Vercel guardan cada versión. |
| Falla el dominio o el DNS | GitHub Pages sigue publicado en `mortega00.github.io/almas-lindas/`. Mientras tanto se pueden compartir esas direcciones. |
| Hay que deshacer un cambio de código | Usar `git revert <commit>` en `main`. Cada etapa tiene su commit. |
| Indexación activada antes de tiempo | Quitar `INDEXAR=1` y volver a desplegar: vuelve el `noindex`. En Search Console, pedir la eliminación temporal si hace falta. |
| Volver al hero sin el cierre del logo | Copiar `respaldo/hero-v1/*` a `public/video/hero/` (ver el `LEEME.md` de esa carpeta). |
| Recuperar las propuestas A, B y C | Están en la rama `propuestas-abcd` y en el tag `respaldo-propuestas-2026-12-20`. Para verlas: `git checkout propuestas-abcd`, luego `npm run build`. |

## Encabezados recomendados en el hosting

GitHub Pages no permite definirlos.

- `Strict-Transport-Security: max-age=31536000`
- `X-Content-Type-Options: nosniff`
- `Referrer-Policy: strict-origin-when-cross-origin`
- `Permissions-Policy: camera=(), microphone=(), geolocation=()`
- Caché larga e inmutable para `/_astro/*`. Los videos de `/video/` también pueden tener caché larga: si cambian, cambia su nombre.
