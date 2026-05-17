// resume-data.ts — fuente única de verdad para /resume.
// Acá viven el stack, experiencia, certificaciones, idiomas, publicaciones.
// Los strings de UI (títulos, eyebrows) viven en i18n/ui.ts.

// =============================================================
// TYPES
// =============================================================

export type Tier = 'elite' | 'strong' | 'solid' | 'working';

export interface Skill {
  name: string;
  years: number;
  /** Año en que empezó comercialmente (si aplica). Renderiza nota chica abajo. */
  commercialSince?: number;
  /** Nota libre opcional, sustituye la línea "since YYYY". Para casos como PHP "legacy". */
  note?: string;
  /** Para badges con texto custom; si no, se autogenera desde el name. */
  badgeText?: string;
  /** Tipo de glyph: 'badge' (texto en cuadrito) o 'icon' (svg). */
  glyph: 'badge' | 'icon';
  /** Si glyph='icon', acá va el path SVG (sin el wrapper). */
  iconPath?: string;
}

export interface SkillGroup {
  title: string;
  skills: Skill[];
}

export interface JobEntry {
  company: string;
  role: string;
  /** "2020 — Present" o "2010 — 2018" */
  period: string;
  /** Ciudad/país */
  location: string;
  /** Bullets (en inglés y español) */
  bullets_en: string[];
  bullets_es: string[];
  /** Tags chicos al pie (stack relevante de ese período) */
  stack: string[];
}

export interface CertEntry {
  year: string;            // "2025-11" o "1992-1994"
  title_en: string;
  title_es: string;
  issuer: string;
  location?: string;       // Caracas, BA, etc.
  url?: string;            // si tiene certificado verificable online (Credly, etc.)
  image?: string;          // si hay un escaneo del certificado físico (path a /img/resume/)
}

export type PubPlatform = 'steam' | 'googleplay' | 'fab' | 'web';

export interface Publication {
  title: string;
  type_en: string;
  type_es: string;
  description_en: string;
  description_es: string;
  url: string;
  year: string;
  platform: PubPlatform;
  /** Imagen del producto. Para Steam: banner horizontal. Para apps: icon cuadrado. */
  image?: string;
  /** Stack técnico para mostrar como tags. */
  stack?: string[];
  /** Si es la pieza estrella, ocupa 2 columnas. Solo una a la vez. */
  featured?: boolean;
}

// =============================================================
// STACK — barras de XP
// Reglas de tier (asignación de color):
//   elite   → 15+ años (rojo óxido fuerte)
//   strong  → 7-14 años (óxido suave)
//   solid   → 3-6 años (marrón cálido)
//   working → 1-2 años (gris cálido)
// =============================================================

// Función helper para asignar tier
function tier(years: number): Tier {
  if (years >= 15) return 'elite';
  if (years >= 7)  return 'strong';
  if (years >= 3)  return 'solid';
  return 'working';
}

// Cálculo del max para proporciones de barra
// Top de la escala: C# .NET (12 años comerciales). Todo lo más largo que eso
// (como los 30 años de Visual Studio) lo contamos en otro lado, como dato
// narrativo fuera de las barras.
const MAX_YEARS = 12;

export function computeBarPercent(years: number): number {
  return Math.round((years / MAX_YEARS) * 100);
}

export function computeTier(years: number): Tier {
  return tier(years);
}

