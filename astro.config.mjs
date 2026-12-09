import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';

// Netlify sets URL to the site's primary domain at build time
// (today the staging domain, later treeoflife-consulting.com).
const site = process.env.URL || 'https://treeoflife-consulting.com';

export default defineConfig({
  site,
  trailingSlash: 'ignore',
  integrations: [sitemap()],
});
