export type SocialNetwork = 'facebook' | 'instagram' | 'linkedin';

export interface NavItem {
  path: string;
  label: string;
}

export interface SocialLink {
  id: SocialNetwork;
  label: string;
  href: string;
}

export const COMPANY = {
  name: 'Coodesoft',
  phoneLabel: '(249) 4288778',
  phoneHref: 'tel:+542494288778',
};

export const NAV_ITEMS: readonly NavItem[] = [
  { path: '/', label: 'Inicio' },
  { path: '/conocenos', label: 'Conocenos' },
  { path: '/servicios', label: 'Servicios' },
  { path: '/productos', label: 'Productos' },
  { path: '/contactanos', label: 'Contactanos' },
];

// TODO: reemplazar por las URLs reales
export const REPOS_LINK = { label: 'Repositorios', href: 'https://github.com/' };

export const SOCIAL_LINKS: readonly SocialLink[] = [
  { id: 'facebook', label: 'Facebook', href: 'https://www.facebook.com/' },
  { id: 'instagram', label: 'Instagram', href: 'https://www.instagram.com/' },
  { id: 'linkedin', label: 'LinkedIn', href: 'https://www.linkedin.com/' },
];

export const HERO = {
  kicker: 'Coodesoft · Cooperativa de Trabajo',
  title: 'Desarrollamos software para tu crecimiento.',
  text: 'Ofrecemos soluciones informáticas empresariales que mejoran la organización interna, automatizan tareas y facilitan la toma de decisiones con datos en tiempo real. Creamos herramientas que se adaptan a la operatoria de cada empresa y las ayudan a crecer de forma ordenada.',
};

// TODO: apuntar el botón a la página o sección real
export const ABOUT = {
  title: 'Desarrollo a medida con compromiso real',
  subtitle: 'Tecnología para impulsar proyectos reales',
  text: 'Somos una cooperativa de desarrollo de software especializada en crear soluciones digitales a medida. Nos mueve la colaboración, la calidad técnica y el compromiso con cada proyecto que acompañamos.',
  cta: { label: 'Conocenos', href: '/conocenos' },
  stats: [
    { id: 'sectores', value: '+5 sectores', description: 'Sectores productivos con proyectos.' },
    { id: 'paises', value: '+3 países', description: 'Países a los que exportamos software.' },
    { id: 'anios', value: '+10 años', description: 'Brindando soluciones informáticas.' },
    { id: 'empresas', value: '+30 empresas', description: 'Confiaron en nuestro trabajo.' },
  ],
};

export const FREE_SOFTWARE = {
  kicker: 'Desarrollamos Software Libre',
  title: '¿Cuáles son sus ventajas?',
  intro: 'El Software Libre, a diferencia del Privativo, es transparente; podemos estudiarlo, modificarlo y adaptarlo en base a nuestras necesidades, sin tener que pagar costosas licencias.',
  advantages: [
    {
      id: 'dinero',
      title: 'Ahorrá dinero',
      text: 'Eliminá costos de licencias recurrentes. El software libre libera tu presupuesto, permitiéndote invertir más en el crecimiento y la innovación de tu negocio.',
    },
    {
      id: 'tiempo',
      title: 'Ganá tiempo',
      text: 'Optimizá tus procesos y ganá agilidad. El software libre reduce las complejidades, permitiendo a tu equipo enfocarse en la productividad.',
    },
    {
      id: 'independencia',
      title: 'Sumá Independencia',
      text: 'Tu empresa tiene la libertad de adaptar y evolucionar. Soberanía tecnológica garantizada, evitá dependencias de proveedores propietarios.',
    },
  ],
};

// Las imágenes van en public/images/
export const BANNER = {
  team: {
    image: '/images/team.webp',
    kicker: 'Procesos ágiles y colaborativos',
    title: 'Creamos soluciones informáticas.',
    text: 'Contamos con diferentes propuestas que se adaptan a tus necesidades y presupuesto.',
    cta: { label: 'Ver más', href: '/servicios' },
  },
  services: {
    image: '/images/code.webp',
    title: 'Nuestros servicios',
    items: ['Desarrollo a medida', 'Software como servicio', 'Páginas web', 'Hosting', 'Sistema ERP'],
  },
};

