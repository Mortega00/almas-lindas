// @ts-check
import { defineConfig } from 'astro/config';

/**
 * Dónde se publica el sitio. Es el único lugar que define dominio y carpeta base.
 *   npm run build          → GitHub Pages: https://mortega00.github.io/almas-lindas/ (revisión, noindex)
 *   npm run build:dominio  → dominio propio, en la raíz. La URL sale de SITIO_URL; ver docs/guia-lanzamiento.md
 * La indexación se habilita aparte, con INDEXAR=1, y solo cuando se autorice el lanzamiento.
 */
const destino = process.env.DESTINO === 'dominio' ? 'dominio' : 'github';
const site = destino === 'dominio' ? process.env.SITIO_URL : 'https://mortega00.github.io';
if (destino === 'dominio' && !process.env.SITIO_URL) throw new Error('Falta SITIO_URL (p. ej. https://dominio-confirmado.com.ar) para el build del dominio propio.');
const base = destino === 'dominio' ? '/' : '/almas-lindas';

export default defineConfig({
  site,
  base,
  trailingSlash: 'always',
  build: { format: 'directory', inlineStylesheets: 'auto' },
  compressHTML: true,
  devToolbar: { enabled: false },
  vite: { define: { 'import.meta.env.INDEXAR': JSON.stringify(process.env.INDEXAR === '1') } },
});
