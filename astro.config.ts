import { defineConfig } from 'astro/config';
import { SITE } from './src/config/site';

// https://docs.astro.build/en/reference/configuration-reference/
export default defineConfig({
  // Brukes til kanoniske lenker og sitemap. Byttes i src/config/site.ts når domenet er klart.
  site: SITE.url,

  // Bare norsk nå. Engelsk legges til ved å føye 'en' til locales og lage src/pages/en/.
  // Norsk ligger på roten (/pris), engelsk vil ligge under /en/ (/en/pricing).
  i18n: {
    locales: ['nb'],
    defaultLocale: 'nb',
    routing: {
      prefixDefaultLocale: false,
    },
  },
});
