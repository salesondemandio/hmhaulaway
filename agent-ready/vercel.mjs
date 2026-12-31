// Vendored from dev/tools/astro-agent-ready v0.4.2. Edit there, then re-run bin/sync.mjs.
// Vercel Routing Middleware for static Astro sites. Re-export from middleware.js at the project root:
//   export { default, config } from './agent-ready/vercel.mjs';
// Needs the @vercel/functions dependency.
import { next, rewrite } from '@vercel/functions';
import { wantsMarkdown, isPagePath, mdPathFor, linkHeader } from './negotiate.mjs';

// Pages only: skip build assets, the markdown folder, Vercel internals and anything with a file extension.
export const config = { matcher: ['/((?!_astro/|_md/|_vercel/|api/|.*\\..*).*)'] };

// Sitemap not at /sitemap-index.xml? export default makeMiddleware({ sitemap: '/sitemap.xml' }) instead.
export function makeMiddleware({ sitemap = '/sitemap-index.xml' } = {}) {
  return (request) => handle(request, sitemap);
}

export default makeMiddleware();

function handle(request, sitemap) {
  const url = new URL(request.url);
  if (!isPagePath(url.pathname)) return next();
  if (wantsMarkdown(request.headers.get('accept'))) {
    return rewrite(new URL(mdPathFor(url.pathname), url.origin), {
      headers: { 'Vary': 'Accept', 'Link': `<${url.origin}${url.pathname}>; rel="canonical"` },
    });
  }
  return next({ headers: { 'Vary': 'Accept', 'Link': linkHeader({ sitemap }) } });
}
