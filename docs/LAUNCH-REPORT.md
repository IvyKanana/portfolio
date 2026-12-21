# Launch report

**Date:** 21 December 2026
**Production:** https://ivykanana.netlify.app (Netlify project `ivykanana`)
**Source:** branch `redesign` of https://github.com/IvyKanana/portfolio

All results below were measured on the live production site, unless marked *local*.

## 1. Pages and links

| Check | Result |
|---|---|
| HTTP 200: `/`, `/work/`, `/about/`, `/expertise/`, `/resume/`, `/contact/`, `/thanks/` and all 7 case studies | Pass |
| `/cv/ivy-kanana-resume.pdf` | 200, `application/pdf`, 3 pages, byte-identical to the build |
| Unknown path (`/does-not-exist`) | 404 with the site's own "Page not found" page |
| Internal links (*local*, `npm run check:links`) | 15 pages, 520 links, 0 broken |
| `robots.txt` | Allows the site, disallows `/thanks/`, points to the sitemap |
| Sitemap | `sitemap-index.xml` → `sitemap-0.xml`, production URLs only |
| Open Graph image, favicon | Present |
| Console errors | None (Lighthouse "Browser errors" audit passes) |

## 2. Responsive layout

Checked at 375, 390, 768, 1024 and 1440 px wide.

- **375 px:** no horizontal overflow on any of the 10 main pages. Each page has exactly one `h1`, and every image has alt text.
- **390, 768, 1024 px:** no overflow. The hero headline no longer runs under the portrait between 760 and 1080 px (fixed during QA).
- **1440 px:** reviewed visually.
- **Mobile menu:** opens, moves focus to the first link, closes on Escape, and keeps `aria-expanded` correct.

## 3. Accessibility

| Check | Result |
|---|---|
| Lighthouse accessibility: home, contact, resume (mobile and desktop) | 100 |
| Keyboard | "Skip to content" is the first tab stop; every link and control shows a 2 px accent focus outline |
| Reduced motion (`prefers-reduced-motion: reduce`) | Content appears immediately, without the opening sequence or text animation |
| Contrast (WCAG AA needs 4.5:1) | Ink on surface 14.19:1 · Accent on surface 7.14:1 · Secondary text 5.40:1 · Footer 7.53:1 |
| Contact form | Labelled fields; errors announced through a polite live region, and focus moves to the field that needs fixing |

## 4. Performance (Lighthouse 12, live)

| Page | Mobile perf. | Desktop perf. | Best practices | SEO |
|---|---|---|---|---|
| Home | 95 | 90–94 | 100 | 100 |
| Contact | 98 | 100 | 100 | 100 |
| Resume | 94 | 100 | 100 | 100 |
| PolyPac case study | 97 | 99 | 100 | 100 |

Home on mobile: LCP 1.6 s, CLS 0, TBT 90 ms. Layout shift was cut from 0.11 to 0 by holding the headline until its fonts load (with a 3-second fallback).

## 5. Security testing

This is a configuration and code review of a static site. **It is not a penetration test.**

| Area | What was done | Result |
|---|---|---|
| HTTP security headers | Read the live response headers | CSP with script hashes (no `unsafe-inline` for scripts), HSTS with preload, `X-Frame-Options: DENY`, `nosniff`, `Referrer-Policy`, `Permissions-Policy`, COOP, CORP. All present. |
| CSP violations | Browser console and Lighthouse on the live site | None. Netlify's injected badge script was blocked by the CSP, so the badge was turned off. |
| Secrets in source and history | Pattern scan of the working tree and full Git history (keys, tokens, passwords, private keys, emails, phone numbers) | None found |
| Client data | Scan for PolyPac staff, vehicle, contact and site details across source, build output, live HTML and the resume PDF | None found |
| Contact form | Live tests: empty submit, invalid email, valid submission | Validation messages work; a valid message reaches Netlify Forms. Spam protection: a honeypot field plus Netlify's filter. |
| Dependencies | `npm audit` | Advisories in **build-time** packages (astro, sharp, zod, esbuild, svgo). None reach the deployed static files: the site uses neither `define:vars` nor server islands, and only processes its own images. Fixing them needs a major upgrade to Astro 7, planned as a separate change. |
| Type checking | `astro check` | **Not run.** `@astrojs/check` 0.9.12 crashes on Astro 5.18.2 before checking anything (a tooling bug, see README). |

## 6. Static File Intelligence

- Repository: https://github.com/IvyKanana/static-file-intelligence
- Tests: `pytest`: **26 passed** (*local*, Python 3.14).
- Every test sample is generated in memory, and the tool never executes the file it analyses.

## 7. Not done or waiting on information

- A real portrait photo (the monogram panel shows until then). The spec is in `CONTENT-CHECKLIST.md`.
- An email address for Netlify Forms notifications.
- LinkedIn, a public email address and the education section. These stay hidden until real details are supplied.
- The Astro 7 upgrade (dependency advisories) and re-running `astro check`.
