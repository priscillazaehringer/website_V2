// @ts-check
import { defineConfig } from 'astro/config';
import sitemap from './integrations/sitemap.mjs';
import externalLinks from './integrations/external-links.mjs';
import remarkBlogSlots from './integrations/remark-blog-slots.mjs';

export default defineConfig({
  site: 'https://priscillazaehringer.com',
  // Keep today's addresses exactly: /support, not /support/ (Vercel cleanUrls serves support.html at /support).
  trailingSlash: 'never',
  build: { format: 'file' },
  // Keep the HTML as written while we verify the move; can be turned on later.
  compressHTML: false,
  integrations: [externalLinks(), sitemap()],
  markdown: { remarkPlugins: [remarkBlogSlots] },
});
