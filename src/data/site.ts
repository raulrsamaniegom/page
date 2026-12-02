// Contenido del sitio. Todo proyecto, premio y dato de contacto aquí es real
// y procede del sitio original de Raúl Samaniego (auditoría de la Fase 0).

export const YEAR = 2027;

export const CONTACT = {
  email: 'contacto@estudiosamaniego.com.mx',
  phoneDisplay: '55 6609 7740',
  phoneIntl: '525566097740',
  studio: 'Valle de México',
};

export const wa = (text: string) => `https://wa.me/${CONTACT.phoneIntl}?text=${encodeURIComponent(text)}`;
export const WA_QUOTE = wa('Hola, Raúl. Vi tu sitio y quiero cotizar un proyecto.');
export const WA_TAB = wa('Hola, Raúl. Me gustaría recibir tu tabulador base. Te escribo de parte de: ');
export const mailto = (subject: string) => `mailto:${CONTACT.email}?subject=${encodeURIComponent(subject)}`;

export const BRANDS = ['Kellogg’s', 'Nestlé', 'Mars', 'Grupo Pinsa', 'UNAM'];

export const LAMINAS = [
  { id: 'portada', name: 'Portada' },
  { id: 'obra', name: 'Ocho escalas' },
  { id: 'metodo', name: 'Método' },
  { id: 'premios', name: 'a! Diseño' },
  { id: 'sistema', name: 'Sistema' },
  { id: 'contacto', name: 'El pedestal' },
] as const;

export type Img = { key: string; alt: string };
export type Video = { file: string; poster: string; caption: string; w: number; h: number };
export type Trazo = { title: string; sub: string; plano: string; render: string; obra: string };

export type Block =
  | { kind: 'secuencia'; title: string; lead: string; items: Img[] }
  | { kind: 'galeria'; title: string; lead?: string; items: Img[] }
  | { kind: 'trazo'; title: string; lead: string; items: Trazo[] }
  | { kind: 'videos'; title: string; lead: string; items: Video[] };

export type Service = {
  n: string;
  slug: string;
  name: string;
  short: string;
  titular: string;
  desc: string;
  count: string;
  cover: string;
  coverAlt: string;
  blocks: Block[];
};

const S = (cat: string, stem: string) => `svc/${cat}/${stem}`;

