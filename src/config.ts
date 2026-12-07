/**
 * The Field Notes launch switch. While false, the Field Notes home, the archive and
 * the Field Notes pages stay hidden from Google and out of the sitemap.
 * Set to true on launch day and every Field Notes page opens up at once.
 */
export const FIELD_NOTES_LAUNCHED = false;

/**
 * The blog switch, separate from the podcast. While false, the blog and its posts stay hidden
 * from Google, out of the sitemap and out of the menu. Set to true to make the blog public.
 */
export const BLOG_LAUNCHED = false;

/**
 * Where to listen. Fill these in at launch: the Field Notes page then shows platform buttons
 * in place of the "links are coming" line, and a large player under the hero.
 * embed: the show's embed address, e.g. https://open.spotify.com/embed/show/SHOW_ID
 */
export const FIELD_NOTES_SHOW = {
  apple: '',
  spotify: '',
  youtube: '',
  embed: '',
  embedHeight: 352,
};

/**
 * Blog categories. Each post picks one. Each gets a page at /blog/category/<slug>, kept hidden
 * from Google until it has at least 3 posts (thin pages can drag the whole blog down).
 * Rename or add here; the slug is the web address.
 */
export const BLOG_CATEGORIES = [
  { slug: 'meta-ads', name: 'Meta ads', description: 'How to plan, write, and run Facebook and Instagram ads that bring in leads.' },
  { slug: 'funnels-and-email', name: 'Funnels & email', description: 'Lead magnets, opt-ins, and the emails that turn new subscribers into clients.' },
  { slug: 'marketing-strategy', name: 'Marketing strategy', description: 'Deciding what to focus on in your marketing, and what to let go of.' },
  { slug: 'podcasting', name: 'Podcasting', description: 'Starting, launching, and growing a podcast that supports your business.' },
] as const;

/** A category page joins Google and the sitemap once it has this many posts (and the blog is public). */
export const CATEGORY_MIN_POSTS = 3;
