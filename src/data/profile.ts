/**
 * CENTRAL CONTENT CONFIGURATION
 * ------------------------------------------------------------------
 * Every personal detail the site shows lives here. A value set to `null`
 * is "not yet confirmed": the site hides it in production and shows a
 * marked placeholder in development (`npm run dev`).
 *
 * The consolidated checklist in docs/CONTENT-CHECKLIST.md mirrors this file.
 */

export const profile = {
  name: 'Ivy Kanana',
  role: 'Cybersecurity Analyst',
  titles: ['Cybersecurity Analyst', 'Software Developer', 'Digital Creator'],
  location: 'Nanyuki, Kenya',

  /** Public professional email. null = not supplied yet. */
  email: null as string | null,
  /** Full LinkedIn profile URL. null = not supplied yet. */
  linkedin: null as string | null,
  github: 'https://github.com/IvyKanana',

  /**
   * Portrait: drop a JPG/PNG at src/assets/portrait.jpg and it is picked up
   * automatically (optimised to AVIF/WebP at build). Until then, a drawn
   * placeholder is shown.
   */
  portraitAlt: 'Portrait of Ivy Kanana',

  /** Education beyond the certificates below. null = not supplied yet. */
  education: null as null | { institution: string; programme: string; status: string; years: string },

  /** Roles, freelance work, attachments. Empty = none supplied yet. */
  experience: [] as { role: string; org: string; dates: string; summary: string }[],
} as const;

export const seo = {
  title: 'Ivy Kanana · Cybersecurity Analyst',
  description:
    'Ivy Kanana is a Cybersecurity Analyst and Software Developer in Nanyuki, Kenya, working across security analysis, artificial intelligence, software engineering, creative technology and digital strategy.',
};

/** Hero descriptors, in rotation order. Cybersecurity leads. */
export const descriptors = [
  'Cybersecurity Analysis',
  'Artificial Intelligence',
  'Software Engineering',
  'Machine Learning',
  'Intelligent Automation',
  'Creative Technology',
  'Digital Innovation',
];

/** Items still to be supplied. Used by the dev-only checklist banner. */
export const missing = [
  profile.email ? null : 'Professional email',
  profile.linkedin ? null : 'LinkedIn URL',
  'Final portrait (src/assets/portrait.jpg)',
  profile.education ? null : 'Education details',
  profile.experience.length ? null : 'Employment and freelance history',
  'PolyPac website URL and project confirmation',
  'Nanyuki Events status and assets',
  'Tafuta Nyumba permission and materials',
  'Cybersecurity lab evidence',
  'Social media management samples',
  'Generative media samples to publish (AI video, voice, characters)',
  'Domain and hosting details',
].filter(Boolean) as string[];