// Iconos SVG path data (solo el path, el wrapper viene del componente)
const ICONS = {
  unreal:   'M.026 2v18.81L13.93 22V2.5L4.135 4.453.026 2zm6.61 5.83L4.96 7.78v8.45l1.677-.05v-2.43l1.13-.07c1.97-.075 2.838-.93 2.838-2.795 0-1.93-.768-2.737-2.808-2.81-.34-.011-.802-.018-1.16-.022V7.83zm.066 1.448h.41c.917 0 1.275.34 1.275 1.205 0 .87-.36 1.265-1.265 1.265-.36 0-.79.011-.79.011V9.28zM23.974 6.146l-2.62 2.27 2.62 2.282V12.7l-3.43-2.92 1.84-1.601-1.84-1.602V5.1l3.43 1.046zm-7.842 1.398L14.71 8.785l1.42 1.247v.998l-1.875-1.704V8.34l1.876-1.703v.907z',
  unity:    'M12 0L5.5 3.5v17L12 24l6.5-3.5v-17L12 0zm0 1.5l5 2.7v.6L12 7.5 7 4.8v-.6l5-2.7zM6 5.7L11 8.4v5.4l-5 2.7V5.7zm12 0v10.8l-5-2.7V8.4l5-2.7zm-7 9l5 2.7-5 2.7-5-2.7 5-2.7z',
  java:     'M8.851 18.56s-.917.534.65.714c1.902.218 2.874.187 4.969-.211 0 0 .552.346 1.321.646-4.699 2.013-10.633-.118-6.94-1.149M8.276 15.933s-1.028.761.539.924c2.032.209 3.636.227 6.413-.308 0 0 .384.389.987.602-5.679 1.661-12.007.13-7.939-1.218M13.116 11.475c1.158 1.333-.304 2.533-.304 2.533s2.939-1.518 1.589-3.418c-1.261-1.772-2.228-2.652 3.007-5.688 0-.001-8.216 2.051-4.292 6.573M19.33 20.504s.679.559-.747.991c-2.712.822-11.288 1.069-13.669.033-.856-.373.75-.89 1.254-.998.527-.114.828-.093.828-.093-.953-.671-6.156 1.317-2.643 1.887 9.58 1.553 17.462-.7 14.977-1.82M9.292 13.21s-4.362 1.036-1.544 1.412c1.189.159 3.561.123 5.77-.062 1.806-.152 3.618-.477 3.618-.477s-.637.272-1.098.587c-4.429 1.165-12.986.623-10.522-.568 2.082-1.006 3.776-.892 3.776-.892M17.116 17.584c4.503-2.34 2.421-4.589.967-4.285-.355.074-.515.138-.515.138s.132-.207.385-.297c2.875-1.011 5.086 2.981-.928 4.562 0-.001.07-.062.091-.118M14.401 0s2.494 2.494-2.365 6.33c-3.896 3.077-.888 4.832-.001 6.836-2.274-2.053-3.943-3.858-2.824-5.539 1.644-2.469 6.197-3.665 5.19-7.627M9.734 23.924c4.322.277 10.959-.153 11.116-2.198 0 0-.302.775-3.572 1.391-3.688.694-8.239.613-10.937.168 0-.001.553.457 3.393.639',
  kotlin:   'M24 24H0V0h24L12 12z',
  rabbitmq: 'M23.035 9.601h-7.677a.956.956 0 0 1-.962-.962V.962a.956.956 0 0 0-.962-.956H10.56a.956.956 0 0 0-.962.956v7.677a.956.956 0 0 1-.962.962H5.762a.956.956 0 0 1-.962-.962V.962A.956.956 0 0 0 3.838.006H.962A.956.956 0 0 0 0 .962v22.076a.956.956 0 0 0 .962.962h22.073a.956.956 0 0 0 .965-.962V10.564a.956.956 0 0 0-.965-.963zm-4.241 8.157a1.71 1.71 0 0 1-1.706 1.708h-1.708a1.71 1.71 0 0 1-1.708-1.708V14.99a1.71 1.71 0 0 1 1.708-1.708h1.708a1.71 1.71 0 0 1 1.708 1.708z',
  docker:   'M13.983 11.078h2.119a.186.186 0 0 0 .186-.185V9.006a.186.186 0 0 0-.186-.186h-2.119a.185.185 0 0 0-.185.185v1.888c0 .102.083.185.185.185m-2.954-5.43h2.118a.186.186 0 0 0 .186-.186V3.574a.186.186 0 0 0-.186-.185h-2.118a.185.185 0 0 0-.185.185v1.888c0 .102.082.185.185.185m0 2.716h2.118a.187.187 0 0 0 .186-.186V6.29a.186.186 0 0 0-.186-.185h-2.118a.185.185 0 0 0-.185.185v1.887c0 .102.082.185.185.186m-2.93 0h2.12a.186.186 0 0 0 .184-.186V6.29a.185.185 0 0 0-.185-.185H8.1a.185.185 0 0 0-.185.185v1.887c0 .102.083.185.185.186m-2.964 0h2.119a.186.186 0 0 0 .185-.186V6.29a.185.185 0 0 0-.185-.185H5.136a.186.186 0 0 0-.186.185v1.887c0 .102.084.185.186.186m5.893 2.715h2.118a.186.186 0 0 0 .186-.185V9.006a.186.186 0 0 0-.186-.186h-2.118a.185.185 0 0 0-.185.185v1.888c0 .102.082.185.185.185m-2.93 0h2.12a.185.185 0 0 0 .184-.185V9.006a.185.185 0 0 0-.184-.186h-2.12a.185.185 0 0 0-.184.185v1.888c0 .102.083.185.185.185m-2.964 0h2.119a.185.185 0 0 0 .185-.185V9.006a.185.185 0 0 0-.184-.186h-2.12a.186.186 0 0 0-.186.186v1.887c0 .102.084.185.186.185m-2.92 0h2.12a.185.185 0 0 0 .184-.185V9.006a.185.185 0 0 0-.184-.186h-2.12a.185.185 0 0 0-.184.185v1.888c0 .102.082.185.185.185M23.763 9.89c-.065-.051-.672-.51-1.954-.51-.338.001-.676.03-1.01.087-.248-1.7-1.653-2.53-1.716-2.566l-.344-.199-.226.327c-.284.438-.49.922-.612 1.43-.23.97-.09 1.882.403 2.661-.595.332-1.55.413-1.744.42H.751a.751.751 0 0 0-.75.748 11.376 11.376 0 0 0 .692 4.062c.545 1.428 1.355 2.48 2.41 3.124 1.18.723 3.1 1.137 5.275 1.137.983.003 1.963-.086 2.93-.266a12.248 12.248 0 0 0 3.823-1.389c.98-.567 1.86-1.288 2.61-2.136 1.252-1.418 1.998-2.997 2.553-4.4h.221c1.372 0 2.215-.549 2.68-1.009.309-.293.55-.65.707-1.046l.098-.288z',
};

