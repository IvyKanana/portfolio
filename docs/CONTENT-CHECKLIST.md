# Content checklist

Everything the site still needs from Ivy, in one place. Nothing here blocks the build: missing values are hidden in production and shown as marked placeholders in `npm run dev`.

Most values live in **`src/data/profile.ts`**. Project facts live in **`src/content/projects/*.md`**.

| # | Item | Where it goes | Status |
|---|---|---|---|
| 1 | Professional email | `profile.email` | Needed |
| 2 | LinkedIn URL | `profile.linkedin` | Needed. The LinkedIn CTA, nav link and footer link appear automatically once set. |
| 3 | Final portrait | Save as `src/assets/portrait.jpg` | Needed. An *IK* monogram panel shows until then. See **Portrait specification** below. |
| 4 | Education | `profile.education` (institution, programme, status, years) | Needed |
| 5 | Employment and freelance history | `profile.experience` | Needed. The resume shows only the PolyPac client project until then. |
| 6 | PolyPac website URL and confirmation | `polypac-traders.md` → `links.live`, and check the "problem" section matches the business | Needed. Also confirm permission to name PolyPac and whether the field tool is in daily use. |
| 7 | Nanyuki Events status and assets | `nanyuki-events.md`, plus a screenshot at `src/assets/work/nanyuki-events.png` | Needed. Status, live URL if public, and whether EventPulse was its prototype. |
| 8 | Tafuta Nyumba permission and materials | `tafuta-nyumba-nanyuki.md`, plus optional screenshots | Needed. The case study currently describes the research, PRD, schema, scam-rule design and Expo app as they exist in the project folder. |
| 9 | Certificate verification | `src/data/credentials.ts` | **Done.** All 8 verified against the files in `F:\ivys files\Certifcates` on 21 Dec 2026: titles, providers and dates. The two Saylor certificates link to public verification pages. |
| 10 | Cybersecurity lab evidence | `src/data/expertise.ts` (add evidence links, raise levels) | Needed. TryHackMe or Hack The Box profiles, lab write-ups, CTFs. Threat investigation, ethical hacking and network security are tagged *Studying* until evidence exists. |
| 11 | Social media management samples | `src/data/expertise.ts` → Digital Practice | Needed. Social media management, content creation and branding show **no** evidence tag until samples are supplied. |
| 12 | Domain and hosting | Netlify → `SITE_URL` environment variable | **Live** at https://ivykanana.netlify.app (Netlify project `ivykanana`). A custom domain is optional. If you add one, set `SITE_URL` and redeploy. |
| 13 | Static File Intelligence repository URL | `static-file-intelligence.md` → `links.repo` | **Done.** https://github.com/IvyKanana/static-file-intelligence |
| 14 | Waste-app repositories | See `private/privacy-remediation-report.md` (not published) | **Done 21 Dec 2026:** both made private, history rewritten and verified. Still to do: send the GitHub Support request in `private/github-support-request.md`, and agree with PolyPac before unlocking the field tool's Netlify deploy. |
| 15 | Contact form email notifications | Netlify → Project configuration → Notifications → Emails and webhooks → Form submission notifications | Needed. The form works and submissions are stored in Netlify (one test submission from launch QA is there). Add your email so messages reach your inbox. |
| 16 | Generative media samples | `src/assets/work/` or a new case study | Needed. The AI video, voice and character work is listed as **Practised** with "Samples not yet published". Choose which pieces may be shown. Don't use images based on a real person's likeness without their consent. |
| 17 | Unannounced creative-technology projects | Not on the site | Your decision: say which, if any, may be featured, and whether collaborators should be credited. |
| 18 | Kenyan voice technology | `src/data/ai-work.ts` | Listed as **Exploring** (a product idea; no implementation). Update when there's a prototype, notebook or repository. |
| 19 | Swahili ASR exploration | `src/data/expertise.ts` | Stated from your account. A notebook, write-up or repository would let it link to evidence. |

## Claims deliberately *not* made

- No employment titles, dates or employers beyond the PolyPac client project.
- No usage statistics or business results for any project.
- No "certified" wording: every training record is labelled a certificate of completion or continuing education, and the Cybrary course states that it is not the CompTIA CASP+ certification.
- Tafuta Nyumba's payments, USSD, verification and scam engine are described as **designed, not yet built**.
- Design studies are labelled as fictional businesses.

## Portrait specification

The homepage portrait sits inside the peeled-paper mask, so the photo is cropped to an irregular shape about 300 × 380 (portrait 4:5).

- **File:** `src/assets/portrait.jpg` (JPG, PNG or WebP). Build and redeploy, and it replaces the monogram automatically.
- **Size:** at least 1200 × 1500 px, sRGB, under 8 MB. The build makes AVIF, WebP and JPG versions.
- **Crop:** head and shoulders, eyes about 30% from the top, face centred or slightly left. Leave space around the head: the top-right corner is folded away by the peel.
- **Style:** monochrome, clean light-grey or white studio background, soft directional light, black clothing, natural proportions, no heavy retouching or filters.
- **Alt text:** "Portrait of Ivy Kanana" is set in `profile.portraitAlt`. Adjust if you like.
- Use a photograph of yourself. The reference image you shared shows the style only, and is not used anywhere on the site.
