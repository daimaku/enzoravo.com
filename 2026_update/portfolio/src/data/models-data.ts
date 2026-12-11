// models-data.ts — los modelos 3D del Atelier (capítulo 07).
// Cada modelo tiene un slug que sirve de URL: /atelier/[slug] (y /es/atelier/[slug])
//
// IMÁGENES: public/img/atelier/[slug]/cover.jpg  (1600×900, obligatoria)
//           public/img/atelier/[slug]/render-01.jpg ... (1600×900, opcionales — van en `renders`)
// TURNTABLE (opcional): public/img/atelier/[slug]/turntable.mp4 | .webm | .gif
//           → se pone solo el nombre del archivo en `turntable`. Si no está, no se muestra nada.
//
// SIN VISOR 3D a propósito: el sitio nunca sirve el archivo del modelo,
// solo imágenes/video. La compra se hace en las tiendas (`stores`).
//
// SIN PRECIOS: el sitio no muestra precios; los botones llevan a cada tienda.
//
// ORDEN: el listado se ordena por `date` (más reciente primero).
// BORRADORES: `draft: true` → el modelo NO se publica (ni listado, ni página, ni sitemap).

// -------------------------------------------------------------------
// Tipos
// -------------------------------------------------------------------

export type ModelCategory =
  | 'prop' | 'character' | 'creature' | 'vehicle' | 'weapon'
  | 'environment' | 'architecture' | 'nature' | 'kit' | 'other';

/** available = a la venta · in_progress = en el banco · coming_soon = terminado, por publicar */
export type ModelStatus = 'available' | 'in_progress' | 'coming_soon';

/** Tiendas soportadas — cada una tiene su ícono en LinkIcon.astro y su nombre en STORE_NAMES */
export type StoreKind =
  | 'fab' | 'unity' | 'gumroad' | 'artstation' | 'cgtrader'
  | 'turbosquid' | 'sketchfab' | 'itchio';

export interface ModelStore {
  kind: StoreKind;
  /** URL del listing de ESTE modelo en la tienda */
  url: string;
}

/**
 * Ficha técnica. TODOS los campos son opcionales:
 * solo se muestran las filas que tengan valor.
 */
export interface ModelSpecs {
  polygons?: number;            // cantidad de polígonos (quads/ngons)
  triangles?: number;           // cantidad de triángulos
  vertices?: number;
  /** Texturas — texto libre. Ej: 'PBR Metal/Rough · Albedo, Normal, ORM' */
  textures?: string;
  /** Resolución de texturas. Ej: '4096×4096' o '2K–4K' */
  texture_resolution?: string;
  materials?: number;           // cantidad de materiales / texture sets
  /** Formatos incluidos. Ej: ['FBX', 'OBJ', 'GLB', '.unitypackage'] */
  formats?: string[];
  /** Motores compatibles. Ej: ['Unity 6 · URP', 'Unity 6 · HDRP', 'Unreal Engine 5'] */
  engines?: string[];
  /** LODs: true/false, o la cantidad de niveles (ej: 3) */
  lods?: boolean | number;
  rigged?: boolean;
  /** Animado: true/false, o la cantidad de animaciones incluidas */
  animated?: boolean | number;
  game_ready?: boolean;
  mobile_ready?: boolean;
  pbr?: boolean;
  uv_unwrapped?: boolean;
  /** Incluye mallas de colisión */
  collision?: boolean;
  real_world_scale?: boolean;
}

export interface Model3D {
  slug: string;                 // URL: /atelier/[slug]
  title: string;
  /** Subtítulo corto. Ej: 'Stylized prop · Game-ready' */
  type_en: string;
  type_es: string;
  /** 1-2 oraciones para la card y la meta description */
  summary_en: string;
  summary_es: string;
  /** Descripción larga para la página detalle (párrafos) */
  description_en: string[];
  description_es: string[];
  category: ModelCategory;
  status: ModelStatus;
  /** Fecha de publicación (ISO YYYY-MM-DD) — ordena el listado y va al JSON-LD */
  date: string;
  /** Renders adicionales (sin contar cover). Solo el nombre del archivo */
  renders: string[];
  /** Archivo de turntable (mp4/webm/gif) dentro de la carpeta del modelo. Opcional */
  turntable?: string;
  /** Video de YouTube (misma fachada que /work). Opcional */
  video_url?: string;
  specs: ModelSpecs;
  /** Listings en tiendas. Si está vacío, se muestra "Coming soon" */
  stores: ModelStore[];
  /** Etiquetas libres (también van como keywords en los datos estructurados) */
  tags?: string[];

