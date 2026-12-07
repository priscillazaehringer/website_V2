/**
 * Blog: one Markdown file per post in src/content/blog/. Some posts are written from podcast
 * episodes (Field Notes or shows Priscilla was on); the episode extras are optional.
 * The file name is the web address: how-to-know-when-to-kill-an-ad.md -> /blog/how-to-know-when-to-kill-an-ad
 * Files starting with _ (like _example.md) are references and never published.
 */
import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';
import { BLOG_CATEGORIES } from './config';

const categoryNames = BLOG_CATEGORIES.map((c) => c.name) as unknown as [string, ...string[]];

const blog = defineCollection({
  loader: glob({ base: './src/content/blog', pattern: '**/[^_]*.md' }),
  schema: z.object({
    /** Headline on the page. */
    title: z.string(),
    /** Browser tab / Google title, written the way people search. Defaults to the headline. */
    seoTitle: z.string().optional(),
    /** Google snippet, about 155 characters. */
    description: z.string(),
    date: z.coerce.date(),
    /** Last real update, if the piece was revised after publishing. */
    updated: z.coerce.date().optional(),
    /** Kept out of the build entirely until set to false. */
    draft: z.boolean().default(false),
    /** If the post comes from a Marketing Field Notes episode: its number. */
    number: z.number().int().optional(),
    /** If the post comes from another show Priscilla was on (guest spot, takeover). */
    source: z.object({ show: z.string(), url: z.string().url().optional() }).optional(),
    /** One of BLOG_CATEGORIES in src/config.ts. */
    category: z.enum(categoryNames),
    /** Cover image, 1600x900 (16:9) .webp in /assets/img/blog/. Required: shown on the post, the
     *  blog page and link previews. No custom cover? Run: node scripts/make-cover.mjs <slug> */
    image: z.string(),
    imageAlt: z.string().min(1),
    /** Shorter title for the generated cover, if the headline is long. */
    coverTitle: z.string().optional(),
    /** Photo for the generated cover's right side, and its focus point (e.g. "50% 20%"). */
    coverPhoto: z.string().optional(),
    coverPhotoPosition: z.string().optional(),
    /** The podcast workbook callout: shown on Podcasting posts automatically; 'show' or 'hide' to override. */
    workbook: z.enum(['show', 'hide']).optional(),
    // 'health': the post is for health and wellness practitioners, who are sent to Whitney Bateson's
    // done-for-you funnel service; the sidebar leads with that and the 1:1 box says it's for everyone else.
    audience: z.enum(['health']).optional(),
    /** Player iframe address (Spotify, Apple, YouTube or Acast embed URL) and its height. */
    embed: z.string().url().optional(),
    embedHeight: z.number().int().default(152),
    listen: z.object({ apple: z.string().url().optional(), spotify: z.string().url().optional(), youtube: z.string().url().optional() }).default({}),
    takeaways: z.array(z.string()).default([]),
    timestamps: z.array(z.object({ time: z.string(), label: z.string() })).default([]),
    links: z.array(z.object({ label: z.string(), url: z.string() })).default([]),
    faq: z.array(z.object({ q: z.string(), a: z.string() })).default([]),
    /** Tall 2:3 Pinterest graphic, e.g. /assets/img/pins/slug.png. */
    pin: z.string().optional(),
    /** Full transcript, plain text; blank lines start new paragraphs. */
    transcript: z.string().optional(),
  }),
});

export const collections = { blog };
