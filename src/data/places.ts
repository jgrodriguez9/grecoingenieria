import type { Lang } from '../i18n/ui';
import type { Region, Sector } from './projects';

type L = Record<Lang, string>;

export interface SectorPage {
  id: Sector;
  slug: L;
  name: L;
  h1: L;
  metaTitle: L;
  metaDescription: L;
  intro: Record<Lang, string[]>;
  needs: Record<Lang, string[]>;
  image: string;
  services: string[];
}

export const sectors: SectorPage[] = [
  {
    id: 'hoteles',
    slug: { es: 'hoteles-y-resorts', en: 'hotels-resorts' },
    name: { es: 'Hoteles y resorts', en: 'Hotels and resorts' },
    h1: { es: 'Instalaciones electromecánicas para hoteles y resorts en Cancún y Riviera Maya', en: 'MEP systems for hotels and resorts in Cancun and the Riviera Maya' },
    metaTitle: { es: 'Instalaciones MEP para hoteles en Cancún | Greco', en: 'Hotel MEP Contractor in Cancun | Greco' },
    metaDescription: {
      es: 'Remodelación y construcción de instalaciones eléctricas, hidráulicas, sanitarias y gas para hoteles: Fairmont, Hilton, Temptation, Dreams, Secrets y más.',
      en: 'Electrical, plumbing, drainage and gas systems for hotel renovations and new builds: Fairmont, Hilton, Temptation, Dreams, Secrets and more.',
    },
    intro: {
      es: [
        'El sector hotelero es donde más experiencia tenemos. Hemos trabajado en hoteles de Fairmont, Hilton, Hyatt, Palladium, AMResorts (Dreams y Secrets), Royal Resorts y Original Group (Temptation y Desire).',
        'Sabemos trabajar por etapas en hoteles en operación, cumplir los estándares de cada marca y coordinarnos con el resto de los contratistas.',
      ],
      en: [
        'Hospitality is where we have the most experience. We have worked in hotels by Fairmont, Hilton, Hyatt, Palladium, AMResorts (Dreams and Secrets), Royal Resorts and Original Group (Temptation and Desire).',
        'We know how to phase work in operating hotels, meet each brand’s standards and coordinate with every other contractor.',
      ],
    },
    needs: {
      es: ['Remodelación de habitaciones por bloques sin cerrar el hotel', 'Subestación, plantas de emergencia y respaldo para cargas críticas', 'Agua caliente con retorno en todas las habitaciones', 'Albercas, jacuzzis y spas', 'Cocinas, lavanderías y gas', 'Sistemas contra incendio para Protección Civil y aseguradora'],
      en: ['Room renovations in blocks without closing the hotel', 'Substation, standby generators and backup for critical loads', 'Hot water return to every room', 'Pools, jacuzzis and spas', 'Kitchens, laundries and gas', 'Fire protection for Civil Protection and insurers'],
    },
    image: 'hotel-resort-alberca-riviera-maya',
    services: ['electricas', 'subestaciones', 'hidraulicas', 'albercas', 'incendio', 'gas'],
  },
  {
    id: 'residencial',
    slug: { es: 'residencial-y-villas', en: 'residential-villas' },
    name: { es: 'Residencial y villas', en: 'Residential and villas' },
    h1: { es: 'Instalaciones eléctricas e hidráulicas para residencias y villas de lujo', en: 'Electrical and plumbing systems for luxury homes and villas' },
    metaTitle: { es: 'Instalaciones para residencias de lujo | Greco', en: 'Luxury Home MEP Contractor | Greco' },
    metaDescription: {
      es: 'Instalaciones eléctricas, hidráulicas, riego, albercas y automatización Leviton para residencias, villas y condominios en Cancún, Riviera Maya y Los Cabos.',
      en: 'Electrical, plumbing, irrigation, pool and Leviton automation for homes, villas and condos in Cancun, the Riviera Maya and Los Cabos.',
    },
    intro: {
      es: ['Desde residencias en Puerto Cancún y Lagos del Sol hasta conjuntos como Green 3 Bahía Príncipe, ejecutamos todas las instalaciones de la casa con el mismo estándar que en un hotel.'],
      en: ['From homes in Puerto Cancun and Lagos del Sol to communities like Green 3 Bahia Principe, we deliver every system in the house to hotel standards.'],
    },
    needs: {
      es: ['Instalación eléctrica con cuadros de carga y diagramas unifilares', 'Agua fría, caliente, pluvial y riego', 'Albercas y climatización', 'Automatización, audio, cámaras y accesos', 'Infraestructura de fraccionamientos y condominios'],
      en: ['Electrical with load schedules and single-line diagrams', 'Hot and cold water, storm drainage and irrigation', 'Pools and pool heating', 'Automation, audio, cameras and access control', 'Subdivision and condo infrastructure'],
    },
    image: 'casa-faisanes-lagos-del-sol-cancun',
    services: ['electricas', 'hidraulicas', 'albercas', 'automatizacion', 'sanitarias'],
  },
  {
    id: 'comercial',
    slug: { es: 'comercial-y-restaurantes', en: 'commercial-restaurants' },
    name: { es: 'Comercial y restaurantes', en: 'Commercial and restaurants' },
    h1: { es: 'Instalaciones electromecánicas para restaurantes y locales comerciales', en: 'MEP systems for restaurants and commercial spaces' },
    metaTitle: { es: 'Instalaciones para restaurantes en Cancún | Greco', en: 'Restaurant MEP Contractor in Cancun | Greco' },
    metaDescription: {
      es: 'Proyecto e instalación eléctrica, hidráulica, gas y contra incendio para restaurantes, centros nocturnos y parques en Cancún e Isla Mujeres.',
      en: 'Electrical, plumbing, gas and fire protection design and installation for restaurants, nightclubs and parks in Cancun and Isla Mujeres.',
    },
    intro: {
      es: ['Un restaurante necesita cocina, gas, extracción, aire acondicionado y sistema contra incendio funcionando el día de la apertura. Hemos hecho el proyecto electromecánico de Porfirio’s Cancún, Tabbo Isla Mujeres y Sunset Harbor en Plaza La Isla.'],
      en: ['A restaurant needs its kitchen, gas, exhaust, air conditioning and fire system working on opening day. We designed the MEP for Porfirio’s Cancun, Tabbo Isla Mujeres and Sunset Harbor at Plaza La Isla.'],
    },
    needs: {
      es: ['Alimentación a equipos de cocina y aire acondicionado', 'Gas L.P. para cocina', 'Detección y sistema contra incendio', 'Trámites ante CFE para la apertura'],
      en: ['Power for kitchen and HVAC equipment', 'LP gas for the kitchen', 'Fire detection and suppression', 'CFE utility permits for opening'],
    },
    image: 'restaurante-porfirios-cancun',
    services: ['proyectos-mep', 'electricas', 'gas', 'incendio', 'cfe'],
  },
  {
    id: 'oficinas',
    slug: { es: 'oficinas-corporativas', en: 'corporate-offices' },
    name: { es: 'Oficinas corporativas', en: 'Corporate offices' },
    h1: { es: 'Remodelación e instalaciones para oficinas corporativas en Cancún', en: 'Corporate office renovation and MEP in Cancun' },
    metaTitle: { es: 'Remodelación de oficinas en Cancún | Greco', en: 'Office Renovation in Cancun | Greco' },
    metaDescription: {
      es: 'Instalaciones eléctricas, voz y datos, hidrosanitarias, aire acondicionado y acabados para oficinas corporativas en Cancún y Riviera Maya.',
      en: 'Electrical, voice and data, plumbing, air conditioning and finishes for corporate offices in Cancun and the Riviera Maya.',
    },
    intro: {
      es: ['Entregamos oficinas listas para operar: instalaciones eléctricas y de voz y datos, hidrosanitarias, aire acondicionado y acabados, como en las oficinas corporativas Atelier y Sierra.'],
      en: ['We deliver offices ready to work in: electrical and data, plumbing, air conditioning and finishes, as at the Atelier and Sierra corporate offices.'],
    },
    needs: {
      es: ['Alumbrado y contactos regulados', 'Cableado de voz y datos', 'Aire acondicionado y extracción', 'Acabados: tablaroca, pintura, carpintería y cancelería'],
      en: ['Lighting and regulated power', 'Voice and data cabling', 'Air conditioning and exhaust', 'Finishes: drywall, paint, carpentry and glazing'],
    },
    image: 'oficinas-corporativas-remodelacion',
    services: ['electricas', 'automatizacion', 'hidraulicas', 'proyectos-mep'],
  },
];