  // ---------- Vínculos ----------
  /** Serie o pack al que pertenece. Los modelos con la misma colección se enlazan entre sí */
  collection?: string;
  /** Slugs de proyectos de /work donde se usa este modelo. Aparece en ambos lados */
  used_in?: string[];
  /** Slugs de otros modelos para mostrar como relacionados (tienen prioridad) */
  related?: string[];

  /** true = no se publica */
  draft?: boolean;
}

// -------------------------------------------------------------------
// Tus tiendas (perfiles de vendedor) — sección "Storefronts" del listado.
// Si `url` está vacío, esa tienda no se muestra. Completalas cuando tengas los perfiles.
// -------------------------------------------------------------------
export const storefronts: ModelStore[] = [
  { kind: 'fab',        url: 'https://www.fab.com/sellers/VincenzoRavo' },
  { kind: 'unity',      url: '' },   // ej: https://assetstore.unity.com/publishers/XXXXX
  { kind: 'gumroad',    url: '' },   // ej: https://vincenzoravo.gumroad.com
  { kind: 'artstation', url: '' },   // ej: https://www.artstation.com/vincenzoravo/store
  { kind: 'cgtrader',   url: '' },
  { kind: 'turbosquid', url: '' },
  { kind: 'sketchfab',  url: '' },
  { kind: 'itchio',     url: '' },
];

// -------------------------------------------------------------------
// Nombres legibles
// -------------------------------------------------------------------
export const STORE_NAMES: Record<StoreKind, string> = {
  fab:        'Fab',
  unity:      'Unity Asset Store',
  gumroad:    'Gumroad',
  artstation: 'ArtStation',
  cgtrader:   'CGTrader',
  turbosquid: 'TurboSquid',
  sketchfab:  'Sketchfab',
  itchio:     'itch.io',
};

export const CATEGORY_LABELS: Record<ModelCategory, { en: string; es: string }> = {
  prop:         { en: 'Prop',         es: 'Prop' },
  character:    { en: 'Character',    es: 'Personaje' },
  creature:     { en: 'Creature',     es: 'Criatura' },
  vehicle:      { en: 'Vehicle',      es: 'Vehículo' },
  weapon:       { en: 'Weapon',       es: 'Arma' },
  environment:  { en: 'Environment',  es: 'Entorno' },
  architecture: { en: 'Architecture', es: 'Arquitectura' },
  nature:       { en: 'Nature',       es: 'Naturaleza' },
  kit:          { en: 'Modular kit',  es: 'Kit modular' },
  other:        { en: 'Other',        es: 'Otro' },
};

export const STATUS_LABELS: Record<ModelStatus, { en: string; es: string }> = {
  available:   { en: 'Available',   es: 'Disponible' },
  in_progress: { en: 'On the bench', es: 'En el banco' },
  coming_soon: { en: 'Coming soon', es: 'Próximamente' },
};

