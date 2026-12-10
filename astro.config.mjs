// @ts-check
import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';

// GitHub Pages (sitio de proyecto). Al tener dominio propio:
// site = 'https://dominio.mx' y base = '/'.
const SITE = 'https://publifix.github.io';
const BASE = '/plaza-rio-web';

export default defineConfig({
  site: SITE,
  base: BASE,
  trailingSlash: 'ignore',
  build: { format: 'directory' },
  integrations: [
    sitemap({
      filter: (page) => !/\/(gracias|404)\/?$/.test(page),
    }),
    {
      name: 'plaza-rio:bloqueos',
      hooks: {
        'astro:build:done': async ({ logger }) => {
          const { bloqueosDePublicacion } = await import('./src/site.config.ts');
          const faltan = bloqueosDePublicacion();
          if (faltan.length) {
            logger.warn(
              `Faltan datos que bloquean la publicación definitiva (src/site.config.ts):\n  - ${faltan.join('\n  - ')}`,
            );
          }
        },
      },
    },
  ],
});