export const NETWORK = {
  intro: 'Contamos con presencia en tres ciudades clave para acompañarte de cerca.',
  title: 'Red de trabajo distribuida',
  cta: { label: 'Contactanos', href: '/contactanos' },
  cities: [
    { id: 'tandil', name: 'Tandil', region: 'Buenos Aires, Argentina', image: '/images/tandil.webp' },
    { id: 'olavarria', name: 'Olavarria', region: 'Buenos Aires, Argentina', image: '/images/olavarria.webp' },
    { id: 'mar-del-plata', name: 'Mar del Plata', region: 'Buenos Aires, Argentina', image: '/images/mar-del-plata.webp' },
  ],
};

export const FOOTER = {
  work: { title: 'Trabajá con nosotros', email: 'contacto@coodesoft.com.ar' },
  location: { title: 'Encontranos en Tandil', address: 'Gral. Rodriguez 1215, Tandil, Buenos Aires, Argentina.' },
  credit: 'Desarrollado por Coodesoft',
};

// TODO: reemplazar por los textos reales de cada página
export const PAGES = {
  home: { title: 'Coodesoft · Cooperativa de Trabajo' },
  about: {
    title: 'Conocenos',
    text: 'Somos una cooperativa de trabajo que desarrolla software a medida con compromiso real.',
  },
  services: {
    title: 'Servicios',
    text: 'Soluciones informáticas pensadas para la operatoria de cada empresa.',
  },
  products: {
    title: 'Productos',
    text: 'Herramientas propias para que tu empresa crezca de forma ordenada.',
  },
  contact: {
    title: 'Contactanos',
    text: 'Escribinos o llamanos y te ayudamos a encontrar la mejor solución.',
  },
  notFound: {
    title: 'Página no encontrada',
    text: 'La dirección que buscás no existe o fue movida.',
  },
};

export type IconName = 'book' | 'link' | 'group' | 'target' | 'eye';

