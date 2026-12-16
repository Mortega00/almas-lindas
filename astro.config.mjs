// @ts-check
import { defineConfig } from 'astro/config';

// Vista previa de las tres propuestas en GitHub Pages: https://mortega00.github.io/almas-lindas/
// Sin indexación (meta robots noindex en todas las páginas).
export default defineConfig({
  site: 'https://mortega00.github.io',
  base: '/almas-lindas',
  trailingSlash: 'always',
  build: { format: 'directory', inlineStylesheets: 'auto' },
  compressHTML: true,
  devToolbar: { enabled: false },
});
