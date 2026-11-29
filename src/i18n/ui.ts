export type Lang = 'es' | 'en';
export const langs: Lang[] = ['es', 'en'];

// Prefijos de ruta por idioma.
export const paths = {
  es: {
    home: '/', services: '/servicios/', sectors: '/sectores/', locations: '/cobertura/',
    projects: '/proyectos/', about: '/nosotros/', contact: '/contacto/', blog: '/blog/', privacy: '/aviso-de-privacidad/',
  },
  en: {
    home: '/en/', services: '/en/services/', sectors: '/en/sectors/', locations: '/en/locations/',
    projects: '/en/projects/', about: '/en/about/', contact: '/en/contact/', blog: '/blog/', privacy: '/en/privacy/',
  },
} as const;

export const ui = {
  es: {
    'nav.services': 'Servicios', 'nav.sectors': 'Sectores', 'nav.locations': 'Cobertura', 'nav.projects': 'Proyectos',
    'nav.about': 'Nosotros', 'nav.blog': 'Blog', 'nav.contact': 'Contacto', 'nav.home': 'Inicio',
    'cta.quote': 'Solicitar cotización', 'cta.whatsapp': 'Escríbenos por WhatsApp', 'cta.projects': 'Ver proyectos',
    'cta.services': 'Ver servicios', 'cta.more': 'Ver más', 'cta.viewProject': 'Ver proyecto',
    'skip': 'Saltar al contenido', 'menu': 'Menú', 'lang.switch': 'English', 'lang.code': 'EN',
    'footer.tagline': 'Ingeniería, proyecto y ejecución de instalaciones electromecánicas para hoteles, residencias y desarrollos en Cancún, Riviera Maya y Los Cabos.',
    'footer.contact': 'Contacto', 'footer.services': 'Servicios', 'footer.company': 'Empresa', 'footer.rights': 'Todos los derechos reservados.',
    'footer.whatsappOnly': 'Atención por WhatsApp', 'footer.privacy': 'Aviso de privacidad',
    'faq.title': 'Preguntas frecuentes', 'related.projects': 'Proyectos donde aplicamos este servicio',
    'related.services': 'Servicios relacionados', 'breadcrumb.label': 'Ruta de navegación',
    'cta.band.title': '¿Tienes un proyecto en puerta?', 'cta.band.text': 'Envíanos planos o una descripción y te respondemos con alcance y propuesta por WhatsApp.',
  },
  en: {
    'nav.services': 'Services', 'nav.sectors': 'Sectors', 'nav.locations': 'Locations', 'nav.projects': 'Projects',
    'nav.about': 'About', 'nav.blog': 'Blog', 'nav.contact': 'Contact', 'nav.home': 'Home',
    'cta.quote': 'Request a quote', 'cta.whatsapp': 'Message us on WhatsApp', 'cta.projects': 'See projects',
    'cta.services': 'See services', 'cta.more': 'Learn more', 'cta.viewProject': 'View project',
    'skip': 'Skip to content', 'menu': 'Menu', 'lang.switch': 'Español', 'lang.code': 'ES',
    'footer.tagline': 'MEP engineering, design and installation for hotels, residences and developments in Cancun, the Riviera Maya and Los Cabos.',
    'footer.contact': 'Contact', 'footer.services': 'Services', 'footer.company': 'Company', 'footer.rights': 'All rights reserved.',
    'footer.whatsappOnly': 'WhatsApp support', 'footer.privacy': 'Privacy notice',
    'faq.title': 'Frequently asked questions', 'related.projects': 'Projects where we delivered this service',
    'related.services': 'Related services', 'breadcrumb.label': 'Breadcrumb',
    'cta.band.title': 'Planning a project?', 'cta.band.text': 'Send us drawings or a short description and we will reply on WhatsApp with scope and a proposal.',
  },
} as const;

export function t(lang: Lang, key: keyof (typeof ui)['es']) {
  return ui[lang][key];
}
