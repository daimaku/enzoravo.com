// work-data.ts — los proyectos del portfolio.
// Cada proyecto vive en su tier (featured / notable / earlier) y tiene
// un slug que sirve de URL: /work/[slug]
//
// IMÁGENES: van a vivir en public/img/work/[slug]/cover.jpg + screen-NN.jpg
// Si una imagen no existe, el componente muestra fallback con gradient.

export type ProjectTier = 'featured' | 'in_progress' | 'notable' | 'earlier';
export type ProjectStatus = 'published' | 'available' | 'archived' | 'prototype' | 'in_progress';
export type ProjectCategory = 'unreal' | 'unity' | 'android' | 'web' | 'other';

export interface ProjectLink {
  label_en: string;
  label_es: string;
  url: string;
  /** Tipo de plataforma — define el ícono mostrado */
  kind: 'steam' | 'fab' | 'googleplay' | 'github' | 'youtube' | 'web' | 'documentation' | 'download';
}

/**
 * Badge externo: widget de prueba social / tracking (ej: ModDB popularity,
 * IndieDB rating, GameJolt views). Se renderiza como imagen clickeable
 * desde un servicio externo, en una sección "Stats / Recognition" del aside.
 *
 * IMPORTANTE: cada badge hace una request al servidor externo cada vez que
 * alguien visita la página. Privacy y performance: minimizar el uso.
 */
export interface ProjectBadge {
  label_en: string;
  label_es: string;
  /** URL del sitio destino al hacer click en la imagen */
  url: string;
  /** URL absoluta de la imagen del badge */
  image_url: string;
  /** Dimensiones opcionales — recomendado para evitar layout shift al cargar */
  image_width?: number;
  image_height?: number;
}

export interface Project {
  slug: string;                    // URL slug — usado para /work/[slug]
  title: string;
  /** Subtítulo corto (proyecto-line). Aparece debajo del título en la card y en el hero del detalle */
  type_en: string;
  type_es: string;
  /** Descripción corta para la card. 1-2 oraciones editorial */
  summary_en: string;
  summary_es: string;
  /** Descripción larga para la página detalle. Múltiples párrafos en cada idioma */
  description_en: string[];
  description_es: string[];
  /** Stack técnico — tags para mostrar */
  stack: string[];
  /** Imágenes adicionales (sin contar cover). Solo el nombre, sin path */
  screenshots: string[];
    /** Links externos del proyecto */
    links: ProjectLink[];
  /**
   * Badges externos (widgets de prueba social, tracking, popularidad).
   * Renderizados en sección separada del aside.
   * Si está undefined o vacío, la sección no se muestra.
   */
  badges?: ProjectBadge[];
  /**
   * URL de YouTube del video del proyecto.
   * Acepta cualquiera de estos formatos:
   *   - https://www.youtube.com/watch?v=XXXXXXXXXXX
   *   - https://youtu.be/XXXXXXXXXXX
   *   - https://www.youtube.com/embed/XXXXXXXXXXX
   * Si está undefined o vacío, la sección de video no se renderiza.
   */
  video_url?: string
  tier: ProjectTier;
  status: ProjectStatus;
  category: ProjectCategory;
  /** Año principal del proyecto */
  year: string;
}

