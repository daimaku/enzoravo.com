// socials.ts — perfiles sociales del footer.
// Cada uno trae su SVG inline para no depender de un icon font (FontAwesome / etc).
// Esto mantiene el sitio ligero (un solo HTTP request por página, todo SSR).
//
// Si `href` está vacío (''), el ícono NO se muestra en el footer.
// ArtStation y Sketchfab (arte 3D) quedan listos: completá el href cuando tengas el perfil.
// Sus íconos son genéricos de línea (atril / cubo en órbita), no los logos oficiales.

export interface Social {
  id: string;
  label: string;
  href: string;
  icon: string; // SVG markup
}

export const socials: Social[] = [
  {
    id: 'github',
    label: 'GitHub',
    href: 'https://github.com/daimaku',
    icon: '<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M12 .5C5.65.5.5 5.65.5 12c0 5.08 3.29 9.39 7.86 10.91.58.11.79-.25.79-.56v-2c-3.2.69-3.87-1.36-3.87-1.36-.52-1.32-1.27-1.67-1.27-1.67-1.04-.71.08-.7.08-.7 1.15.08 1.76 1.18 1.76 1.18 1.02 1.76 2.69 1.25 3.35.96.1-.74.4-1.25.73-1.54-2.55-.29-5.24-1.28-5.24-5.7 0-1.26.45-2.29 1.18-3.1-.12-.29-.51-1.46.11-3.04 0 0 .96-.31 3.15 1.18.92-.26 1.9-.39 2.88-.39.98 0 1.96.13 2.88.39 2.19-1.49 3.15-1.18 3.15-1.18.62 1.58.23 2.75.11 3.04.74.81 1.18 1.84 1.18 3.1 0 4.43-2.69 5.41-5.25 5.69.41.36.78 1.06.78 2.13v3.16c0 .31.21.67.79.56 4.57-1.52 7.86-5.83 7.86-10.91C23.5 5.65 18.35.5 12 .5z"/></svg>',
  },
  {
    id: 'linkedin',
    label: 'LinkedIn',
    href: 'https://www.linkedin.com/in/vincenzo-ravo/',
    icon: '<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M20.45 20.45h-3.55v-5.57c0-1.33-.02-3.04-1.85-3.04-1.85 0-2.13 1.45-2.13 2.94v5.67h-3.55V9h3.41v1.56h.05c.47-.9 1.63-1.85 3.36-1.85 3.6 0 4.26 2.37 4.26 5.45v6.29zM5.34 7.43a2.06 2.06 0 1 1 0-4.12 2.06 2.06 0 0 1 0 4.12zM7.12 20.45H3.56V9h3.56v11.45zM22.22 0H1.77C.79 0 0 .77 0 1.72v20.56C0 23.23.79 24 1.77 24h20.45c.98 0 1.78-.77 1.78-1.72V1.72C24 .77 23.2 0 22.22 0z"/></svg>',
  },
  {
    id: 'youtube',
    label: 'YouTube',
    href: 'https://www.youtube.com/@VincenzoRavo/videos',
    icon: '<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M23.5 6.2a3 3 0 0 0-2.1-2.1C19.5 3.6 12 3.6 12 3.6s-7.5 0-9.4.5A3 3 0 0 0 .5 6.2C0 8.1 0 12 0 12s0 3.9.5 5.8a3 3 0 0 0 2.1 2.1c1.9.5 9.4.5 9.4.5s7.5 0 9.4-.5a3 3 0 0 0 2.1-2.1C24 15.9 24 12 24 12s0-3.9-.5-5.8zM9.6 15.6V8.4l6.2 3.6-6.2 3.6z"/></svg>',
  },
  {
    id: 'x',
    label: 'X',
    href: 'https://twitter.com/vincenzo_ravo',
    icon: '<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231 5.45-6.231zm-1.161 17.52h1.833L7.084 4.126H5.117L17.083 19.77z"/></svg>',
  },
  {
    id: 'email',
    label: 'Email',
    href: 'mailto:support@enzoravo.com',
    icon: '<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M2 4h20a2 2 0 0 1 2 2v12a2 2 0 0 1-2 2H2a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2zm10 9.5L22 7H2l10 6.5zM2 9v9h20V9l-10 6.5L2 9z"/></svg>',
  },
  {
    id: 'instagram',
    label: 'Instagram',
    href: 'https://instagram.com/vincenzo.ravo',
    icon: '<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M12 2.16c3.2 0 3.58.01 4.85.07 1.17.05 1.8.25 2.23.41.56.22.96.48 1.38.9.42.42.68.82.9 1.38.16.42.36 1.06.41 2.23.06 1.27.07 1.65.07 4.85s-.01 3.58-.07 4.85c-.05 1.17-.25 1.8-.41 2.23-.22.56-.48.96-.9 1.38-.42.42-.82.68-1.38.9-.42.16-1.06.36-2.23.41-1.27.06-1.65.07-4.85.07s-3.58-.01-4.85-.07c-1.17-.05-1.8-.25-2.23-.41a3.71 3.71 0 0 1-1.38-.9 3.71 3.71 0 0 1-.9-1.38c-.16-.42-.36-1.06-.41-2.23C2.17 15.58 2.16 15.2 2.16 12s.01-3.58.07-4.85c.05-1.17.25-1.8.41-2.23.22-.56.48-.96.9-1.38.42-.42.82-.68 1.38-.9.42-.16 1.06-.36 2.23-.41C8.42 2.17 8.8 2.16 12 2.16zM12 0C8.74 0 8.33.01 7.05.07 5.78.13 4.9.33 4.14.63a5.85 5.85 0 0 0-2.13 1.38A5.85 5.85 0 0 0 .63 4.14C.33 4.9.13 5.78.07 7.05.01 8.33 0 8.74 0 12s.01 3.67.07 4.95c.06 1.27.26 2.15.56 2.91.31.79.73 1.46 1.38 2.13a5.85 5.85 0 0 0 2.13 1.38c.76.3 1.64.5 2.91.56C8.33 23.99 8.74 24 12 24s3.67-.01 4.95-.07c1.27-.06 2.15-.26 2.91-.56a5.85 5.85 0 0 0 2.13-1.38 5.85 5.85 0 0 0 1.38-2.13c.3-.76.5-1.64.56-2.91.06-1.28.07-1.69.07-4.95s-.01-3.67-.07-4.95c-.06-1.27-.26-2.15-.56-2.91a5.85 5.85 0 0 0-1.38-2.13A5.85 5.85 0 0 0 19.86.63c-.76-.3-1.64-.5-2.91-.56C15.67.01 15.26 0 12 0zm0 5.84a6.16 6.16 0 1 0 0 12.32 6.16 6.16 0 0 0 0-12.32zM12 16a4 4 0 1 1 0-8 4 4 0 0 1 0 8zm6.4-11.85a1.44 1.44 0 1 0 0 2.88 1.44 1.44 0 0 0 0-2.88z"/></svg>',
  },
  {
    id: 'fab',
    label: 'Fab',
    href: 'https://www.fab.com/sellers/VincenzoRavo',
    icon: '<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M3 3h18v4H7v4h11v4H7v6H3V3z"/></svg>',
  },
  {
    id: 'artstation',
    label: 'ArtStation',
    href: '', // ej: 'https://www.artstation.com/vincenzoravo'
    icon: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="4" y="3" width="16" height="11" rx="1"/><line x1="8" y1="14" x2="5" y2="21"/><line x1="16" y1="14" x2="19" y2="21"/><line x1="12" y1="14" x2="12" y2="18"/></svg>',
  },
  {
    id: 'sketchfab',
    label: 'Sketchfab',
    href: '', // ej: 'https://sketchfab.com/vincenzoravo'
    icon: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 8l4 2v4l-4 2-4-2v-4l4-2z"/><ellipse cx="12" cy="12" rx="10" ry="4.5"/></svg>',
  },
  {
    id: 'facebook',
    label: 'Facebook',
    href: 'https://facebook.com/vincenzo.ravo',
    icon: '<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M24 12.07C24 5.4 18.63 0 12 0S0 5.4 0 12.07c0 6.03 4.39 11.02 10.13 11.93v-8.44H7.08v-3.49h3.05V9.41c0-3.02 1.79-4.69 4.53-4.69 1.31 0 2.69.24 2.69.24v2.97h-1.52c-1.49 0-1.96.93-1.96 1.89v2.26h3.34l-.53 3.49h-2.81V24C19.61 23.09 24 18.1 24 12.07z"/></svg>',
  },
  {
    id: 'discord',
    label: 'Discord',
    href: 'https://discord.com/users/daimaku',
    icon: '<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M20.32 4.37a19.79 19.79 0 0 0-4.89-1.52.07.07 0 0 0-.08.04c-.21.37-.45.86-.61 1.25a18.27 18.27 0 0 0-5.49 0 12.7 12.7 0 0 0-.62-1.25.08.08 0 0 0-.07-.04 19.74 19.74 0 0 0-4.89 1.52.07.07 0 0 0-.03.03A20.27 20.27 0 0 0 .12 18.06a.08.08 0 0 0 .03.06 19.93 19.93 0 0 0 6 3.04.08.08 0 0 0 .08-.03 14.27 14.27 0 0 0 1.23-2 .07.07 0 0 0-.04-.1 13.13 13.13 0 0 1-1.87-.9.07.07 0 0 1-.01-.12 8.85 8.85 0 0 0 .37-.29.07.07 0 0 1 .07-.01c3.92 1.79 8.18 1.79 12.06 0a.07.07 0 0 1 .08.01l.37.3c.04.03.04.1-.01.12a12.36 12.36 0 0 1-1.87.9.07.07 0 0 0-.04.1c.36.7.77 1.36 1.23 2 .02.02.05.04.08.03a19.86 19.86 0 0 0 6-3.04.08.08 0 0 0 .03-.06 20.13 20.13 0 0 0-3.55-13.66.06.06 0 0 0-.03-.03zM8.02 15.33c-1.18 0-2.16-1.09-2.16-2.42s.95-2.41 2.16-2.41 2.18 1.09 2.16 2.41c0 1.34-.96 2.42-2.16 2.42zm7.97 0c-1.19 0-2.16-1.09-2.16-2.42s.95-2.41 2.16-2.41 2.18 1.09 2.16 2.41c0 1.34-.95 2.42-2.16 2.42z"/></svg>',
  },
];
