import type { Lang } from '../i18n/ui';

type L = Record<Lang, string>;
type LL = Record<Lang, string[]>;

export interface Service {
  id: string;
  parent?: string;
  slug: L;
  name: L;
  short: L;
  h1: L;
  metaTitle: L;
  metaDescription: L;
  intro: LL;
  includesTitle: L;
  includes: LL;
  standards?: LL;
  faqs: Record<Lang, { q: string; a: string }[]>;
  image: string;
  icon: 'bolt' | 'water' | 'drain' | 'flame' | 'shield' | 'chip' | 'blueprint' | 'tower' | 'doc' | 'generator' | 'ground' | 'pool';
  projects: string[];
}

export const services: Service[] = [
  {
    id: 'electricas',
    slug: { es: 'instalaciones-electricas', en: 'electrical-installations' },
    name: { es: 'Instalaciones eléctricas', en: 'Electrical installations' },
    short: {
      es: 'Alta, media y baja tensión: subestaciones, tableros, alumbrado, fuerza y sistemas de emergencia.',
      en: 'High, medium and low voltage: substations, switchboards, lighting, power and emergency systems.',
    },
    h1: {
      es: 'Instalaciones eléctricas de alta, media y baja tensión en Cancún',
      en: 'High, medium and low voltage electrical contractor in Cancun',
    },
    metaTitle: { es: 'Instalaciones eléctricas en Cancún | Greco', en: 'Electrical Contractor in Cancun | Greco' },
    metaDescription: {
      es: 'Proyecto y ejecución de instalaciones eléctricas en alta, media y baja tensión para hoteles, residencias y comercios en Cancún, Riviera Maya y Los Cabos.',
      en: 'Design and installation of high, medium and low voltage electrical systems for hotels, residences and commercial projects in Cancun, the Riviera Maya and Los Cabos.',
    },
    intro: {
      es: [
        'Diseñamos, presupuestamos y ejecutamos instalaciones eléctricas completas, desde la acometida y la subestación hasta el último contacto de una habitación de hotel.',
        'Trabajamos con planos en Revit MEP y AutoCAD MEP, cuadros de carga y diagramas unifilares, y coordinamos con CFE, la Unidad de Verificación y el resto de las ingenierías de la obra.',
      ],
      en: [
        'We design, estimate and build complete electrical systems, from the utility service and substation down to the last outlet in a hotel room.',
        'We work with Revit MEP and AutoCAD MEP drawings, load schedules and single-line diagrams, and coordinate with CFE (the Mexican utility), the inspection unit and every other trade on site.',
      ],
    },
    includesTitle: { es: 'Qué incluye', en: 'What we deliver' },
    includes: {
      es: [
        'Alta tensión: líneas aéreas y subterráneas, subestaciones, peritajes y sistema de tierras.',
        'Media y baja tensión: sistemas de fuerza, alumbrado interior y exterior, tableros de distribución y centros de control de motores.',
        'Sistemas de emergencia: plantas de emergencia y sistemas de energía ininterrumpida (UPS).',
        'Alimentadores generales, cuadros de carga y diagramas unifilares.',
        'Canalizaciones para voz y datos, sonido, TV, CCTV y control de accesos.',
        'Sistemas de ahorro de energía y pararrayos.',
      ],
      en: [
        'High voltage: overhead and underground lines, substations, expert reports and grounding.',
        'Medium and low voltage: power systems, indoor and outdoor lighting, distribution boards and motor control centers.',
        'Emergency systems: standby generators and uninterruptible power supply (UPS).',
        'Main feeders, load schedules and single-line diagrams.',
        'Raceways for voice and data, sound, TV, CCTV and access control.',
        'Energy saving and lightning protection systems.',
      ],
    },
    standards: {
      es: ['NOM-001-SEDE vigente (instalaciones eléctricas)', 'Especificaciones de CFE para acometidas y subestaciones', 'Estándares de marca de cadenas hoteleras'],
      en: ['NOM-001-SEDE (Mexican electrical code)', 'CFE specifications for services and substations', 'Hotel brand standards'],
    },
    faqs: {
      es: [
        { q: '¿Hacen solo el proyecto o también la obra?', a: 'Las dos cosas. Podemos entregar solo la ingeniería (planos, memoria y presupuesto), solo la ejecución sobre un proyecto existente, o el paquete completo con residencia de obra.' },
        { q: '¿Trabajan en hoteles en operación?', a: 'Sí. Gran parte de nuestras obras son remodelaciones por etapas en hoteles abiertos, como Temptation Cancún (439 habitaciones), donde se programa el trabajo para no afectar a los huéspedes.' },
        { q: '¿Qué información necesitan para cotizar?', a: 'Planos arquitectónicos o el proyecto eléctrico si existe, la ubicación y el alcance. Con eso preparamos un presupuesto por partidas.' },
      ],
      en: [
        { q: 'Do you only design or also build?', a: 'Both. We can deliver engineering only (drawings, calculations and estimate), installation only from existing drawings, or the full package including site management.' },
        { q: 'Do you work in operating hotels?', a: 'Yes. Much of our work is phased renovation in open hotels, such as Temptation Cancun (439 rooms), scheduled so guests are not affected.' },
        { q: 'What do you need to prepare a quote?', a: 'Architectural drawings or the electrical design if one exists, the location and the scope. With that we prepare an itemized estimate.' },
      ],
    },
    image: 'torres-alta-tension-instalaciones-electricas',
    icon: 'bolt',
    projects: ['fairmont-mayakoba', 'temptation-cancun-439', 'desire-riviera-maya', 'spa-secret-sanctuary'],
  },
  {
    id: 'subestaciones',
    parent: 'electricas',
    slug: { es: 'subestaciones-media-tension', en: 'medium-voltage-substations' },
    name: { es: 'Subestaciones y media tensión', en: 'Substations and medium voltage' },
    short: {
      es: 'Proyecto, suministro e instalación de subestaciones y redes de media tensión.',
      en: 'Design, supply and installation of substations and medium voltage networks.',
    },
    h1: { es: 'Subestaciones eléctricas y redes de media tensión en Cancún', en: 'Electrical substations and medium voltage networks in Cancun' },
    metaTitle: { es: 'Subestaciones eléctricas en Cancún | Greco', en: 'Electrical Substations in Cancun | Greco' },
    metaDescription: {
      es: 'Proyecto e instalación de subestaciones eléctricas, transformadores y redes de media tensión para hoteles y desarrollos en Cancún, Riviera Maya y Los Cabos.',
      en: 'Design and installation of electrical substations, transformers and medium voltage networks for hotels and developments in Cancun, the Riviera Maya and Los Cabos.',
    },
    intro: {
      es: [
        'Un hotel o desarrollo grande necesita su propia subestación. Nos encargamos del proyecto, la selección de equipo, la obra civil asociada, el montaje y la puesta en servicio.',
        'En la ampliación del Hotel Desire Riviera Maya ejecutamos media tensión, subestación y plantas de emergencia junto con el resto de las instalaciones.',
      ],
      en: [
        'A large hotel or development needs its own substation. We handle the design, equipment selection, related civil work, installation and commissioning.',
        'At the Hotel Desire Riviera Maya expansion we built the medium voltage network, substation and standby generators along with the rest of the MEP systems.',
      ],
    },
    includesTitle: { es: 'Qué incluye', en: 'What we deliver' },
    includes: {
      es: ['Cálculo de demanda y selección de transformadores.', 'Subestaciones tipo pedestal, compacta o abierta.', 'Líneas subterráneas de media tensión, registros y bancos de ductos.', 'Sistema de tierras y coordinación de protecciones.', 'Pruebas, puesta en servicio y entrega a CFE.'],
      en: ['Load calculation and transformer sizing.', 'Pad-mounted, compact or open substations.', 'Underground medium voltage lines, manholes and duct banks.', 'Grounding and protection coordination.', 'Testing, commissioning and CFE handover.'],
    },
    faqs: {
      es: [
        { q: '¿Cuánto tarda una subestación?', a: 'Depende de la capacidad y del tiempo de entrega del transformador, que suele ser lo que más tarda. Lo definimos en el programa de obra desde la cotización.' },
        { q: '¿Se encargan de los trámites con CFE?', a: 'Sí, gestionamos la contratación y la entrega ante CFE como parte del servicio.' },
      ],
      en: [
        { q: 'How long does a substation take?', a: 'It depends on capacity and on the transformer lead time, which is usually the longest item. We set it in the construction schedule from the quote stage.' },
        { q: 'Do you handle CFE paperwork?', a: 'Yes, we manage the CFE service contract and handover as part of the job.' },
      ],
    },
    image: 'lineas-alta-tension-subestacion',
    icon: 'tower',
    projects: ['desire-riviera-maya', 'spa-secret-sanctuary', 'temptation-cancun-439'],
  },
  {
    id: 'cfe',
    parent: 'electricas',
    slug: { es: 'tramites-cfe', en: 'cfe-utility-permits' },
    name: { es: 'Trámites y contratación ante CFE', en: 'CFE utility permits' },
    short: { es: 'Gestión de contratos, aumentos de carga y entregas ante CFE.', en: 'Service contracts, load increases and handovers with CFE.' },
    h1: { es: 'Trámites y contratación de servicio ante CFE en Cancún', en: 'CFE utility service permits in Cancun' },
    metaTitle: { es: 'Trámites CFE en Cancún | Greco Ingeniería', en: 'CFE Utility Permits in Cancun | Greco' },
    metaDescription: {
      es: 'Gestionamos la contratación de servicio, aumentos de carga y entrega de obras ante CFE para hoteles, comercios y desarrollos en Cancún y Riviera Maya.',
      en: 'We manage new service contracts, load increases and project handovers with CFE for hotels, commercial and residential developments in Cancun and the Riviera Maya.',
    },
    intro: {
      es: ['Un trámite mal presentado ante CFE puede retrasar la apertura de un hotel o un local. Preparamos la documentación técnica, damos seguimiento y coordinamos la verificación.'],
      en: ['A poorly prepared CFE application can delay a hotel or store opening. We prepare the technical documents, follow up and coordinate the inspection.'],
    },
    includesTitle: { es: 'Qué incluye', en: 'What we deliver' },
    includes: {
      es: ['Solicitud de servicio nuevo en baja y media tensión.', 'Aumentos de carga y cambios de tarifa.', 'Proyecto y memoria para aprobación.', 'Coordinación con la Unidad de Verificación (UVIE).', 'Entrega de obras de infraestructura a CFE.'],
      en: ['New low and medium voltage service applications.', 'Load increases and rate changes.', 'Drawings and calculations for approval.', 'Coordination with the electrical inspection unit (UVIE).', 'Handover of infrastructure to CFE.'],
    },
    faqs: {
      es: [{ q: '¿Puedo contratarlos solo para el trámite?', a: 'Sí, aunque la instalación la haya hecho otra empresa. Primero revisamos que cumpla con la norma para evitar rechazos.' }],
      en: [{ q: 'Can I hire you only for the permit?', a: 'Yes, even if another contractor built the installation. We first check it meets code to avoid rejections.' }],
    },
    image: 'plano-instalacion-electrica-habitacion-hotel',
    icon: 'doc',
    projects: ['desire-riviera-maya', 'restaurante-porfirios'],
  },
  {
    id: 'plantas',
    parent: 'electricas',
    slug: { es: 'plantas-de-emergencia', en: 'standby-generators' },
    name: { es: 'Plantas de emergencia y UPS', en: 'Standby generators and UPS' },
    short: { es: 'Respaldo eléctrico para hoteles, oficinas y residencias.', en: 'Backup power for hotels, offices and residences.' },
    h1: { es: 'Plantas de emergencia y sistemas de respaldo en Cancún', en: 'Standby generators and backup power in Cancun' },
    metaTitle: { es: 'Plantas de emergencia en Cancún | Greco', en: 'Standby Generators in Cancun | Greco' },
    metaDescription: {
      es: 'Instalación de plantas de emergencia, transferencias automáticas y UPS para hoteles, oficinas y residencias en Cancún, Riviera Maya y Los Cabos.',
      en: 'Installation of standby generators, automatic transfer switches and UPS for hotels, offices and residences in Cancun, the Riviera Maya and Los Cabos.',
    },
    intro: {
      es: ['En la costa, con huracanes y cortes frecuentes, un hotel no puede quedarse sin energía. Dimensionamos e instalamos el respaldo para las cargas críticas: elevadores, bombeo, cocina, sistemas de seguridad y cómputo.'],
      en: ['On the coast, with hurricanes and frequent outages, a hotel cannot lose power. We size and install backup for critical loads: elevators, pumping, kitchens, life safety and IT.'],
    },
    includesTitle: { es: 'Qué incluye', en: 'What we deliver' },
    includes: {
      es: ['Cálculo de cargas críticas y selección de la planta.', 'Tableros de transferencia automática.', 'Sistemas de energía ininterrumpida (UPS).', 'Alimentadores, escape y tanque de combustible.', 'Pruebas con carga y puesta en marcha.'],
      en: ['Critical load study and generator sizing.', 'Automatic transfer switchgear.', 'Uninterruptible power supply (UPS).', 'Feeders, exhaust and fuel tank.', 'Load testing and start-up.'],
    },
    faqs: {
      es: [{ q: '¿La planta debe respaldar todo el hotel?', a: 'No siempre. Lo habitual es separar las cargas críticas en un tablero de emergencia y dimensionar la planta para ellas, lo que reduce el costo.' }],
      en: [{ q: 'Must the generator back up the entire hotel?', a: 'Not always. Usually critical loads are grouped on an emergency panel and the generator is sized for them, which lowers cost.' }],
    },
    image: 'edificios-proyectos-electromecanicos',
    icon: 'generator',
    projects: ['desire-riviera-maya'],
  },
  {
    id: 'tierras',
    parent: 'electricas',
    slug: { es: 'tierras-y-pararrayos', en: 'grounding-lightning-protection' },
    name: { es: 'Sistemas de tierras y pararrayos', en: 'Grounding and lightning protection' },
    short: { es: 'Protección de personas y equipos contra fallas y descargas.', en: 'Protecting people and equipment from faults and strikes.' },
    h1: { es: 'Sistemas de tierras y pararrayos en Cancún', en: 'Grounding and lightning protection in Cancun' },
    metaTitle: { es: 'Sistemas de tierras y pararrayos | Greco', en: 'Grounding & Lightning Protection | Greco' },
    metaDescription: {
      es: 'Diseño e instalación de sistemas de tierras físicas y pararrayos para hoteles, edificios y residencias en Cancún, Riviera Maya y Los Cabos.',
      en: 'Design and installation of grounding and lightning protection systems for hotels, buildings and residences in Cancun, the Riviera Maya and Los Cabos.',
    },
    intro: {
      es: ['Un buen sistema de tierras protege a las personas y a los equipos electrónicos, y en zonas de tormentas eléctricas el pararrayos es indispensable en edificios altos.'],
      en: ['A proper grounding system protects people and electronics, and in storm-prone areas lightning protection is essential for tall buildings.'],
    },
    includesTitle: { es: 'Qué incluye', en: 'What we deliver' },
    includes: {
      es: ['Diseño de malla de tierras para subestaciones y edificios.', 'Tierras aisladas para equipo de cómputo y telecomunicaciones.', 'Sistemas de pararrayos y bajantes.', 'Medición de resistencia a tierra.'],
      en: ['Ground grid design for substations and buildings.', 'Isolated grounds for IT and telecom equipment.', 'Lightning rods and down conductors.', 'Ground resistance testing.'],
    },
    faqs: {
      es: [{ q: '¿Cada cuánto se debe medir la tierra?', a: 'Recomendamos medir al menos una vez al año y después de cualquier modificación importante a la instalación.' }],
      en: [{ q: 'How often should grounding be tested?', a: 'We recommend at least once a year and after any major change to the installation.' }],
    },
    image: 'lineas-alta-tension-subestacion',
    icon: 'ground',
    projects: ['fairmont-mayakoba'],
  },
  {
    id: 'hidraulicas',
    slug: { es: 'instalaciones-hidraulicas', en: 'plumbing-water-systems' },
    name: { es: 'Instalaciones hidráulicas', en: 'Plumbing and water systems' },
    short: {
      es: 'Agua fría y caliente, hidroneumáticos, tratamiento, recirculación y riego.',
      en: 'Hot and cold water, booster pumps, treatment, recirculation and irrigation.',
    },
    h1: { es: 'Instalaciones hidráulicas para hoteles y residencias en Cancún', en: 'Plumbing and water systems for hotels and residences in Cancun' },
    metaTitle: { es: 'Instalaciones hidráulicas en Cancún | Greco', en: 'Plumbing Contractor in Cancun | Greco' },
    metaDescription: {
      es: 'Instalaciones hidráulicas de agua fría y caliente, hidroneumáticos, tratamiento y riego para hoteles y residencias en Cancún, Riviera Maya y Los Cabos.',
      en: 'Hot and cold water plumbing, booster systems, water treatment and irrigation for hotels and residences in Cancun, the Riviera Maya and Los Cabos.',
    },
    intro: {
      es: [
        'Diseñamos sistemas de distribución de agua fría y caliente para distintas cargas y presiones de trabajo, desde una casa hasta un hotel de cientos de habitaciones.',
        'Incluimos el equipo de bombeo, el retorno de agua caliente para que llegue al instante a cada habitación y los sistemas de tratamiento y riego.',
      ],
      en: [
        'We design hot and cold water distribution for every load and pressure, from a single house to a hotel with hundreds of rooms.',
        'This includes pumping equipment, hot water return so every room gets hot water instantly, and treatment and irrigation systems.',
      ],
    },
    includesTitle: { es: 'Qué incluye', en: 'What we deliver' },
    includes: {
      es: ['Distribución de agua fría y caliente con retorno.', 'Sistemas hidroneumáticos y equipos de presión constante.', 'Sistemas de tratamiento y recirculación de agua.', 'Sistemas de procesos hidráulicos para lavanderías y cocinas.', 'Sistemas de riego.', 'Guías mecánicas y coordinación con aire acondicionado.'],
      en: ['Hot and cold water distribution with return.', 'Booster pump and constant pressure systems.', 'Water treatment and recirculation.', 'Process water for laundries and kitchens.', 'Irrigation systems.', 'Mechanical rough-ins and HVAC coordination.'],
    },
    standards: {
      es: ['Reglamentos de construcción municipales', 'Normas de CONAGUA y organismo operador local', 'Estándares de marca hotelera'],
      en: ['Municipal building codes', 'CONAGUA and local water utility rules', 'Hotel brand standards'],
    },
    faqs: {
      es: [
        { q: '¿Por qué en algunos hoteles tarda en salir el agua caliente?', a: 'Normalmente por falta de un sistema de retorno o por un retorno mal balanceado. Lo resolvemos con recirculación y válvulas de balanceo.' },
        { q: '¿Instalan sistemas de riego para áreas verdes?', a: 'Sí, lo hicimos en residenciales como Green 3 Bahía Príncipe y Golf & Resorts Madera 1.' },
      ],
      en: [
        { q: 'Why does hot water take long to arrive in some hotels?', a: 'Usually a missing or unbalanced return line. We fix it with recirculation and balancing valves.' },
        { q: 'Do you install landscape irrigation?', a: 'Yes, at developments such as Green 3 Bahia Principe and Golf & Resorts Madera 1.' },
      ],
    },
    image: 'isometrico-instalacion-hidraulica',
    icon: 'water',
    projects: ['fairmont-heritage-villas', 'temptation-cancun-439', 'green-3-bahia-principe', 'casa-faisanes'],
  },
  {
    id: 'albercas',
    parent: 'hidraulicas',
    slug: { es: 'albercas', en: 'pool-systems' },
    name: { es: 'Instalaciones para albercas y jacuzzis', en: 'Pool and spa systems' },
    short: { es: 'Filtrado, bombeo, climatización y alumbrado de albercas.', en: 'Pool filtration, pumping, heating and lighting.' },
    h1: { es: 'Instalaciones hidráulicas y eléctricas para albercas en Cancún', en: 'Pool and spa plumbing and electrical systems in Cancun' },
    metaTitle: { es: 'Instalaciones para albercas en Cancún | Greco', en: 'Pool Plumbing & Electrical in Cancun | Greco' },
    metaDescription: {
      es: 'Instalación hidráulica, eléctrica y climatización de albercas y jacuzzis para hoteles y residencias en Cancún, Riviera Maya y Los Cabos.',
      en: 'Plumbing, electrical and heating systems for pools and spas in hotels and residences in Cancun, the Riviera Maya and Los Cabos.',
    },
    intro: {
      es: ['La alberca es la imagen de cualquier hotel o villa de playa. Instalamos su hidráulica, su parte eléctrica y su climatización, coordinadas con el resto del proyecto.', 'Hemos ejecutado jacuzzis en terraza en Temptation Cancún, un jacuzzi para diez personas en Dreams Puerto Aventuras y las albercas de la Mansión del Hotel Desire Pearl.'],
      en: ['The pool is the signature of any beach hotel or villa. We install its plumbing, electrical and heating, coordinated with the rest of the project.', 'We have built terrace jacuzzis at Temptation Cancun, a ten-person jacuzzi at Dreams Puerto Aventuras and the pools of the Hotel Desire Pearl Mansion.'],
    },
    includesTitle: { es: 'Qué incluye', en: 'What we deliver' },
    includes: {
      es: ['Cuarto de máquinas: bombas, filtros y dosificación.', 'Tuberías de succión, retorno y desnatadores.', 'Climatización con bomba de calor o caldera.', 'Alumbrado subacuático y tierras equipotenciales.', 'Control automático de equipos.'],
      en: ['Equipment room: pumps, filters and chemical dosing.', 'Suction, return and skimmer piping.', 'Heating with heat pump or boiler.', 'Underwater lighting and equipotential bonding.', 'Automatic equipment control.'],
    },
    faqs: {
      es: [{ q: '¿Se puede climatizar una alberca existente?', a: 'Sí. Revisamos el cuarto de máquinas y la capacidad eléctrica, y proponemos la bomba de calor adecuada.' }],
      en: [{ q: 'Can an existing pool be heated?', a: 'Yes. We review the equipment room and electrical capacity and propose the right heat pump.' }],
    },
    image: 'jacuzzi-hotel-desire-pearl',
    icon: 'pool',
    projects: ['jacuzzi-desire-pearl', 'mansion-desire-pearl', 'dreams-puerto-aventuras', 'fairmont-heritage-villas'],
  },
  {
    id: 'sanitarias',
    slug: { es: 'instalaciones-sanitarias', en: 'sanitary-drainage-systems' },
    name: { es: 'Instalaciones sanitarias y pluviales', en: 'Sanitary and storm drainage' },
    short: { es: 'Drenaje sanitario y pluvial, cárcamos y equipos de bombeo.', en: 'Sanitary and storm drainage, lift stations and pumps.' },
    h1: { es: 'Instalaciones sanitarias, drenaje pluvial y cárcamos en Cancún', en: 'Sanitary drainage, storm water and lift stations in Cancun' },
    metaTitle: { es: 'Instalaciones sanitarias en Cancún | Greco', en: 'Drainage & Lift Stations in Cancun | Greco' },
    metaDescription: {
      es: 'Redes de drenaje sanitario y pluvial, cárcamos y equipos de bombeo para hoteles, edificios y fraccionamientos en Cancún, Riviera Maya y Los Cabos.',
      en: 'Sanitary and storm drainage networks, lift stations and pumping systems for hotels, buildings and subdivisions in Cancun, the Riviera Maya and Los Cabos.',
    },
    intro: {
      es: ['En suelos planos y con lluvias intensas como los de Quintana Roo, el drenaje pluvial y los cárcamos de bombeo son críticos. Diseñamos y construimos la red completa, del edificio a la infraestructura del conjunto.'],
      en: ['On flat land with heavy rain like Quintana Roo, storm drainage and lift stations are critical. We design and build the full network, from the building to site infrastructure.'],
    },
    includesTitle: { es: 'Qué incluye', en: 'What we deliver' },
    includes: {
      es: ['Red de alcantarillado para fraccionamientos.', 'Instalaciones sanitarias de edificios y ventilación.', 'Desagües de aguas pluviales.', 'Cárcamos de aguas negras y pluviales.', 'Equipos de bombeo para aguas negras y pluviales.'],
      en: ['Sewer networks for subdivisions.', 'Building sanitary systems and venting.', 'Storm water drains.', 'Sewage and storm water lift stations.', 'Sewage and storm water pumps.'],
    },
    faqs: {
      es: [{ q: '¿Hacen también la infraestructura exterior del conjunto?', a: 'Sí. En Fairmont Heritage Place y en Restaurante Porfirios ejecutamos la infraestructura sanitaria y pluvial del conjunto además de la del edificio.' }],
      en: [{ q: 'Do you also build site infrastructure?', a: 'Yes. At Fairmont Heritage Place and Porfirios Restaurant we built the site sanitary and storm networks as well as the building systems.' }],
    },
    image: 'infraestructura-residencial-riego-pluvial',
    icon: 'drain',
    projects: ['fairmont-heritage-villas', 'restaurante-porfirios', 'temptation-cancun-439'],
  },
  {
    id: 'gas',
    slug: { es: 'instalaciones-de-gas', en: 'lp-gas-installations' },
    name: { es: 'Instalaciones de gas L.P.', en: 'LP gas installations' },
    short: { es: 'Gas para edificios habitacionales, cocinas industriales y lavanderías.', en: 'Gas for residential buildings, commercial kitchens and laundries.' },
    h1: { es: 'Instalaciones de gas L.P. habitacionales e industriales en Cancún', en: 'Residential and commercial LP gas installations in Cancun' },
    metaTitle: { es: 'Instalaciones de gas L.P. en Cancún | Greco', en: 'LP Gas Installations in Cancun | Greco' },
    metaDescription: {
      es: 'Proyecto e instalación de gas L.P. para edificios, cocinas de hotel, restaurantes y lavanderías industriales en Cancún, Riviera Maya y Los Cabos.',
      en: 'Design and installation of LP gas systems for buildings, hotel kitchens, restaurants and industrial laundries in Cancun, the Riviera Maya and Los Cabos.',
    },
    intro: {
      es: ['Instalamos redes de gas L.P. seguras y conformes a norma para edificios habitacionales e instalaciones industriales, como la lavandería del Hotel Palladium Kantena.'],
      en: ['We install safe, code-compliant LP gas systems for residential buildings and industrial facilities, such as the laundry at Hotel Palladium Kantenah.'],
    },
    includesTitle: { es: 'Qué incluye', en: 'What we deliver' },
    includes: {
      es: ['Proyecto y memoria de cálculo.', 'Tanques estacionarios, reguladores y medidores.', 'Redes para cocinas, calentadores y lavanderías.', 'Pruebas de hermeticidad.', 'Coordinación con la Unidad de Verificación de gas.'],
      en: ['Design and calculations.', 'Stationary tanks, regulators and meters.', 'Piping for kitchens, water heaters and laundries.', 'Pressure tightness testing.', 'Coordination with the gas inspection unit.'],
    },
    standards: { es: ['NOM-004-SEDG (instalaciones de aprovechamiento de gas L.P.)'], en: ['NOM-004-SEDG (LP gas installations)'] },
    faqs: {
      es: [{ q: '¿Necesito dictamen para mi instalación de gas?', a: 'En comercios, restaurantes y hoteles normalmente sí. Preparamos la instalación para que pase la verificación.' }],
      en: [{ q: 'Do I need an inspection certificate for my gas system?', a: 'For commercial kitchens, restaurants and hotels, usually yes. We build the system to pass inspection.' }],
    },
    image: 'restaurante-afrodite-hotel-desire-pearl',
    icon: 'flame',
    projects: ['palladium-kantena', 'temptation-cancun-439'],
  },
  {
    id: 'incendio',
    slug: { es: 'proteccion-contra-incendio', en: 'fire-protection-systems' },
    name: { es: 'Protección contra incendio', en: 'Fire protection' },
    short: { es: 'Detección de humo, alarmas y redes de hidrantes y rociadores.', en: 'Smoke detection, alarms, standpipes and sprinklers.' },
    h1: { es: 'Sistemas de detección y protección contra incendio en Cancún', en: 'Fire detection and protection systems in Cancun' },
    metaTitle: { es: 'Sistemas contra incendio en Cancún | Greco', en: 'Fire Protection Systems in Cancun | Greco' },
    metaDescription: {
      es: 'Detección de humo, alarmas y sistemas contra incendio con hidrantes y rociadores para hoteles, restaurantes y edificios en Cancún, Riviera Maya y Los Cabos.',
      en: 'Smoke detection, fire alarms, standpipes and sprinkler systems for hotels, restaurants and buildings in Cancun, the Riviera Maya and Los Cabos.',
    },
    intro: {
      es: ['Un hotel necesita su sistema contra incendio para operar y para cumplir con Protección Civil y con su aseguradora. Instalamos la detección y la extinción y las coordinamos con la hidráulica y la eléctrica.'],
      en: ['A hotel needs its fire protection system to operate and to satisfy Civil Protection and its insurer. We install detection and suppression and coordinate them with plumbing and electrical.'],
    },
    includesTitle: { es: 'Qué incluye', en: 'What we deliver' },
    includes: {
      es: ['Detección de humo y alarmas.', 'Red de hidrantes y gabinetes.', 'Rociadores automáticos.', 'Equipo de bombeo contra incendio.', 'Coordinación con Protección Civil.'],
      en: ['Smoke detection and alarms.', 'Fire hydrant and hose cabinet networks.', 'Automatic sprinklers.', 'Fire pump packages.', 'Coordination with Civil Protection.'],
    },
    standards: { es: ['NOM-002-STPS (prevención y protección contra incendios)', 'Reglamentos de Protección Civil'], en: ['NOM-002-STPS (fire prevention and protection)', 'Civil Protection regulations'] },
    faqs: {
      es: [{ q: '¿Pueden adecuar el sistema de un hotel existente?', a: 'Sí. En la interconexión del Hotel Fairmont con las Villas Fairmont Heritage Place ampliamos la red contra incendio y el equipo hidroneumático.' }],
      en: [{ q: 'Can you upgrade an existing hotel system?', a: 'Yes. When connecting Hotel Fairmont to the Fairmont Heritage Place Villas we extended the fire network and booster system.' }],
    },
    image: 'plano-instalaciones-hidrosanitarias-hotel',
    icon: 'shield',
    projects: ['fairmont-interconexion', 'restaurante-tabbo', 'spa-secret-sanctuary'],
  },
  {
    id: 'automatizacion',
    slug: { es: 'automatizacion-y-sistemas-especiales', en: 'automation-low-voltage' },
    name: { es: 'Automatización y sistemas especiales', en: 'Automation and low voltage systems' },
    short: { es: 'Control de iluminación, audio, CCTV, accesos y cortinas.', en: 'Lighting control, audio, CCTV, access control and shades.' },
    h1: { es: 'Automatización residencial y sistemas especiales en Cancún', en: 'Home automation and low voltage systems in Cancun' },
    metaTitle: { es: 'Automatización residencial en Cancún | Greco', en: 'Home Automation in Cancun | Greco' },
    metaDescription: {
      es: 'Automatización con Leviton HAI, control de iluminación, audio distribuido, CCTV, control de accesos y cortinas eléctricas en Cancún y Riviera Maya.',
      en: 'Leviton HAI automation, lighting control, distributed audio, CCTV, access control and motorized shades in Cancun and the Riviera Maya.',
    },
    intro: {
      es: ['Automatizamos departamentos, penthouses y residencias de lujo con el sistema HAI de Leviton: iluminación, aire acondicionado, audio, cámaras, accesos y cortinas desde un mismo control.'],
      en: ['We automate apartments, penthouses and luxury homes with the Leviton HAI system: lighting, air conditioning, audio, cameras, access and shades from one control.'],
    },
    includesTitle: { es: 'Qué incluye', en: 'What we deliver' },
    includes: {
      es: ['Automatización con Leviton HAI.', 'Control de iluminación y escenas.', 'Audio distribuido.', 'Circuito cerrado de TV (CCTV) y control de accesos.', 'Control de aire acondicionado y cortinas eléctricas.', 'Cableado estructurado de voz y datos.'],
      en: ['Leviton HAI automation.', 'Lighting control and scenes.', 'Distributed audio.', 'CCTV and access control.', 'Air conditioning and motorized shade control.', 'Structured voice and data cabling.'],
    },
    faqs: {
      es: [{ q: '¿Se puede automatizar un departamento ya terminado?', a: 'Sí. En los Edificios Las Olas y en el penthouse de Edificios Lahia en Acapulco lo hicimos como parte de una remodelación.' }],
      en: [{ q: 'Can a finished apartment be automated?', a: 'Yes. At Las Olas in Cancun and a Lahia penthouse in Acapulco we did it as part of a renovation.' }],
    },
    image: 'residencial-las-olas-zona-hotelera-cancun',
    icon: 'chip',
    projects: ['las-olas', 'penthouse-lahia', 'isla-dorada'],
  },
  {
    id: 'proyectos-mep',
    slug: { es: 'proyectos-y-presupuestos-mep', en: 'mep-design-estimating' },
    name: { es: 'Ingeniería, presupuestos y residencia de obra', en: 'MEP design, estimating and site management' },
    short: { es: 'Proyecto ejecutivo en Revit MEP, presupuestos, programas y supervisión.', en: 'Revit MEP construction documents, estimates, schedules and supervision.' },
    h1: { es: 'Proyectos de ingeniería MEP, presupuestos y residencia de obra', en: 'MEP engineering, estimating and site management' },
    metaTitle: { es: 'Proyectos MEP y presupuestos en Cancún | Greco', en: 'MEP Design & Estimating in Cancun | Greco' },
    metaDescription: {
      es: 'Proyecto ejecutivo de instalaciones eléctricas, hidráulicas, sanitarias y gas en Revit MEP, presupuestos, programas de obra y residencia en Cancún y Riviera Maya.',
      en: 'Electrical, plumbing, drainage and gas construction documents in Revit MEP, cost estimates, schedules and site management in Cancun and the Riviera Maya.',
    },
    intro: {
      es: ['Antes de la obra está la ingeniería. Elaboramos proyectos ejecutivos MEP, presupuestos por partidas y programas de obra, y llevamos la residencia para que lo construido corresponda a lo proyectado.', 'En el Hotel Fairmont Mayakoba hicimos el proyecto eléctrico, los presupuestos eléctrico, hidráulico y sanitario, y la residencia de obra del edificio principal.'],
      en: ['Engineering comes before construction. We produce MEP construction documents, itemized estimates and schedules, and manage the site so what gets built matches the design.', 'At Fairmont Mayakoba we produced the electrical design, the electrical, plumbing and drainage estimates, and site management for the main building.'],
    },
    includesTitle: { es: 'Qué incluye', en: 'What we deliver' },
    includes: {
      es: ['Proyecto ejecutivo eléctrico, hidráulico, sanitario, pluvial, gas y contra incendio.', 'Modelado en Revit MEP y planos en AutoCAD MEP.', 'Memorias de cálculo, cuadros de carga y diagramas unifilares.', 'Presupuestos y catálogos de conceptos.', 'Programas de obra.', 'Residencia y control de obra.'],
      en: ['Electrical, plumbing, drainage, storm, gas and fire construction documents.', 'Revit MEP modeling and AutoCAD MEP drawings.', 'Calculations, load schedules and single-line diagrams.', 'Cost estimates and bills of quantities.', 'Construction schedules.', 'Site management and quality control.'],
    },
    faqs: {
      es: [{ q: '¿Trabajan en BIM?', a: 'Sí, modelamos en Revit MEP, lo que permite detectar interferencias con estructura y arquitectura antes de construir.' }],
      en: [{ q: 'Do you work in BIM?', a: 'Yes, we model in Revit MEP, which lets us catch clashes with structure and architecture before construction.' }],
    },
    image: 'planos-ingenieria-mep',
    icon: 'blueprint',
    projects: ['fairmont-mayakoba', 'spa-secret-sanctuary', 'hyatt-ziva-rose-hall', 'restaurante-porfirios'],
  },
];

export const topServices = services.filter((s) => !s.parent);
export const childServices = (id: string) => services.filter((s) => s.parent === id);
export const getService = (id: string) => services.find((s) => s.id === id)!;
