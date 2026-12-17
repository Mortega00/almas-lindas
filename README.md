# Almas Lindas · Propuestas visuales

Propuestas de dirección visual para el sitio de Almas Lindas (Estética & Formación), preparadas por NODO Digital para que Gaby elija una.

- Selector: `/almas-lindas/`
- Propuesta integral (D), recomendada: `/almas-lindas/opcionD/`
- Propuesta A, Editorial: `/almas-lindas/opcionA/`
- Propuesta B, Contemporánea: `/almas-lindas/opcionB/`
- Propuesta C, Cálida: `/almas-lindas/opcionC/`

Las cuatro comparten datos (tratamientos, cursos, talleres, fechas, opiniones), la firma manuscrita, la entrada animada de marca, el header con menú y el favicon. Cambian la composición, la navegación interna y la manera de mostrar el trabajo.

La propuesta integral (D) parte de la dirección de A, toma el catálogo de cursos y talleres y las fotos de B, y el temario y la calidez institucional de C. Sus componentes están en `src/components/d/` y su sistema visual en `src/styles/opcion-d.css`. A, B y C quedan como referencia.

Cada propuesta incluye inicio, tratamientos, cursos y talleres, las diez fichas de capacitación y "Conocer a Gaby" (en D, `/nosotros/`). Trabajos y contacto son secciones del inicio.

## Desarrollo

```
npm install
npm run dev       # http://localhost:4340/almas-lindas/
npm run build     # genera dist/
npm run preview   # http://localhost:4341/almas-lindas/
```

## Publicación

GitHub Actions (`.github/workflows/deploy.yml`) compila y publica en GitHub Pages en cada push a `main`. En el repositorio, Settings → Pages → Source debe estar en **GitHub Actions**.

`astro.config.mjs` usa `base: '/almas-lindas'`. Para el hosting final en Cloudflare Pages con dominio propio, cambiar `site` y quitar `base`. Todas las rutas internas pasan por `u()` en `src/lib/rutas.ts`.

## Reglas del contenido

- Sin precios, aranceles, cuotas ni valores de inscripción en ningún archivo.
- Todas las páginas llevan `noindex, nofollow`: son propuestas, no el sitio publicado.
- Sin agenda, reservas, pagos ni cuentas: el canal de contacto es WhatsApp.
- Las fotos ilustrativas se rotulan y están registradas en [FUENTES.md](FUENTES.md).
- No se publican documentos de la clienta (PDF, presupuestos, notas internas).
