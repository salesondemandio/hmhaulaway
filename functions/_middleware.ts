import { agentReady } from '../agent-ready/cloudflare-pages.mjs';

// Send www.hmhaulaway.com to hmhaulaway.com.
const wwwRedirect = ({ request, next }) => {
  const url = new URL(request.url);
  if (url.hostname !== 'www.hmhaulaway.com') return next();
  url.hostname = 'hmhaulaway.com';
  return Response.redirect(url.href, 301);
};

export const onRequest = [wwwRedirect, agentReady];
