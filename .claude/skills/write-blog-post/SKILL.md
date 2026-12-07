---
name: write-blog-post
description: Write or revise an SEO blog post for priscillazaehringer.com/blog, built to rank in Google and be cited by AI assistants (ChatGPT, Gemini, Perplexity, Claude, Google AI Overviews). Use for any blog post, article or "SEO post": from a podcast transcript (Marketing Field Notes or a show Priscilla was on), from notes or a draft, or from a topic.
---

# Write a blog post

Each post is one Markdown file, `src/content/blog/<slug>.md`, shown at `/blog/<slug>`.
The page, byline, author bio, archive listing, prev/next links, Google data (BlogPosting, FAQ)
and sitemap entry all follow from that file. `src/content/blog/_example.md` lists every field;
`docs/blog.md` explains how the pieces fit.

## 1. Gather

Ask for whatever is missing that only Priscilla has: the source material (transcript, notes, draft,
or her own take on the topic), which show an episode is from and its link, any image, and any phrase
she wants to target. Then write with what you have and list the gaps at the end.

## 2. Choose the target phrase and the questions around it

- **Primary phrase:** what a small business owner would type into Google or ask an AI to find this
  post's main idea, ideally close to her services (fractional CMO, marketing strategy and support,
  Meta ads, funnels, podcast launch). Prefer a specific, lower-competition phrase over a broad one.
  If a keyword tool is connected (Semrush, Ahrefs, Ubersuggest) or a Keysearch API key is saved, check
  volume and difficulty; otherwise say the choice is a judgment call.
- **Wording people search:** search the phrase and its variants and note the words that rank and the
  questions people ask (e.g. people type "Facebook ads" more than "Meta ads"; "ad rejected"; the
  policy's name). Work those words into headings, the intro, the copy and the FAQ, naturally.
- **Related questions ("fan-out"):** 4 to 8 variations and follow-up questions people ask around it.
  These become H2s and FAQ entries.
- **Search intent:** search the primary phrase and look at what ranks (how-to, list, comparison,
  opinion). Match that format, and note anything the top results cover that the post should too.

## 3. Write

This is an original article. From an episode, it's built from what she said, not a cleaned-up transcript.

- **Expand, don't transcribe:** take the main ideas ("the meat and potatoes") and her best lines, then
  expand each one: explain why it's true, add a worked example, and back it up with outside research
  (official platform docs, studies, reputable articles), linked inline. Each section should add
  something the episode didn't say out loud. Length is fine when every section earns its place;
  useful additions are rewrite examples, a short checklist, related rules, common mistakes.
- **Voice:** Priscilla's: first person, plain, warm, direct. Keep her memorable lines word for word and
  her real examples. Never add claims, stories or numbers she didn't give you.
- **Intro:** open with a hook, then say plainly what the post is about and who it's for (put the
  primary phrase here) before any thesis or "short version"; a first-time reader should never meet
  the main idea before knowing the topic. Then one line on why she knows this.
- **Sections:** H2s phrased the way people search; H3s where a section has parts. Mix questions and
  statements: make a heading a question only when the section answers a real search (use the
  fan-out questions, about half the H2s at most); examples, stories and the wrap-up get plain
  statements. Headings in sentence case. **Start every section with a one- or two-sentence direct answer**, then the detail. That
  opening is what readers skim and what AI tools quote.
- **Paragraphs:** two or three sentences, one idea each. Bold a few key phrases. No em dashes, no
  walls of bullets.
- **Sounds human, not AI:** avoid stock phrases like "written that way on purpose", "here's the
  thing", "the truth is", "let's dive in", "game-changer", "unlock", "navigate", "landscape",
  "in today's world", "it's worth noting", "that's where X comes in", and stacks of "not X, it's Y"
  lines (keep her own signature contrasts). Avoid lists of three adjectives and tidy one-line
  paragraphs that only restate. Read it aloud: if Priscilla wouldn't say it, rewrite it.
