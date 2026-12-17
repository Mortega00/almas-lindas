/**
 * robots.txt. En la vista previa no bloquea el rastreo (si bloqueara, los buscadores no verían el noindex
 * de cada página). En GitHub Pages este archivo no rige porque no está en la raíz del dominio; queda listo
 * para el dominio definitivo, donde se publica en la raíz y anuncia el sitemap.
 */
import type { APIRoute } from 'astro';
import { sitio } from '../data/sitio';

export const GET: APIRoute = () => {
  const lineas = ['User-agent: *', 'Allow: /'];
  if (sitio.indexar) lineas.push('', `Sitemap: ${sitio.urlBase}/sitemap.xml`);
  else lineas.push('', '# Vista previa: todas las páginas llevan <meta name="robots" content="noindex">.');
  return new Response(lineas.join('\n') + '\n', { headers: { 'Content-Type': 'text/plain; charset=utf-8' } });
};
