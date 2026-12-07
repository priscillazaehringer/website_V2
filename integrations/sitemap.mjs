/**
 * Writes dist/sitemap.xml after every build from the finished pages: a page is listed
 * when it is open to Google (no "noindex") and names its official address (canonical).
 * So hiding a page, or the Field Notes launch switch, updates the sitemap by itself.
 */
import { readdir, readFile, writeFile } from 'node:fs/promises';
import { join } from 'node:path';
import { fileURLToPath } from 'node:url';

async function htmlFiles(dir) {
  const out = [];
  for (const e of await readdir(dir, { withFileTypes: true })) {
    const p = join(dir, e.name);
    if (e.isDirectory()) out.push(...(await htmlFiles(p)));
    else if (e.name.endsWith('.html')) out.push(p);
  }
  return out;
}

export default function sitemap() {
  return {
    name: 'site-sitemap',
    hooks: {
      'astro:build:done': async ({ dir, logger }) => {
        const root = fileURLToPath(dir);
        const urls = [];
        for (const f of await htmlFiles(root)) {
          const head = (await readFile(f, 'utf8')).split('</head>')[0];
          const robots = head.match(/<meta name="robots" content="([^"]*)"/)?.[1] ?? '';
          const canonical = head.match(/<link rel="canonical" href="([^"]*)"/)?.[1];
          if (canonical && !/noindex/.test(robots)) urls.push(canonical);
        }
        const site = 'https://priscillazaehringer.com/';
        urls.sort((a, b) => (a === site ? -1 : b === site ? 1 : a.localeCompare(b)));
        const xml = '<?xml version="1.0" encoding="UTF-8"?>\n'
          + '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n'
          + [...new Set(urls)].map((u) => `  <url><loc>${u}</loc></url>`).join('\n')
          + '\n</urlset>\n';
        await writeFile(join(root, 'sitemap.xml'), xml);
        logger.info(`sitemap.xml: ${urls.length} pages`);
      },
    },
  };
}
