# Marketing Field Notes — episode workflow

How the podcast pages fit together and how to publish a new episode.

## The pieces

| File | What it is |
| --- | --- |
| `/field-notes.html` | Show home: hero with signup, what the show is, topics, host, closing signup. Add a "Latest episodes" section above the closing at launch |
| `/episodes.html` | Show notes archive. Until launch it shows an "Until then" list; replace that section with the episode list (newest first) |
| `/field-notes/episode-template.html` | The template you copy for each new episode |
| `/field-notes/<slug>.html` | One page per published episode |
| `/partials/sidebar.html` | **Shared** episode sidebar (bio, 1:1 support, podcast launch, newsletter) |

**Publishing model:** the site is on Vercel with no build step, so **pushing to `main` deploys live in ~30 seconds**. (Everything is `noindex` until launch.)

## Publish a new episode (weekly)

Send this to Claude, filling in the blanks (attach the audio embed, episode image, and pin graphic if you have them):

```
New Field Notes episode — create the page and publish:
- Episode #:        07
- SEO title:        <how people would search it, e.g. "How to know when to kill an ad">
- Publish date:     Sept 16, 2026
- Duration:         14 min
- Meta description: <~155 chars, what the episode covers + who it's for>
- Player embed:     <paste Spotify/Apple/YouTube embed code, or the links>
- Key takeaways:    <3–5 crisp bullets — the stuff Google/AI will quote>
- Show notes:       <a few paragraphs>
- Timestamps:       00:00 …, 02:15 …, 06:40 …
- Links mentioned:  <list>
- Q&A (optional):   <a couple of natural questions this episode answers, or "skip">
- Transcript:       <paste, or "add later">
- Episode image:    <attach, or "use placeholder">
- Pin graphic:      <attach, or "add later">

Make it the featured "Latest" episode, add it to the archive and sitemap, and push to main.
```

What Claude does with that:

1. Copy `episode-template.html` → `/field-notes/<slug>.html`.
2. Fill in the title, date, duration, player embed, show notes, timestamps, links, transcript.
3. Add/replace the episode image and Pinterest pin.
4. Make it the **featured** episode in "The Latest" on `field-notes.html`, and shift the old featured into the list.
5. Add a card to the archive on `episodes.html` (and bump the count).
6. Wire the previous/next episode links.
7. Commit and push → live on Vercel. You review the deploy.

## Editing the sidebar (changes every episode at once)

The sidebar is a **single shared file**: `/partials/sidebar.html`. Every episode page loads it via
`data-include="/partials/sidebar.html"`, so:

> Edit `/partials/sidebar.html` once → **all** episode pages update automatically.

That covers the bio, the "Get in touch" card, the Lead Stream / Podcast Production promos, the "favorite tools"
list, and the newsletter box. Just say e.g. *"update the favorite tools in the episode sidebar"* and it changes
everywhere.

(Note: sidebar **copy/links** are shared. Sidebar **styling** still lives in each page's CSS — ask Claude if you
want a global style change and it'll update all at once.)

## SEO / AI-SEO (built into the template)

The show-notes page is the *text* version of your episode — it's what Google, ChatGPT, and Perplexity
can actually read. Every episode page is pre-wired for this; you just fill it in:

- **Unique title + meta description** — write the title how people *search*, not "Episode 07".
- **Key takeaways** box at the top — 3–5 quotable bullets (what AI answers pull from).
- **"Questions this episode answers"** (optional) — a couple of natural Q&As; delete the section on any episode where it doesn't fit.
- **Structured data** — per-episode `PodcastEpisode` JSON-LD, plus canonical URL and author.
- **Transcript** — paste it when you can; it's the single biggest SEO/AI boost.

Write like a human answering a real question; the structure does the technical work.

## Launch checklist (do once, when you go live)

- **Remove `noindex`** — delete `<meta name="robots" content="noindex, nofollow">` from every page so Google can index the site.
- **Confirm the real domain** in the JSON-LD / canonical URLs (currently `priscillazaehringer.com`).
- **`sitemap.xml`** is at the site root; add each episode's URL on publish. `robots.txt` already points to it.

## Still to wire up (one-time)

- **Player embed** — provide your podcast host (Spotify/Apple/YouTube) so the real player replaces the placeholder.
- **Kit form ID** — replace `KIT_FORM_ID` so the "Get notified" signups go live.
- **Real assets** — swap the placeholder episode images, Pinterest pin graphics, and favorite-tool links.