export const projects: Project[] = [
  // ===========================================================
  // FEATURED (top 4) — proyectos publicados o más completos
  // ===========================================================
  {
    slug: 'dynamic-map-loader',
    title: 'Dynamic Map Loader',
    type_en: 'Unreal Engine 5 Plugin · Marketplace',
    type_es: 'Plugin para Unreal Engine 5 · Marketplace',
    summary_en: 'A C++ plugin for Unreal Engine 5 that loads complete game levels from plain-text manifests. Multiplayer-ready, editor preview, replication included.',
    summary_es: 'Plugin C++ para Unreal Engine 5 que carga niveles completos desde archivos de texto. Listo para multiplayer, preview en editor y replicación incluida.',
    description_en: [
      'Dynamic Map Loader is a C++ plugin for Unreal Engine 5 that allows level designers and developers to load complete game maps from plain-text files at runtime. The main blueprint class exposes toggles for each kind of object that can be instantiated dynamically — floors, walls, doors, lights, Niagara VFX, sounds, and NPC characters.',
      'A LoadInEditor flag lets you instantiate the entire level in the editor without running the game, which makes it possible to verify a map file before shipping. The plugin is multiplayer-ready: all replication is integrated directly into the C++ implementation.',
      'It ships with two bonuses: a health component you can drop on any object, and a progress bar widget for the loading phase. Published on Fab (the Unreal Engine marketplace).',
    ],
    description_es: [
      'Dynamic Map Loader es un plugin C++ para Unreal Engine 5 que permite a diseñadores de niveles y developers cargar mapas completos desde archivos de texto en runtime. La clase blueprint principal expone toggles por cada tipo de objeto que puede ser instanciado dinámicamente — pisos, paredes, puertas, luces, VFX de Niagara, sonidos y NPCs.',
      'Un flag LoadInEditor permite instanciar el nivel completo en el editor sin correr el juego, lo que hace posible verificar un archivo de mapa antes de shipear. El plugin está listo para multiplayer: toda la replicación está integrada directamente en la implementación C++.',
      'Incluye dos bonuses: un componente de health que se puede agregar a cualquier objeto, y un widget de progress bar para la fase de carga. Publicado en Fab (el marketplace de Unreal Engine).',
    ],
    stack: ['Unreal Engine 5.7', 'C++', 'Blueprint', 'Replication', 'Editor Tooling'],
    screenshots: ['screen-01.jpg', 'screen-02.jpg', 'screen-03.jpg', 'screen-04.jpg', 'screen-05.jpg', 'screen-06.jpg'],
    links: [
      { label_en: 'View on Fab', label_es: 'Ver en Fab', url: 'https://www.fab.com/listings/dc273239-6ba0-41b5-a05c-0fb931eafaba', kind: 'fab' },
    ],
    video_url: 'https://youtu.be/RVWTr7LV4xs',
    tier: 'featured',
    status: 'published',
    category: 'unreal',
    year: '2024',
  },
  {
    slug: 'deadly-escape',
    title: 'Deadly Escape',
    type_en: 'Survival Horror Game · Steam',
    type_es: 'Juego de Survival Horror · Steam',
    summary_en: 'A pixel-art survival horror game inspired by the genre classics of the 90s. Released on Steam in 2018.',
    summary_es: 'Un juego de survival horror en pixel art, inspirado en los clásicos del género de los 90. Publicado en Steam en 2018.',
    description_en: [
      'Deadly Escape is a survival horror game made with pixel-art graphics, inspired by the classics of the genre — limited resources, fixed inventory, the kind of game where every door is a question.',
      'Built in Unity with C#. Published on Steam in 2018 for Windows. The game leans into atmosphere over jump-scares: deliberate pacing, environmental storytelling, and a deliberately small map that rewards exploration.',
      'It was my first commercial Steam release. Most of the work went into pacing, level layout, and getting the AI to feel like a presence rather than a target.',
    ],
    description_es: [
      'Deadly Escape es un juego de survival horror en pixel art, inspirado en los clásicos del género — recursos limitados, inventario fijo, del tipo donde cada puerta es una pregunta.',
      'Hecho en Unity con C#. Publicado en Steam en 2018 para Windows. El juego se apoya más en la atmósfera que en sustos baratos: ritmo deliberado, storytelling ambiental, y un mapa intencionalmente pequeño que recompensa la exploración.',
      'Fue mi primer release comercial en Steam. La mayor parte del trabajo fue en pacing, layout de niveles, y conseguir que la IA se sintiera como una presencia más que como un objetivo.',
    ],
    stack: ['Unity', 'C#', 'Pixel Art', 'Windows'],
    screenshots: ['screen-01.jpg', 'screen-02.jpg', 'screen-03.jpg', 'screen-04.jpg', 'screen-05.jpg'],
    links: [
      { label_en: 'View on Steam', label_es: 'Ver en Steam', url: 'https://store.steampowered.com/app/649450/Deadly_Escape/', kind: 'steam' },
    ],
    video_url: 'https://youtu.be/zKhETqbMoRs',
    tier: 'featured',
    status: 'published',
    category: 'unity',
    year: '2018',
  },
  {
    slug: 'gold-rushers',
    title: 'Gold Rushers',
    type_en: 'Unity Game · Spiritual Successor to Lode Runner',
    type_es: 'Juego Unity · Sucesor Espiritual de Lode Runner',
    summary_en: 'A spiritual successor to the 1983 classic Lode Runner, built in Unity from the ground up. Currently in early architecture phase.',
    summary_es: 'Un sucesor espiritual del clásico Lode Runner de 1983, construido en Unity desde cero. Actualmente en fase de arquitectura inicial.',
    description_en: [
      'Gold Rushers is a personal project I started in April 2026 — a spiritual successor to the 1983 arcade classic Lode Runner. The premise is the same (grid-based puzzle platformer with diggable tiles and AI pursuers), but the goal is to build it on modern foundations: a clean codebase, a documented architecture, and a proper level system that can be extended without rewriting everything.',
      'The project is currently in early architecture phase: Unity URP setup, repository configured with LFS, tags and sorting layers defined, naming conventions documented, and the base grid system implemented. The gameplay loop is still ahead.',
      'I keep a public devblog with progress notes — readable as work in progress, not as marketing.',
    ],
    description_es: [
      'Gold Rushers es un proyecto personal que arranqué en abril de 2026 — un sucesor espiritual del clásico arcade Lode Runner de 1983. La premisa es la misma (puzzle platformer basado en grilla con tiles excavables y perseguidores con IA), pero el objetivo es construirlo sobre bases modernas: un codebase limpio, una arquitectura documentada, y un sistema de niveles que se pueda extender sin reescribir todo.',
      'El proyecto está en fase de arquitectura inicial: setup de Unity URP, repositorio configurado con LFS, tags y sorting layers definidos, convenciones de nombres documentadas, y el sistema base de grilla implementado. El loop de gameplay todavía está por delante.',
      'Mantengo un devblog público con notas de progreso — legible como work in progress, no como marketing.',
    ],
    stack: ['Unity 6', 'C#', 'URP', 'Grid Systems', '2.5D'],
    screenshots: ['screen-01.jpg', 'screen-02.jpg'],
    links: [
      { label_en: 'Read the devblog', label_es: 'Leer el devblog', url: 'https://www.gold-rushers.com/dev-blog/', kind: 'web' },
      { label_en: 'Go to the Web Site', label_es: 'Visita el Sitio Web', url: 'https://www.gold-rushers.com/', kind: 'web' },
    ],
    tier: 'in_progress',
    status: 'in_progress',
    category: 'unity',
    year: '2026',
  },
  {
    slug: 'crazy-cab-template',
    title: 'Crazy Cab Template',
    type_en: 'Unreal Engine Template · Driving',
    type_es: 'Plantilla para Unreal Engine · Conducción',
    summary_en: 'A driving-game template in Unreal Engine — drivable vehicle, time-based missions, simple traffic AI. Currently being refactored into a modular package for Fab.',
    summary_es: 'Plantilla de juego de conducción en Unreal Engine — vehículo manejable, misiones por tiempo, IA de tráfico simple. Actualmente en refactor a paquete modular para Fab.',
    description_en: [
      'Crazy Cab is a driving-game template built in Unreal Engine. It includes a controllable taxi vehicle with physics-based handling, a basic mission system where you pick up passengers and deliver them within a time limit, and rudimentary traffic AI for ambient city traffic.',
      'The original version was a proof-of-concept. The current work is a full refactor: separating the vehicle, mission, AI and HUD layers into independent modules so the template can be useful as a starting point for any driving-game project — not just this specific one.',
      'The end goal is a marketplace-ready release on Fab. A walkthrough of the original version is on my YouTube channel.',
    ],
    description_es: [
      'Crazy Cab es una plantilla de juego de conducción hecha en Unreal Engine. Incluye un taxi manejable con manejo basado en física, un sistema básico de misiones donde recogés pasajeros y los entregás antes de que termine el tiempo, e IA rudimentaria de tráfico para el tránsito ambiental.',
      'La versión original fue un proof-of-concept. El trabajo actual es un refactor completo: separar las capas de vehículo, misiones, IA y HUD en módulos independientes para que la plantilla pueda servir como punto de partida para cualquier proyecto de conducción — no solo este específico.',
      'El objetivo final es un release marketplace-ready en Fab. Un walkthrough de la versión original está en mi canal de YouTube.',
    ],
    stack: ['Unreal Engine', 'Blueprint', 'C++', 'Vehicle Physics', 'AI'],
    screenshots: ['screen-01.jpg', 'screen-02.jpg', 'screen-03.jpg', 'screen-04.jpg', 'screen-05.jpg', 'screen-06.jpg', 'screen-07.jpg', 'screen-08.jpg', 'screen-09.jpg', 'screen-10.jpg'],
    links: [
      { label_en: 'Watch on YouTube', label_es: 'Ver en YouTube', url: 'https://www.youtube.com/watch?v=q27-7uWOooQ', kind: 'youtube' },
    ],
    video_url: 'https://youtu.be/q27-7uWOooQ',
    tier: 'in_progress',
    status: 'in_progress',
    category: 'unreal',
    year: '2023',
  },
  {
    slug: 'control-peso',
    title: 'Control Peso',
    type_en: 'Health Tracking App · Google Play',
    type_es: 'App de Salud · Google Play',
    summary_en: 'A modern Android app for tracking body weight over time. Full clean-architecture rewrite in Kotlin, Room, Hilt and Material 3.',
    summary_es: 'App Android moderna para llevar registro del peso corporal en el tiempo. Reescritura completa con clean architecture en Kotlin, Room, Hilt y Material 3.',
    description_en: [
      'Control Peso is an Android application designed to keep a detailed, easy-to-use record of body weight over time. It supports notes per entry, charts of progress, and exports for sharing with health professionals.',
      'In 2025 the app went through a complete rewrite — from its original Java implementation to a modern Kotlin stack with clean architecture: Room for local persistence, Hilt for dependency injection, Material 3 for UI, and proper separation of presentation/domain/data layers.',
      'Available on Google Play.',
    ],
    description_es: [
      'Control Peso es una aplicación Android diseñada para llevar un registro detallado y fácil de usar del peso corporal en el tiempo. Soporta notas por entrada, gráficos de progreso, y exportes para compartir con profesionales de la salud.',
      'En 2025 la app pasó por una reescritura completa — de su implementación original en Java a un stack moderno en Kotlin con clean architecture: Room para persistencia local, Hilt para inyección de dependencias, Material 3 para UI, y separación adecuada de capas presentación/dominio/data.',
      'Disponible en Google Play.',
    ],
    stack: ['Kotlin', 'Room', 'Hilt', 'Material 3', 'MVVM'],
    screenshots: ['screen-01.jpg', 'screen-02.jpg'],
    links: [
      { label_en: 'View on Google Play', label_es: 'Ver en Google Play', url: 'https://play.google.com/store/apps/details?id=com.vincenzoravo.controlpesokt', kind: 'googleplay' },
      { label_en: 'Visit Web Site', label_es: 'Visita el Sitio Web', url: 'https://control-peso.com/', kind: 'web' },
    ],
    tier: 'featured',
    status: 'published',
    category: 'android',
    year: '2025',
  },

  // ===========================================================
  // NOTABLE — trabajo sólido, no de marketplace pero serio
  // ===========================================================
  {
    slug: 'presion-control',
    title: 'Presion Control',
    type_en: 'Health Tracking App · Google Play',
    type_es: 'App de Salud · Google Play',
    summary_en: 'Take control of your blood pressure. Log, access and share your readings from your phone.',
    summary_es: 'Llevá el control de tu presión arterial. Registrá, accedé y compartí tus mediciones desde el teléfono.',
    description_en: [
      'Presion Control is an Android application for tracking blood pressure readings over time. Forget notebooks and pencils — record, access and share your measurements directly from your phone, anywhere.',
      'Built in Java for Android. Published on Google Play in 2022. The third of three health-tracking apps I made for personal use that ended up being useful enough to release publicly.',
    ],
    description_es: [
      'Presion Control es una aplicación Android para llevar el registro de mediciones de presión arterial en el tiempo. Olvidate de cuadernos y lápices — registrá, accedé y compartí tus mediciones directamente desde el teléfono, en cualquier lugar.',
      'Hecha en Java para Android. Publicada en Google Play en 2022. La tercera de tres apps de tracking de salud que hice para uso personal y terminaron siendo lo suficientemente útiles como para publicar.',
    ],
    stack: ['Java', 'Android Studio', 'SQLite'],
    screenshots: ['screen-01.jpg', 'screen-02.jpg'],
    links: [
      { label_en: 'View on Google Play', label_es: 'Ver en Google Play', url: 'https://play.google.com/store/apps/details?id=com.vincenzoravo.presioncontrol', kind: 'googleplay' },
      { label_en: 'Visit the Web Site', label_es: 'Visita el Sitio Web', url: 'https://www.presioncontrol.com', kind: 'web' },
    ],
    tier: 'notable',
    status: 'published',
    category: 'android',
    year: '2022',
  },
  {
    slug: 'sugar-control',
    title: 'Sugar Control',
    type_en: 'Health Tracking App · Google Play',
    type_es: 'App de Salud · Google Play',
    summary_en: 'Track blood glucose levels with ease. Notes, exports, history — everything in your phone.',
    summary_es: 'Llevá el control de tu glicemia con facilidad. Notas, exportes e historial — todo en tu teléfono.',
    description_en: [
      'Sugar Control is an Android application for tracking blood glucose levels over time. It supports notes per entry, exporting data for sharing with your doctor, and a history view to look at trends.',
      'Originally built in Java as a personal project (I needed to track my own glucose) and later published on Google Play in 2021. Still maintained but no longer the primary version of the codebase.',
    ],
    description_es: [
      'Sugar Control es una aplicación Android para llevar el control de los niveles de glicemia en el tiempo. Soporta notas por entrada, exportar datos para compartir con tu médico, y una vista de historial para mirar tendencias.',
      'Originalmente hecha en Java como proyecto personal (necesitaba llevar mi propia glicemia) y después publicada en Google Play en 2021. Sigue mantenida pero ya no es la versión primaria del codebase.',
    ],
    stack: ['Java', 'Android Studio', 'SQLite'],
    screenshots: ['screen-01.jpg', 'screen-02.jpg'],
    links: [
      { label_en: 'View on Google Play', label_es: 'Ver en Google Play', url: 'https://play.google.com/store/apps/details?id=com.vincenzoravo.sugarcontrol', kind: 'googleplay' },
      { label_en: 'Visit the Web Site', label_es: 'Visita el Sitio Web', url: 'https://www.sugar-control.com', kind: 'web' },
    ],
    tier: 'notable',
    status: 'published',
    category: 'android',
    year: '2021',
  },
  {
    slug: 'inventa',
    title: 'Inventa',
    type_en: 'Inventory System · Desktop',
    type_es: 'Sistema de Inventario · Desktop',
    summary_en: 'A small inventory management system. One of the early desktop applications from my E&L Hosting years.',
    summary_es: 'Sistema chico de gestión de inventario. Una de las primeras aplicaciones desktop de mi etapa en E&L Hosting.',
    description_en: [
      'Inventa is a small inventory management system from my early desktop years — VB.NET with SQL Server backend, designed for a small business that needed to track stock, sales, and basic reporting.',
      'Archived; included here for the record.',
    ],
    description_es: [
      'Inventa es un pequeño sistema de gestión de inventario de mis primeros años en desktop — VB.NET con backend SQL Server, diseñado para un negocio chico que necesitaba llevar stock, ventas, y reportería básica.',
      'Archivado; incluido para el registro.',
    ],
    stack: ['ASP.NET', 'SQL Server', 'Android Studio', 'Java'],
    screenshots: ['screen-01.jpg'],
    links: [
      { label_en: 'View on Google Play', label_es: 'Ver en Google Play', url: 'https://play.google.com/store/apps/details?id=com.enzoravo.inventamobile&hl=en_GB&gl=US', kind: 'googleplay' },
    ],
    tier: 'notable',
    status: 'published',
    category: 'android',
    year: '2021',
  },
  {
    slug: 'stellar-2d',
    title: 'Stellar 2D',
    type_en: 'Unity Game · Space Shooter',
    type_es: 'Juego Unity · Shooter Espacial',
    summary_en: 'A 2D top-down space shooter built in Unity. Enemy waves, power-ups, particle-heavy combat.',
    summary_es: 'Shooter espacial 2D top-down hecho en Unity. Oleadas de enemigos, power-ups, combate con muchas partículas.',
    description_en: [
      'Stellar 2D is a top-down space shooter built in Unity. Waves of enemies, varied weapon power-ups, boss fights, and a particle system that does most of the heavy lifting for combat feedback.',
      'A study in feel: tight movement, generous hitboxes for the player, harsher hitboxes for enemies. Made with the intent of feeling good to play for ten minutes at a time.',
    ],
    description_es: [
      'Stellar 2D es un shooter espacial top-down hecho en Unity. Oleadas de enemigos, power-ups de armamento variado, boss fights, y un sistema de partículas que hace la mayor parte del trabajo de feedback en combate.',
      'Un estudio de feel: movimiento ajustado, hitboxes generosos para el jugador, hitboxes más estrictos para los enemigos. Hecho con la intención de que se sienta bien jugarlo diez minutos a la vez.',
    ],
    stack: ['Unity', 'C#', 'Particles', '2D'],
    screenshots: ['screen-01.jpg', 'screen-02.jpg', 'screen-03.jpg', 'screen-04.jpg', 'screen-05.jpg', 'screen-06.jpg', 'screen-07.jpg'],
    links: [
      { label_en: 'View on Steam', label_es: 'Ver en Steam', url: 'https://store.steampowered.com/app/391070/Stellar_2D/', kind: 'steam' },
    ],
    video_url: 'https://youtu.be/_JtLLMI9b4Q',
    tier: 'notable',
    status: 'available',
    category: 'unity',
    year: '2018',
  },
  {
    slug: 'trianglix',
    title: 'Trianglix',
    type_en: 'Unreal Engine Game · Puzzle',
    type_es: 'Juego Unreal Engine · Puzzle',
    summary_en: 'A puzzle game built in Unreal Engine where triangles are the only building block.',
    summary_es: 'Juego de puzzle hecho en Unreal Engine donde los triángulos son el único bloque de construcción.',
    description_en: [
      'Trianglix is a small puzzle game where triangles are the only geometry you have. Built in Unreal Engine with blueprints. The challenge is in the constraint: every shape, every mechanic, every level has to emerge from triangles.',
      'A self-imposed exercise in working within tight rules.',
    ],
    description_es: [
      'Trianglix es un juego de puzzle chico donde los triángulos son la única geometría que tenés. Hecho en Unreal Engine con blueprints. El desafío está en la restricción: cada forma, cada mecánica, cada nivel tiene que emerger de los triángulos.',
      'Un ejercicio auto-impuesto de trabajar dentro de reglas estrictas.',
    ],
    stack: ['Unreal Engine', 'Blueprint'],
    screenshots: ['screen-01.jpg', 'screen-02.jpg', 'screen-03.jpg', 'screen-04.jpg'],
    links: [
      { label_en: 'Download For Free', label_es: 'Descarga Gratis', url: 'https://www.mediafire.com/folder/img5j52d5nkh2/Trianglix', kind: 'download' },
    ],
    tier: 'notable',
    video_url: 'https://youtu.be/MWYEVWac_qQ',
    status: 'available',
    category: 'unreal',
    year: '2012',
  },
  {
    slug: 'aventura',
    title: 'Aventura',
    type_en: 'Unreal Engine Game · Adventure',
    type_es: 'Juego Unreal Engine · Aventura',
    summary_en: 'An adventure game prototype built in Unreal Engine. Exploration, dialogue, environment-driven puzzles.',
    summary_es: 'Prototipo de juego de aventura hecho en Unreal Engine. Exploración, diálogo, puzzles basados en el entorno.',
    description_en: [
      'Aventura is an adventure-game prototype in Unreal Engine. The intent was to learn how to structure a dialogue system, an inventory, and environment-driven puzzles in Unreal — three things that are not obvious from the engine documentation alone.',
      'Available as a learning piece, not a finished product.',
    ],
    description_es: [
      'Aventura es un prototipo de juego de aventura en Unreal Engine. El objetivo fue aprender cómo estructurar un sistema de diálogo, un inventario, y puzzles basados en el entorno en Unreal — tres cosas que no son obvias solo desde la documentación del motor.',
      'Disponible como pieza de aprendizaje, no como producto terminado.',
    ],
    stack: ['Unreal Engine', 'Blueprint', 'Dialogue Systems'],
    screenshots: ['screen-01.jpg', 'screen-02.jpg', 'screen-03.jpg', 'screen-04.jpg', 'screen-05.jpg'],
    links: [
      { label_en: 'Download For Free', label_es: 'Descarga Gratis', url: 'https://www.mediafire.com/folder/6n8c4rc8r60g8/Aventura', kind: 'download' },
    ],
    video_url: 'https://youtu.be/bYYXENqak98',
    tier: 'notable',
    status: 'prototype',
    category: 'unreal',
    year: '2010',
  },
  {
    slug: 'wolfenstein-3d-remake',
    title: 'Wolfenstein 3D Remake',
    type_en: 'Unreal Engine Remake · FPS',
    type_es: 'Remake en Unreal Engine · FPS',
    summary_en: 'A remake of the 1992 classic, rebuilt in Unreal Engine. The codebase is gone after a hard drive failure; the experience stayed.',
    summary_es: 'Remake del clásico de 1992, reconstruido en Unreal Engine. El código se perdió tras una falla de disco; la experiencia quedó.',
    description_en: [
      'A remake of the 1992 classic Wolfenstein 3D in Unreal Engine 5 — fixed sprites, grid-based maps, simple enemy AI, secret walls. An exercise in old-school FPS design and how much modern engines abstract away.',
      'The project went further than expected — until a hard drive failure took it with everything else from that period. The codebase is gone but the experience stayed; I will rebuild it when the time comes.',
    ],
    description_es: [
      'Un remake del clásico de 1992 Wolfenstein 3D en Unreal Engine 5 — sprites fijos, mapas basados en grilla, IA simple de enemigos, paredes secretas. Un ejercicio de diseño de FPS old-school y de cuánto abstraen los motores modernos.',
      'El proyecto fue más lejos de lo esperado — hasta que una falla de disco se lo llevó junto con todo lo de aquella época. El código se perdió pero la experiencia quedó; lo voy a reconstruir cuando llegue el momento.',
    ],
    stack: ['Unreal Engine', 'Blueprint', 'C++'],
    screenshots: ['screen-01.jpg', 'screen-02.jpg', 'screen-03.jpg', 'screen-04.jpg', 'screen-05.jpg', 'screen-06.jpg'],
    links: [
      
    ],
    badges: [
      {
        label_en: 'View on ModDB',
        label_es: 'Ver en ModDB',
        url: 'https://www.moddb.com/games/wolfenstein-3d-remake',
        image_url: 'https://button.moddb.com/popularity/medium/games/32470.png',
        image_width: 210,
        image_height: 65,
      },
    ],
    video_url: 'https://youtu.be/QAyN8UfYKWQ',
    tier: 'in_progress',
    status: 'in_progress',
    category: 'unreal',
    year: '2016',
  },

  // ===========================================================
  // EARLIER — proyectos de aprendizaje (clones de arcades)
  // ===========================================================
  {
    slug: 'pax-man',
    title: 'Pax-Man',
    type_en: 'Unity Game · Maze Arcade',
    type_es: 'Juego Unity · Arcade de Laberinto',
    summary_en: 'A spiritual successor to Pac-Man built in Unity. Maze navigation, ghost AI, power pellets, the works.',
    summary_es: 'Sucesor espiritual de Pac-Man hecho en Unity. Navegación de laberinto, IA de fantasmas, power pellets, todo.',
    description_en: [
      'Pax-Man is a tribute to the original arcade classic, rebuilt in Unity with modern conveniences. The maze, the four ghosts with distinct behaviors, the power pellet mechanic, the level progression — all there.',
      'The interesting work was in the ghost AI: each ghost has its own targeting strategy (chase, ambush, random, patrol) that recreates the feel of the original without being a literal port.',
    ],
    description_es: [
      'Pax-Man es un tributo al clásico arcade original, reconstruido en Unity con conveniencias modernas. El laberinto, los cuatro fantasmas con comportamientos distintos, la mecánica de power pellet, la progresión de niveles — todo está.',
      'El trabajo interesante fue en la IA de los fantasmas: cada uno tiene su propia estrategia de targeting (perseguir, emboscar, random, patrullar) que recrea el feeling del original sin ser un port literal.',
    ],
    stack: ['Unity', 'C#', 'AI', '2D'],
    screenshots: ['screen-01.jpg', 'screen-02.jpg', 'screen-03.jpg', 'screen-04.jpg', 'screen-05.jpg', 'screen-06.jpg', 'screen-07.jpg'],
    links: [],
    video_url: 'https://youtu.be/SwPXbgMs0lA',
    tier: 'earlier',
    status: 'archived',
    category: 'unity',
    year: '2019',
  },
  {
    slug: 'lode-runner-clone',
    title: 'Lode Runner Clone',
    type_en: 'Arcade Clone · Learning Project',
    type_es: 'Clon de Arcade · Proyecto de Aprendizaje',
    summary_en: 'A clone of the 1983 puzzle-platformer Lode Runner, made as an exercise in grid-based gameplay.',
    summary_es: 'Clon del puzzle-platformer Lode Runner de 1983, hecho como ejercicio de gameplay basado en grilla.',
    description_en: [
      'A clone of the 1983 puzzle-platformer Lode Runner. Built as an exercise in grid-based level design, simple AI patrolling, and the kind of physics that hold together with rules rather than simulation.',
    ],
    description_es: [
      'Un clon del puzzle-platformer Lode Runner de 1983. Hecho como ejercicio de diseño de niveles basado en grilla, patrullaje de IA simple, y el tipo de física que se sostiene con reglas en lugar de simulación.',
    ],
    stack: ['XNA', 'C#'],
    screenshots: ['screen-01.jpg', 'screen-02.jpg', 'screen-03.jpg', 'screen-04.jpg'],
    links: [],
    video_url: 'https://youtu.be/e9fS6z8ha-I',
    tier: 'earlier',
    status: 'archived',
    category: 'other',
    year: '2008',
  },
  {
    slug: 'pacman-clone',
    title: 'Pac-Man Clone',
    type_en: 'Arcade Clone · Learning Project',
    type_es: 'Clon de Arcade · Proyecto de Aprendizaje',
    summary_en: 'A clone of the original Pac-Man, made as a first exercise in maze navigation and ghost AI.',
    summary_es: 'Clon del Pac-Man original, hecho como primer ejercicio de navegación de laberinto e IA de fantasmas.',
    description_en: [
      'A clone of the original Pac-Man, made as a first exercise in maze navigation, dot-collection scoring, and the famous four-ghost AI. A precursor to Pax-Man (which is the more polished, modern version of the same idea).',
    ],
    description_es: [
      'Un clon del Pac-Man original, hecho como primer ejercicio de navegación de laberinto, scoring por puntos coleccionables, y la famosa IA de cuatro fantasmas. Un precursor de Pax-Man (que es la versión más pulida y moderna de la misma idea).',
    ],
    stack: ['XNA', 'C#'],
    screenshots: ['screen-01.jpg', 'screen-02.jpg', 'screen-03.jpg', 'screen-04.jpg'],
    links: [
      { label_en: 'Download For Free', label_es: 'Descarga Gratis', url: 'https://www.mediafire.com/file/q3lt0ni8iw2qdi4/PacmanClone.rar', kind: 'download' },
    ],
    video_url: 'https://youtu.be/r02BbW0w778',
    tier: 'earlier',
    status: 'archived',
    category: 'other',
    year: '2008',
  },
  {
    slug: 'pong-clone',
    title: 'Pong Clone',
    type_en: 'Arcade Clone · Learning Project',
    type_es: 'Clon de Arcade · Proyecto de Aprendizaje',
    summary_en: 'The classic two-paddle game, rebuilt as a first exercise in real-time game loops.',
    summary_es: 'El clásico juego de dos paletas, reconstruido como primer ejercicio en loops de juego en tiempo real.',
    description_en: [
      'A clone of the 1972 arcade classic Pong. Built as a first exercise in real-time game loops, ball physics, and AI for the second paddle. The "hello world" of game programming.',
    ],
    description_es: [
      'Un clon del clásico arcade Pong de 1972. Hecho como primer ejercicio en loops de juego en tiempo real, física de pelota, e IA para la segunda paleta. El "hello world" de la programación de juegos.',
    ],
    stack: ['XNA', 'C#'],
    screenshots: ['screen-01.jpg', 'screen-02.jpg', 'screen-03.jpg'],
    links: [
      { label_en: 'Download For Free', label_es: 'Descarga Gratis', url: 'https://www.mediafire.com/file/iy3318g2tzec1xi/PongClone.rar', kind: 'download' },
    ],
    video_url: 'https://youtu.be/Dc5LDKian5I',
    tier: 'earlier',
    status: 'archived',
    category: 'other',
    year: '2008',
  }
];

