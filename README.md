# HM Haulaway website

This folder is the whole website for **https://hmhaulaway.com**. It belongs to Gabe Garduno, HM Haulaway Services LLC.

You don't need to know how to code. You tell Claude or ChatGPT what you want in plain words, check what it did, and approve it.

Your website files live in one place: the GitHub repository **salesondemandio/hmhaulaway**. That's the only one to pick when a tool asks which repository to use.

## How it fits together

| What | Where | What it does |
|---|---|---|
| Website files | GitHub: `salesondemandio/hmhaulaway` | Stores the site and the history of every change |
| Hosting | Vercel, run by Sales On Demand | Puts the site online. It updates by itself a few minutes after you approve a change here |
| Google and Bing | Search Console and Bing Webmaster Tools | Already set up and verified. You are an owner in Google |
| Web address | Canva | hmhaulaway.com renews through your Canva account. **Don't let it expire** |
| Making changes | Claude or ChatGPT, connected to GitHub | Edits the files for you |
| Visitor numbers | Google Analytics | ID `G-1HGWXKELBD` |

## How to make a change

1. Open Claude ([claude.ai/code](https://claude.ai/code)) or ChatGPT (**Work in**, then **Cloud**) and choose this repository.
2. Ask for one change, then paste this at the end:

   > Read AGENTS.md first. Don't change anything else. Make sure the site still builds, then create a pull request and tell me in plain words what you changed.

3. Open the **pull request** on GitHub. That's a change waiting for your approval. Read the summary and make sure it's what you asked for.
4. If it looks right, click **Merge pull request**, then **Confirm merge**.
5. The live site updates by itself a few minutes later. Check the page on your phone.

**One change at a time.** Small requests are easy to check and easy to undo.

**If something looks wrong, don't merge.** Tell the AI what's wrong and it will fix the same pull request, or close the pull request and nothing changes.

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
| Junk removal in Henderson | `/service-areas/henderson/` |
| Bulk trash pickup guide | `/bulk-trash-pickup-las-vegas/` |
| FAQ | `/faq/` |
| About | `/about/` |
| Contact | `/contact/` |

## Where everything is

| To change | Edit |
|---|---|
| Phone, email, service areas, payment types, social links, Google rating and review count | `src/data/business.ts` |
| Hours | **Four places**, listed below |
| Customer reviews, job stories, trailer load sizes | `src/data/business.ts` |
| Service pages: wording, questions, Google titles | `src/data/services.ts` |
| Home page | `src/pages/index.astro` |
| About, Contact, Jobs, Load size, FAQ | The file with that name in `src/pages/` |
| Service area and Henderson pages | `src/pages/service-areas/` |
| Bulk trash pickup guide | `src/pages/bulk-trash-pickup-las-vegas.astro` |
| Photos | `src/assets/` |
| Picture shown when someone shares the link | `public/og-trailer.jpg` |
| Menu, header and footer | `src/layouts/Base.astro` |
| Colors and fonts | `src/styles/global.css` |

### Changing hours

Hours are typed in four places. Change all of them (the AI knows this list from `AGENTS.md`):

1. `src/data/business.ts`: `hoursText`
2. `src/data/schema.ts`: `openingHoursSpecification` (what Google reads)
3. `src/pages/faq.astro`: "Do you work weekends?"
4. `src/data/services.ts`: "What hours can you work?"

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

## Don't lose these

- **Your Canva account.** The web address hmhaulaway.com renews there. If it expires, the site and your Google listing link stop working.
- **Your GitHub account** (`Ggarduno1532`). It's how you and your AI tool get into the website files.
- **Your Google account.** It owns the Google Business Profile, Search Console and Analytics.

## Who to call

Hosting, the web address, Google, Bing, or anything that looks broken: Sales On Demand, https://salesondemand.io.

## Rules for Claude, ChatGPT or a developer

The full rules are in `AGENTS.md`. In short:

- Make only the change that was asked for.
- Never make up reviews, ratings, licenses or job stories. Ask Gabe.
- Business facts belong in `src/data/business.ts`. Reuse them from there instead of typing them again.
- If you rename or remove a page, add a redirect from the old address in `vercel.json`.
- Run `npm run build` before creating a pull request. It must finish without errors.
- Work on a new branch and create a pull request. Don't push straight to `main`, because `main` is the live site.
- Never put passwords or keys in these files.

## Technical details

- Built with [Astro](https://astro.build) as a static site. Node version is in `.node-version`.
- Run it on a computer: `npm install`, then `npm run dev`. Build it: `npm run build`, which writes to `dist/`.
- Hosted on Vercel in the Sales On Demand account, published automatically from `main`. Pull requests get a preview link. Build command `npm run build`, output folder `dist`.
- Vercel's production build is the live site. Any other build, including pull request previews, is hidden from Google and has Analytics off.
- `vercel.json` sends www.hmhaulaway.com to hmhaulaway.com and holds the security settings and redirects. `middleware.js` gives AI assistants a plain-text copy of each page. `agent-ready/` supports that.
