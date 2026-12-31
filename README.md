# HM Haulaway website

This folder is the whole website for **https://hmhaulaway.com**. It belongs to Gabe Garduno, HM Haulaway Services LLC.

You don't need to know how to code. You tell Claude or ChatGPT what you want, look at a preview, and approve it.

## How it fits together

| What | Where | What it does |
|---|---|---|
| Website files | GitHub (this page) | Stores the site and the history of every change |
| Hosting | Netlify | Puts the site online. It updates by itself when you approve a change here |
| Web address | Canva | hmhaulaway.com renews through your Canva account. **Don't let it expire** |
| Making changes | Claude or ChatGPT, connected to GitHub | Edits the files for you |
| Visitor numbers | Google Analytics | ID `G-1HGWXKELBD` |

## How to make a change

1. Open Claude ([claude.ai/code](https://claude.ai/code)) or ChatGPT (**Work in**, then **Cloud**) and choose this repository.
2. Ask for one change, then paste this at the end:

   > Read README.md first. Don't change anything else. Make sure the site still builds, then create a pull request.

3. Open the **pull request** on GitHub. That's a change waiting for your approval.
4. Click the **preview link** Netlify adds. Check it on your phone too.
5. If it looks right, click **Merge pull request**, then **Confirm merge**. The live site updates a few minutes later.

**To undo a change:** open its pull request, click **Revert**, then merge the new pull request that creates.

### Things you can ask for

- "Change my Saturday hours to 8 AM to 4 PM everywhere on the site."
- "Update my Google review count to 150."
- "Add this review from Maria: ..."
- "Add this question to the FAQ page: Do you take old tires? The answer is: ..."
- "Replace the dumpster photo everywhere with the one I attached."
- "Add a new service page for piano removal."

## Pages on the site

| Page | Address |
|---|---|
| Home | `/` |
| Services | `/services/` |
| Each of the 19 services | `/services/<name>/`, for example `/services/dumpster-rentals/` |
| Load size | `/load-size/` |
| Jobs | `/jobs/` |
| Service area | `/service-areas/` |
| FAQ | `/faq/` |
| About | `/about/` |
| Contact | `/contact/` |

## Where everything is

| To change | Edit |
|---|---|
| Phone, email, service areas, payment types, social links, Google rating and review count | `src/data/business.ts` |
| Hours | **Five places**, listed below |
| Customer reviews, job stories, trailer load sizes | `src/data/business.ts` |
| Service pages: wording, questions, Google titles | `src/data/services.ts` |
| Home page | `src/pages/index.astro` |
| About, Contact, Jobs, Load size, Service area, FAQ | The file with that name in `src/pages/` |
| Photos | `src/assets/` |
| Picture shown when someone shares the link | `public/og-trailer.jpg` |
| Menu, header and footer | `src/layouts/Base.astro` |
| Colors and fonts | `src/styles/global.css` |

### Changing hours

Hours are typed in five places. Change all of them:

1. `src/data/business.ts`: `hoursText`
2. `src/data/schema.ts`: `openingHoursSpecification` (what Google reads)
3. `src/pages/faq.astro`: "Do you work weekends?"
4. `src/data/services.ts`: "What hours can you work?"
5. `src/pages/service-areas.astro`: the intro paragraph

Update your Google Business Profile to match.

### Changing the phone number

Change `phoneDisplay`, `phoneE164`, `tel`, `sms` and `smsPhoto` in `src/data/business.ts`, and the page title in `src/pages/contact.astro`. Then test the call and text buttons on a phone.

## Photos to replace

These were made with AI as placeholders. Replace them with photos of your own jobs when you can.

| File in `src/assets/` | Shows | Used on |
|---|---|---|
| `ai-garage-before.png`, `ai-garage-after.png` | Garage cleanout | Home, Jobs, Contact, FAQ, service pages |
| `ai-dumpster.png` | Dumpster | Home, Dumpster rentals |
| `ai-haul.png` | Couch | Furniture removal |
| `ai-loaded.png` | Loaded trailer | Load size |

Files that start with `real-` are your own job photos.

## Rules for Claude, ChatGPT or a developer

- Make only the change that was asked for.
- Never make up reviews, ratings, licenses or job stories. Ask Gabe.
- Business facts belong in `src/data/business.ts`. Reuse them from there instead of typing them again.
- If you rename or remove a page, add a redirect from the old address in `public/_redirects`.
- Run `npm run build` before creating a pull request. It must finish without errors.
- Work on a new branch and create a pull request. Don't push straight to `main`, because `main` is the live site.
- Never put passwords or keys in these files.

## Technical details

- Built with [Astro](https://astro.build) as a static site. Node version is in `.node-version`.
- Run it on a computer: `npm install`, then `npm run dev`. Build it: `npm run build`, which writes to `dist/`.
- Hosted on Netlify. Production branch `main`, build command `npm run build`, output folder `dist`. `netlify.toml` holds these settings.
- On Netlify, `main` builds as the live site. Every other branch builds as a preview that is hidden from Google and has Analytics off. `astro.config.mjs` controls this.
- Netlify sends www.hmhaulaway.com to hmhaulaway.com (domain settings). `netlify/edge-functions/agent-ready.js` gives AI assistants a plain-text copy of each page. `agent-ready/` supports that.
- `public/_headers` and `public/_redirects` hold the security settings and redirects.
- `vercel.json`, `.vercelignore` and `functions/` are left over from earlier hosts. Netlify ignores them.