// Helper para obtener proyectos por tier (mantiene orden de definición)
export function getProjectsByTier(tier: ProjectTier): Project[] {
  return projects.filter(p => p.tier === tier);
}

// Helper para navegación previo/siguiente en /work/[slug]
export function getAdjacentProjects(slug: string): { prev: Project | null, next: Project | null } {
  const idx = projects.findIndex(p => p.slug === slug);
  if (idx === -1) return { prev: null, next: null };
  return {
    prev: idx > 0 ? projects[idx - 1] : null,
    next: idx < projects.length - 1 ? projects[idx + 1] : null,
  };
}

// Helper para encontrar un proyecto por slug
export function getProjectBySlug(slug: string): Project | undefined {
  return projects.find(p => p.slug === slug);
}

/**
 * Extrae el video ID de YouTube de cualquier formato de URL.
 * Devuelve null si la URL no es válida o no es de YouTube.
 *
 * Formatos aceptados:
 *   https://www.youtube.com/watch?v=XXXXXXXXXXX
 *   https://www.youtube.com/watch?v=XXXXXXXXXXX&feature=share
 *   https://youtu.be/XXXXXXXXXXX
 *   https://www.youtube.com/embed/XXXXXXXXXXX
 *   https://www.youtube.com/shorts/XXXXXXXXXXX
 */
export function extractYouTubeId(url: string | undefined): string | null {
  if (!url) return null;
  // Regex que cubre todos los formatos comunes
  const patterns = [
    /(?:youtube\.com\/watch\?v=|youtu\.be\/|youtube\.com\/embed\/|youtube\.com\/shorts\/)([a-zA-Z0-9_-]{11})/,
  ];
  for (const pattern of patterns) {
    const match = url.match(pattern);
    if (match && match[1]) return match[1];
  }
  return null;
}
