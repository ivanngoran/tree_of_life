import type { APIRoute } from 'astro';
import { isOfficial } from '../lib/env';

export const GET: APIRoute = ({ site }) => {
  const body = isOfficial(site)
    ? `User-agent: *\nAllow: /\nDisallow: /admin/\nSitemap: ${new URL('/sitemap-index.xml', site)}\n`
    : `# Staging or preview: not for search engines\nUser-agent: *\nDisallow: /\n`;
  return new Response(body, { headers: { 'Content-Type': 'text/plain; charset=utf-8' } });
};