export const SERVICES: Service[] = [
  {
    n: '01',
    slug: 'eventos-recintos',
    name: 'Arquitectura de Eventos & Recintos',
    short: 'Recintos completos resueltos como una sola narrativa espacial.',
    titular: 'Un recinto completo, resuelto como una sola obra.',
    desc: 'Accesos, escenografía, iluminación, zonas de convivencia y escenario se proyectan como un solo sistema en 3D. La marca aprueba el evento antes del montaje y el proveedor lo construye sin improvisar.',
    count: '8 vistas',
    cover: S('evento-complejo', 'skandia-vista-07'),
    coverAlt: 'Escenario principal del evento Electric Night de Skandia',
    blocks: [
      {
        kind: 'secuencia',
        title: 'Electric Night · Skandia · Foro Total Play',
        lead: 'Recorrido del evento, de la llegada al show.',
        items: [
          { key: S('evento-complejo', 'skandia-vista-01'), alt: 'Túnel de acceso' },
          { key: S('evento-complejo', 'skandia-vista-05'), alt: 'Portal de bienvenida' },
          { key: S('evento-complejo', 'skandia-vista-06'), alt: 'Alfombra y muro de prensa' },
          { key: S('evento-complejo', 'skandia-vista-02'), alt: 'Pasarela iluminada' },
          { key: S('evento-complejo', 'skandia-vista-03'), alt: 'Salón de exhibición' },
          { key: S('evento-complejo', 'skandia-vista-04'), alt: 'Vista cenital del salón' },
          { key: S('evento-complejo', 'skandia-vista-07'), alt: 'Escenario principal' },
          { key: S('evento-complejo', 'skandia-vista-10'), alt: 'El show desde el balcón' },
        ],
      },
    ],
  },
  {
    n: '02',
    slug: 'escenografia-experiencias',
    name: 'Escenografía & Experiencias de Marca',
    short: 'Escenario, registro, catering y photo booths bajo una sola identidad.',
    titular: 'Cada pieza del evento, diseñada como parte de un sistema.',
    desc: 'Escenario, registro, catering, photo booths y uniformes comparten un mismo lenguaje. Cada elemento se diseña por separado para cotizarse, fabricarse y reutilizarse sin que el conjunto pierda coherencia.',
    count: '8 piezas',
    cover: S('evento-estandar', 'lyncott-mesa-sana'),
    coverAlt: 'Montaje general del evento Mesa Sana de Lyncott',
    blocks: [
      {
        kind: 'secuencia',
        title: 'Mesa Sana · Lyncott',
        lead: 'Primero el conjunto; después cada elemento, listo para cotizar y fabricar.',
        items: [
          { key: S('evento-estandar', 'lyncott-mesa-sana'), alt: 'Montaje general' },
          { key: S('evento-estandar', 'escanario-lyncott-mesa-sana'), alt: 'Escenario' },
          { key: S('evento-estandar', 'registro-lyncott-mesa-sana'), alt: 'Registro' },
          { key: S('evento-estandar', 'mesa-de-comida-lyncott-mesa-sana'), alt: 'Mesa de comida' },
          { key: S('evento-estandar', 'carrito-lyncott-mesa-sana'), alt: 'Carrito de bebidas' },
          { key: S('evento-estandar', 'photo-booth-glam-cam-lyncott-mesa-sana'), alt: 'Photo booth Glam Cam' },
          { key: S('evento-estandar', 'photo-booth-aereo-lyncott-mesa-sana'), alt: 'Photo booth aéreo' },
          { key: S('evento-estandar', 'uniformes'), alt: 'Uniformes del staff' },
        ],
      },
    ],
  },
  {
    n: '03',
    slug: 'stands-pabellones',
    name: 'Stands & Pabellones de Exposición',
    short: 'Del plano acotado al montaje en piso de exposición.',
    titular: 'Stands que se leen a tres metros y se construyen al milímetro.',
    desc: 'Vistas generales, render fotorrealista y planos constructivos para que el taller fabrique exactamente lo que la marca aprobó, del plano acotado al montaje en el piso de exposición.',
    count: '4 proyectos',
    cover: S('stands', 'render-stand-mestres'),
    coverAlt: 'Render del stand Mestres',
    blocks: [
      {
        kind: 'trazo',
        title: 'Del trazo a la obra',
        lead: 'El mismo proyecto en sus tres etapas: el plano que recibe el taller, el render que aprueba el cliente y la pieza terminada.',
        items: [
          { title: 'Stand Flanax 660', sub: 'Flanax', plano: S('stands', 'plano-stand-fanax'), render: S('stands', 'render-stand-flanax'), obra: S('stands', 'foto-stand-flanax') },
          { title: 'Stand Mestres', sub: 'Mestres, vino de casa', plano: S('stands', 'plano-stand-mestres'), render: S('stands', 'render-stand-mestres'), obra: S('stands', 'foto-stand-mestres') },
        ],
      },
      {
        kind: 'galeria',
        title: 'Más proyectos',
        items: [
          { key: S('stands', 'stand-dr-simi-r2'), alt: 'Stand Dr. Simi' },
          { key: S('stands', 'x-gear-maratones-v2-dia'), alt: 'Stand X-Gear para maratones' },
        ],
      },
    ],
  },
  {
    n: '04',
    slug: 'instalaciones-btl',
    name: 'Instalaciones & Activaciones BTL',
    short: 'Túneles, portales y estaciones que invitan a participar.',
    titular: 'Instalaciones que detienen el paso y se quedan en el teléfono del público.',
    desc: 'Espacios de marca para centros comerciales, tiendas y exteriores: túneles, portales, estaciones de degustación y casas temáticas pensadas para recorrerse, fotografiarse y compartirse.',
    count: '8 proyectos',
    cover: S('activacion-btl', 'tunel-adidas'),
    coverAlt: 'Túnel Adidas Splits',
    blocks: [
      {
        kind: 'galeria',
        title: 'Proyectos',
        items: [
          { key: S('activacion-btl', 'tunel-adidas'), alt: 'Túnel Adidas Splits' },
          { key: S('activacion-btl', 'portal-kinder'), alt: 'Portal Kinder Sorpresa' },
          { key: S('activacion-btl', 'villa-navidena-lysol'), alt: 'Estancia navideña Lysol' },
          { key: S('activacion-btl', 'villa-lysol'), alt: 'Villa Lysol' },
          { key: S('activacion-btl', 'estacion-nespresso'), alt: 'Estación Nespresso' },
          { key: S('activacion-btl', 'consultant-interacting-at-beauty-a805db2c-2k'), alt: 'Módulo de asesoría de belleza' },
          { key: S('activacion-btl', 'cabecera-smeg'), alt: 'Cabecera Smeg' },
          { key: S('activacion-btl', 'gondola-smeg'), alt: 'Góndola Smeg' },
        ],
      },
    ],
  },
  {
    n: '05',
    slug: 'retail-pop',
    name: 'Retail & Sistemas P.O.P.',
    short: 'Cabeceras, islas y exhibidores que ganan el anaquel.',
    titular: 'Exhibidores que venden en silencio.',
    desc: 'Cabeceras, islas, exhibidores de piso y unidades móviles diseñados para el punto de venta: producto visible, capacidad real, armado sencillo y la marca a la altura de la mirada.',
    count: '8 proyectos',
    cover: S('pop', 'isla-vida-r2'),
    coverAlt: 'Isla Vida',
    blocks: [
      {
        kind: 'galeria',
        title: 'Proyectos',
        items: [
          { key: S('pop', 'isla-vida-r2'), alt: 'Isla Vida' },
          { key: S('pop', 'cabecera-aje-hey-pop-soda'), alt: 'Cabecera Hey Pop Soda, AJE' },
          { key: S('pop', 'cabecera-ion-x'), alt: 'Cabecera Volt Ion X, AJE' },
          { key: S('pop', 'cabeceras-heinz'), alt: 'Cabecera Heinz' },
          { key: S('pop', 'exhibidor-4-pallets'), alt: 'Exhibidor de cuatro tarimas, Taster’s Choice' },
          { key: S('pop', 'pdv-mini-nescafe'), alt: 'Carrito punto de venta Nescafé' },
          { key: S('pop', 'triciclo-blak'), alt: 'Triciclo Blak' },
          { key: S('pop', 'ciel-ecofriendly-v-a-ambientado'), alt: 'Dispensador Ciel EcoFriendly' },
        ],
      },
    ],
  },
  {
    n: '06',
    slug: 'mobiliario',
    name: 'Mobiliario Comercial a Medida',
    short: 'Piezas a medida, con planos listos para el taller.',
    titular: 'Lo que se aprueba en pantalla es lo que llega al sitio.',
    desc: 'Mobiliario a medida de la idea al taller: modelado 3D, render fotorrealista y planos con cotas y vistas generales para fabricar sin interpretaciones.',
    count: '3 proyectos',
    cover: S('muebles', 'render-mesa-biomorfica-rustica'),
    coverAlt: 'Render de la Mesa Biomórfica Rústica',
    blocks: [
      {
        kind: 'trazo',
        title: 'Del trazo a la obra',
        lead: 'El mismo proyecto en sus tres etapas: el plano que recibe el taller, el render que aprueba el cliente y la pieza terminada.',
        items: [
          { title: 'Mesa Biomórfica Rústica', sub: 'Cubierta de cristal sobre base de madera', plano: S('muebles', 'plano-mesa-biomorfica-rustica'), render: S('muebles', 'render-mesa-biomorfica-rustica'), obra: S('muebles', 'foto-mesa-biomorfica-y-silla-bucket-03') },
          { title: 'Silla Bucket', sub: 'Estructura de madera con asiento tapizado', plano: S('muebles', 'plano-silla-bucket'), render: S('muebles', 'render-silla'), obra: S('muebles', 'foto-mesa-biomorfica-y-silla-bucket-02') },
        ],
      },
      {
        kind: 'galeria',
        title: 'En su lugar',
        items: [{ key: S('muebles', 'foto-mesa-biomorfica-y-silla-bucket-01'), alt: 'Mesa y sillas, ya en su lugar' }],
      },
    ],
  },
  {
    n: '07',
    slug: 'audiovisual-cgi',
    name: 'Dirección Audiovisual, CGI & Motion',
    short: 'Video corporativo, CGI y motion para pantallas y lanzamientos.',
    titular: 'Imagen en movimiento que llega antes que el producto.',
    desc: 'Videos corporativos y de lanzamiento, animación de marca, cortinillas, contenido para las pantallas del punto de venta y prototipos de interfaz. Para presentar una idea, lanzar un producto o darle vida al anaquel.',
    count: '10 piezas',
    cover: 'svc/video-ia/cabecera-aje-volt-close-up-pantalla-poster',
    coverAlt: 'Contenido para la pantalla de una cabecera Volt',
    blocks: [
      {
        kind: 'videos',
        title: 'Piezas',
        lead: 'Cada pieza se reproduce en silencio; activa el sonido cuando quieras escucharla.',
        items: [
          { file: 'cortinilla-actinver-intro', poster: 'cortinilla-actinver-intro-poster', caption: 'Cortinilla de entrada, Actinver', w: 1280, h: 720 },
          { file: 'dra-evita-alfabetizacion-planificacion-familiar', poster: 'dra-evita-alfabetizacion-planificacion-familiar-poster', caption: 'Alfabetización y planificación familiar, Dra. Evita', w: 720, h: 1280 },
          { file: 'glacial-boveda-de-frescura', poster: 'glacial-boveda-de-frescura-poster', caption: 'La Bóveda de Frescura, Glacial', w: 720, h: 1280 },
          { file: 'barradas-avenida-chapultepec-148', poster: 'barradas-avenida-chapultepec-148-poster', caption: 'Sucursal Avenida Chapultepec 148, Barradas Equipos para Comercios', w: 720, h: 1280 },
          { file: 'timeout-arma-tu-pedido', poster: 'timeout-arma-tu-pedido-poster', caption: 'Pedidos en línea, TimeOut! Bake & Boost', w: 720, h: 1280 },
          { file: 'animacion-hey-pop-soda', poster: 'animacion-hey-pop-soda-poster', caption: 'Animación de lanzamiento, Hey Pop Soda', w: 1280, h: 730 },
          { file: 'cabecera-aje-volt-close-up-pantalla', poster: 'cabecera-aje-volt-close-up-pantalla-poster', caption: 'Contenido para la pantalla de una cabecera Volt', w: 1280, h: 720 },
          { file: 'energy-drink-can-with-roots', poster: 'energy-drink-can-with-roots-poster', caption: 'Video vertical para redes, Volt', w: 720, h: 1280 },
          { file: 'digital-interface-heinz-ai-cookbook', poster: 'digital-interface-heinz-ai-cookbook-poster', caption: 'Prototipo de interfaz, Heinz AI Cookbook', w: 1280, h: 720 },
          { file: 'digital-interface-visualization', poster: 'digital-interface-visualization-poster', caption: 'Heinz AI Cookbook en el celular', w: 720, h: 1280 },
        ],
      },
    ],
  },
  {
    n: '08',
    slug: 'visualizacion-compositing',
    name: 'Visualización Arquitectónica & Compositing',
    short: 'La propuesta, integrada en el sitio real antes de fabricarla.',
    titular: 'La activación en su lugar real, antes de fabricarla.',
    desc: 'Fotomontajes de precisión que integran la propuesta en el centro comercial, la calle o la tienda donde va a vivir. Sirven para vender la idea y decidir con imágenes, no con suposiciones.',
    count: '8 proyectos',
    cover: S('retoque-ia', 'louis-vuitton-07'),
    coverAlt: 'Louis Vuitton, pabellón en centro comercial',
    blocks: [
      {
        kind: 'galeria',
        title: 'Proyectos',
        items: [
          { key: S('retoque-ia', 'mary-kay-04'), alt: 'Mary Kay, activación en calle' },
          { key: S('retoque-ia', 'louis-vuitton-07'), alt: 'Louis Vuitton, pabellón en centro comercial' },
          { key: S('retoque-ia', 'loreal'), alt: 'L’Oréal Paris' },
          { key: S('retoque-ia', 'h-m-01'), alt: 'H&M, acceso de tienda' },
          { key: S('retoque-ia', 'eternal-secret-08'), alt: 'Eternal Secret, San Valentín' },
          { key: S('retoque-ia', 'mary-kay-01'), alt: 'Mary Kay, barra de maquillaje' },
          { key: S('retoque-ia', 'mary-kay-02'), alt: 'Mary Kay, stand en centro comercial' },
          { key: S('retoque-ia', 'nyx-02'), alt: 'NYX, activación en calle' },
        ],
      },
    ],
  },
];

