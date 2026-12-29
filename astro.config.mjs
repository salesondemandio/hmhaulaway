import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';

// No lastmod: the launch playbook allows it only from a real per-page date, and most pages have none.
export default defineConfig({
  site: 'https://hmhaulaway.com',
  trailingSlash: 'always',
  integrations: [sitemap()],
});
