# Blog

The blog lives at `/blog`, separate from the podcast. Some posts are written from podcast episodes
(Marketing Field Notes, or shows Priscilla was on); others stand on their own.

| File | What it is |
| --- | --- |
| `src/config.ts` | `BLOG_LAUNCHED`: while false, the blog is hidden from Google, the sitemap and the menu |
| `src/content/blog/<slug>.md` | One post. The file name is the web address: `/blog/<slug>` |
| `src/content/blog/_example.md` | Every field a post can use. Never published |
| `src/pages/blog/[slug].astro` | The post layout: byline, takeaways, article, FAQ, author bio, sidebar |
| `src/pages/blog.astro` | The archive, newest first |
| `src/components/BlogSidebar.astro` | The sidebar on every post |
| `src/pages/blog/category/[category].astro` | One page per category; hidden from Google until it has 3 posts |
| `integrations/remark-blog-slots.mjs` | Puts the key takeaways (`**bold**` allowed) and episode player after the intro; `::workbook` on its own line places the workbook callout |
| `scripts/make-cover.mjs` | Makes a branded 1600x900 cover from a post's title: `node scripts/make-cover.mjs <slug>` |
| `integrations/external-links.mjs` | Makes every outside link on the site open in a new tab |
| `.claude/skills/write-blog-post/` | The Skill Claude follows to write a post |

## Categories and covers

Every post has one category (set in `src/config.ts`: Meta ads, Funnels & email, Marketing strategy,
Podcasting) and a cover photo (no text; Claude crops it to 1600x900). If you don't have one, Claude
suggests stock search terms. A branded text cover can be generated as a fallback.

## Post layout

Photo header with the title, then: intro, key takeaways, episode player ("Prefer to listen?"),
the article (with photos between sections where they help), the Q&A, links and sources, the author bio,
and related posts. Titles are in title case; section headings mix questions and statements.

## Publishing a post

Send Claude the material (a podcast transcript, notes, a draft, or just the topic and your thoughts).
Claude writes the post with the write-blog-post Skill, pushes it for a Vercel preview, and merges it
once you approve. Set `draft: true` to keep a post off the site entirely.

## Making the blog public

Set `BLOG_LAUNCHED = true` in `src/config.ts`. The blog and every post open to Google, join the
sitemap, and a "Blog" link appears in the menu and footer.