export const stack: SkillGroup[] = [
  {
    title: 'Languages',
    skills: [
      { name: 'C# .NET',        years: 12, commercialSince: 2014, glyph: 'badge', badgeText: 'C#' },
      { name: 'VB.NET',         years: 9,  glyph: 'badge', badgeText: 'VB',  note: 'E&L + Montagne' },
      { name: 'PHP',            years: 7,  glyph: 'badge', badgeText: 'PHP', note: '2002—2009 · legacy' },
      { name: 'Java',           years: 3,  glyph: 'icon',  iconPath: ICONS.java, note: 'Android' },
      { name: 'C++',            years: 2,  glyph: 'badge', badgeText: 'C++', note: 'Unreal plugins' },
      { name: 'Kotlin',         years: 1,  glyph: 'icon',  iconPath: ICONS.kotlin, note: 'Sugar Control' },
    ],
  },
  {
    title: 'Frameworks',
    skills: [
      { name: 'NHibernate',     years: 5,  glyph: 'badge', badgeText: 'NH'  },
      { name: 'ASP.NET / Core', years: 5,  glyph: 'badge', badgeText: 'ASP' },
      { name: 'Entity Framework', years: 2, glyph: 'badge', badgeText: 'EF' },
      { name: 'Blazor Server',  years: 1,  glyph: 'badge', badgeText: 'BLZ', note: 'UmbralAstral' },
    ],
  },
  {
    title: 'Databases',
    skills: [
      { name: 'MySQL',          years: 7,  glyph: 'badge', badgeText: 'MY',  note: 'PHP era' },
      { name: 'MS SQL Server',  years: 6,  glyph: 'badge', badgeText: 'SQL' },
      { name: 'SQLite / Room',  years: 4,  glyph: 'badge', badgeText: 'LIT' },
    ],
  },
  {
    title: 'Game Engines',
    skills: [
      { name: 'Unreal Engine',  years: 10, commercialSince: 2016, glyph: 'icon', iconPath: ICONS.unreal, note: 'UDK + UE4 + UE5' },
      { name: 'Blueprint',      years: 10, commercialSince: 2016, glyph: 'badge', badgeText: 'BP' },
      { name: 'Unity 3D',       years: 5,  glyph: 'icon', iconPath: ICONS.unity },
    ],
  },
  {
    title: 'Tools',
    skills: [
      { name: 'RabbitMQ',       years: 6,  glyph: 'icon',  iconPath: ICONS.rabbitmq, note: 'with MassTransit' },
      { name: 'Git',            years: 6,  glyph: 'badge', badgeText: 'GIT' },
      { name: 'Docker',         years: 2,  glyph: 'icon',  iconPath: ICONS.docker },
      { name: 'Portainer',      years: 2,  glyph: 'badge', badgeText: 'PTR', note: 'Docker management' },
    ],
  },
  {
    title: 'Methodologies',
    skills: [
      { name: 'Microservices',  years: 6,  glyph: 'badge', badgeText: 'µSV' },
      { name: 'Scrum / SAFe',   years: 6,  glyph: 'badge', badgeText: 'SAF' },
    ],
  },
];

