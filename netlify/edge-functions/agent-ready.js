// Netlify Edge Function: serves the markdown copy of a page when a client asks for
// text/markdown, and adds the sitemap and llms.txt Link header to every HTML page.
// The Cloudflare Pages version of this is agent-ready/cloudflare-pages.mjs.
import { wantsMarkdown, isPagePath, mdPathFor, linkHeader, markdownHeaders } from '../../agent-ready/negotiate.mjs';

const SITEMAP = '/sitemap-index.xml';

export default async (request, context) => {
  const url = new URL(request.url);
  if (!['GET', 'HEAD'].includes(request.method) || !isPagePath(url.pathname)) return;

  if (wantsMarkdown(request.headers.get('accept'))) {
    const md = await fetch(new URL(mdPathFor(url.pathname), url.origin), { signal: AbortSignal.timeout(5000) }).catch(() => null);
    if (md?.ok) {
      const body = await md.text();
      const canonical = url.origin + url.pathname;
      return new Response(request.method === 'HEAD' ? null : body, { status: 200, headers: markdownHeaders(canonical, body) });
    }
  }

  const res = await context.next();
  const type = res.headers.get('content-type') || '';
  if (!type.includes('text/html')) return res;
  const out = new Response(res.body, res);
  out.headers.append('Vary', 'Accept');
  out.headers.append('Link', linkHeader({ sitemap: SITEMAP }));
  return out;
};
