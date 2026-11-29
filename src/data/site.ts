// Datos de la empresa (NAP). Fuente: CV Greco 2025 y CV 2018.
export const company = {
  legalName: 'Greco Ingeniería y Proyectos S.A. de C.V.',
  brand: 'Greco Ingeniería y Proyectos',
  shortName: 'Greco',
  // RFC GIP090603PP5 -> constituida el 3 de junio de 2009.
  foundingYear: 2009,
  contactName: 'Sergio Navarro Desales',
  // Solo WhatsApp (no llamadas), según indicación del cliente.
  whatsapp: '529982145068',
  whatsappDisplay: '998 214 5068',
  // TODO: reemplazar por un correo del dominio propio (p. ej. contacto@grecoingenieria.com).
  email: 'sergio.navarro@prodigy.net.mx',
  address: {
    street: 'Calle Arboledas Mza 16 Lote 1, Fracc. Jardines del Sur',
    locality: 'Cancún',
    region: 'Quintana Roo',
    regionCode: 'Q.R.',
    country: 'MX',
  },
  software: ['Revit MEP', 'AutoCAD MEP'],
  areaServed: ['Cancún', 'Riviera Maya', 'Playa del Carmen', 'Tulum', 'Isla Mujeres', 'Puerto Morelos', 'Los Cabos'],
};

export const yearsExperience = () => new Date().getFullYear() - company.foundingYear;

export const waLink = (text?: string) =>
  `https://wa.me/${company.whatsapp}${text ? `?text=${encodeURIComponent(text)}` : ''}`;
