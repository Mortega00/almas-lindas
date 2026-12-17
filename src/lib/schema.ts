/** Datos estructurados (schema.org, JSON-LD). Todo sale de las fuentes únicas: sin precios, horarios ni datos no confirmados. */
import { negocio } from '../data/negocio';
import { sitio } from '../data/sitio';
import type { Capacitacion } from '../data/formacion';

const abs = (ruta: string) => `${sitio.urlBase}${ruta.replace(/^\/almas-lindas/, '')}`;
export const idNegocio = () => `${sitio.urlBase}${sitio.rutaD}/#negocio`;

export function negocioLocal() {
  const d = negocio.direccion;
  return {
    '@context': 'https://schema.org',
    '@type': ['BeautySalon', 'EducationalOrganization'],
    '@id': idNegocio(),
    name: negocio.nombre,
    alternateName: negocio.nombreCompleto,
    description: negocio.descripcion,
    url: `${sitio.urlBase}${sitio.rutaD}/`,
    image: `${sitio.urlBase}${sitio.imagenSocial}`,
    telephone: negocio.whatsapp.e164,
    address: {
      '@type': 'PostalAddress',
      streetAddress: d.calle,
      addressLocality: d.localidad,
      addressRegion: d.provincia,
      addressCountry: d.pais,
    },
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
