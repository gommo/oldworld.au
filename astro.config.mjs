// @ts-check
import { defineConfig } from 'astro/config';
import tailwindcss from '@tailwindcss/vite';
import sitemap from '@astrojs/sitemap';

export default defineConfig({
  site: 'https://www.oldworld.au',
  // 'ignore' so /apply and /apply/ both work in dev. Netlify already redirects /apply to /apply/ in production.
  trailingSlash: 'ignore',
  integrations: [sitemap({ filter: (page) => !page.includes('/vote/') })],
  vite: {
    plugins: [tailwindcss()],
  },
  server: {
    port: 5095,
  },
});