// TODO: reemplazar los textos por los originales (en la captura se leían muy chicos).
// Las imágenes van en public/images/ (ver rutas).
export const ABOUT_PAGE = {
  heroTitle: 'Quiénes somos',
  heroImage: '/images/about-hero.webp',
  intro: {
    kicker: 'Somos una',
    title: 'Cooperativa de Desarrollo de Software Libre.',
    paragraphs: [
      'Nacimos como un grupo de amigos y colegas que compartía la pasión por la tecnología y la convicción de que el trabajo colaborativo podía generar un impacto real. Con el tiempo, descubrimos que el modelo cooperativo era el camino para organizarnos de manera justa, democrática y sostenible.',
      'Comenzamos desarrollando proyectos locales y, gracias a la confianza de quienes nos eligieron, fuimos creciendo hasta conformar un equipo de nueve personas con presencia en Tandil, Mar del Plata y Olavarría.',
      'Hoy llevamos más de 10 años creando soluciones de software libre y a medida, acompañando a organizaciones, empresas y cooperativas de distintos sectores, con el mismo compromiso con el que empezamos.',
    ],
    cta: { label: 'Nuestros servicios', href: '/servicios' },
    values: [
      {
        id: 'innovacion',
        icon: 'book',
        title: 'Innovación abierta',
        text: 'El Software Libre es cooperativo y colaborativo: su desarrollo es innovación abierta y comunitaria.',
      },
      {
        id: 'lazos',
        icon: 'link',
        title: 'Lazos Fuertes',
        text: 'Creemos fundamental generar lazos de confianza, basados en la comunicación constante, el respeto y el entendimiento.',
      },
      {
        id: 'democracia',
        icon: 'group',
        title: 'Organización Democrática',
        text: 'Nos organizamos de forma igualitaria y democrática.',
      },
    ] satisfies ReadonlyArray<{ id: string; icon: IconName; title: string; text: string }>,
  },
  missionVision: {
    image: '/images/mission-bg.webp',
    items: [
      {
        id: 'mision',
        icon: 'target',
        title: 'Misión',
        text: 'Desarrollar soluciones de software libre y a medida que impulsen proyectos reales, combinando calidad técnica con un modelo de organización democrática y colaborativa, para generar confianza, transparencia y valor para nuestros clientes y nuestra comunidad.',
      },
      {
        id: 'vision',
        icon: 'eye',
        title: 'Visión',
        text: 'Ser una cooperativa referente en tecnología, reconocida por su innovación abierta, su compromiso social y su capacidad para demostrar que otra forma de producir software es posible.',
      },
    ] satisfies ReadonlyArray<{ id: string; icon: IconName; title: string; text: string }>,
  },
  team: {
    kicker: 'Detrás de cada proyecto',
    title: 'Nuestro equipo',
    members: [
      { id: 'leonardo-navarro', name: 'Leonardo Navarro', role: 'Desarrollo Fullstack' },
      { id: 'malena-domizi', name: 'Malena Domizi', role: 'Contabilidad y comunicaciones' },
      { id: 'nicolas-langiano', name: 'Nicolas Langiano', role: 'Desarrollo Fullstack' },
      { id: 'matias-suarez', name: 'Matias Suarez', role: 'Administración y comunicaciones' },
      { id: 'rosario-jarque', name: 'Rosario Jarque', role: 'Desarrollo Fullstack' },
      { id: 'juan-barthes', name: 'Juan Barthes', role: 'Desarrollo Fullstack' },
      {
        id: 'marcos-cordoba',
        name: 'Marcos Cordoba',
        role: 'Desarrollo Fullstack',
        // Foto que aparece al pasar el mouse (opcional, cualquier integrante puede tener una)
        hoverPhoto: '/images/team/marcos-cordoba-hover.webp',
        // Coody se ríe cuando el mouse pasa por esta persona (el resto lo impresiona)
        reaction: 'laugh' as const,
      },
      { id: 'ines-bilbao', name: 'Ines Bilbao', role: 'Desarrollo Fullstack' },
      { id: 'gonzalo-benini', name: 'Gonzalo Benini', role: 'Desarrollo Fullstack' },
    ].map((member) => ({ ...member, photo: `/images/team/${member.id}.webp` })),
  },
  clients: {
    kicker: 'Trabajamos juntos',
    title: 'Nuestros clientes',
    items: [
      { id: 'vial-agro', name: 'Vial Agro' },
      { id: 'econtrol', name: 'Econtrol' },
      { id: 'psa', name: 'PSA' },
      { id: 'polcecal', name: 'Polcecal' },
      { id: 'languyu', name: 'Languyú' },
      { id: 'periferia', name: 'Periferia' },
      { id: 'la-grappa', name: 'La Grappa Contenidos' },
      { id: 'signalise', name: 'Signalise' },
      { id: 'polysan', name: 'Polysan S.A.' },
    ].map((client) => ({ ...client, logo: `/images/clients/${client.id}.webp` })),
  },
};

// TODO: completar con las demás tecnologías (en la captura se ven más puntos de paginación)
// Imágenes en public/images/services/ y public/images/technologies/
export const SERVICES_PAGE = {
  heroTitle: 'Servicios',
  offer: {
    kicker: '¿Qué ofrecemos?',
    title: 'Diferentes alternativas',
    items: [
      {
        id: 'desarrollo-a-medida',
        title: 'Desarrollo a medida',
        text: 'Implementación y personalización de sistemas de gestión empresarial.',
      },
      {
        id: 'sistema-erp',
        title: 'Sistema ERP',
        text: 'Software personalizado para satisfacer tus necesidades específicas.',
      },
      {
        id: 'aplicaciones-web',
        title: 'Aplicaciones y Páginas Web',
        text: 'Desarrollo de sitios web atractivos y funcionales.',
      },
      {
        id: 'software-como-servicio',
        title: 'Software como servicio',
        text: 'Ofrecemos soluciones listas para usar, pensadas para cubrir necesidades específicas en distintos sectores.',
        cta: { label: 'Nuestros productos', href: '/productos' },
      },
      {
        id: 'hosting',
        title: 'Hosting',
        text: 'Brindamos servicio de hosting confiable, seguro y gestionado por nuestro equipo.',
      },
    ].map((item) => ({ ...item, image: `/images/services/${item.id}.webp` })),
  },
  technologies: {
    kicker: 'La base de nuestro trabajo',
    title: 'Tecnologías',
    items: [
      { id: 'cordova', name: 'Apache Cordova' },
      { id: 'php', name: 'PHP' },
      { id: 'wordpress', name: 'WordPress' },
      { id: 'angular', name: 'Angular' },
      { id: 'django', name: 'Django' },
      { id: 'odoo', name: 'Odoo' },
      { id: 'capacitor', name: 'Capacitor' },
      { id: 'javascript', name: 'JavaScript' },
      { id: 'python', name: 'Python' },
      { id: 'ionic', name: 'Ionic' },
      { id: 'typescript', name: 'TypeScript' },
    ].map((tech) => ({ ...tech, logo: `/images/technologies/${tech.id}.webp` })),
  },
};

