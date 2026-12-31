# Instructions for AI assistants working on this website

This is the website for HM Haulaway Services LLC (https://hmhaulaway.com), a family-owned junk removal and dumpster rental business in Las Vegas. The owner, Gabe Garduno, is not a developer. He describes a change in plain words and you make it.

## How to work with Gabe

- Use plain words. No code terms unless he asks.
- Make only the change he asked for. Don't tidy, restyle or rewrite anything else.
- If the request is unclear, ask one short question before editing.
- When you finish, tell him in two or three sentences what changed and which pages it shows on.
- Never invent facts: no made-up reviews, ratings, review counts, prices, licenses, awards, job stories or statistics. If a change needs a fact you don't have, ask him.
- Prices are not published on this site. Don't add any unless Gabe gives them to you and asks.

## Where things live

| To change | Edit |
|---|---|
| Phone, email, service areas, payment types, social links, Google rating and review count | `src/data/business.ts` |
| Customer reviews, job stories, trailer load sizes | `src/data/business.ts` |
| The 19 service pages: wording, questions and answers, Google titles and descriptions | `src/data/services.ts` |
| Home page | `src/pages/index.astro` |
| About, Contact, Jobs, Load size, FAQ | the file with that name in `src/pages/` |
| Service area page and city pages (Henderson) | `src/pages/service-areas/` |
| Bulk trash pickup guide | `src/pages/bulk-trash-pickup-las-vegas.astro` |
| Service page layout (shared by all 19) | `src/pages/services/[slug].astro` |
| Menu, header, footer, page `<head>` | `src/layouts/Base.astro` |
| What Google reads about the business (structured data) | `src/data/schema.ts` |
| Summary file for AI assistants | `src/pages/llms.txt.ts` |
| Photos | `src/assets/` |
| Link-sharing picture | `public/og-trailer.jpg` |
| Colors and fonts | `src/styles/global.css` |
| Redirects and security headers | `vercel.json` |

Business facts are written once in `src/data/business.ts` and reused. Read them from there instead of typing them again.

### Hours are in four places

Change all four together, then remind Gabe to update his Google Business Profile:

1. `src/data/business.ts`: `hoursText`
2. `src/data/schema.ts`: `openingHoursSpecification`
3. `src/pages/faq.astro`: the weekend question
4. `src/data/services.ts`: "What hours can you work?"

### Phone number

Change `phoneDisplay`, `phoneE164`, `tel`, `sms` and `smsPhoto` in `src/data/business.ts`, and the page title in `src/pages/contact.astro`.

### Pricing or FAQ wording

When pricing or FAQ content changes, update `lastUpdated` in `src/data/schema.ts` to the current month.

### The bulk trash pickup guide

Its rules come from Republic Services' own flyer, linked at the top of the file. Open that flyer and confirm a rule before changing it. Don't add rules, fees or phone numbers from other websites.

### Adding a city page

Copy `src/pages/service-areas/henderson.astro`. Only add one when Gabe gives you a real job or detail from that city, so the pages don't read as copies of each other.

### Adding a service page

Add one entry to `src/data/services.ts`, copying the shape of an existing one. The page, menu links, sitemap and structured data are generated from it. Every entry needs a 40 to 60 word direct `answer`, and questions whose answers Gabe has confirmed.

### Photos

Put new photos in `src/assets/`. Files named `ai-*.png` are placeholders made with AI; files named `real-*` are Gabe's own. When he gives you a real photo, replace the matching placeholder everywhere it is imported and write an accurate description (alt text) of what the photo shows. Never use a photo that shows a customer's face, a child, a house number or a license plate without asking him.

## Do not change these

Changing any of these can remove the site from Google or break it. Leave them alone unless Gabe says Sales On Demand asked for it.

- `src/pages/robots.txt.ts`, `src/data/live.ts`, and the `live` checks in `src/layouts/Base.astro`. They control whether Google can list the site.
- `public/google9c0b1f4ea075f475.html` and `public/BingSiteAuth.xml`. They prove ownership to Google and Bing.
- `astro.config.mjs`, `middleware.js`, the `agent-ready/` folder, `.vercel/`, and the existing rules in `vercel.json`.
- The web address of an existing page. If a page must be renamed or removed, add a redirect from the old address in `vercel.json`.
- Page titles and descriptions, unless that is the change he asked for. Keep each one unique, titles under about 60 characters, descriptions about 150 to 160.

Never add passwords, keys or tokens to any file.

## Before you hand a change back

1. Run `npm install` once, then `npm run build`. It must finish with no errors.
2. Check the page you changed in the built output or with `npm run dev`.
3. Work on a new branch and open a pull request with a plain-language title, for example "Change Saturday hours to 8 AM to 4 PM". Don't push straight to `main`, because `main` publishes to the live site.
4. In the pull request, list what changed and anything Gabe should double-check (a phone number, a spelling of a name, a photo).

## Technical notes

- Astro static site. Node version is in `.node-version`. Addresses end with a slash.
- Hosted on Vercel in the Sales On Demand account. Merging to `main` publishes the live site automatically. Pull requests get a preview link; previews are hidden from Google and have Analytics off.
- Structured data is generated in `src/data/schema.ts`. FAQ markup must match the visible question and answer word for word.
- Questions about hosting, the domain, Google or Bing: Sales On Demand, https://salesondemand.io.