// =============================================================
// LEGACY STACK — "Where it started"
// =============================================================

export const legacyStack: { name: string; era: string }[] = [
  { name: 'GW-BASIC',        era: '80s' },
  { name: 'Turbo Pascal 6',  era: 'early 90s' },
  { name: 'Clipper',         era: 'mid 90s' },
  { name: 'FoxPro',          era: 'mid 90s' },
  { name: 'Visual Basic 3.0', era: 'late 90s' },
];

// =============================================================
// EXPERIENCE
// =============================================================

export const experience: JobEntry[] = [
  {
    company: 'Kapsch TrafficCom Argentina',
    role: 'Senior Backend Developer',
    period: '2020 — Present',
    location: 'Buenos Aires, AR',
    bullets_en: [
      'Backend microservices and REST APIs on the company enterprise platform: .NET, NHibernate, MS SQL Server, MassTransit/RabbitMQ.',
      'API gateway integrations, OAuth flows, OWIN middleware, and distributed sagas for compensable transactions.',
      'Performance tuning of legacy stored procedures and concurrent consumer pipelines under high load.',
      'Mentoring junior developers and code review across multiple cross-functional teams.',
    ],
    bullets_es: [
      'Microservicios backend y APIs REST sobre plataforma enterprise: .NET, NHibernate, MS SQL Server, MassTransit/RabbitMQ.',
      'Integraciones por API gateway, flujos OAuth, middleware OWIN, y sagas distribuidas para transacciones compensables.',
      'Tuning de performance sobre stored procedures legacy y pipelines de consumers concurrentes bajo carga alta.',
      'Mentoría a desarrolladores junior y code review en equipos cross-funcionales.',
    ],
    stack: ['.NET', 'C#', 'NHibernate', 'Entity Framework', 'MS SQL', 'MassTransit', 'RabbitMQ', 'Elastic Search', 'Jasper Reports', 'REST APIs', 'Microservices'],
  },
  {
    company: 'Montagne Outdoors S.A.',
    role: 'Software Developer',
    period: '2019',
    location: 'Buenos Aires, AR',
    bullets_en: [
      'Enterprise desktop applications for inventory and sales management using VB.NET and DevExpress.',
      'Integration with MS SQL Server through stored procedures and reporting via XtraReport.',
      'Bulk data importers from Excel for textile inventory across multiple stores.',
    ],
    bullets_es: [
      'Aplicaciones desktop enterprise para gestión de inventario y ventas con VB.NET y DevExpress.',
      'Integración con MS SQL Server por stored procedures y reportes con XtraReport.',
      'Importadores masivos desde Excel para inventario textil multi-sucursal.',
    ],
    stack: ['VB.NET', 'DevExpress', 'MS SQL', 'XtraReport'],
  },
  {
    company: 'Quad Games · Fiverr · Independent',
    role: 'Game Developer',
    period: '2010 — 2018',
    location: 'Caracas, VE',
    bullets_en: [
      'Game development in Unity 3D and UDK / Unreal Engine 4 — gameplay systems, AI, level design.',
      'Freelance work via Fiverr: gameplay programming, plugin development, technical art.',
      'Multiple indie projects in collaboration with international teams.',
    ],
    bullets_es: [
      'Desarrollo de videojuegos en Unity 3D y UDK / Unreal Engine 4 — sistemas de gameplay, IA, diseño de niveles.',
      'Trabajo freelance vía Fiverr: programación de gameplay, desarrollo de plugins, arte técnico.',
      'Múltiples proyectos indie en colaboración con equipos internacionales.',
    ],
    stack: ['Unity 3D', 'UDK', 'UE4', 'C++', 'Blueprint', 'C#'],
  },
  {
    company: 'E & L Hosting Solutions',
    role: 'Software Developer',
    period: '2002 — 2009',
    location: 'Caracas, VE',
    bullets_en: [
      'Web applications and REST APIs in PHP and MySQL for hosting clients.',
      'Migration of legacy systems from VB.NET to early C# (.NET 2.0) starting 2006.',
      'Custom CMS, billing systems, and admin panels for shared hosting infrastructure.',
    ],
    bullets_es: [
      'Aplicaciones web y APIs REST en PHP y MySQL para clientes de hosting.',
      'Migración de sistemas legacy de VB.NET a C# temprano (.NET 2.0) desde 2006.',
      'CMS custom, sistemas de billing y paneles de administración para infraestructura de hosting compartido.',
    ],
    stack: ['PHP', 'MySQL', 'VB.NET', 'C# (.NET 2.0)'],
  },
];

