import { company, waLink } from '../data/site';
import type { Lang } from '../i18n/ui';

export const orgId = (site: string) => `${site}#organization`;

export function organizationSchema(site: string, lang: Lang) {
  return {
    '@context': 'https://schema.org',
    '@type': ['Organization', 'GeneralContractor'],
    '@id': orgId(site),
    name: company.brand,
    legalName: company.legalName,
    url: site,
    logo: new URL('/logo-greco-ingenieria.png', site).href,
    image: new URL('/og-greco.jpg', site).href,
    foundingDate: String(company.foundingYear),
    email: company.email,
    telephone: '+52 998 214 5068',
    contactPoint: [{
      '@type': 'ContactPoint', contactType: lang === 'es' ? 'ventas' : 'sales',
      url: waLink(), availableLanguage: ['es', 'en'], areaServed: 'MX',
    }],
    address: {
      '@type': 'PostalAddress', streetAddress: company.address.street,
      addressLocality: company.address.locality, addressRegion: company.address.region, addressCountry: company.address.country,
    },
    areaServed: company.areaServed.map((name) => ({ '@type': 'City', name })),
    knowsAbout: ['Instalaciones eléctricas', 'Instalaciones hidráulicas', 'Instalaciones sanitarias', 'Instalaciones de gas L.P.', 'Protección contra incendio', 'Subestaciones eléctricas', 'Revit MEP'],
  };
}

export function breadcrumbSchema(site: string, items: { name: string; href: string }[]) {
  return {
    '@context': 'https://schema.org', '@type': 'BreadcrumbList',
    itemListElement: items.map((it, i) => ({ '@type': 'ListItem', position: i + 1, name: it.name, item: new URL(it.href, site).href })),
  };
}

export function faqSchema(faqs: { q: string; a: string }[]) {
  return {
    '@context': 'https://schema.org', '@type': 'FAQPage',
    mainEntity: faqs.map((f) => ({ '@type': 'Question', name: f.q, acceptedAnswer: { '@type': 'Answer', text: f.a } })),
  };
}

export function serviceSchema(site: string, o: { name: string; description: string; url: string; areas: string[] }) {
  return {
    '@context': 'https://schema.org', '@type': 'Service', name: o.name, description: o.description,
    url: new URL(o.url, site).href, provider: { '@id': orgId(site) },
    areaServed: o.areas.map((name) => ({ '@type': 'City', name })),
  };
}
