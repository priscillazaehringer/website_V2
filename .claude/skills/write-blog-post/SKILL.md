---
name: write-blog-post
description: Turn a podcast episode (a Marketing Field Notes episode, or a show Priscilla guested on or took over) into an SEO blog post for priscillazaehringer.com/blog. Use when given a transcript, show notes or a draft and asked for a blog post, article or "SEO post", or when revising one.
---

# Write a blog post from a podcast episode

Posts are SEO articles written from podcast episodes. Each post is one Markdown file in
`src/content/field-notes/<slug>.md` and appears at `/blog/<slug>`. The page, the archive listing,
prev/next links, Google data (BlogPosting, FAQ) and the sitemap all follow from that file.
`src/content/field-notes/_example.md` lists every field. See `docs/field-notes.md` for how the pieces fit.

## 1. Gather

From the person: the transcript (required), plus any of: which show it's from and the episode link,
episode number (Field Notes only), player embed URL, image, a search phrase they want to target.
If the episode link or embed is missing, write the post anyway and list what's missing at the end.

## 2. Pick one search phrase

Choose the phrase a business owner would type to find this episode's main idea, ideally close to
Priscilla's services (fractional CMO, marketing strategy and support, Meta ads, podcast launch).
Use it in: the file name (short, lowercase, hyphens), `seoTitle` (under ~60 characters),
`description` (~150 characters), the headline, the first section, and at least one H2.
Don't repeat it unnaturally.

## 3. Write the article

This is an original article built from the episode, not a cleaned-up transcript.

- **Voice:** Priscilla's: first person, plain, warm, direct, short paragraphs. Keep her memorable
  lines and phrases word for word (e.g. a refrain like "Recognition, not identification") and her
  examples. Don't add claims, numbers or stories she didn't say.
- **Structure:** open with the episode's hook; a short line on who she is and why she has this view;
  then H2 sections. Write H2s the way people search ("What Meta's personal attributes policy means
  for health ads"), not clever labels. End with the takeaway and one line linking to the matching
  service page (`/support` or `/podcast`).
- **Leave out:** time-limited promos (live trainings, dates, "this Monday"), "you're listening to",
  YouTube/audio asides, filler.
- **Accuracy:** anything about a platform's rules (Meta, Google, Apple) gets checked against the
  official page and linked. Soften advice into what she does ("I use...") rather than guarantees.
- **Privacy:** no client names or details she didn't make public in the episode.
- **Formatting:** bold a few key phrases; avoid em dashes and walls of bullets.

## 4. Fill the extras

- `takeaways`: 3 to 5 full sentences someone could quote on their own.
- `faq`: 3 or 4 questions people actually ask, answered in 1 to 3 sentences, consistent with the article.
- `links`: sources cited, the host's site for guest shows, tools mentioned.
- **Guest or takeover episode:** set `source: { show: "...", url: "..." }`, credit and link the host
  in the opening, and suggest Priscilla ask the host to link back to the post.
- **Field Notes episode:** set `number`, `embed` and `listen`; add `timestamps` and `transcript` if given.
- `date`: the day the post is published.

## 5. Check and publish

1. `npx astro build` must finish without errors. Check `dist/blog/<slug>.html`: title, description,
   one h1, the FAQ data parses.
2. Read the post once more for voice: does it sound like her talking?
3. Commit on the working branch and push for a Vercel preview. Give Priscilla the preview and the
   post text for review. Merge to `main` only when she explicitly says so.

Until `FIELD_NOTES_LAUNCHED` (or the blog's own switch) in `src/config.ts` is on, blog pages are
hidden from Google and left out of the sitemap. Say which state it's in when handing over.
