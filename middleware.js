// Gives AI assistants a plain-text (markdown) copy of a page when they ask for one.
// The handler is vendored from astro-agent-ready (see agent-ready/).
import handler from './agent-ready/vercel.mjs';

export const config = { matcher: ['/((?!_astro/|_md/|_vercel/|api/|.*\\..*).*)'] };

export default handler;
