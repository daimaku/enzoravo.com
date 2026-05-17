// notes-data.ts — colección editorial de notas/artículos del portfolio.
//
// Dos tipos de nota:
//   - 'personal': nota corta sobre un proyecto propio. Usa cover.jpg
//                 del proyecto en /work/[slug]. Puede linkear al proyecto.
//   - 'industry': agregación editorial de noticias de la industria.
//                 Usa imagen propia en /img/notes/[slug]/.
//
// Orden visual: por fecha descendente (más reciente arriba).
// La función getNotesSorted() devuelve ordenadas.

export type NoteType = 'personal' | 'industry';

export interface NoteLink {
  label_en: string;
  label_es: string;
  url: string;
  kind: 'web' | 'documentation' | 'youtube' | 'github' | 'work';
}

export interface Note {
  slug: string;
  title_en: string;
  title_es: string;
  /** Fecha ISO YYYY-MM-DD — usada para sort y display formateado */
  date: string;
  type: NoteType;
  /** Resumen corto para la card. 1-2 oraciones editorial. */
  excerpt_en: string;
  excerpt_es: string;
  /** Cuerpo completo. Array de párrafos para cada idioma. */
  body_en: string[];
  body_es: string[];
  /** Tags editoriales — máximo 3 recomendado */
  tags: string[];
  /**
   * Origen del cover:
   *   - 'work': usa /img/work/[cover_slug]/cover.jpg (reusa imagen de proyecto)
   *   - 'notes': usa /img/notes/[cover_slug]/cover.jpg (imagen propia)
   */
  cover_source: 'work' | 'notes';
  cover_slug: string;
  /**
   * Screenshots adicionales (opcional). Solo nombre, sin path.
   * Path resuelto:
   *   - cover_source 'work':  /img/work/[cover_slug]/[name]
   *   - cover_source 'notes': /img/notes/[cover_slug]/[name]
   */
  screenshots?: string[];
  /** Slug del proyecto en /work al que enlaza esta nota (opcional, solo personal) */
  project_link?: string;
  /** Links externos al final del body */
  external_links?: NoteLink[];
}

