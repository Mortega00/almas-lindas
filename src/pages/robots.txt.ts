/**
 * robots.txt. Distingue buscadores (incluidas las búsquedas de asistentes de IA) de rastreadores que juntan
 * contenido para ENTRENAR modelos. Decisiones y fuentes oficiales: docs/geo-aeo.md.
 * - No bloquea el rastreo general: si lo bloqueara, los buscadores no verían el noindex de cada página.
 * - En GitHub Pages este archivo no rige (no está en la raíz del dominio). En el dominio propio sí.
 * - El sitemap se anuncia recién con la indexación habilitada (sitio.indexar).
 */
import type { APIRoute } from 'astro';
import { sitio } from '../data/sitio';

/** Búsqueda y respuestas con cita de la fuente: se permiten. */
const buscadores = ['Googlebot', 'Bingbot', 'OAI-SearchBot', 'ChatGPT-User', 'Claude-SearchBot', 'Claude-User', 'PerplexityBot', 'Perplexity-User'];
/** Entrenamiento de modelos: bloqueado salvo que Almas Lindas decida lo contrario (sitio.permitirEntrenamientoIA). */
const entrenamiento = ['GPTBot', 'ClaudeBot', 'Google-Extended', 'Applebot-Extended', 'CCBot'];

export const GET: APIRoute = () => {
  const l: string[] = ['# Almas Lindas — Estética & Formación', ''];
  l.push('# Buscadores y asistentes que citan la fuente', ...buscadores.map((b) => `User-agent: ${b}`), 'Allow: /', '');
  if (!sitio.permitirEntrenamientoIA) l.push('# Entrenamiento de modelos de IA: no autorizado', ...entrenamiento.map((b) => `User-agent: ${b}`), 'Disallow: /', '');
  l.push('User-agent: *', 'Allow: /');
  if (sitio.indexar) l.push('', `Sitemap: ${sitio.urlBase}/sitemap.xml`);
  else l.push('', '# Sitio en revisión: todas las páginas llevan <meta name="robots" content="noindex">.');
  return new Response(l.join('\n') + '\n', { headers: { 'Content-Type': 'text/plain; charset=utf-8' } });
};
