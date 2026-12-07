/**
 * Places blog-post pieces inside the article itself, so they sit where readers (and Google) expect:
 *
 *   ::takeaways   the Key takeaways box (from the post's `takeaways`)
 *   ::player      the episode player (from `embed`, plus `listen` links), labeled "Prefer to listen?"
 *   ::workbook    the free podcast workbook callout
 *
 * Write a marker on its own line to place a piece. Without markers, the takeaways and then the
 * player go right before the first ## heading, i.e. after the intro.
 * Only touches Markdown files in src/content/blog/.
 */
const esc = (s) => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
// Takeaways may bold a term with **double asterisks**, e.g. "**Hook:** the first line of an ad".
const inline = (s) => esc(s).replace(/\*\*(.+?)\*\*/g, '<strong>$1</strong>');

function takeawaysHtml(items) {
  if (!items?.length) return '';
  return `<div class="takeaways"><h2>Key takeaways</h2><ul>${items.map((t) => `<li>${inline(t)}</li>`).join('')}</ul></div>`;
}

function playerHtml(fm) {
  if (!fm.embed) return '';
  const links = [['Apple Podcasts', fm.listen?.apple], ['Spotify', fm.listen?.spotify], ['YouTube', fm.listen?.youtube]]
    .filter(([, u]) => u).map(([n, u]) => `<a href="${esc(u)}">${n}</a>`).join('<span class="sep">|</span>');
  const show = fm.source?.show ? ` on ${esc(fm.source.show)}` : '';
  return `<figure class="player-embed"><figcaption>Prefer to listen? Here's the episode${show}.</figcaption>`
    + `<iframe src="${esc(fm.embed)}" height="${Number(fm.embedHeight) || 152}" loading="lazy" title="Listen to the episode"`
    + ` allow="autoplay *; clipboard-write; encrypted-media *; picture-in-picture" allowfullscreen></iframe>`
    + (links ? `<p class="platforms">${links}</p>` : '') + `</figure>`;
}

export const workbookHtml = `<aside class="wb-callout" aria-label="Free podcast workbook">`
  + `<img src="/assets/img/workbook-mockup.webp" width="982" height="657" loading="lazy" alt="Pages from the Start a Podcast workbook">`
  + `<div><p class="wb-h">Thinking about a podcast? Decide in 30 minutes.</p>`
  + `<p>This short workbook helps you decide whether a podcast belongs in your marketing, before you buy a microphone.</p>`
  + `<a class="btn" href="/#workbook">Get the free workbook</a></div></aside>`;

const markerOf = (node) =>
  node.type === 'paragraph' && node.children.length === 1 && node.children[0].type === 'text'
    ? node.children[0].value.trim().match(/^::(takeaways|player|workbook)$/)?.[1] : undefined;

export default function remarkBlogSlots() {
  return (tree, file) => {
    const path = String(file.path ?? file.history?.[0] ?? '');
    if (!/src[\\/]content[\\/]blog[\\/]/.test(path)) return;
    const fm = file.data?.astro?.frontmatter ?? {};
    const build = { takeaways: () => takeawaysHtml(fm.takeaways), player: () => playerHtml(fm), workbook: () => workbookHtml };
    const placed = new Set();
    tree.children = tree.children.map((node) => {
      const m = markerOf(node);
      if (!m) return node;
      placed.add(m);
      return { type: 'html', value: build[m]() };
    });
    const auto = ['takeaways', 'player'].filter((k) => !placed.has(k)).map((k) => build[k]()).filter(Boolean);
    if (auto.length) {
      const i = tree.children.findIndex((n) => n.type === 'heading' && n.depth === 2);
      tree.children.splice(i === -1 ? tree.children.length : i, 0, ...auto.map((value) => ({ type: 'html', value })));
    }
  };
}
