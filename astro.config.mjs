// @ts-check
import { defineConfig } from 'astro/config';
import tailwindcss from '@tailwindcss/vite';
import sitemap from '@astrojs/sitemap';

export default defineConfig({
  site: 'https://www.oldworld.au',
  trailingSlash: 'always',
  // /survey-results/ is unlisted: shared by link only, kept out of the sitemap.
  integrations: [sitemap({ filter: (page) => !page.includes('/survey-results/') })],
  vite: {
    plugins: [tailwindcss()],
  },
  server: {
    port: 5095,
  },
});