// =============================================================
// EDUCATION + CERTIFICATIONS
// Mostradas en orden cronológico inverso (más reciente primero)
// =============================================================

export const certifications: CertEntry[] = [
  {
    year: '2025',
    title_en: 'Certified SAFe 6 Scrum Master',
    title_es: 'Certified SAFe 6 Scrum Master',
    issuer: 'Scaled Agile, Inc.',
    location: 'Buenos Aires',
    url: 'https://www.credly.com/badges/e73c3e70-8865-4152-9d19-859054d6f02e/email',
  },
  {
    year: '2023',
    title_en: 'Programming Design Patterns for Unity: Write Better Code',
    title_es: 'Patrones de Diseño en Unity: Escribir Mejor Código',
    issuer: 'Udemy',
    location: 'Online',
    // Cuando tengas el certificado escaneado: descomentá la siguiente línea
    // y subí la imagen a /public/img/resume/cert-2023-udemy.jpg
    image: 'cert-2023-udemy-unity-patterns.jpg',
  },
  {
    year: '2002',
    title_en: '3D Modeling using 3D Studio Max',
    title_es: 'Modelado 3D con 3D Studio Max',
    issuer: 'Arts Institute',
    location: 'Caracas, VE',
    image: 'cert-2002-3dmax-arts.jpg',
  },
  {
    year: '1996',
    title_en: 'Advanced Computer Networking Technology',
    title_es: 'Tecnología avanzada para redes de computación',
    issuer: 'PC Technology C.A.',
    location: 'Caracas, VE',
    // image: 'cert-1996-redes.jpg',
  },
  {
    year: '1995',
    title_en: 'Computer Hardware Maintenance and Assembly',
    title_es: 'Mantenimiento y ensamblaje de computadoras',
    issuer: 'InforSoft C.A.',
    location: 'Caracas, VE',
    // image: 'cert-1995-hardware.jpg',
  },
  {
    year: '1992 — 1994',
    title_en: 'T.S.U. in Computing (Higher Education Diploma)',
    title_es: 'T.S.U. en Computación',
    issuer: 'Instituto Universitario Nueva Esparta',
    location: 'Caracas, VE',
    image: 'cert-1994-tsu.jpg',
  },
];

// =============================================================
// LANGUAGES
// =============================================================

