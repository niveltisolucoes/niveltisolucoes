// @ts-check
import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';

export default defineConfig({
  site: 'https://niveltisolucoes.com',
  trailingSlash: 'ignore',
  integrations: [sitemap()],
  build: {
    // CSS em arquivo externo para funcionar com a Content-Security-Policy (style-src 'self')
    inlineStylesheets: 'never',
  },
});