- **Emojis:** only where she asks for them (e.g. ✍️ before quoted ad lines, a face on a playful aside).
- **Examples:** concrete and real (her campaigns, her clients' situations without names).
- **Stats:** only numbers she gave or that you verified, each linked to the original source,
  preferably from the last 12 months. Common claims without a solid source get soft wording
  ("you'll often hear") or get cut.
- **Accuracy:** check anything about a platform's rules (Meta, Google, Apple) against the official
  page and link it. Frame advice as what she does, not guarantees.
- **Leave out:** time-limited promos (trainings, dates, "this Monday"), "you're listening to", asides
  about audio or video, client details she didn't make public.
- **Links:** link to everything that helps the reader. Internal: her service pages (`/support`,
  `/podcast`), `/about`, `/field-notes`, the free workbook (`/#workbook`) where podcasting comes up,
  and other blog posts on related topics (check `src/content/blog/`). Use descriptive anchor text
  and the final address (`/support`, never `/support.html`). External: every source, platform
  policy, tool, and the host of a guest show. External links open in a new tab automatically.
- **Linking back:** when a new post relates to existing ones, add a link to the new post from the
  most relevant older post too.
- **Health and wellness posts go to Whitney:** health, nutrition, and wellness practitioners are
  Whitney Bateson's clients; Priscilla's own services are for everyone else. On any post aimed at
  them: set `audience: health` (the sidebar then leads with Whitney's done-for-you funnels and labels
  the 1:1 box "Outside health and wellness?"); say plainly when a process or client story comes
  from Whitney's done-for-you funnel service; put one `<aside class="note-callout">` pointing to
  `https://whitneybateson.com` right after the section that describes that process; and split the
  closing line two ways (practitioners to Whitney, other fields to `/support`). Never send health
  practitioners to Priscilla's inquiry form.
- **Ending:** the main takeaway in a line or two, then one sentence linking to the matching service
  (on health posts, the two-way split above).

## 4. Frontmatter

- `seoTitle`: 55 characters or fewer, primary phrase near the start, unique on the site.
- `description`: about 105 to 120 characters, includes a related phrase, makes someone want to click.
- `title`: the on-page headline, in title case like a book title ("How to Write Meta Ads for Health
  and Nutrition Practices"); can be longer and more natural than `seoTitle`.
- Slug (file name): keywords only, 3 to 5 words, lowercase with hyphens, no filler words
  ("how", "to", "in", "and", "for"). E.g. `meta-ads-health-nutrition`. Never change it once published.
- `takeaways`: 4 to 6 entries written like a glossary for a first-time reader: start each with the
  bolded term (`**Hook:** ...`), define it in plain words, then say what it means for the reader.
  Define any jargon the post uses (hook, lead magnet, cold ad, the platform policy's name). Each
  entry makes sense quoted on its own. `**bold**` renders in takeaways only.
- `faq`: 3 or 4 real questions from the fan-out list, answered in 1 to 3 sentences.
- `links`: sources cited, the host's site for guest shows, tools mentioned.
- `date`: publish day. When revising a published post with real new information, set `updated`.
- `category`: one of `BLOG_CATEGORIES` in `src/config.ts` (Meta ads, Funnels & email, Marketing
  strategy, Podcasting). Don't invent new ones; suggest one to Priscilla if nothing fits.
- **Images in the article:** for longer posts, 1 or 2 photos between sections to break up the text
  (crop to 16:9, 1600x900 `.webp` at `/assets/img/blog/<slug>-<name>.webp`, written as
  `<img src="..." width="1600" height="900" loading="lazy" alt="...">` so the page doesn't shift while it loads). Suggest search
  phrases if she hasn't sent any.
- **Placing pieces:** the key takeaways and the episode player go right after the intro automatically.
  Put `::workbook` on its own line to place the podcast workbook callout where it fits (posts that touch
  on podcasting or content); `::takeaways` or `::player` move those pieces if needed. Use at most one
  callout in the article body besides the workbook.
- **Cover image (required):** a real photo with no text on it (Priscilla's preference), saved as
  `public/assets/img/blog/<slug>.webp` at 1600x900: crop to 16:9 keeping the subject in frame, resize,
  and compress with sharp (quality ~82), then look at it. If she hasn't sent one, suggest 3 or 4
  stock search phrases that fit the post (no scales, before/after or diagnosis imagery for health
  topics) and ask her to pick one; remind her to use photos licensed for commercial use. Write
  `imageAlt` describing the photo. Only as a fallback, `node scripts/make-cover.mjs <slug>` makes a
  branded text cover.
- `workbook`: the free podcast workbook callout appears on Podcasting posts automatically. Set
  `workbook: show` on any other post where a podcast comes up naturally; `hide` to turn it off.
- **From a Field Notes episode:** `number`, `embed`, `listen`; `timestamps` and `transcript` if given.
- **From another show:** `source: { show, url }`; credit and link the host in the intro, and suggest
  she ask the host to link back to the post.

## 5. Check and hand over

1. `npx astro build` finishes without errors. In `dist/blog/<slug>.html` check: the title length,
   the description, one h1, and that the structured data parses.
2. Reread for voice and for direct answers at the top of each section.
3. Commit on the working branch, push, and give Priscilla the Vercel preview plus the target phrase,
   the fan-out questions used, and any gaps (image, episode link, sources). Merge to `main` only
   when she explicitly says so.

While `BLOG_LAUNCHED` in `src/config.ts` is false, the blog is hidden from Google, the sitemap and
the menu. Say which state it's in when handing over.
