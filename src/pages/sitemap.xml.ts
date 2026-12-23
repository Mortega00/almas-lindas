/** Sitemap del sitio. Se anuncia en robots.txt recién cuando `sitio.indexar` sea true. */
import type { APIRoute } from 'astro';
import { sitio } from '../data/sitio';
import { capacitaciones } from '../data/formacion';
import { legales } from '../data/legales';

export const GET: APIRoute = () => {
  const d = sitio.urlBase;
  const urls = [`${d}/`, `${d}/tratamientos/`, `${d}/formacion/`, ...capacitaciones.map((c) => `${d}/formacion/${c.slug}/`), `${d}/nosotros/`, ...legales.map((l) => `${d}/${l.slug}/`)];
  const xml = `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls.map((u) => `  <url><loc>${u}</loc></url>`).join('\n')}\n</urlset>\n`;
  return new Response(xml, { headers: { 'Content-Type': 'application/xml; charset=utf-8' } });
};
