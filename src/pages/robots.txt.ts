import type { APIRoute } from 'astro';
import { live } from '../data/live';

// Crawlers that fetch pages to answer a person's question. Allowed, so the business shows up in AI answers.
const aiCrawlers = ['OAI-SearchBot', 'ChatGPT-User', 'PerplexityBot', 'Perplexity-User', 'Claude-SearchBot', 'Claude-User', 'Google-Extended'];
// Crawlers that only collect text to train AI models. Blocked: the owner has not agreed to training.
// Google-Extended stays allowed because blocking it also removes the site from Gemini app answers.
const trainingCrawlers = ['GPTBot', 'ClaudeBot', 'CCBot', 'Applebot-Extended', 'meta-externalagent'];

export const GET: APIRoute = () => {
  const body = live
    ? `User-agent: *\nAllow: /\n\n${aiCrawlers.map((bot) => `User-agent: ${bot}`).join('\n')}\nAllow: /\n\n${trainingCrawlers.map((bot) => `User-agent: ${bot}`).join('\n')}\nDisallow: /\n\nSitemap: https://hmhaulaway.com/sitemap-index.xml\n`
    : 'User-agent: *\nDisallow: /\n';
  return new Response(body, { headers: { 'Content-Type': 'text/plain; charset=utf-8' } });
};
