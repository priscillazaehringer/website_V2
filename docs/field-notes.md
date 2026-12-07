# Marketing Field Notes: how it fits together

The podcast lives on the **Field Notes page** (`/field-notes`): what the show is, buttons to the major
platforms, and a large player. The **blog** is SEO articles written from the episodes, one page each at
`/field-notes/<slug>`, listed newest first on `/episodes`.

## The pieces

| File | What it is |
| --- | --- |
| `src/config.ts` | The launch switch (`FIELD_NOTES_LAUNCHED`) and the show's platform links and player (`FIELD_NOTES_SHOW`) |
| `src/content/field-notes/<slug>.md` | One blog post. The file name is the web address |
| `src/content/field-notes/_example.md` | Every field a post can use. Never published |
| `src/pages/field-notes/[slug].astro` | The post layout (from the old episode template) |
| `src/pages/episodes.astro` | The archive. Shows "Until then" until the first post exists |
| `src/components/FieldNotesSidebar.astro` | The sidebar on every post. Edit once, every post updates |

## Publishing a post

Send Claude the article (Google Doc, Notion page or pasted text), plus whatever you have of:
SEO title, meta description, publish date, episode number and player link, key takeaways,
links mentioned, a couple of Q&As, image, Pinterest graphic, transcript.

Claude adds the file; the page, the archive listing, previous/next links, Google data (BlogPosting,
FAQ) and the sitemap all follow from it. Set `draft: true` to keep a post off the site.

## Launch day

1. In `src/config.ts`, set `FIELD_NOTES_LAUNCHED = true`: the Field Notes page, the archive and
   every post open to Google and join the sitemap.
2. Fill in `FIELD_NOTES_SHOW`: the "links are coming" line turns into platform buttons and the large
   player appears under the hero.
3. Update the "launching in 2027" wording on the Field Notes and archive pages.

The sitemap is written after every build from the finished pages (`integrations/sitemap.mjs`),
so it always matches what Google is allowed to see.