// -------------------------------------------------------------------
// LOS MODELOS
// -------------------------------------------------------------------
// Para publicar uno nuevo: copiá el bloque de ejemplo, cambiá slug/título/etc,
// poné las imágenes en public/img/atelier/[slug]/ y quitá `draft: true`.
export const models: Model3D[] = [
  {
    // ======== EJEMPLO / PLANTILLA — no se publica (draft: true) ========
    slug: 'example-model',
    title: 'Example Model',
    type_en: 'Stylized prop · Game-ready',
    type_es: 'Prop estilizado · Listo para juegos',
    summary_en: 'One or two sentences describing the piece. Shown on the card and used as the page description.',
    summary_es: 'Una o dos oraciones que describen la pieza. Se muestra en la card y se usa como descripción de la página.',
    description_en: [
      'First paragraph: what it is and what it is for.',
      'Second paragraph: how it was built — topology, textures, what is included in the package.',
    ],
    description_es: [
      'Primer párrafo: qué es y para qué sirve.',
      'Segundo párrafo: cómo está hecho — topología, texturas, qué incluye el paquete.',
    ],
    category: 'prop',
    status: 'available',
    date: '2026-12-01',
    renders: ['render-01.jpg', 'render-02.jpg'],
    turntable: 'turntable.mp4',
    specs: {
      triangles: 12480,
      vertices: 6900,
      textures: 'PBR Metal/Rough · Albedo, Normal, ORM',
      texture_resolution: '4096×4096',
      materials: 2,
      formats: ['FBX', 'OBJ', '.unitypackage'],
      engines: ['Unity 6 · URP', 'Unity 6 · HDRP', 'Unreal Engine 5'],
      lods: 3,
      rigged: false,
      animated: false,
      game_ready: true,
      mobile_ready: true,
      pbr: true,
      uv_unwrapped: true,
      collision: true,
      real_world_scale: true,
    },
    stores: [
      { kind: 'fab', url: 'https://www.fab.com/' },
      { kind: 'unity', url: 'https://assetstore.unity.com/' },
    ],
    tags: ['low-poly', 'stylized', 'prop'],
    collection: 'Example Pack',
    used_in: [],
    draft: true,
  },
];

// -------------------------------------------------------------------
// Helpers
// -------------------------------------------------------------------

/** Modelos publicados (sin drafts), más reciente primero */
export function getPublishedModels(): Model3D[] {
  return models
    .filter(m => !m.draft)
    .sort((a, b) => b.date.localeCompare(a.date));
}

export function getModelBySlug(slug: string): Model3D | undefined {
  return getPublishedModels().find(m => m.slug === slug);
}

/** Anterior / siguiente según el orden del listado */
export function getAdjacentModels(slug: string): { prev: Model3D | null; next: Model3D | null } {
  const list = getPublishedModels();
  const idx = list.findIndex(m => m.slug === slug);
  if (idx === -1) return { prev: null, next: null };
  return {
    prev: idx > 0 ? list[idx - 1] : null,
    next: idx < list.length - 1 ? list[idx + 1] : null,
  };
}

/**
 * Modelos relacionados, por prioridad:
 *   1. los listados en `related`
 *   2. los de la misma `collection`
 *   3. los de la misma `category`
 */
export function getRelatedModels(model: Model3D, max = 3): Model3D[] {
  const others = getPublishedModels().filter(m => m.slug !== model.slug);
  const picked: Model3D[] = [];
  const add = (m: Model3D | undefined) => {
    if (m && !picked.includes(m) && picked.length < max) picked.push(m);
  };
  (model.related ?? []).forEach(s => add(others.find(m => m.slug === s)));
  if (model.collection) others.filter(m => m.collection === model.collection).forEach(add);
  others.filter(m => m.category === model.category).forEach(add);
  return picked;
}

/** Modelos que declaran usarse en un proyecto de /work */
export function getModelsUsedInProject(projectSlug: string): Model3D[] {
  return getPublishedModels().filter(m => (m.used_in ?? []).includes(projectSlug));
}

/** Rutas de imágenes */
export const modelImageBase = (slug: string) => `/img/atelier/${slug}`;
export const modelCover = (slug: string) => `${modelImageBase(slug)}/cover.jpg`;

/** Formatea 12480 → "12,480" (en) / "12.480" (es) */
export function formatCount(n: number, lang: 'en' | 'es'): string {
  return new Intl.NumberFormat(lang === 'en' ? 'en-US' : 'es-AR').format(n);
}

/** Formatea 12480 → "12.5k" para las cards */
export function formatCompact(n: number): string {
  if (n < 1000) return String(n);
  if (n < 1_000_000) return `${(n / 1000).toFixed(n < 10_000 ? 1 : 0).replace(/\.0$/, '')}k`;
  return `${(n / 1_000_000).toFixed(1).replace(/\.0$/, '')}M`;
}
