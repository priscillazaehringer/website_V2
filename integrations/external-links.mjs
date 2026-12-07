/**
 * After every build, make every link that leaves the site open in a new tab
 * (target="_blank" rel="noopener"), on every page and in every blog post.
 * Links to priscillazaehringer.com, mailto: and tel: links are left alone.
 */
import { readdir, readFile, writeFile } from 'node:fs/promises';
import { join } from 'node:path';
import { fileURLToPath } from 'node:url';

const OWN = /^https?:\/\/(www\.)?priscillazaehringer\.com(\/|$)/i;

async function htmlFiles(dir) {
  const out = [];
  for (const e of await readdir(dir, { withFileTypes: true })) {
    const p = join(dir, e.name);
    if (e.isDirectory()) out.push(...(await htmlFiles(p)));
    else if (e.name.endsWith('.html')) out.push(p);
  }
  return out;
}

export function markExternal(html) {
  return html.replace(/<a\s[^>]*>/gi, (tag) => {
    const href = tag.match(/\shref="([^"]*)"/i)?.[1];
    if (!href || !/^https?:\/\//i.test(href) || OWN.test(href)) return tag;
    let t = tag;
    if (!/\starget=/i.test(t)) t = t.replace(/>$/, ' target="_blank">');
    if (/\srel="/i.test(t)) {
      if (!/\srel="[^"]*\bnoopener\b/i.test(t)) t = t.replace(/\srel="/i, ' rel="noopener ');
    } else t = t.replace(/>$/, ' rel="noopener">');
    return t;
  });
}

export default function externalLinks() {
  return {
    name: 'external-links',
    hooks: {
      'astro:build:done': async ({ dir, logger }) => {
        let changed = 0;
        for (const f of await htmlFiles(fileURLToPath(dir))) {
          const s = await readFile(f, 'utf8');
          const n = markExternal(s);
          if (n !== s) { await writeFile(f, n); changed++; }
        }
        logger.info(`external links open in a new tab (${changed} pages updated)`);
      },
    },
  };
}
