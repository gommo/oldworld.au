// @ts-check
import { defineConfig } from 'astro/config';
import tailwindcss from '@tailwindcss/vite';
import sitemap from '@astrojs/sitemap';
import { unified } from '@astrojs/markdown-remark';
import remarkDocs from './src/lib/remark-docs.mjs';

export default defineConfig({
  site: 'https://www.oldworld.au',
  trailingSlash: 'always',
  integrations: [sitemap()],
  markdown: {
    // unified (remark) processor so docs/ links and titles can be rewritten by remark-docs
    processor: unified({ remarkPlugins: [remarkDocs] }),
  },
  vite: {
    plugins: [tailwindcss()],
  },
  server: {
    port: 5095,
  },
});
