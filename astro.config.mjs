import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';
import agentReady from './agent-ready/integration.mjs';

// The main branch is the real site; every other build is a preview, which stays out of Google and
// out of Analytics. Netlify sets CONTEXT ("production" for main); Cloudflare Pages sets CF_PAGES_BRANCH.
if (process.env.NETLIFY) {
  process.env.PUBLIC_LIVE = process.env.CONTEXT === 'production' ? 'true' : 'false';
} else if (process.env.CF_PAGES_BRANCH) {
  process.env.PUBLIC_LIVE = process.env.CF_PAGES_BRANCH === 'main' ? 'true' : 'false';
}

// No lastmod: the launch playbook allows it only from a real per-page date, and most pages have none.
export default defineConfig({
  site: 'https://hmhaulaway.com',
  trailingSlash: 'always',
  // platform 'cloudflare' also writes the /_md/* rules into dist/_headers, which Netlify reads too.
  integrations: [sitemap(), agentReady({ aiTrain: 'no', platform: 'cloudflare' })],
});