export const languages = [
  { code: 'es', label_en: 'Spanish', label_es: 'Español', level_en: 'Native',                  level_es: 'Nativo'                       },
  { code: 'en', label_en: 'English', label_es: 'Inglés',  level_en: 'Intermediate (B1/B2)',    level_es: 'Intermedio (B1/B2)'           },
  { code: 'it', label_en: 'Italian', label_es: 'Italiano', level_en: 'Heritage / Conversational', level_es: 'De origen / Conversacional' },
];

// =============================================================
// PUBLICATIONS
// =============================================================

export const publications: Publication[] = [
  {
    title: 'Dynamic Map Loader',
    type_en: 'Unreal Engine 5 Plugin · Marketplace',
    type_es: 'Plugin para Unreal Engine 5 · Marketplace',
    description_en: 'A C++ plugin for Unreal Engine 5 that loads complete game levels from plain-text manifests. Multiplayer-ready, with editor preview and replication. Published on Fab.',
    description_es: 'Plugin C++ para Unreal Engine 5 que carga niveles completos desde archivos de texto. Listo para multiplayer, con preview en editor y replicación. Publicado en Fab.',
    url: 'https://www.fab.com/listings/dc273239-6ba0-41b5-a05c-0fb931eafaba',
    year: '2024',
    platform: 'fab',
    image: 'dynamic-map-loader/cover.jpg',
    stack: ['Unreal 5.5', 'C++', 'Replication', 'Editor Tooling'],
    featured: true,
  },
  {
    title: 'Deadly Escape',
    type_en: 'Survival Horror Game · Steam',
    type_es: 'Juego Survival Horror · Steam',
    description_en: 'A pixel-art survival horror game inspired by the genre classics of the 90s. Atmospheric, mechanical, made with care.',
    description_es: 'Un survival horror en pixel art, inspirado en los clásicos del género de los 90. Atmosférico, mecánico, hecho con cuidado.',
    url: 'https://store.steampowered.com/app/649450/Deadly_Escape/',
    year: '2018',
    platform: 'steam',
    image: 'deadly-escape/cover.jpg',
    stack: ['Unity', 'C#', 'Windows'],
  },
  {
    title: 'Control Peso',
    type_en: 'Health Tracking App · Google Play',
    type_es: 'App de Salud · Google Play',
    description_en: 'A modern Android app for tracking body weight over time. Built with Kotlin, Room, Hilt and Material 3 — full clean-architecture rewrite.',
    description_es: 'App Android moderna para llevar registro del peso corporal en el tiempo. Construida con Kotlin, Room, Hilt y Material 3 — reescritura completa con clean architecture.',
    url: 'https://play.google.com/store/apps/details?id=com.vincenzoravo.controlpesokt',
    year: '2025',
    platform: 'googleplay',
    image: 'control-peso/cover.jpg',
    stack: ['Kotlin', 'Room', 'Hilt', 'Material 3'],
  },
  {
    title: 'Presion Control',
    type_en: 'Health Tracking App · Google Play',
    type_es: 'App de Salud · Google Play',
    description_en: 'Take control of your blood pressure. Forget notebooks and pencils — log, access and share your readings from your phone, anywhere.',
    description_es: 'Llevá el control de tu presión arterial. Olvidate de cuadernos y lápices — registrá, accedé y compartí tus mediciones desde el teléfono, en cualquier lugar.',
    url: 'https://play.google.com/store/apps/details?id=com.vincenzoravo.presioncontrol',
    year: '2022',
    platform: 'googleplay',
    image: 'presion-control/cover.jpg',
    stack: ['Java', 'Android Studio', 'SQLite'],
  },
  {
    title: 'Sugar Control',
    type_en: 'Health Tracking App · Google Play',
    type_es: 'App de Salud · Google Play',
    description_en: 'Track your blood glucose levels with ease. Notes, exports and history — everything in your phone, ready to share with your doctor.',
    description_es: 'Llevá el control de tu glicemia con facilidad. Notas, exportes e historial — todo en tu teléfono, listo para compartir con tu médico.',
    url: 'https://play.google.com/store/apps/details?id=com.vincenzoravo.sugarcontrol',
    year: '2021',
    platform: 'googleplay',
    image: 'sugar-control/cover.jpg',
    stack: ['Java', 'Android Studio', 'SQLite'],
  },
];
