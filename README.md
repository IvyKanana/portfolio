# ivykanana: portfolio

The personal website of **Ivy Kanana**, Cybersecurity Analyst | Software Developer | Digital Creator, Nanyuki, Kenya.

Built with [Astro](https://astro.build), TypeScript and hand-written CSS. It ships static HTML with a few small scripts, and is deployed on Netlify.

## Run it locally

Requires Node.js 20 or newer.

```bash
npm install
npm run dev        # http://localhost:4321, with development placeholders and a checklist badge
npm run build      # production build to dist/, plus security headers
npm run preview    # serve the production build locally
npm run qa         # type-check, build, then verify every internal link and anchor
```

## Editing content

| What | Where |
|---|---|
| Name, titles, email, LinkedIn, education, experience | `src/data/profile.ts` |
| Hero descriptors | `src/data/profile.ts` → `descriptors` |
| Case studies and design studies | `src/content/projects/*.md` (front matter + Markdown) |
| Skills and their evidence levels | `src/data/expertise.ts` |
| Training records | `src/data/credentials.ts` |
| Portrait | `src/assets/portrait.jpg`, picked up and optimised automatically |
| Project screenshots | `src/assets/work/<project-slug>.png` (10:7 works best) |

Any value set to `null` in `profile.ts` is hidden in production and shown as a marked placeholder in development. See **[docs/CONTENT-CHECKLIST.md](docs/CONTENT-CHECKLIST.md)** for everything still to supply.

### Evidence levels

Each capability on the Expertise page is tagged with the strongest evidence that exists for it: **Shipped**, **Practised**, **Studying** or **Exploring**. A skill with no evidence yet shows no tag. The levels describe individual capabilities, never Ivy's professional identity.

## Design system

- **Palette (final):** surface `#E9EAEC`, ink `#191C21`, accent `#8D2438`. Secondary text and rules are tints of the ink, with no other colours.
- **Type:** Archivo (variable width, display) and Newsreader (editorial text). Both are self-hosted from `public/fonts/` under the SIL Open Font License.
- **Layout:** 12-column asymmetric grid, 1 px rules instead of cards, no shadows, no rounded corners.
- **Motion:** only transform, opacity and clip-path are animated. Everything is disabled under `prefers-reduced-motion`. Content is fully visible without JavaScript: reveal states are applied only once scripts run, with CSS failsafes.

## Structure

```
src/
  components/   Nav, Opening, Hero, Portrait, Exhibit, StudyIndex, ProjectArt, Evidence, Footer
  content/      projects/*.md (content collection, typed in content.config.ts)
  data/         profile.ts, expertise.ts, credentials.ts
  layouts/      Base.astro: SEO, Open Graph, JSON-LD Person
  pages/        index, work/, work/[slug], about, expertise, resume, contact, thanks, 404, robots.txt
  scripts/      nav.ts, reveal.ts
  styles/       global.css (tokens and type scale)
scripts/
  postbuild-csp.mjs   writes dist/_headers with a hash-based Content Security Policy
  check-links.mjs     QA: every internal link, asset and #anchor must resolve
docs/                 content checklist
private/              internal working documents (git-ignored, never deployed)
```

## Deploying to Netlify

1. Push this branch to GitHub and open a pull request into `main`.
2. In Netlify: **Add new site → Import an existing project → GitHub → IvyKanana/portfolio**. The settings come from `netlify.toml` (build `npm run build`, publish `dist`).
3. **Site configuration → Environment variables:** set `SITE_URL` to the final address (for example `https://ivykanana.com`). It's used for canonical URLs, the sitemap and Open Graph images.
4. **Forms → Notifications:** add an email notification for the `contact` form, so messages arrive in your inbox. Netlify detects the form automatically at deploy. Spam is filtered by a honeypot field.
5. Optional: add the custom domain under **Domain management**, then confirm HTTPS is active.

After the first deploy, check the headers at <https://securityheaders.com> and the page at <https://pagespeed.web.dev>.

### Security headers

`scripts/postbuild-csp.mjs` hashes every inline script in the built HTML and writes `dist/_headers` with:
`Content-Security-Policy` (no `unsafe-inline` for scripts, no third-party origins), `Strict-Transport-Security`, `X-Content-Type-Options`, `X-Frame-Options: DENY`, `Referrer-Policy`, `Permissions-Policy`, `Cross-Origin-Opener-Policy` and `Cross-Origin-Resource-Policy`. Fonts are self-hosted, so the site makes no third-party requests at all.
