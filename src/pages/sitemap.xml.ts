/**
 * /sitemap.xml, built from the pages themselves: every page whose <Seo> has a
 * path and is not marked noindex is listed. Hiding a page from Google
 * (noindex) also takes it out of the sitemap, so the two can't disagree.
 */
import type { APIRoute } from 'astro';

const sources = import.meta.glob('./**/*.astro', { query: '?raw', import: 'default', eager: true }) as Record<string, string>;

export const GET: APIRoute = ({ site }) => {
  const base = (site?.href ?? 'https://priscillazaehringer.com/').replace(/\/$/, '');
  const paths = Object.values(sources)
    .map((src) => src.match(/<Seo\b[^>]*>/)?.[0])
    .filter((tag): tag is string => !!tag && !/\snoindex\b/.test(tag))
    .map((tag) => tag.match(/\spath="([^"]+)"/)?.[1])
    .filter((p): p is string => !!p)
    .sort((a, b) => (a === '/' ? -1 : b === '/' ? 1 : a.localeCompare(b)));

  const body =
    '<?xml version="1.0" encoding="UTF-8"?>\n' +
    '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n' +
    paths.map((p) => `  <url><loc>${base}${p === '/' ? '/' : p}</loc></url>`).join('\n') +
    '\n</urlset>\n';
  return new Response(body, { headers: { 'Content-Type': 'application/xml; charset=utf-8' } });
};
