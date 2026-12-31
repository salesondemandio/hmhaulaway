// Gives AI assistants a plain-text (markdown) copy of a page when they ask for one.
// The handler is vendored from astro-agent-ready (see agent-ready/).
import handler from './agent-ready/vercel.mjs';

export const config = { matcher: ['/((?!_astro/|_md/|_vercel/|api/|.*\\..*).*)'] };

// The old preview address sends every visitor and crawler to the real domain.
export default function middleware(request) {
  const url = new URL(request.url);
  if (url.hostname === 'site-plum-beta-92.vercel.app') {
    url.hostname = 'hmhaulaway.com';
    return Response.redirect(url, 308);
  }
  return handler(request);
}
