import type { APIRoute } from 'astro';
import { live } from '../data/live';

const aiCrawlers = ['OAI-SearchBot', 'GPTBot', 'ChatGPT-User', 'PerplexityBot', 'Perplexity-User', 'ClaudeBot', 'Claude-SearchBot', 'Claude-User', 'Google-Extended'];

export const GET: APIRoute = () => {
  const body = live
    ? `User-agent: *\nAllow: /\n\n${aiCrawlers.map((bot) => `User-agent: ${bot}`).join('\n')}\nAllow: /\n\nSitemap: https://hmhaulaway.com/sitemap-index.xml\n`
    : 'User-agent: *\nDisallow: /\n';
  return new Response(body, { headers: { 'Content-Type': 'text/plain; charset=utf-8' } });
};
