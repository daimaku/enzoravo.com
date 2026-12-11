// atelier-schema.ts — datos estructurados (JSON-LD, schema.org) del Atelier.
//
// Listado  (/atelier/):        CollectionPage + ItemList + BreadcrumbList
// Detalle  (/atelier/[slug]/): 3DModel + BreadcrumbList
//
// Por qué 3DModel y no Product: Google exige precio, reseñas o rating para los
// resultados enriquecidos de Product. Como el sitio no muestra precios, un
// Product sin "offers" daría errores en Search Console. 3DModel (schema.org)
// describe exactamente lo que es la pieza sin inventar datos; las tiendas van
// en "sameAs". El BreadcrumbList sí genera migas de pan en los resultados de Google.

import {
  type Model3D, CATEGORY_LABELS,
  modelCover, modelImageBase,
} from './models-data';

const SITE = 'https://www.enzoravo.com';

const creator = {
  '@type': 'Person',
  name: 'Vincenzo Ravo',
  url: `${SITE}/`,
};

const prefix = (lang: 'en' | 'es') => (lang === 'es' ? '/es' : '');
export const atelierUrl = (lang: 'en' | 'es') => `${SITE}${prefix(lang)}/atelier/`;
export const modelUrl = (slug: string, lang: 'en' | 'es') => `${SITE}${prefix(lang)}/atelier/${slug}/`;

function breadcrumb(lang: 'en' | 'es', model?: Model3D) {
  const items = [
    { name: lang === 'es' ? 'Portada' : 'Home', item: `${SITE}${prefix(lang)}/` },
    { name: 'Atelier', item: atelierUrl(lang) },
  ];
  if (model) items.push({ name: model.title, item: modelUrl(model.slug, lang) });
  return {
    '@type': 'BreadcrumbList',
    itemListElement: items.map((it, i) => ({
      '@type': 'ListItem',
      position: i + 1,
      name: it.name,
      item: it.item,
    })),
  };
}

/** JSON-LD del listado /atelier/ */
export function buildAtelierSchema(models: Model3D[], lang: 'en' | 'es', description: string) {
  return {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'CollectionPage',
        '@id': `${atelierUrl(lang)}#page`,
        url: atelierUrl(lang),
        name: lang === 'es' ? 'Atelier · Modelos 3D · Vincenzo Ravo' : 'Atelier · 3D Models · Vincenzo Ravo',
        description,
        inLanguage: lang === 'es' ? 'es-AR' : 'en-US',
        author: creator,
        mainEntity: {
          '@type': 'ItemList',
          numberOfItems: models.length,
          itemListElement: models.map((m, i) => ({
            '@type': 'ListItem',
            position: i + 1,
            url: modelUrl(m.slug, lang),
            name: m.title,
          })),
        },
      },
      breadcrumb(lang),
    ],
  };
}

/** JSON-LD del detalle /atelier/[slug]/ */
export function buildModelSchema(model: Model3D, lang: 'en' | 'es') {
  const images = [
    `${SITE}${modelCover(model.slug)}`,
    ...model.renders.map(r => `${SITE}${modelImageBase(model.slug)}/${r}`),
  ];
  const storeUrls = model.stores.filter(s => s.url && s.url.trim()).map(s => s.url);
  const specs = model.specs;

  // Propiedades técnicas como PropertyValue (legibles por buscadores y otras herramientas)
  const props: { name: string; value: string | number | boolean }[] = [];
  if (specs.polygons !== undefined) props.push({ name: 'Polygons', value: specs.polygons });
  if (specs.triangles !== undefined) props.push({ name: 'Triangles', value: specs.triangles });
  if (specs.vertices !== undefined) props.push({ name: 'Vertices', value: specs.vertices });
  if (specs.texture_resolution) props.push({ name: 'Texture resolution', value: specs.texture_resolution });
  if (specs.lods !== undefined) props.push({ name: 'LODs', value: specs.lods });
  if (specs.rigged !== undefined) props.push({ name: 'Rigged', value: specs.rigged });
  if (specs.animated !== undefined) props.push({ name: 'Animated', value: specs.animated });
  if (specs.game_ready !== undefined) props.push({ name: 'Game-ready', value: specs.game_ready });
  if (specs.mobile_ready !== undefined) props.push({ name: 'Mobile-ready', value: specs.mobile_ready });
  if (specs.engines?.length) props.push({ name: 'Compatible engines', value: specs.engines.join(', ') });

  const keywords = [
    ...(model.tags ?? []),
    CATEGORY_LABELS[model.category].en.toLowerCase(),
    '3d model',
    ...(specs.engines ?? []),
  ];

  const node: Record<string, unknown> = {
    '@type': '3DModel',
    '@id': `${modelUrl(model.slug, lang)}#model`,
    url: modelUrl(model.slug, lang),
    name: model.title,
    description: lang === 'es' ? model.summary_es : model.summary_en,
    image: images,
    creator,
    author: creator,
    datePublished: model.date,
    inLanguage: lang === 'es' ? 'es-AR' : 'en-US',
    genre: CATEGORY_LABELS[model.category][lang],
    keywords: [...new Set(keywords)].join(', '),
    isPartOf: { '@type': 'CollectionPage', '@id': `${atelierUrl(lang)}#page`, url: atelierUrl(lang) },
  };
  if (storeUrls.length) node.sameAs = storeUrls;
  if (specs.formats?.length) node.encodingFormat = specs.formats;
  if (model.collection) node.isPartOf = [node.isPartOf, { '@type': 'CreativeWorkSeries', name: model.collection }];
  if (props.length) {
    node.additionalProperty = props.map(p => ({ '@type': 'PropertyValue', name: p.name, value: p.value }));
  }
  return {
    '@context': 'https://schema.org',
    '@graph': [node, breadcrumb(lang, model)],
  };
}
