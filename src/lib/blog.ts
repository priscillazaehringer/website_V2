/** Shared helpers for the blog pages. */
import { getCollection, type CollectionEntry } from 'astro:content';
import { BLOG_CATEGORIES } from '../config';

export type Post = CollectionEntry<'blog'>;

/** Published posts, newest first (drafts only show in local dev). */
export async function getPosts(): Promise<Post[]> {
  const posts = await getCollection('blog', ({ data }) => import.meta.env.DEV || !data.draft);
  return posts.sort((a, b) => b.data.date.valueOf() - a.data.date.valueOf());
}

export const categoryOf = (name: string) => BLOG_CATEGORIES.find((c) => c.name === name)!;
export const categoryUrl = (name: string) => '/blog/category/' + categoryOf(name).slug;
export const postUrl = (p: Post) => '/blog/' + p.id;
export const niceDate = (x: Date) =>
  x.toLocaleDateString('en-US', { month: 'long', day: 'numeric', year: 'numeric', timeZone: 'UTC' });
export const isoDate = (x: Date) => x.toISOString().slice(0, 10);

/** Up to `n` other posts: same category first, then the newest of the rest. */
export function related(post: Post, all: Post[], n = 3): Post[] {
  const others = all.filter((p) => p.id !== post.id);
  const same = others.filter((p) => p.data.category === post.data.category);
  return [...same, ...others.filter((p) => !same.includes(p))].slice(0, n);
}