export const serviceHref = (s: Service) => `servicio-${s.slug}.html`;

export type Award = {
  year: number;
  title: string;
  subtitle?: string;
  client: string;
  text: string;
  honors?: string[];
  featured?: boolean;
};

export const AWARDS: Award[] = [
  {
    year: 2020,
    title: 'Invasor Gravitacional',
    client: 'Pringles, para Kellogg’s',
    text: 'Exhibidor modular de dispensado por gravedad con cuerpo de tubo de acrílico, para que el producto se vea completo. Se instala como side kick, en los postes del anaquel o rodeando columnas de cualquier forma y tamaño: basta sumar módulos, suspendidos desde arriba con cables de acero.',
  },
  {
    year: 2021,
    title: 'S.A.R.A.',
    subtitle: 'Sistema Auxiliar de Respiración Asistida',
    client: 'UNAM',
    text: 'Carcasa patentada para el equipo de respiración asistida que la UNAM desarrolló ante la emergencia por COVID-19. Diseño industrial al servicio de un dispositivo médico, ampliamente reconocido en la industria.',
    honors: ['Primer lugar · Premio a! Diseño', 'Mención honorífica · Diseña MX', 'Finalista · Desafío Latinoamericano, Chile'],
    featured: true,
  },
  {
    year: 2022,
    title: 'Roadshow Dolce Gusto',
    client: 'Nescafé Dolce Gusto, para Nestlé',
    text: 'Isla itinerante pensada para detener el paso e invitar a la degustación, con un entorno sobrio que subraya el carácter premium de la marca. Integra zonas protagónicas para las máquinas, el portafolio completo de cápsulas, almacenamiento oculto para consumibles y un área de trabajo ergonómica para el demostrador.',
  },
  {
    year: 2023,
    title: 'Exhibidor Gravitacional',
    client: 'Atún Dolores, para Grupo Pinsa',
    text: 'Diez latas al alcance de la mano en el anaquel de otra categoría, junto al pan o la mayonesa, justo donde nace la compra por impulso. Tubo central de acrílico cristal y alambre electropintado, fijado con una prensa posterior. Con solo cambiar el color del alambre y el branding, la misma pieza sirve a Dolores, El Dorado o Mazatún.',
  },
  {
    year: 2024,
    title: 'Fábrica de M&M’s',
    client: 'M&M’s, para Mars',
    text: 'Una isla 360 que convierte el punto de venta en la fábrica de chocolate donde nacen los M&M’s, en la línea de la tienda de Las Vegas. Techo con fuerte presencia de marca, botones luminosos, stoppers y los personajes de siempre como anfitriones.',
  },
];

export const AWARD_CREDIT = 'Diseño: Raúl Samaniego y Juan Pablo Dorador, Beyondit Group';