export interface City {
  id: 'cancun' | 'riviera-maya' | 'los-cabos';
  slug: L;
  name: string;
  region?: Region;
  h1: L;
  metaTitle: L;
  metaDescription: L;
  intro: Record<Lang, string[]>;
  zones: string[];
  local: Record<Lang, string[]>;
  faqs: Record<Lang, { q: string; a: string }[]>;
  image: string;
  geo: { lat: number; lng: number };
}

export const cities: City[] = [
  {
    id: 'cancun', slug: { es: 'cancun', en: 'cancun' }, name: 'Cancún', region: 'cancun',
    h1: { es: 'Empresa de instalaciones electromecánicas en Cancún', en: 'MEP contractor in Cancun' },
    metaTitle: { es: 'Instalaciones electromecánicas en Cancún | Greco', en: 'MEP Contractor in Cancun, Mexico | Greco' },
    metaDescription: {
      es: 'Empresa de Cancún de instalaciones eléctricas, hidráulicas, sanitarias y gas para hoteles, residencias y comercios en Zona Hotelera, Puerto Cancún e Isla Mujeres.',
      en: 'Cancun-based electrical, plumbing, drainage and gas contractor for hotels, homes and commercial projects in the Hotel Zone, Puerto Cancun and Isla Mujeres.',
    },
    intro: {
      es: ['Somos de Cancún. Nuestra oficina está en Jardines del Sur y desde aquí hemos ejecutado obras en la Zona Hotelera, Puerto Cancún, Lagos del Sol, Puerto Juárez e Isla Mujeres.', 'Conocemos los requisitos locales de CFE, Protección Civil y el organismo operador de agua, y los tiempos de suministro de materiales en la ciudad.'],
      en: ['We are based in Cancun. Our office is in Jardines del Sur, and from here we have delivered projects in the Hotel Zone, Puerto Cancun, Lagos del Sol, Puerto Juarez and Isla Mujeres.', 'We know local CFE, Civil Protection and water utility requirements, and material lead times in the city.'],
    },
    zones: ['Zona Hotelera', 'Puerto Cancún', 'Centro', 'Lagos del Sol', 'Puerto Juárez', 'Costa Mujeres', 'Isla Mujeres'],
    local: {
      es: ['Oficina en Cancún: respuesta y visita a obra rápidas', 'Experiencia en hoteles en operación de la Zona Hotelera', 'Trámites ante CFE Zona Cancún'],
      en: ['Cancun office: fast response and site visits', 'Experience in operating Hotel Zone resorts', 'CFE Cancun utility permits'],
    },
    faqs: {
      es: [
        { q: '¿Atienden obras pequeñas en Cancún?', a: 'Sí. Trabajamos desde remodelaciones de un departamento hasta hoteles completos.' },
        { q: '¿Hacen visita a obra sin costo?', a: 'Para proyectos en Cancún hacemos la visita técnica inicial para definir el alcance antes de cotizar.' },
      ],
      en: [
        { q: 'Do you take small projects in Cancun?', a: 'Yes. We work on anything from a single apartment renovation to a full hotel.' },
        { q: 'Do you offer a site visit?', a: 'For projects in Cancun we do an initial technical visit to define scope before quoting.' },
      ],
    },
    image: 'residencial-las-olas-zona-hotelera-cancun', geo: { lat: 21.1619, lng: -86.8515 },
  },
  {
    id: 'riviera-maya', slug: { es: 'riviera-maya', en: 'riviera-maya' }, name: 'Riviera Maya', region: 'riviera-maya',
    h1: { es: 'Instalaciones electromecánicas en Playa del Carmen, Tulum y Riviera Maya', en: 'MEP contractor in Playa del Carmen, Tulum and the Riviera Maya' },
    metaTitle: { es: 'Instalaciones MEP en Riviera Maya | Greco', en: 'MEP Contractor Riviera Maya & Tulum | Greco' },
    metaDescription: {
      es: 'Instalaciones eléctricas, hidráulicas y sanitarias para hoteles y residencias en Playa del Carmen, Mayakoba, Puerto Morelos, Puerto Aventuras, Akumal y Tulum.',
      en: 'Electrical, plumbing and drainage for hotels and homes in Playa del Carmen, Mayakoba, Puerto Morelos, Puerto Aventuras, Akumal and Tulum.',
    },
    intro: {
      es: ['La mayoría de nuestros proyectos hoteleros están en la Riviera Maya: Fairmont Mayakoba y sus villas, Hilton Playa del Carmen, Royal Hideaway, Palladium Kantenah, Dreams Puerto Aventuras, Secrets Maroma y Desire Riviera Maya.'],
      en: ['Most of our hotel projects are in the Riviera Maya: Fairmont Mayakoba and its villas, Hilton Playa del Carmen, Royal Hideaway, Palladium Kantenah, Dreams Puerto Aventuras, Secrets Maroma and Desire Riviera Maya.'],
    },
    zones: ['Puerto Morelos', 'Punta Maroma', 'Mayakoba', 'Playa del Carmen', 'Playacar', 'Puerto Aventuras', 'Kantenah', 'Akumal', 'Tulum'],
    local: {
      es: ['Más de 10 proyectos hoteleros en la Riviera Maya', 'Infraestructura de conjunto en desarrollos fuera de la red urbana', 'Coordinación con estándares de marcas internacionales'],
      en: ['More than 10 hotel projects in the Riviera Maya', 'Site infrastructure for developments off the urban grid', 'Coordination with international brand standards'],
    },
    faqs: {
      es: [{ q: '¿Trabajan en Tulum?', a: 'Sí, cubrimos toda la Riviera Maya, de Puerto Morelos a Tulum, con cuadrillas que se desplazan desde Cancún.' }],
      en: [{ q: 'Do you work in Tulum?', a: 'Yes, we cover the whole Riviera Maya from Puerto Morelos to Tulum with crews based in Cancun.' }],
    },
    image: 'hotel-resort-alberca-riviera-maya', geo: { lat: 20.6296, lng: -87.0739 },
  },
  {
    id: 'los-cabos', slug: { es: 'los-cabos', en: 'los-cabos' }, name: 'Los Cabos',
    h1: { es: 'Instalaciones eléctricas, hidráulicas y sanitarias en Los Cabos', en: 'Electrical, plumbing and drainage contractor in Los Cabos' },
    metaTitle: { es: 'Instalaciones electromecánicas en Los Cabos | Greco', en: 'MEP Contractor in Los Cabos, Mexico | Greco' },
    metaDescription: {
      es: 'Instalaciones eléctricas, hidráulicas, sanitarias y gas para hoteles, villas y desarrollos en Cabo San Lucas, San José del Cabo y el Corredor Turístico.',
      en: 'MEP design and installation for hotels, villas and developments in Cabo San Lucas, San Jose del Cabo and the Tourist Corridor, backed by luxury resort experience.',
    },
    intro: {
      es: [
        'Llevamos a Los Cabos la experiencia que hemos acumulado en resorts de lujo del Caribe mexicano: un solo contratista para la ingeniería y la ejecución eléctrica, hidráulica, sanitaria, de gas y contra incendio.',
        'Para desarrolladores y propietarios de villas en Cabo San Lucas, San José del Cabo y el Corredor Turístico ofrecemos el proyecto ejecutivo en Revit MEP, el presupuesto y la residencia de obra.',
      ],
      en: [
        'We bring to Los Cabos the experience we have built in luxury resorts on the Mexican Caribbean: one contractor for electrical, plumbing, drainage, gas and fire protection engineering and installation.',
        'For developers and villa owners in Cabo San Lucas, San Jose del Cabo and the Tourist Corridor we provide Revit MEP construction documents, estimates and site management.',
      ],
    },
    zones: ['Cabo San Lucas', 'San José del Cabo', 'Corredor Turístico', 'Puerto Los Cabos', 'Pedregal', 'Palmilla', 'El Tezal'],
    local: {
      es: ['Agua escasa: sistemas de tratamiento, recirculación y riego eficiente', 'Albercas e infinity pools en villas frente al mar', 'Respaldo eléctrico y protección para temporada de huracanes', 'Proyecto ejecutivo y presupuesto a distancia; obra con residente en sitio'],
      en: ['Scarce water: treatment, recirculation and efficient irrigation', 'Pools and infinity pools for oceanfront villas', 'Backup power and protection for hurricane season', 'Remote design and estimating; on-site resident engineer during construction'],
    },
    faqs: {
      es: [
        { q: '¿Tienen oficina en Los Cabos?', a: 'Nuestra oficina está en Cancún. Para obras en Los Cabos trabajamos con residente de obra en sitio y coordinamos la ingeniería desde Cancún.' },
        { q: '¿Qué tipo de proyectos atienden en Los Cabos?', a: 'Hoteles, villas de lujo, condominios y desarrollos que requieren instalaciones eléctricas, hidráulicas, sanitarias, gas y contra incendio.' },
      ],
      en: [
        { q: 'Do you have an office in Los Cabos?', a: 'Our office is in Cancun. For Los Cabos projects we place a resident engineer on site and coordinate engineering from Cancun.' },
        { q: 'What projects do you take in Los Cabos?', a: 'Hotels, luxury villas, condos and developments that need electrical, plumbing, drainage, gas and fire protection.' },
      ],
    },
    image: 'planos-ingenieria-mep', geo: { lat: 22.8905, lng: -109.9167 },
  },
];
