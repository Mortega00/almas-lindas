/** Datos estructurados (schema.org, JSON-LD). Todo sale de las fuentes únicas: sin precios, horarios ni datos no confirmados. */
import { negocio } from '../data/negocio';
import { sitio } from '../data/sitio';
import type { Capacitacion } from '../data/formacion';

/** URL absoluta a partir de una ruta interna (con o sin la base del sitio). */
const abs = (ruta: string) => `${sitio.urlBase}${sitio.base && ruta.startsWith(sitio.base) ? ruta.slice(sitio.base.length) : ruta}`;
export const idNegocio = () => `${sitio.urlBase}/#negocio`;

export function negocioLocal() {
  const d = negocio.direccion;
  return {
    '@context': 'https://schema.org',
    '@type': ['BeautySalon', 'EducationalOrganization'],
    '@id': idNegocio(),
    name: negocio.nombre,
    alternateName: negocio.nombreCompleto,
    description: negocio.descripcion,
    url: `${sitio.urlBase}/`,
    image: `${sitio.urlBase}${sitio.imagenNegocio}`,
    telephone: negocio.whatsapp.e164,
    address: {
      '@type': 'PostalAddress',
      streetAddress: d.calle,
      addressLocality: d.localidad,
      addressRegion: d.provincia,
      addressCountry: d.pais,
    },
    areaServed: { '@type': 'City', name: d.localidad },
    founder: { '@type': 'Person', name: negocio.gaby.nombre, jobTitle: negocio.gaby.rol },
    hasMap: negocio.mapsUrl,
    sameAs: [negocio.instagram.url],
  };
}

export function migas(items: { nombre: string; ruta: string }[]) {
  return {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: items.map((x, i) => ({ '@type': 'ListItem', position: i + 1, name: x.nombre, item: abs(x.ruta) })),
  };
}

export function curso(c: Capacitacion, ruta: string) {
  return {
    '@context': 'https://schema.org',
    '@type': 'Course',
    name: c.nombre,
    description: c.resumen,
    url: abs(ruta),
    inLanguage: 'es-AR',
    provider: { '@type': 'Organization', '@id': idNegocio(), name: negocio.nombre, sameAs: negocio.instagram.url },
    ...(c.certificada ? { educationalCredentialAwarded: c.certificacionDetalle ?? `Certificado avalado por la ${negocio.certificadora}` } : {}),
    ...(c.programa.length ? { syllabusSections: c.programa.map((m) => ({ '@type': 'Syllabus', name: m.titulo })) } : {}),
  };
}

/** Sitio web (una sola vez, en el inicio). Sin buscador interno: no se declara SearchAction. */
export function sitioWeb() {
  return {
    '@context': 'https://schema.org',
    '@type': 'WebSite',
    '@id': `${sitio.urlBase}/#sitio`,
    name: negocio.nombre,
    alternateName: negocio.nombreCompleto,
    url: `${sitio.urlBase}/`,
    inLanguage: 'es-AR',
    publisher: { '@id': idNegocio() },
  };
}

/** Tratamientos visibles en la página, como servicios del negocio (sin precios). */
export function servicios(cats: { titulo: string; servicios: { nombre: string; incluye: string }[] }[]) {
  return {
    '@context': 'https://schema.org',
    '@type': 'ItemList',
    name: 'Tratamientos de estética',
    itemListElement: cats.flatMap((c) => c.servicios.map((s) => ({ c, s }))).map(({ c, s }, i) => ({
      '@type': 'ListItem',
      position: i + 1,
      item: { '@type': 'Service', name: s.nombre, category: c.titulo, description: s.incluye, provider: { '@id': idNegocio() }, areaServed: { '@type': 'City', name: negocio.direccion.localidad } },
    })),
  };
}
