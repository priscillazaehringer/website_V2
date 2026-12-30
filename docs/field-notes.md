# Marketing Field Notes (the podcast)

The podcast lives on the **Field Notes page** (`/field-notes`): what the show is, buttons to the
major platforms, and a large player. Blog posts written from episodes live in the blog
(see `docs/blog.md`) and set `number:` to the episode they come from.

The page is already open to Google and in the sitemap, so people can find it and sign up before launch.

## Launch day

1. Fill in `FIELD_NOTES_SHOW` in `src/config.ts`: the "links are coming" line turns into platform buttons and the
   large player appears under the hero.
2. Update the "launching in 2027" wording on the Field Notes page and in `src/components/BlogSidebar.astro`.

The sitemap is written after every build from the finished pages (`integrations/sitemap.mjs`),
so it always matches what Google is allowed to see.
