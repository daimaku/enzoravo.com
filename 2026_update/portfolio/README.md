# enzoravo.com — Portfolio (Editorial Workshop)

Portfolio personal de Vincenzo Ravo, construido como una revista de oficio digital. Stack: **Astro 6**, sitio estático, multi-page, bilingüe (EN/ES).

## Stack

- **Astro 6.x** — sitio estático con i18n nativo.
- **CSS puro** con custom properties (sin Tailwind).
- **TypeScript** para tipado de los datos.
- **Sin runtime** — el build genera HTML/CSS/JS estáticos para servir desde cualquier hosting Apache/Nginx.

## Estado actual

Solo el cover (`/` y `/es/`) está construido con contenido real. Las otras páginas (`/about`, `/resume`, `/services`, `/work`, `/notes`, `/contact`) son **stubs** ("coming soon") con el mismo estilo editorial. Se irán construyendo de a una.

## Estructura

```
.
├── astro.config.mjs        ← config (i18n + build format)
├── package.json
├── tsconfig.json
├── public/
│   ├── .htaccess           ← Apache config para el reseller
│   ├── favicon.svg
│   └── logo.svg            ← TU LOGO va acá (ver más abajo)
└── src/
    ├── data/
    │   ├── cover-lines.ts  ← 24 frases EN + 24 ES del headline rotativo
    │   └── socials.ts      ← 9 redes sociales con SVG inline
    ├── i18n/
    │   └── ui.ts           ← textos estáticos (nav, footer, ficha lateral)
    ├── styles/
    │   └── global.css      ← sistema de diseño completo
    ├── components/
    │   ├── Brand.astro     ← logo + nombre del masthead
    │   ├── Masthead.astro  ← header tipo revista
    │   ├── Chapters.astro  ← sub-nav numerada
    │   ├── Footer.astro    ← copyright + socials + créditos
    │   └── StubPage.astro  ← placeholder de páginas en construcción
    ├── layouts/
    │   └── BaseLayout.astro ← shell HTML con SEO/OG/hreflang
    └── pages/
        ├── index.astro      ← Cover EN
        ├── about/index.astro
        ├── resume/index.astro
        ├── services/index.astro
        ├── work/index.astro
        ├── notes/index.astro
        ├── contact/index.astro
        └── es/
            ├── index.astro  ← Cover ES
            ├── about/index.astro
            ├── resume/index.astro
            ├── services/index.astro
            ├── work/index.astro
            ├── notes/index.astro
            └── contact/index.astro
```

## Cómo levantarlo

Necesitás **Node.js 18.14.1+**. Si no tenés: https://nodejs.org/ (LTS).

```bash
# Primera vez
npm install

# Desarrollo
npm run dev
# → http://localhost:4321 (EN) y /es/ (ES)

# Build para producción
npm run build
# → genera /dist con HTML estático listo para subir
```

## Tu logo

Hoy el masthead muestra las iniciales **"vr"** en serif italic dentro de un círculo negro. Para reemplazarlo por tu logo:

1. **Copiá tu archivo a `public/logo.svg`** (o `.png`).
2. **Editá `src/components/Brand.astro`**:
   - Comentá la línea de las iniciales: `<!-- <span aria-hidden="true">vr</span> -->`
   - Descomentá la línea de la imagen: `<img src="/logo.svg" alt="" width="44" height="44" />`

Si los colores del logo pelean con la paleta crema/tinta/óxido, hay 3 caminos: (1) versión monocromo en tinta `#1A1815`, (2) ajustar la paleta del sitio, o (3) container con fondo crema neutral. Lo evaluamos cuando lo tengas.

## El headline rotativo

El título grande del cover cambia en cada visita. El diccionario está en `src/data/cover-lines.ts`. Tiene 24 frases en EN y 24 en ES. Para sumar/quitar:

```typescript
// src/data/cover-lines.ts
export const coverLines = {
  en: [
    'The art of writing software that lasts.',
    // ...sumá las que quieras
  ],
  es: [ ... ],
};
```

La rotación es server-side (random en build) + client-side (random al cargar, evitando repetir la última con sessionStorage).

## Las redes sociales

En `src/data/socials.ts`. Hoy hay 9 (GitHub, LinkedIn, YouTube, X, Email, Instagram, Fab, Facebook, Discord). Algunas de las URLs son **placeholder** — verificá:

- `https://instagram.com/vincenzo.ravo` — confirmá tu handle real
- `https://www.fab.com/sellers/Daimaku` — confirmá tu seller URL
- `https://facebook.com/vincenzo.ravo` — confirmá tu handle
- `https://discord.com/users/daimaku` — Discord no tiene perfiles públicos canónicos. Considerá usar tu invite a un server o sacarlo.

## Deploy en hosting reseller (cPanel)

### Opción simple: subir manualmente
1. `npm run build`
2. Subir TODO el contenido de `dist/` a `public_html/` por FTP/SFTP.
3. Tu `modal/contact.php` (del sitio anterior) lo dejás en `public_html/modal/` cuando armemos `/contact`.

### Opción profesional: GitHub Actions + FTP
Te lo armo cuando estés listo para automatizar.

## Próximos pasos

1. Levantar el proyecto local y verlo en `npm run dev`.
2. Subir tu logo a `public/logo.svg` y activar la línea en `Brand.astro`.
3. Agregar `og-image.jpg` (1200×630) en `public/` para previews sociales.
4. Empezar a construir páginas internas — sugiero el orden: `/about` → `/resume` → `/contact` → `/work` → `/services` → `/notes`.
