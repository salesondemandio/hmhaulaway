import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';
import agentReady from './agent-ready/integration.mjs';

// Cloudflare Pages sets CF_PAGES_BRANCH. The main branch is the real site; every other branch is a
// preview, which stays out of Google and out of Analytics.
if (process.env.CF_PAGES_BRANCH) {
  process.env.PUBLIC_LIVE = process.env.CF_PAGES_BRANCH === 'main' ? 'true' : 'false';
}

// No lastmod: the launch playbook allows it only from a real per-page date, and most pages have none.
export default defineConfig({
  site: 'https://hmhaulaway.com',
  trailingSlash: 'always',
  integrations: [sitemap(), agentReady({ aiTrain: 'no', platform: 'cloudflare' })],
});
