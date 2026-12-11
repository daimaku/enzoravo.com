import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';

// https://astro.build/config
export default defineConfig({
  site: 'https://www.enzoravo.com',
  i18n: {
    locales: ['en', 'es'],
    defaultLocale: 'en',
    routing: { prefixDefaultLocale: false },
  },
  build: {
    format: 'directory',
  },
  trailingSlash: 'always',
  integrations: [
    sitemap({
      // Genera /sitemap-index.xml y /sitemap-0.xml automáticamente
      // a partir de todas las páginas estáticas del proyecto.
      // Incluye páginas dinámicas (/work/[slug], /notes/[slug]).
      i18n: {
        defaultLocale: 'en',
        locales: {
          en: 'en-US',
          es: 'es-AR',
        },
      },
      // Frecuencia y prioridad por tipo de página
      serialize(item) {
        // Cover (home) tiene prioridad máxima
        if (item.url === 'https://www.enzoravo.com/' || item.url === 'https://www.enzoravo.com/es/') {
          item.priority = 1.0;
          item.changefreq = 'monthly';
        }
        // Páginas principales (about, resume, services, work, notes, contact, atelier)
        else if (/^https:\/\/www\.enzoravo\.com\/(es\/)?(about|resume|services|work|notes|contact|atelier)\/$/.test(item.url)) {
          item.priority = 0.8;
          item.changefreq = 'monthly';
        }
        // Páginas detalle (work/[slug], notes/[slug], atelier/[slug])
        else {
          item.priority = 0.6;
          item.changefreq = 'monthly';
        }
        return item;
      },
    }),
  ],
});