export const notes: Note[] = [
  // ===========================================================
  // 2026-05 — May 2026
  // ===========================================================
  {
    slug: 'ai-coders-and-the-craft',
    title_en: 'AI assistants and the craft of software',
    title_es: 'Asistentes de IA y el oficio del software',
    date: '2026-05-08',
    type: 'industry',
    excerpt_en: 'Two years into the wide adoption of AI coding assistants, the dust is starting to settle. What changed, what did not.',
    excerpt_es: 'Dos años después de la adopción masiva de asistentes de IA para programar, el polvo empieza a asentarse. Qué cambió, qué no.',
    body_en: [
      'It has been roughly two years since AI coding assistants — Copilot, Cursor, Claude Code and others — moved from novelty to default tooling for most working developers. The promised productivity gains turned out to be real but uneven: significant for boilerplate, scaffolding, and exploration; marginal for the parts of the work that require holding a system in your head.',
      'A pattern keeps repeating in conversations with senior engineers. The assistants are excellent at producing plausible code, and merely adequate at producing correct code. The gap is invisible until something breaks in production. Code review has become more important, not less.',
      'What did not change: the discipline of writing tests, of reading the actual documentation, of running the thing locally before declaring it done. The tools made fast work faster. They did not make careful work careless. That distinction will keep separating practitioners.',
    ],
    body_es: [
      'Han pasado aproximadamente dos años desde que los asistentes de IA para programar — Copilot, Cursor, Claude Code y otros — pasaron de novedad a herramienta default para la mayoría de los developers en actividad. Las ganancias prometidas de productividad resultaron reales pero desiguales: significativas para boilerplate, scaffolding y exploración; marginales para las partes del trabajo que requieren mantener un sistema entero en la cabeza.',
      'Un patrón se repite en conversaciones con ingenieros senior. Los asistentes son excelentes produciendo código plausible, y apenas adecuados produciendo código correcto. La diferencia es invisible hasta que algo se rompe en producción. El code review se volvió más importante, no menos.',
      'Lo que no cambió: la disciplina de escribir tests, de leer la documentación real, de correr la cosa localmente antes de declararla terminada. Las herramientas hicieron el trabajo rápido más rápido. No hicieron descuidado el trabajo cuidadoso. Esa distinción va a seguir separando a los practicantes.',
    ],
    tags: ['industry', 'ai', 'craft'],
    cover_source: 'notes',
    cover_slug: 'ai-coders-and-the-craft',
  },

  // ===========================================================
  // 2026-04 — April 2026 — Gold Rushers (PERSONAL)
  // ===========================================================
  {
    slug: 'gold-rushers-begins',
    title_en: 'Starting work on Gold Rushers',
    title_es: 'Comienzo del desarrollo de Gold Rushers',
    date: '2026-04-16',
    type: 'personal',
    excerpt_en: 'A new personal project: Gold Rushers — a spiritual successor to the 1983 classic Lode Runner, built in Unity from the ground up.',
    excerpt_es: 'Un nuevo proyecto personal: Gold Rushers — sucesor espiritual del clásico Lode Runner de 1983, construido en Unity desde cero.',
    body_en: [
      'Today the repository was initialized and the first commit landed. Gold Rushers is a spiritual successor to the 1983 arcade classic Lode Runner — grid-based puzzle platformer with diggable tiles and AI pursuers — built in Unity 6 with the Universal Render Pipeline.',
      'The first month will be infrastructure rather than gameplay: URP setup, repository configured with LFS, tags and sorting layers defined, naming conventions documented, base grid system implemented. The fun part of the work — designing the actual gameplay loop — comes after the boring foundations are stable. That order matters.',
      'A public devblog is open at gold-rushers.com/dev-blog for anyone interested in following along. The blog is honest about being a work in progress, not marketing. Updates come when there is something to say.',
    ],
    body_es: [
      'Hoy se inicializó el repositorio y aterrizó el primer commit. Gold Rushers es un sucesor espiritual del clásico arcade Lode Runner de 1983 — puzzle platformer basado en grilla con tiles excavables y perseguidores con IA — construido en Unity 6 con el Universal Render Pipeline.',
      'El primer mes va a ser infraestructura más que gameplay: setup de URP, repositorio configurado con LFS, tags y sorting layers definidos, convenciones de nombres documentadas, sistema base de grilla implementado. La parte divertida del trabajo — diseñar el loop de gameplay real — viene después de que los fundamentos aburridos estén estables. Ese orden importa.',
      'Hay un devblog público abierto en gold-rushers.com/dev-blog para quien quiera seguirlo. El blog es honesto sobre ser trabajo en marcha, no marketing. Las actualizaciones llegan cuando hay algo que decir.',
    ],
    tags: ['unity', 'gamedev', 'gold-rushers'],
    cover_source: 'work',
    cover_slug: 'gold-rushers',
    project_link: 'gold-rushers',
    external_links: [
      { label_en: 'Visit gold-rushers.com', label_es: 'Visita gold-rushers.com', url: 'https://www.gold-rushers.com/', kind: 'web' },
      { label_en: 'Read the devblog', label_es: 'Leer el devblog', url: 'https://www.gold-rushers.com/dev-blog/', kind: 'documentation' },
    ],
  },

  // ===========================================================
  // 2026-03 — March 2026
  // ===========================================================
  {
    slug: 'server-components-two-years',
    title_en: 'React Server Components, two years in',
    title_es: 'React Server Components, dos años después',
    date: '2026-03-12',
    type: 'industry',
    excerpt_en: 'Server Components have been generally available for over two years. The adoption curve looks different than what was projected.',
    excerpt_es: 'Los Server Components llevan más de dos años con disponibilidad general. La curva de adopción se ve distinta a lo proyectado.',
    body_en: [
      'When React Server Components went generally available in late 2023, the framing was clear: this would be the new default. Two years later, the adoption curve looks more cautious. Next.js shipped them as the recommended path. Most other frameworks did not, or did so partially.',
      'The friction points are recognizable. Mental model complexity remains a real cost — the boundary between server and client code is now a runtime concept rather than a build-time one. Debugging across that boundary requires new instincts. Component libraries had to be rewritten or marked client-only.',
      'What worked: performance for static and semi-static content. The use cases where Server Components shine — content-heavy pages, dashboards with mostly read-only data — moved quickly. Interactive apps moved slower. The pattern of partial adoption looks like it will stay.',
    ],
    body_es: [
      'Cuando los React Server Components llegaron a disponibilidad general a fines de 2023, el framing era claro: iban a ser el nuevo default. Dos años después, la curva de adopción se ve más cautelosa. Next.js los shipeó como el camino recomendado. La mayoría de otros frameworks no, o solo parcialmente.',
      'Los puntos de fricción son reconocibles. La complejidad del modelo mental sigue siendo un costo real — el límite entre código server y client ahora es un concepto de runtime en lugar de build-time. Debuggear cruzando ese límite requiere instintos nuevos. Las librerías de componentes tuvieron que ser reescritas o marcadas client-only.',
      'Lo que funcionó: performance para contenido estático y semi-estático. Los casos de uso donde los Server Components brillan — páginas pesadas en contenido, dashboards con datos mayormente de solo lectura — se movieron rápido. Las apps interactivas se movieron más lento. El patrón de adopción parcial parece que llegó para quedarse.',
    ],
    tags: ['industry', 'frontend', 'react'],
    cover_source: 'notes',
    cover_slug: 'server-components-two-years',
  },

  // ===========================================================
  // 2026-02 — February 2026
  // ===========================================================
  {
    slug: 'unity-vs-godot-aftermath',
    title_en: 'Unity and Godot, two years after the runtime fee crisis',
    title_es: 'Unity y Godot, dos años después de la crisis de las runtime fees',
    date: '2026-02-19',
    type: 'industry',
    excerpt_en: 'In September 2023 Unity announced per-install fees and triggered a partial exodus to Godot. Where things landed.',
    excerpt_es: 'En septiembre de 2023 Unity anunció comisiones por instalación y disparó un éxodo parcial hacia Godot. Dónde quedaron las cosas.',
    body_en: [
      'In September 2023, Unity announced a per-install fee structure that broke the trust of a significant part of its developer base overnight. The policy was reversed within weeks and the responsible executives were replaced, but the damage to credibility outlasted the news cycle. Godot, the open-source alternative, saw its largest adoption spike since launch.',
      'Two years later the dust has settled into a more nuanced picture. Unity remains the dominant engine for commercial mobile and indie game development, particularly for projects already invested in its asset pipeline. Godot has consolidated its position as the credible alternative — no longer a hobbyist tool, but not a Unity replacement at scale either.',
      'The lasting effect was less about engine choice and more about engine governance. Several indie studios now maintain a "second engine readiness" clause in their planning: a documented exit path in case their primary vendor breaks trust again. That kind of risk-awareness was rare in the industry five years ago.',
    ],
    body_es: [
      'En septiembre de 2023, Unity anunció una estructura de tarifas por instalación que rompió la confianza de una parte significativa de su base de developers de un día para el otro. La política se revirtió en semanas y los ejecutivos responsables fueron reemplazados, pero el daño a la credibilidad sobrevivió al ciclo de noticias. Godot, la alternativa open-source, vio el pico de adopción más grande desde su lanzamiento.',
      'Dos años después el polvo se asentó en un cuadro más matizado. Unity sigue siendo el motor dominante para gamedev comercial móvil e indie, particularmente para proyectos ya invertidos en su pipeline de assets. Godot consolidó su posición como alternativa creíble — ya no es una herramienta de hobbyistas, pero tampoco un reemplazo de Unity a escala.',
      'El efecto duradero fue menos sobre la elección de motor y más sobre la governance de los motores. Varios estudios indie ahora mantienen una cláusula de "preparación para segundo motor" en su planificación: un camino de salida documentado por si su proveedor primario vuelve a romper la confianza. Ese tipo de awareness de riesgo era raro en la industria hace cinco años.',
    ],
    tags: ['industry', 'gamedev', 'unity', 'godot'],
    cover_source: 'notes',
    cover_slug: 'unity-vs-godot-aftermath',
  },

  // ===========================================================
  // 2026-01 — January 2026
  // ===========================================================
  {
    slug: 'dotnet-10-release-notes',
    title_en: '.NET 10 ships',
    title_es: '.NET 10 ya está disponible',
    date: '2026-01-22',
    type: 'industry',
    excerpt_en: '.NET 10 reached general availability in November 2025. A practical overview of what changed for working developers.',
    excerpt_es: '.NET 10 llegó a disponibilidad general en noviembre de 2025. Un panorama práctico de lo que cambió para los developers en actividad.',
    body_en: [
      '.NET 10 became generally available in November 2025, continuing the yearly LTS cadence that has defined the platform since .NET 5. The release notes are long. The list of things that affect day-to-day work is shorter.',
      'Native AOT compilation is now production-ready for the most common server scenarios. Cold start times for containerized services drop measurably. Memory footprint shrinks. The trade-off remains: AOT does not support all reflection-heavy patterns, so libraries that lean on runtime code generation still need to evolve.',
      'Entity Framework Core 10 received the predictable refinements: better complex types, improved JSON column support, faster compilation of LINQ queries. Migrations between EF 9 and EF 10 are generally clean, but the snapshot format changed slightly — projects that mix migrations across major versions need to regenerate.',
      'C# 14 brought field-backed properties as a first-class language feature, and additional pattern-matching ergonomics. Small wins per feature, meaningful when they accumulate across a large codebase.',
    ],
    body_es: [
      '.NET 10 llegó a disponibilidad general en noviembre de 2025, continuando la cadencia anual LTS que define la plataforma desde .NET 5. Las release notes son largas. La lista de cosas que afectan el trabajo del día a día es más corta.',
      'La compilación Native AOT ya está lista para producción en los escenarios server más comunes. Los tiempos de cold start para servicios containerizados bajan medibemente. El footprint de memoria se reduce. La concesión sigue: AOT no soporta todos los patrones pesados en reflection, así que las librerías que se apoyan en code generation en runtime todavía tienen que evolucionar.',
      'Entity Framework Core 10 recibió los refinamientos predecibles: mejores complex types, mejor soporte de JSON columns, compilación más rápida de queries LINQ. Las migraciones entre EF 9 y EF 10 son generalmente limpias, pero el formato del snapshot cambió levemente — proyectos que mezclan migraciones entre versiones mayores necesitan regenerar.',
      'C# 14 trajo field-backed properties como feature de primera clase del lenguaje, y ergonomía adicional para pattern matching. Pequeñas ganancias por feature, significativas cuando se acumulan en un codebase grande.',
    ],
    tags: ['industry', 'dotnet', 'release'],
    cover_source: 'notes',
    cover_slug: 'dotnet-10-release-notes',
  },

  // ===========================================================
  // 2025-12 — December 2025
  // ===========================================================
  {
    slug: 'stackoverflow-quiet-decline',
    title_en: 'Stack Overflow\'s quiet decline',
    title_es: 'El declive silencioso de Stack Overflow',
    date: '2025-12-18',
    type: 'industry',
    excerpt_en: 'Traffic to Stack Overflow has fallen significantly since the wide adoption of AI coding assistants. The dynamic is recursive.',
    excerpt_es: 'El tráfico de Stack Overflow cayó significativamente desde la adopción masiva de asistentes de IA. La dinámica es recursiva.',
    body_en: [
      'Stack Overflow, for nearly two decades the default destination for programming questions, has seen its traffic fall steadily since 2022. Public analytics from multiple sources suggest a drop of roughly 50% in the same window when AI coding assistants reached mainstream adoption. The correlation is hard to ignore.',
      'The platform still hosts an archive of around fifteen million answered questions. That archive is now part of the training data for the very tools replacing the platform. The dynamic is recursive: as fewer humans ask new questions, the corpus that feeds the next generation of AI tools grows more slowly.',
      'It is not clear what equilibrium this settles into. The site is not gone — for niche or specialized questions, it remains useful. But the cultural moment when developers reflexively typed a problem into Google and landed on a Stack Overflow thread has passed. A different reflex took its place.',
    ],
    body_es: [
      'Stack Overflow, durante casi dos décadas el destino default para preguntas de programación, vio su tráfico caer constantemente desde 2022. Las analíticas públicas de múltiples fuentes sugieren una baja de aproximadamente 50% en la misma ventana en la que los asistentes de IA llegaron a adopción masiva. La correlación es difícil de ignorar.',
      'La plataforma todavía aloja un archivo de cerca de quince millones de preguntas respondidas. Ese archivo ahora es parte del training data de las mismas herramientas que reemplazan a la plataforma. La dinámica es recursiva: a medida que menos humanos hacen preguntas nuevas, el corpus que alimenta la próxima generación de herramientas de IA crece más despacio.',
      'No está claro en qué equilibrio se asienta esto. El sitio no se fue — para preguntas de nicho o especializadas, sigue siendo útil. Pero el momento cultural en el que los developers tipeaban un problema en Google reflexivamente y aterrizaban en un hilo de Stack Overflow pasó. Otro reflejo tomó su lugar.',
    ],
    tags: ['industry', 'ai', 'community'],
    cover_source: 'notes',
    cover_slug: 'stackoverflow-quiet-decline',
  },

  // ===========================================================
  // 2025-06 — June 2025 — Wolfenstein 3D Remake (PERSONAL)
  // ===========================================================
  {
    slug: 'wolfenstein-disk-failure',
    title_en: 'On losing the Wolfenstein remake to a hard drive failure',
    title_es: 'Sobre perder el remake de Wolfenstein por una falla de disco',
    date: '2025-06-12',
    type: 'personal',
    excerpt_en: 'A hard drive failure took the Wolfenstein 3D Remake project, along with everything else from that period. A note on side projects and fragility.',
    excerpt_es: 'Una falla de disco se llevó el proyecto del remake de Wolfenstein 3D, junto con todo lo demás de aquella época. Una nota sobre side projects y fragilidad.',
    body_en: [
      'The Wolfenstein 3D Remake project — a personal exercise in old-school FPS design built in Unreal Engine 5 — was going further than expected. Fixed sprites, grid-based maps, simple enemy AI, secret walls. The kind of project that teaches you how much modern engines abstract away from you.',
      'And then the drive failed.',
      'There were backups. Not enough backups, not recent enough, not on enough physical devices. The project survived in fragments — some screenshots, some notes, no usable codebase. What is gone is gone. The experience of having built it stays.',
      'The lesson is the one everyone already knows but few internalize until it bites: side projects deserve the same backup discipline as production work. The hour you spent setting up automated backups is the hour that saves you from rebuilding from memory.',
      'The project is in progress, i am searching for assets to start working on this project. The project will be developed in Unreal Engine 5 and i will aim to write all the code in C++.',
      'As this project is a hobby project and i am  working in Gold Rushers, the progress for this will be very slow.',
    ],
    body_es: [
      'El proyecto del remake de Wolfenstein 3D — un ejercicio personal de diseño de FPS old-school construido en Unreal Engine 5 — estaba yendo más lejos de lo esperado. Sprites fijos, mapas basados en grilla, IA simple de enemigos, paredes secretas. El tipo de proyecto que te enseña cuánto abstraen los motores modernos.',
      'Y entonces el disco falló.',
      'Había backups. No suficientes backups, no suficientemente recientes, no en suficientes dispositivos físicos. El proyecto sobrevivió en fragmentos — algunos screenshots, algunas notas, ningún codebase usable. Lo que se perdió, se perdió. La experiencia de haberlo construido queda.',
      'La lección es la que todos ya saben pero pocos interiorizan hasta que muerde: los side projects merecen la misma disciplina de backup que el trabajo de producción. La hora que pasaste configurando backups automatizados es la hora que te salva de reconstruir desde la memoria.',
      'El proyecto está en pausa. No abandonado — en pausa. Cuando llegue el momento de reconstruirlo, la experiencia no va a empezar desde cero.',
      'El proyecto está en marcha; estoy buscando recursos para empezar a trabajar en él. El proyecto se desarrollará en Unreal Engine 5 y mi objetivo es escribir todo el código en C++.',
      'Como este proyecto es un proyecto personal y estoy trabajando en Gold Rushers, el progreso será muy lento.',
    ],
    tags: ['unreal', 'gamedev', 'lessons'],
    cover_source: 'work',
    cover_slug: 'wolfenstein-3d-remake',
    project_link: 'wolfenstein-3d-remake',
  },
];

