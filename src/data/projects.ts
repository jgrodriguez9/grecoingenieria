import type { Lang } from '../i18n/ui';

export type Sector = 'hoteles' | 'residencial' | 'comercial' | 'oficinas';
export type Region = 'cancun' | 'riviera-maya' | 'internacional';

export interface Project {
  id: string;
  name: string;
  location: string;
  region: Region;
  sector: Sector;
  type: Record<Lang, string>;
  summary: Record<Lang, string>;
  /** Alcance por disciplina, tal como aparece en los CV (español). */
  scope: Record<string, string[]>;
  services: string[];
  image?: string;
  imageAlt?: Record<Lang, string>;
  featured?: boolean;
}

// Fuente: CV Greco 2025 y CV Greco 2018. No se inventan fechas ni cifras.
export const projects: Project[] = [
  {
    id: 'fairmont-mayakoba', name: 'Hotel Fairmont Mayakoba', location: 'Mayakoba, Playa del Carmen', region: 'riviera-maya', sector: 'hoteles',
    type: { es: 'Proyecto, presupuestos y residencia de obra', en: 'Design, estimating and site management' },
    summary: {
      es: 'Proyecto eléctrico, presupuestos eléctrico, hidráulico y sanitario, y residencia de obra de la instalación eléctrica del edificio principal, el área técnica, el restaurante de playa y el restaurante La Isla.',
      en: 'Electrical design, electrical, plumbing and drainage estimates, and electrical site management for the main building, technical area, beach restaurant and La Isla restaurant.',
    },
    scope: { 'Proyecto': ['Eléctrico'], 'Presupuestos': ['Eléctrico', 'Hidráulico', 'Sanitario'], 'Residencia de obra': ['Edificio principal', 'Área técnica', 'Restaurante de playa', 'Restaurante La Isla'] },
    services: ['electricas', 'proyectos-mep', 'tierras'], featured: true,
  },
  {
    id: 'temptation-cancun-439', name: 'Hotel Temptation Cancún, 439 habitaciones', location: 'Zona Hotelera, Cancún', region: 'cancun', sector: 'hoteles',
    type: { es: 'Proyecto y obra de remodelación', en: 'Renovation design and build' },
    summary: {
      es: 'Remodelación de 439 habitaciones con instalaciones eléctricas en baja y media tensión, hidrosanitarias y contra incendio, más la coordinación de aire acondicionado, luz y sonido, albercas y gas.',
      en: 'Renovation of 439 rooms with low and medium voltage electrical, plumbing, drainage and fire protection, plus coordination of HVAC, lighting and sound, pools and gas.',
    },
    scope: {
      'Eléctrica': ['Alumbrado', 'Contactos', 'Telefonía, voz y datos, sonido y televisión', 'Alimentadores eléctricos en baja y media tensión'],
      'Hidrosanitaria': ['Agua fría', 'Agua caliente', 'Sistema contra incendio', 'Instalación sanitaria', 'Instalación pluvial'],
      'Coordinación de instalaciones': ['Aire acondicionado', 'Luz y sonido', 'Albercas', 'Gas'],
    },
    services: ['electricas', 'subestaciones', 'hidraulicas', 'sanitarias', 'incendio', 'gas'], featured: true,
    image: 'hotel-temptation-cancun', imageAlt: { es: 'Fachada del Hotel Temptation Cancún', en: 'Hotel Temptation Cancun facade' },
  },
  {
    id: 'temptation-cancun-368', name: 'Remodelación Hotel Temptation Cancún', location: 'Zona Hotelera, Cancún', region: 'cancun', sector: 'hoteles',
    type: { es: 'Remodelación y áreas nuevas', en: 'Renovation and new areas' },
    summary: {
      es: 'Instalaciones eléctricas, hidráulicas y sanitarias en la remodelación de 368 habitaciones y áreas públicas, la construcción de áreas nuevas y 16 jacuzzis en terrazas.',
      en: 'Electrical, plumbing and drainage for the renovation of 368 rooms and public areas, new amenities and 16 terrace jacuzzis.',
    },
    scope: {
      'Áreas remodeladas': ['368 habitaciones', 'Motor lobby', 'Lobby', 'Oficinas administrativas del embarcadero', 'Paty O', 'Spa'],
      'Áreas nuevas': ['Sunset and Cigar Bar', 'Oficinas administrativas', 'Gimnasio', 'Restaurante Margaritas'],
      'Albercas': ['Instalación eléctrica e hidrosanitaria de 16 jacuzzis en terrazas'],
    },
    services: ['electricas', 'hidraulicas', 'sanitarias', 'albercas'],
    image: 'hotel-temptation-cancun-render', imageAlt: { es: 'Render del Hotel Temptation Cancún', en: 'Hotel Temptation Cancun rendering' },
  },
  {
    id: 'desire-riviera-maya', name: 'Ampliación Hotel Desire Riviera Maya', location: 'Puerto Morelos, Riviera Maya', region: 'riviera-maya', sector: 'hoteles',
    type: { es: 'Proyecto y ejecución de obra', en: 'Design and build' },
    summary: {
      es: 'Proyecto y obra completa de la ampliación: media tensión, subestación, plantas de emergencia, hidrosanitaria, contra incendio y albercas, además de obra civil y acabados.',
      en: 'Full design and build of the expansion: medium voltage, substation, standby generators, plumbing, fire protection and pools, plus civil works and finishes.',
    },
    scope: {
      'Eléctrica': ['Alumbrado', 'Contactos', 'Telefonía, voz y datos, sonido y televisión, detección de incendios', 'Alimentadores generales', 'Media tensión', 'Subestación', 'Plantas de emergencia'],
      'Hidrosanitaria': ['Agua fría', 'Agua caliente', 'Retorno de agua caliente', 'Sanitaria', 'Instalación pluvial', 'Sistema contra incendio', 'Albercas'],
      'Obra civil': ['Pilotes y pilas', 'Cimentación', 'Obra civil'],
      'Acabados': ['Tablaroca', 'Pasta', 'Pintura', 'Colocación de pisos', 'Colocación de piedra de vista'],
    },
    services: ['electricas', 'subestaciones', 'plantas', 'cfe', 'hidraulicas', 'incendio', 'albercas'], featured: true,
  },
  {
    id: 'mansion-desire-pearl', name: 'Mansión Hotel Desire Pearl', location: 'Puerto Morelos, Riviera Maya', region: 'riviera-maya', sector: 'hoteles',
    type: { es: 'Proyecto y ejecución de obra', en: 'Design and build' },
    summary: { es: 'Proyecto y obra de las instalaciones de la Mansión, incluidas sus albercas con instalación eléctrica, hidráulica y climatización.', en: 'Design and build of the Mansion systems, including its pools with electrical, plumbing and heating.' },
    scope: { 'Eléctrica': ['Alumbrado', 'Contactos', 'Telefonía, voz y datos, sonido y televisión'], 'Hidrosanitaria': ['Agua fría', 'Sanitaria', 'Ventilación', 'Pluvial'], 'Albercas': ['Instalación eléctrica', 'Instalación hidráulica', 'Climatización'] },
    services: ['electricas', 'hidraulicas', 'albercas'],
  },
  {
    id: 'jacuzzi-desire-pearl', name: 'Jacuzzi Hotel Desire Pearl', location: 'Puerto Morelos, Riviera Maya', region: 'riviera-maya', sector: 'hoteles',
    type: { es: 'Obra', en: 'Installation' },
    summary: { es: 'Instalación eléctrica e hidrosanitaria del jacuzzi del hotel.', en: 'Electrical and plumbing installation for the hotel jacuzzi.' },
    scope: { 'Eléctrica': ['Alumbrado', 'Contactos'], 'Hidrosanitaria': ['Agua fría', 'Agua caliente', 'Sanitaria'] },
    services: ['albercas', 'electricas', 'hidraulicas'], featured: true,
    image: 'jacuzzi-hotel-desire-pearl', imageAlt: { es: 'Jacuzzi iluminado de noche en el Hotel Desire Pearl', en: 'Jacuzzi lit at night at Hotel Desire Pearl' },
  },
  {
    id: 'afrodite-desire-pearl', name: 'Restaurante Afrodite, Hotel Desire Pearl', location: 'Puerto Morelos, Riviera Maya', region: 'riviera-maya', sector: 'hoteles',
    type: { es: 'Remodelación', en: 'Renovation' },
    summary: { es: 'Instalaciones eléctricas e hidrosanitarias en la remodelación del restaurante.', en: 'Electrical and plumbing systems for the restaurant renovation.' },
    scope: { 'Eléctrica': ['Alumbrado', 'Contactos', 'Telefonía, voz y datos, sonido y televisión', 'Alimentadores generales'], 'Hidrosanitaria': ['Agua fría', 'Agua caliente', 'Sanitaria', 'Guías mecánicas'] },
    services: ['electricas', 'hidraulicas', 'gas'],
    image: 'restaurante-afrodite-hotel-desire-pearl', imageAlt: { es: 'Restaurante de hotel con lámparas colgantes', en: 'Hotel restaurant with pendant lamps' },
    featured: true,
  },
  {
    id: 'dreams-puerto-aventuras', name: 'Hotel Dreams Puerto Aventuras', location: 'Puerto Aventuras, Riviera Maya', region: 'riviera-maya', sector: 'hoteles',
    type: { es: 'Remodelación y construcción', en: 'Renovation and new construction' },
    summary: { es: 'Remodelación de 304 habitaciones, pasillos y escaleras del edificio central de 7 niveles, y construcción del teatro, la lavandería y un jacuzzi para diez personas.', en: 'Renovation of 304 rooms and the corridors and stairs of the 7-story main building, plus a new theater, laundry and ten-person jacuzzi.' },
    scope: { 'Alcance': ['Remodelación de 304 habitaciones', 'Pasillos y escaleras del edificio central de 7 niveles', 'Construcción del teatro', 'Construcción de lavandería', 'Construcción de jacuzzi para diez personas'] },
    services: ['electricas', 'hidraulicas', 'albercas'], featured: true,
  },
  {
    id: 'secrets-maroma', name: 'Hotel Secrets Maroma', location: 'Punta Maroma, Riviera Maya', region: 'riviera-maya', sector: 'hoteles',
    type: { es: 'Remodelación', en: 'Renovation' },
    summary: { es: 'Remodelación de áreas del hotel: Coco Café, Barefoot Grill, oficinas administrativas, gimnasio y andadores.', en: 'Renovation of hotel areas: Coco Café, Barefoot Grill, administrative offices, gym and walkways.' },
    scope: { 'Áreas remodeladas': ['Coco Café', 'Barefoot Grill', 'Oficinas administrativas', 'Gimnasio', 'Andadores'] },
    services: ['electricas', 'hidraulicas'],
  },
  {
    id: 'fairmont-heritage-villas', name: 'Villas Fairmont Heritage Place', location: 'Mayakoba, Playa del Carmen', region: 'riviera-maya', sector: 'hoteles',
    type: { es: 'Proyecto de instalaciones electromecánicas', en: 'MEP design' },
    summary: { es: 'Instalaciones electromecánicas de las villas e infraestructura del conjunto: eléctrica, detección de incendios, hidrosanitaria, pluvial, contra incendio y albercas.', en: 'MEP systems for the villas and site infrastructure: electrical, fire detection, plumbing, storm drainage, fire protection and pools.' },
    scope: {
      'Eléctrica': ['Alumbrado', 'Contactos', 'Telefonía, voz y datos, sonido y televisión, detección de incendios', 'Alimentadores generales'],
      'Hidrosanitaria': ['Agua fría', 'Agua caliente', 'Sanitaria', 'Instalación pluvial', 'Sistema contra incendio', 'Albercas'],
      'Infraestructura de conjunto': ['Agua fría', 'Agua caliente', 'Sanitaria', 'Instalación pluvial', 'Sistema contra incendio', 'Albercas'],
    },
    services: ['electricas', 'hidraulicas', 'sanitarias', 'incendio', 'albercas'], featured: true,
  },
  {
    id: 'fairmont-interconexion', name: 'Interconexión Fairmont y Villas Heritage Place', location: 'Mayakoba, Playa del Carmen', region: 'riviera-maya', sector: 'hoteles',
    type: { es: 'Proyecto de instalaciones', en: 'MEP design' },
    summary: { es: 'Proyecto de interconexión hidráulica entre el hotel y las villas: agua fría, sistema contra incendio y equipo hidroneumático.', en: 'Plumbing interconnection between the hotel and the villas: cold water, fire protection and booster system.' },
    scope: { 'Hidrosanitaria': ['Agua fría', 'Sistema contra incendio', 'Equipo hidroneumático'] },
    services: ['hidraulicas', 'incendio'],
  },
  {
    id: 'spa-secret-sanctuary', name: 'Spa Secret Sanctuary', location: 'Cap Cana, República Dominicana', region: 'internacional', sector: 'hoteles',
    type: { es: 'Proyecto de instalaciones', en: 'MEP design' },
    summary: { es: 'Proyecto integral de instalaciones del spa: baja y media tensión, sistemas especiales, hidrosanitaria, contra incendio, riego y aire acondicionado.', en: 'Full MEP design for the spa: low and medium voltage, low voltage systems, plumbing, fire protection, irrigation and air conditioning.' },
    scope: {
      'Eléctrica': ['Alumbrado', 'Contactos', 'Baja tensión', 'Media tensión', 'Telefonía, voz y datos, sonido, CCTV, detección de humos y televisión'],
      'Hidrosanitaria': ['Hidrosanitaria', 'Sistema contra incendio', 'Riego'],
      'Aire acondicionado': ['Aire acondicionado'],
    },
    services: ['proyectos-mep', 'electricas', 'subestaciones', 'hidraulicas', 'incendio'], featured: true,
  },
  {
    id: 'hyatt-ziva-rose-hall', name: 'Hotel Hyatt Ziva Rose Hall, cuartos muestra', location: 'Montego Bay, Jamaica', region: 'internacional', sector: 'hoteles',
    type: { es: 'Proyecto de instalaciones', en: 'MEP design' },
    summary: { es: 'Proyecto de instalaciones de dos cuartos muestra del hotel.', en: 'MEP design for two hotel mock-up rooms.' },
    scope: { 'Alcance': ['2 cuartos muestra'] },
    services: ['proyectos-mep'],
    image: 'plano-cuartos-muestra-hyatt-ziva-rose-hall', imageAlt: { es: 'Plano de instalaciones de cuartos muestra del Hyatt Ziva Rose Hall', en: 'MEP drawing of Hyatt Ziva Rose Hall mock-up rooms' },
  },
  {
    id: 'hilton-playa-150', name: 'Hotel Hilton Playa del Carmen, 150 habitaciones', location: 'Playa del Carmen', region: 'riviera-maya', sector: 'hoteles',
    type: { es: 'Remodelación', en: 'Renovation' },
    summary: { es: 'Remodelación de 150 habitaciones con instalaciones eléctricas, hidrosanitarias y acabados, incluida la colocación de piso de mármol.', en: 'Renovation of 150 rooms including electrical, plumbing and finishes, with marble flooring.' },
    scope: { 'Eléctrica': ['Alumbrado', 'Contactos', 'Telefonía, voz y datos, sonido y televisión'], 'Hidrosanitaria': ['Agua fría', 'Sanitaria', 'Ventilación'], 'Acabados': ['Tablaroca', 'Pasta', 'Pintura', 'Colocación de piso de mármol'] },
    services: ['electricas', 'hidraulicas'], featured: true,
  },
  {
    id: 'hilton-playa-sala-ventas', name: 'Sala de ventas Hotel Hilton Playa del Carmen', location: 'Playa del Carmen', region: 'riviera-maya', sector: 'hoteles',
    type: { es: 'Remodelación', en: 'Renovation' },
    summary: { es: 'Remodelación de la sala de ventas con instalaciones eléctricas, hidrosanitarias y acabados.', en: 'Sales gallery renovation with electrical, plumbing and finishes.' },
    scope: { 'Eléctrica': ['Alumbrado', 'Contactos', 'Telefonía, voz y datos, sonido y televisión'], 'Hidrosanitaria': ['Agua fría', 'Sanitaria', 'Ventilación'], 'Acabados': ['Tablaroca', 'Pasta', 'Pintura', 'Colocación de pisos'] },
    services: ['electricas', 'hidraulicas'],
  },
  {
    id: 'spa-royal-hideaway', name: 'Spa Royal Hideaway', location: 'Playacar, Playa del Carmen', region: 'riviera-maya', sector: 'hoteles',
    type: { es: 'Remodelación', en: 'Renovation' },
    summary: { es: 'Instalaciones eléctricas e hidrosanitarias en la remodelación del spa.', en: 'Electrical and plumbing systems for the spa renovation.' },
    scope: { 'Eléctrica': ['Alumbrado y contactos', 'Telefonía, voz y datos, sonido y televisión'], 'Hidrosanitaria': ['Hidrosanitaria'] },
    services: ['electricas', 'hidraulicas'],
  },
  {
    id: 'royal-solaris', name: 'Hotel Royal Solaris, 55 habitaciones', location: 'Zona Hotelera, Cancún', region: 'cancun', sector: 'hoteles',
    type: { es: 'Remodelación', en: 'Renovation' },
    summary: { es: 'Remodelación de 55 habitaciones con instalaciones eléctricas e hidrosanitarias.', en: 'Renovation of 55 rooms with electrical and plumbing systems.' },
    scope: { 'Eléctrica': ['Alumbrado y contactos', 'Telefonía, voz y datos, sonido y televisión'], 'Hidrosanitaria': ['Hidrosanitaria'] },
    services: ['electricas', 'hidraulicas'],
    image: 'habitacion-hotel-remodelacion-instalaciones', imageAlt: { es: 'Habitación de hotel remodelada con vista al mar', en: 'Renovated hotel room with ocean view' }, featured: true,
  },
  {
    id: 'palladium-kantena', name: 'Túnel de lavado, Hotel Palladium Kantenah', location: 'Kantenah, Riviera Maya', region: 'riviera-maya', sector: 'hoteles',
    type: { es: 'Instalaciones electromecánicas', en: 'MEP installation' },
    summary: { es: 'Instalaciones electromecánicas del túnel de lavado de la lavandería: eléctrica, extracción, vapor, aire comprimido, hidrosanitaria y gas.', en: 'MEP systems for the laundry tunnel washer: electrical, exhaust, steam, compressed air, plumbing and gas.' },
    scope: { 'Eléctrica': ['Alumbrado y contactos', 'Extracción', 'Vapor', 'Aire comprimido'], 'Hidrosanitaria': ['Hidrosanitaria'], 'Gas': ['Instalación de gas'] },
    services: ['electricas', 'hidraulicas', 'gas'],
  },
  {
    id: 'jw-marriott', name: 'Hotel JW Marriott, lobby bar', location: 'Quintana Roo', region: 'cancun', sector: 'hoteles',
    type: { es: 'Remodelación', en: 'Renovation' },
    summary: { es: 'Remodelación del lobby bar con instalaciones eléctricas e hidráulicas.', en: 'Lobby bar renovation with electrical and plumbing systems.' },
    scope: { 'Alcance': ['Remodelación de lobby bar', 'Instalaciones eléctricas e hidráulicas'] },
    services: ['electricas', 'hidraulicas'],
  },
  {
    id: 'restaurante-porfirios', name: 'Restaurante Porfirio’s Cancún', location: 'Zona Hotelera, Cancún', region: 'cancun', sector: 'comercial',
    type: { es: 'Proyecto de instalaciones electromecánicas', en: 'MEP design' },
    summary: { es: 'Proyecto electromecánico completo del restaurante e infraestructura del conjunto, con sistema contra incendio, estanques y alumbrado exterior.', en: 'Full MEP design for the restaurant and site infrastructure, including fire protection, ponds and exterior lighting.' },
    scope: {
      'Eléctrica': ['Alumbrado', 'Contactos', 'Telefonía, voz y datos, sonido y televisión', 'Alimentadores generales', 'Alumbrado exterior'],
      'Hidrosanitaria': ['Agua fría', 'Agua caliente', 'Sanitaria', 'Instalación pluvial', 'Guías mecánicas', 'Sistema contra incendio', 'Estanques'],
      'Infraestructura de conjunto': ['Sanitaria', 'Instalación pluvial'],
    },
    services: ['proyectos-mep', 'electricas', 'hidraulicas', 'sanitarias', 'incendio', 'cfe'], featured: true,
    image: 'restaurante-porfirios-cancun', imageAlt: { es: 'Render del Restaurante Porfirio’s en Cancún', en: 'Porfirio’s Restaurant Cancun rendering' },
  },
  {
    id: 'restaurante-tabbo', name: 'Restaurante Tabbo Isla Mujeres', location: 'Isla Mujeres', region: 'cancun', sector: 'comercial',
    type: { es: 'Proyecto de instalaciones electromecánicas', en: 'MEP design' },
    summary: { es: 'Proyecto electromecánico con detección de incendios, alimentación a equipos de aire acondicionado, hidrosanitaria y sistema contra incendio.', en: 'MEP design with fire detection, HVAC power, plumbing and fire protection.' },
    scope: {
      'Eléctrica': ['Alumbrado', 'Contactos', 'Telefonía, voz y datos, sonido y televisión, detección de incendios', 'Alimentadores generales', 'Alimentación a equipos de aire acondicionado'],
      'Hidrosanitaria': ['Agua fría', 'Agua caliente', 'Sanitaria', 'Instalación pluvial', 'Sistema contra incendio'],
    },
    services: ['proyectos-mep', 'electricas', 'hidraulicas', 'incendio'],
  },
  {
    id: 'restaurante-sunset-harbor', name: 'Restaurante Sunset Harbor, Plaza La Isla', location: 'Zona Hotelera, Cancún', region: 'cancun', sector: 'comercial',
    type: { es: 'Proyecto de instalaciones electromecánicas', en: 'MEP design' },
    summary: { es: 'Proyecto electromecánico del restaurante con detección de incendios, alimentación a aire acondicionado, hidrosanitaria y contra incendio.', en: 'Restaurant MEP design with fire detection, HVAC power, plumbing and fire protection.' },
    scope: {
      'Eléctrica': ['Alumbrado', 'Contactos', 'Telefonía, voz y datos, sonido y televisión, detección de incendios', 'Alimentadores generales', 'Alimentación a equipos de aire acondicionado'],
      'Hidrosanitaria': ['Agua fría', 'Agua caliente', 'Sanitaria', 'Instalación pluvial', 'Sistema contra incendio'],
    },
    services: ['proyectos-mep', 'electricas', 'hidraulicas', 'incendio'],
  },
  {
    id: 'disco-bed', name: 'Remodelación Disco Bed, Plaza Forum', location: 'Zona Hotelera, Cancún', region: 'cancun', sector: 'comercial',
    type: { es: 'Remodelación', en: 'Renovation' },
    summary: { es: 'Instalaciones eléctricas, hidráulicas y sanitarias en la remodelación del centro nocturno.', en: 'Electrical, plumbing and drainage for the nightclub renovation.' },
    scope: { 'Alcance': ['Instalaciones eléctricas', 'Hidráulicas', 'Sanitarias'] },
    services: ['electricas', 'hidraulicas', 'sanitarias'],
  },
  {
    id: 'sea-adventure', name: 'Parque Acuático Sea Adventure', location: 'Puerto Juárez, Cancún', region: 'cancun', sector: 'comercial',
    type: { es: 'Obra', en: 'Installation' },
    summary: { es: 'Instalaciones eléctricas e hidrosanitarias del parque acuático.', en: 'Electrical and plumbing systems for the water park.' },
    scope: { 'Alcance': ['Instalaciones eléctricas', 'Hidrosanitarias'] },
    services: ['electricas', 'hidraulicas'],
  },
  {
    id: 'green-3-bahia-principe', name: 'Residencial Green 3, Bahía Príncipe Golf & Resorts', location: 'Akumal, Riviera Maya', region: 'riviera-maya', sector: 'residencial',
    type: { es: 'Proyecto y ejecución de instalaciones', en: 'Design and build' },
    summary: { es: 'Proyecto y realización de instalaciones eléctricas, hidrosanitarias y de riego del conjunto residencial.', en: 'Design and installation of electrical, plumbing and irrigation systems for the residential community.' },
    scope: { 'Eléctrica': ['Alumbrado y contactos', 'Baja tensión', 'Telefonía, voz y datos, sonido y televisión'], 'Hidrosanitaria': ['Hidrosanitaria', 'Riego'] },
    services: ['electricas', 'hidraulicas'],
  },
  {
    id: 'madera-1', name: 'Residencial Golf & Resorts Madera 1', location: 'Riviera Maya', region: 'riviera-maya', sector: 'residencial',
    type: { es: 'Proyecto de instalaciones', en: 'MEP design' },
    summary: { es: 'Proyecto de instalaciones eléctricas, hidrosanitarias y de riego del residencial.', en: 'Electrical, plumbing and irrigation design for the residential project.' },
    scope: { 'Eléctrica': ['Alumbrado y contactos', 'Baja tensión', 'Telefonía, voz y datos, sonido y televisión'], 'Hidrosanitaria': ['Hidrosanitaria', 'Riego'] },
    services: ['proyectos-mep', 'electricas', 'hidraulicas'],
  },
  {
    id: 'las-olas', name: 'Edificios Residencial Las Olas', location: 'Zona Hotelera, Cancún', region: 'cancun', sector: 'residencial',
    type: { es: 'Remodelación y automatización', en: 'Renovation and automation' },
    summary: { es: 'Automatización con sistema HAI de Leviton, audio distribuido, control de accesos, CCTV y control de aire acondicionado y cortinas.', en: 'Leviton HAI automation, distributed audio, access control, CCTV and air conditioning and shade control.' },
    scope: { 'Eléctrica': ['Automatización sistema HAI de Leviton', 'Alumbrado', 'Sistema de audio distribuido', 'Control de accesos', 'Sistema de cámaras CCTV', 'Control de aire acondicionado', 'Control de cortinas eléctricas'] },
    services: ['automatizacion', 'electricas'], featured: true,
    image: 'residencial-las-olas-zona-hotelera-cancun', imageAlt: { es: 'Acceso de Residencial Las Olas en la Zona Hotelera de Cancún', en: 'Las Olas residential entrance in Cancun Hotel Zone' },
  },
  {
    id: 'isla-dorada', name: 'Departamento Edificios Diamante, Isla Dorada', location: 'Zona Hotelera, Cancún', region: 'cancun', sector: 'residencial',
    type: { es: 'Remodelación', en: 'Renovation' },
    summary: { es: 'Remodelación de departamento con instalaciones eléctricas, automatización Leviton e hidrosanitarias.', en: 'Apartment renovation with electrical, Leviton automation and plumbing.' },
    scope: { 'Eléctrica': ['Alumbrado', 'Contactos', 'Telefonía, voz y datos, sonido y televisión', 'Automatización sistema HAI de Leviton'], 'Hidrosanitaria': ['Agua fría', 'Agua caliente', 'Instalación sanitaria'] },
    services: ['automatizacion', 'electricas', 'hidraulicas'],
    image: 'plano-remodelacion-departamento-isla-dorada', imageAlt: { es: 'Plano de remodelación de departamento en Isla Dorada', en: 'Isla Dorada apartment renovation plan' },
  },
  {
    id: 'penthouse-lahia', name: 'Penthouse Edificios Lahia', location: 'Acapulco, Guerrero', region: 'internacional', sector: 'residencial',
    type: { es: 'Remodelación', en: 'Renovation' },
    summary: { es: 'Remodelación eléctrica de planta alta y planta baja con automatización Leviton HAI.', en: 'Electrical renovation of both floors with Leviton HAI automation.' },
    scope: { 'Eléctrica': ['Alumbrado', 'Contactos', 'Telefonía, voz y datos, sonido y televisión', 'Automatización sistema HAI de Leviton'] },
    services: ['automatizacion', 'electricas'],
  },
  {
    id: 'casa-faisanes', name: 'Casa Faisanes, Lagos del Sol', location: 'Lagos del Sol, Cancún', region: 'cancun', sector: 'residencial',
    type: { es: 'Obra', en: 'Installation' },
    summary: { es: 'Instalaciones eléctricas con cuadros de carga y diagramas unifilares, hidrosanitarias, pluvial y riego de la residencia.', en: 'Residence electrical systems with load schedules and single-line diagrams, plus plumbing, storm drainage and irrigation.' },
    scope: { 'Eléctrica': ['Alumbrado', 'Contactos', 'Telefonía, voz y datos, sonido y televisión', 'Alimentadores', 'Cuadros de carga', 'Diagramas unifilares'], 'Hidrosanitaria': ['Agua fría', 'Agua caliente', 'Instalación sanitaria', 'Instalación pluvial', 'Instalación de riego'] },
    services: ['electricas', 'hidraulicas', 'sanitarias'], featured: true,
    image: 'casa-faisanes-lagos-del-sol-cancun', imageAlt: { es: 'Residencia frente al lago en Lagos del Sol, Cancún', en: 'Lakefront residence in Lagos del Sol, Cancun' },
  },
  {
    id: 'casa-loreto', name: 'Casa Loreto, Puerto Cancún', location: 'Puerto Cancún', region: 'cancun', sector: 'residencial',
    type: { es: 'Proyecto y obra', en: 'Design and build' },
    summary: { es: 'Proyecto y obra de instalaciones eléctricas, hidrosanitarias, pluvial y riego de la residencia.', en: 'Design and build of electrical, plumbing, storm drainage and irrigation for the residence.' },
    scope: { 'Eléctrica': ['Alumbrado', 'Contactos', 'Telefonía, voz y datos, sonido y televisión'], 'Hidrosanitaria': ['Agua fría', 'Agua caliente', 'Instalación sanitaria', 'Instalación pluvial', 'Instalación de riego'] },
    services: ['electricas', 'hidraulicas'],
    image: 'casa-loreto-puerto-cancun', imageAlt: { es: 'Terraza y alberca de residencia en Puerto Cancún', en: 'Residence terrace and pool in Puerto Cancun' },
    featured: true,
  },
  {
    id: 'residencia-punta-maroma', name: 'Residencia en Punta Maroma', location: 'Punta Maroma, Riviera Maya', region: 'riviera-maya', sector: 'residencial',
    type: { es: 'Obra', en: 'Installation' },
    summary: { es: 'Instalaciones eléctricas, hidráulicas y sanitarias de una residencia privada.', en: 'Electrical, plumbing and drainage for a private residence.' },
    scope: { 'Alcance': ['Instalaciones eléctricas', 'Hidráulicas', 'Sanitarias'] },
    services: ['electricas', 'hidraulicas', 'sanitarias'],
  },
  {
    id: 'oficinas-atelier', name: 'Oficinas corporativas Atelier', location: 'Cancún', region: 'cancun', sector: 'oficinas',
    type: { es: 'Remodelación', en: 'Renovation' },
    summary: { es: 'Remodelación integral de oficinas: eléctrica, hidrosanitaria, aire acondicionado y acabados.', en: 'Full office renovation: electrical, plumbing, air conditioning and finishes.' },
    scope: {
      'Eléctrica': ['Alumbrado', 'Contactos', 'Telefonía, voz y datos, sonido y televisión'], 'Hidrosanitaria': ['Agua fría', 'Sanitaria', 'Ventilación'],
      'Aire acondicionado': ['Inyección y retorno de aire acondicionado', 'Extracción de aire'], 'Acabados': ['Tablaroca', 'Pasta y pintura', 'Carpintería', 'Puertas de cristal y aluminio'],
    },
    services: ['electricas', 'hidraulicas'],
    image: 'oficinas-corporativas-remodelacion', imageAlt: { es: 'Interior de oficinas corporativas remodeladas', en: 'Renovated corporate office interior' },
  },
  {
    id: 'oficinas-sierra', name: 'Oficinas corporativas Sierra', location: 'Cancún', region: 'cancun', sector: 'oficinas',
    type: { es: 'Proyecto y obra', en: 'Design and build' },
    summary: { es: 'Proyecto y obra de instalaciones eléctricas e hidrosanitarias de oficinas corporativas.', en: 'Design and build of electrical and plumbing systems for corporate offices.' },
    scope: { 'Eléctrica': ['Alumbrado', 'Contactos', 'Telefonía, voz y datos, sonido y televisión'], 'Hidrosanitaria': ['Agua fría', 'Sanitaria', 'Ventilación'] },
    services: ['proyectos-mep', 'electricas', 'hidraulicas'],
  },
];

export const getProject = (id: string) => projects.find((p) => p.id === id)!;
export const featuredProjects = projects.filter((p) => p.featured);

// Traducción de los términos del alcance para la versión en inglés.
const scopeDict: Record<string, string> = {
  'Proyecto': 'Design', 'Presupuestos': 'Estimates', 'Residencia de obra': 'Site management', 'Eléctrica': 'Electrical', 'Eléctrico': 'Electrical',
  'Hidráulico': 'Plumbing', 'Sanitario': 'Drainage', 'Hidrosanitaria': 'Plumbing and drainage', 'Coordinación de instalaciones': 'Trade coordination',
  'Áreas remodeladas': 'Renovated areas', 'Áreas nuevas': 'New areas', 'Albercas': 'Pools', 'Obra civil': 'Civil works', 'Acabados': 'Finishes',
  'Alcance': 'Scope', 'Aire acondicionado': 'Air conditioning', 'Infraestructura de conjunto': 'Site infrastructure', 'Gas': 'Gas',
};
export const scopeLabel = (label: string, lang: Lang) => (lang === 'en' ? scopeDict[label] ?? label : label);
