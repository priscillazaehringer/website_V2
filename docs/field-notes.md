# Marketing Field Notes (the podcast)

The podcast lives on the **Field Notes page** (`/field-notes`): what the show is, buttons to the
major platforms, and a large player. Blog posts written from episodes live in the blog
(see `docs/blog.md`) and set `number:` to the episode they come from.

## Launch day

1. In `src/config.ts`, set `FIELD_NOTES_LAUNCHED = true`: the Field Notes page opens to Google
   and joins the sitemap.
2. Fill in `FIELD_NOTES_SHOW`: the "links are coming" line turns into platform buttons and the
   large player appears under the hero.
3. Update the "launching in 2027" wording on the Field Notes page and in `src/components/BlogSidebar.astro`.

The sitemap is written after every build from the finished pages (`integrations/sitemap.mjs`),
so it always matches what Google is allowed to see.
