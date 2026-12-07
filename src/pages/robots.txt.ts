import type { APIRoute } from 'astro';
import { SITE_IS_DRAFT } from '../lib/site';

// While the site is a draft, block search engines but let link-preview bots through,
// so links shared on Facebook, Discord, WhatsApp etc. still show a title and image.
// At launch (SITE_IS_DRAFT = false) it opens up and points at the sitemap.
const PREVIEW_BOTS = ['facebookexternalhit', 'Facebot', 'meta-externalagent', 'Twitterbot', 'Discordbot', 'WhatsApp', 'Slackbot-LinkExpanding', 'LinkedInBot', 'TelegramBot'];
export const GET: APIRoute = ({ site }) => {
  const body = SITE_IS_DRAFT
    ? PREVIEW_BOTS.map((b) => `User-agent: ${b}\nAllow: /\n`).join('\n') + '\nUser-agent: *\nDisallow: /\n'
    : `User-agent: *\nAllow: /\n\nSitemap: ${new URL('sitemap-index.xml', site).href}\n`;
  return new Response(body, { headers: { 'Content-Type': 'text/plain; charset=utf-8' } });
};
