import type { APIRoute } from 'astro';
import { SITE_IS_DRAFT } from '../lib/site';

// While the site is a draft, block every crawler. At launch (SITE_IS_DRAFT = false)
// it opens up and points at the sitemap.
export const GET: APIRoute = ({ site }) => {
  const body = SITE_IS_DRAFT
    ? 'User-agent: *\nDisallow: /\n'
    : `User-agent: *\nAllow: /\n\nSitemap: ${new URL('sitemap-index.xml', site).href}\n`;
  return new Response(body, { headers: { 'Content-Type': 'text/plain; charset=utf-8' } });
};
