# Content checklist

Everything the site still needs from Ivy, in one place. Nothing here blocks the build: missing values are hidden in production and shown as marked placeholders in `npm run dev`.

Most values live in **`src/data/profile.ts`**. Project facts live in **`src/content/projects/*.md`**.

| # | Item | Where it goes | Status |
|---|---|---|---|
| 1 | Professional email | `profile.email` | Needed |
| 2 | LinkedIn URL | `profile.linkedin` | Needed. The LinkedIn CTA, nav link and footer link appear automatically once set. |
| 3 | Final portrait | Save as `src/assets/portrait.jpg` (portrait orientation, at least 1200 px tall, plain background) | Needed. A drawn placeholder shows until then. |
| 4 | Education | `profile.education` (institution, programme, status, years) | Needed |
| 5 | Employment and freelance history | `profile.experience` | Needed. The resume shows only the PolyPac client project until then. |
| 6 | PolyPac website URL and confirmation | `polypac-traders.md` → `links.live`, and check the "problem" section matches the business | Needed. Also confirm permission to name PolyPac and whether the field tool is in daily use. |
| 7 | Nanyuki Events status and assets | `nanyuki-events.md`, plus a screenshot at `src/assets/work/nanyuki-events.png` | Needed. Status, live URL if public, and whether EventPulse was its prototype. |
| 8 | Tafuta Nyumba permission and materials | `tafuta-nyumba-nanyuki.md`, plus optional screenshots | Needed. The case study currently describes the research, PRD, schema, scam-rule design and Expo app as they exist in the project folder. |
| 9 | Certificate verification | `src/data/credentials.ts` | **Done.** All 8 verified against the files in `F:\ivys files\Certifcates` on 21 Dec 2026: titles, providers and dates. The two Saylor certificates link to public verification pages. |
| 10 | Cybersecurity lab evidence | `src/data/expertise.ts` (add evidence links, raise levels) | Needed. TryHackMe or Hack The Box profiles, lab write-ups, CTFs. Threat investigation, ethical hacking and network security are tagged *Studying* until evidence exists. |
| 11 | Social media management samples | `src/data/expertise.ts` → Digital Practice | Needed. Social media management, content creation and branding show **no** evidence tag until samples are supplied. |
| 12 | Domain and hosting | Netlify → `SITE_URL` environment variable | Needed. The fallback is `https://ivykanana.netlify.app`. |
| 13 | Static File Intelligence repository URL | `static-file-intelligence.md` → `links.repo` | Ready to publish from `F:\ivys files\Projects\static-file-intelligence` once you approve the push. |
| 14 | Waste-app repository clean-up decision | See `private/repo-privacy-audit.md` (not published) | Awaiting your decision: make private, or clean and rewrite history |

## Claims deliberately *not* made

- No employment titles, dates or employers beyond the PolyPac client project.
- No usage statistics or business results for any project.
- No "certified" wording: every training record is labelled a certificate of completion or continuing education, and the Cybrary course states that it is not the CompTIA CASP+ certification.
- Tafuta Nyumba's payments, USSD, verification and scam engine are described as **designed, not yet built**.
- Design studies are labelled as fictional businesses.
