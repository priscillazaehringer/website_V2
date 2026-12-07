/**
 * Field Notes blog: one Markdown file per post in src/content/field-notes/. Posts are SEO articles
 * written from podcast episodes; the episode player, timestamps and transcript are optional extras.
 * The file name is the web address: how-to-know-when-to-kill-an-ad.md -> /blog/how-to-know-when-to-kill-an-ad
 * Files starting with _ (like _example.md) are references and never published.
 */
import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';

const fieldNotes = defineCollection({
  loader: glob({ base: './src/content/field-notes', pattern: '**/[^_]*.md' }),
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
    /** The Field Notes episode this post comes from. */
    number: z.number().int().optional(),
    /** For a post from another show you were on, e.g. a guest spot or takeover. */
    source: z.object({ show: z.string(), url: z.string().url().optional() }).optional(),
    image: z.string().optional(),
    imageAlt: z.string().default(''),
    /** Player iframe address (Spotify, Apple or YouTube embed URL) and its height. */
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

export const collections = { fieldNotes };
