/** Sitemap de la propuesta integral (D). Se anuncia en robots.txt recién cuando `sitio.indexar` sea true. */
import type { APIRoute } from 'astro';
import { sitio } from '../data/sitio';
import { capacitaciones } from '../data/formacion';

export const GET: APIRoute = () => {
  const d = `${sitio.urlBase}${sitio.rutaD}`;
  const urls = [`${d}/`, `${d}/tratamientos/`, `${d}/formacion/`, ...capacitaciones.map((c) => `${d}/formacion/${c.slug}/`), `${d}/nosotros/`];
  const xml = `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls.map((u) => `  <url><loc>${u}</loc></url>`).join('\n')}\n</urlset>\n`;
  return new Response(xml, { headers: { 'Content-Type': 'application/xml; charset=utf-8' } });
};