// ===========================================================
// Helpers
// ===========================================================

/** Devuelve las notas ordenadas por fecha descendente (más reciente primero) */
export function getNotesSorted(): Note[] {
  return [...notes].sort((a, b) => b.date.localeCompare(a.date));
}

/** La nota más reciente — para el "featured hero" en /notes */
export function getFeaturedNote(): Note | undefined {
  return getNotesSorted()[0];
}

/** Notas excluyendo la featured — para la grilla principal */
export function getRestOfNotes(): Note[] {
  return getNotesSorted().slice(1);
}

/** Buscar por slug — para páginas detalle dinámicas */
export function getNoteBySlug(slug: string): Note | undefined {
  return notes.find(n => n.slug === slug);
}

/** Prev/Next en orden cronológico inverso */
export function getAdjacentNotes(slug: string): { prev: Note | null; next: Note | null } {
  const sorted = getNotesSorted();
  const idx = sorted.findIndex(n => n.slug === slug);
  if (idx === -1) return { prev: null, next: null };
  return {
    prev: idx > 0 ? sorted[idx - 1] : null,
    next: idx < sorted.length - 1 ? sorted[idx + 1] : null,
  };
}

/** Resuelve el path absoluto del cover dependiendo del cover_source */
export function getNoteCoverPath(note: Note): string {
  if (note.cover_source === 'work') {
    return `/img/work/${note.cover_slug}/cover.jpg`;
  }
  return `/img/notes/${note.cover_slug}/cover.jpg`;
}

/** Resuelve el path absoluto de un screenshot */
export function getNoteScreenshotPath(note: Note, filename: string): string {
  if (note.cover_source === 'work') {
    return `/img/work/${note.cover_slug}/${filename}`;
  }
  return `/img/notes/${note.cover_slug}/${filename}`;
}

/** Calcula minutos de lectura — ~200 palabras por minuto */
export function getReadingTime(body: string[]): number {
  const wordCount = body.join(' ').split(/\s+/).filter(Boolean).length;
  return Math.max(1, Math.round(wordCount / 200));
}

/** Formatea fecha ISO a formato editorial por idioma */
export function formatNoteDate(iso: string, lang: 'en' | 'es'): string {
  const [year, month, day] = iso.split('-').map(Number);
  const date = new Date(Date.UTC(year, month - 1, day));
  if (lang === 'en') {
    return date.toLocaleDateString('en-US', { year: 'numeric', month: 'long', day: 'numeric', timeZone: 'UTC' });
  }
  return date.toLocaleDateString('es-ES', { year: 'numeric', month: 'long', day: 'numeric', timeZone: 'UTC' });
}