// TODO: revisar los textos (se leyeron de una captura). Imágenes en public/images/products/
export const PRODUCTS_PAGE = {
  heroTitle: 'Productos',
  showcase: {
    kicker: 'Nuestro Software como servicio',
    title: 'Productos',
    items: [
      {
        id: 'mara-erp',
        name: 'Mara ERP',
        paragraphs: [
          'Dejá atrás la dispersión de herramientas y planillas, con nuestro ERP integrá y gestioná en una sola plataforma las áreas clave de una organización: ventas, finanzas, recursos humanos, proyectos, inventario y más.',
          'Nuestro ERP te ayuda a simplificar la gestión, reducir costos y tomar decisiones más rápidas con información en tiempo real.',
        ],
      },
      {
        id: 'mara-booking',
        name: 'Mara Booking',
        paragraphs: [
          'Permite a profesionales organizar sus agendas, recibir reservas online, enviar recordatorios y optimizar su tiempo. Convertí la gestión de tus turnos en una experiencia ágil y profesional. Nuestra turnera online te ayuda a organizar tu trabajo y brindar un mejor servicio.',
        ],
      },
      {
        id: 'mara-training',
        name: 'Mara Training',
        paragraphs: [
          'Organizá entrenamientos y eventos de forma rápida y sencilla, mejorando la experiencia de usuario. Podés planificar rutinas personalizadas, coordinar actividades grupales y gestionar un calendario sin complicaciones. Con una sola herramienta optimizás tu tiempo, simplificás la gestión y potenciás la motivación de cada entrenamiento.',
        ],
      },
    ].map((product) => ({ ...product, image: `/images/products/${product.id}.webp` })),
  },
  technologies: {
    kicker: 'La base de nuestro trabajo',
    title: 'Tecnologías usadas',
    items: SERVICES_PAGE.technologies.items,
  },
};

export const CONTACT_PAGE = {
  heroTitle: 'Contactanos',
  kicker: '¿Cómo comunicarte?',
  title: 'Detalle de contacto',
  office: 'Oficina en Tandil',
  // Dirección que se busca en el mapa de Google
  mapQuery: 'Gral. Rodriguez 1215, Tandil, Buenos Aires, Argentina',
  mapTitle: 'Mapa con la ubicación de la oficina en Tandil',
  cta: { label: 'Contactanos', href: `mailto:${FOOTER.work.email}` },
};

export const BOOKING = {
  kicker: 'Agendá una reunión',
  title: 'Reservá tu turno',
  intro: 'Elegí un día y un horario, y te confirmamos la reunión por WhatsApp.',
  // TODO: poné el número de WhatsApp de Coodesoft (formato internacional, sin "+" ni espacios).
  // Para celulares de Argentina: 54 + 9 + código de área + número. Ej: 5492494123456
  whatsappNumber: '5492494288778',
  weekdays: [1, 2, 3, 4, 5], // días en los que se atiende (0 = domingo ... 6 = sábado)
  slots: ['09:00', '10:00', '11:00', '14:00', '15:00', '16:00'],
  minDaysAhead: 1, // con cuántos días de anticipación como mínimo
  maxDaysAhead: 60, // hasta cuántos días hacia adelante se puede reservar
};