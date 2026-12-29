# Mujibullah Khan: portfolio

A single-page portfolio: hands-on software engineering, enterprise healthcare platforms and
practical AI engineering.

## Tech stack

- [Astro](https://astro.build) with TypeScript, built to static HTML
- Tailwind CSS 4, with the design tokens in `src/styles/global.css`
- Bricolage Grotesque and Instrument Sans, served from the site itself
- GitHub Actions and GitHub Pages for hosting

## Run it locally

You need **Node.js 22.22 or newer** (`node -v` to check).

```sh
npm install
npm run dev       # http://localhost:4321
npm run check     # type check
npm run build     # production build into dist/
npm run preview   # serve the production build
```

## Update the content

| What | Where |
| --- | --- |
| Name, headline, intro, about, email, LinkedIn, GitHub | `src/site.ts` |
| Skills | `src/data/skills.ts` |
| Work history, education | `src/data/experience.ts` |
| Achievements | `src/data/achievements.ts` |
| Projects | one Markdown file each in `src/content/work/` |
| Hero chart | `src/components/ResponseScale.astro` |
| Colours and fonts | `src/styles/global.css` |
| Link preview image | `public/social-preview.png` (1200 × 630) |

**Fill these in before publishing**, in `src/site.ts`: `[ADD EMAIL]`, `[ADD LINKEDIN URL]` and
`[ADD GITHUB PROFILE URL]`. Until then they show as plain text in the contact section. Once
filled in, they become links, and the email and copy buttons appear.

In a project file, the text between the `---` lines sets the title, summary, outcome and
technologies, and the list below it is "My contribution". Add `repo:` or `caseStudy:` with a real
URL to show a link. Projects with `draft: true` show only in `npm run dev`.

## Publish on GitHub Pages

`.github/workflows/pages.yml` checks, builds and publishes the site on every push to `main`. It
reads the address and base path from the repository's Pages settings, so there is no username or
repository name to edit.

1. Create an empty repository on GitHub. Name it `<YOUR-USERNAME>.github.io` to be served from
   the root, or anything else to be served from `/<REPOSITORY>/`.
2. In that repository: **Settings → Pages → Build and deployment → Source: GitHub Actions**.
3. Connect this folder to it and push:

   ```sh
   git remote add origin https://github.com/<YOUR-USERNAME>/<REPOSITORY>.git
   git push -u origin main
   ```

4. Follow the run in the **Actions** tab. The address is shown when it finishes.

For your own domain, add it under **Settings → Pages → Custom domain**, then run the workflow
again. To host somewhere else, build with `SITE_URL=https://your-domain`.

## Optional: "Book a call" (Cal.com, Cloudflare only)

This came with the original template and is off (`booking: false` in `src/site.ts`). It needs a
server, so it cannot run on GitHub Pages. To use it, host the site as a Cloudflare Worker
(`npx wrangler deploy`, configured by `wrangler.jsonc`), set `booking: true`, and follow these steps.

The contact panel has a 15-minute call picker drawn by the site. Cal.com does the calendar work
(free/busy, invites, meeting link) behind a small Worker route (`src/worker.ts` → `src/server/api/`),
so the API key never reaches the browser. Until it's configured, the picker stays hidden.

1. Make a free account at cal.com, connect your calendar and a video app (Google Meet or Zoom).
2. Create an event type: 15 minutes, slug `15min`, with your working hours.
3. Settings → Security → create an API key.
4. Cloudflare → Workers & Pages → **your Worker → Settings → Variables and Secrets**:
   - `CAL_API_KEY` (type **Secret**): the key from step 3
   - `CAL_USERNAME`: your Cal.com username
   - `CAL_EVENT_SLUG`: only if the slug isn't `15min`
   Saving them redeploys the Worker; the picker appears once `/api/slots` answers.

To test locally, copy `.dev.vars.example` to `.dev.vars`, fill it in, then run
`npm run build && npx wrangler dev`. Git ignores `.dev.vars`; never put the key anywhere else in the repo.

### Keeping bots out

The booking API sends invites from your Cal.com account, so it is guarded against scripts:

- **Rate limits** (always on, nothing to set up): a few bookings per visitor IP and per email
  address each minute, and 30 slot lookups. They're the `ratelimits` in `wrangler.jsonc`.
- **Cloudflare Turnstile** (optional, free): a check that a real browser is booking, usually with
  nothing to click. To turn it on:
  1. Cloudflare → **Turnstile → Add widget**: add your domain, mode **Managed**.
  2. In the Worker's **Variables and Secrets**, add `TURNSTILE_SITE_KEY` (the site key) and
     `TURNSTILE_SECRET_KEY` (type **Secret**).
  It runs only when both are set. To test it locally, use the test keys from
  [Cloudflare's docs](https://developers.cloudflare.com/turnstile/troubleshooting/testing/) in `.dev.vars`.

Also worth turning on in Cal.com: the event type's **Requires confirmation**, so you approve each
booking before it lands in your calendar.

## Licence

The code is based on [karna419/portfolio](https://github.com/karna419/portfolio) and used under
the [MIT licence](LICENSE); keep that notice in the repository. The portfolio's text belongs to
Mujibullah Khan.
