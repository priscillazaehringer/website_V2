/**
 * Make a branded blog cover (1600x900 .webp) from a post's title and category.
 * Used when a post has no custom cover. Needs Playwright with Chromium (available in Claude's
 * cloud sessions); run from the repo root:
 *
 *   node scripts/make-cover.mjs <slug>
 *
 * Reads src/content/blog/<slug>.md and writes public/assets/img/blog/<slug>.webp.
 * With `coverPhoto: /assets/img/...` in the post, the photo fills the right side of the cover
 * (`coverPhotoPosition` sets the focus, e.g. "50% 20%").
 */
import { createRequire } from 'node:module';
import { readFileSync, mkdirSync, writeFileSync, mkdtempSync, rmSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { resolve } from 'node:path';
import sharp from 'sharp';

const require = createRequire(import.meta.url);
const { chromium } = require('playwright');

const slug = process.argv[2];
if (!slug) { console.error('Usage: node scripts/make-cover.mjs <slug>'); process.exit(1); }
const md = readFileSync(`src/content/blog/${slug}.md`, 'utf8');
const field = (k) => md.match(new RegExp(`^${k}:\\s*"?(.*?)"?\\s*$`, 'm'))?.[1];
const title = field('coverTitle') ?? field('title');
const category = field('category') ?? '';
const photo = field('coverPhoto');
const photoPos = field('coverPhotoPosition') ?? '50% 30%';

// Mulberry for Meta ads and Podcasting, forest green for the rest, so the archive has some rhythm.
const bg = { 'Meta ads': '#742D47', Podcasting: '#742D47' }[category] ?? '#254B3D';
const font = (f) => 'file://' + resolve('public/assets/fonts', f);
const esc = (t) => t.replace(/&/g, '&amp;').replace(/</g, '&lt;');

const html = `<!doctype html><html><head><style>
@font-face { font-family: Golden; src: url(${font('golden-batch.woff2')}); }
@font-face { font-family: Hanken; src: url(${font('hanken-grotesk-var.woff2')}); font-weight: 100 900; }
* { margin: 0; box-sizing: border-box; }
body { width: 1600px; height: 900px; background: ${bg}; color: #FAF9F6; font-family: Hanken; display: flex; }
.text { flex: 1; display: flex; flex-direction: column; justify-content: space-between; padding: 110px ${photo ? 72 : 120}px 100px 120px; }
.photo { width: 46%; height: 100%; object-fit: cover; object-position: ${photoPos}; }
.kicker { font-size: 30px; letter-spacing: .14em; text-transform: uppercase; color: #E9C9A1; font-weight: 600; }
h1 { font-family: Golden; font-weight: 400; font-size: ${photo ? (title.length > 50 ? 70 : 82) : (title.length > 60 ? 92 : 108)}px; line-height: 1.05; max-width: 1280px; }
.by { display: flex; justify-content: space-between; align-items: flex-end; font-size: 32px; }
.by b { font-family: Golden; font-weight: 400; font-size: 44px; }
.rule { width: 120px; height: 6px; background: #C69B55; border-radius: 3px; }
</style></head><body>
<div class="text">
<div class="kicker">${esc(category || 'Blog')}</div>
<h1>${esc(title)}</h1>
<div class="by"><b>Priscilla Zaehringer</b><span class="rule"></span></div>
</div>
${photo ? `<img class="photo" src="file://${resolve('public' + photo)}">` : ''}
</body></html>`;

const browser = await chromium.launch();
const page = await browser.newPage({ viewport: { width: 1600, height: 900 } });
// Load from a file so the page may read the local font files.
const tmp = mkdtempSync(join(tmpdir(), 'cover-'));
writeFileSync(join(tmp, 'cover.html'), html);
await page.goto('file://' + join(tmp, 'cover.html'), { waitUntil: 'load' });
await page.evaluate(() => document.fonts.ready);
const png = await page.screenshot({ type: 'png' });
await browser.close();
rmSync(tmp, { recursive: true, force: true });

mkdirSync('public/assets/img/blog', { recursive: true });
const out = `public/assets/img/blog/${slug}.webp`;
await sharp(png).webp({ quality: 86 }).toFile(out);
console.log('wrote', out);
