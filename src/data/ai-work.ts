/**
 * Intelligent technology: what exists for each AI initiative, labelled with
 * the same evidence levels as the expertise page. Nothing here is listed as
 * built unless the code or files exist.
 */
import type { Level } from './expertise';

export type AIWork = {
  title: string;
  level: Level;
  period: string;
  summary: string;
  tools: string[];
  evidence: { label: string; href?: string }[];
};

export const aiWork: AIWork[] = [
  {
    title: 'Sheng and Kiswahili search understanding',
    level: 'practised',
    period: '2026',
    summary: 'Tafuta Nyumba reads a search the way people in Nanyuki type it, mixing Sheng, Kiswahili and English, and turns it into filters. It\'s rule-based on purpose: instant, free to run and works on a weak connection. A language model is the planned fallback for queries the rules can\'t read.',
    tools: ['TypeScript', 'Rule-based NLP', 'Expo'],
    evidence: [{ label: 'Tafuta Nyumba case study', href: '/work/tafuta-nyumba-nanyuki' }],
  },
  {
    title: 'AI-assisted trust and moderation',
    level: 'designed',
    period: '2026',
    summary: 'The AI layer for Tafuta Nyumba: a fast Claude model drafts listing descriptions from a landlord\'s answers to ten questions, and a larger one summarises flagged listings for a human moderator. Scam rules are specified to flag deposit requests written in English, Kiswahili or Sheng. ID numbers and photos never go to a model. Every generated text is checked in code: any number the landlord didn\'t supply is rejected, so the model can\'t invent a price or a phone number, and a discrimination filter runs before the landlord confirms.',
    tools: ['Claude API', 'Prompt design', 'PostgreSQL'],
    evidence: [{ label: 'AI design notes', href: '/work/tafuta-nyumba-nanyuki#ai-design' }],
  },
  {
    title: 'AI-assisted software engineering',
    level: 'practised',
    period: '2026',
    summary: 'I build with Claude Code as a development partner. I set the direction, review every change and keep the tests passing. Static File Intelligence and this website were built this way, and their commit histories show it.',
    tools: ['Claude Code', 'Python', 'Astro', 'pytest'],
    evidence: [
      { label: 'Static File Intelligence', href: 'https://github.com/IvyKanana/static-file-intelligence' },
      { label: 'This website', href: 'https://github.com/IvyKanana/portfolio' },
    ],
  },
  {
    title: 'Generative media workflows',
    level: 'practised',
    period: '2025–2026',
    summary: 'Short narrated videos made end to end with generative tools: generated images and clips, an ElevenLabs voiceover, then an edit in CapCut. Also characters whose identity holds across many images and scenes.',
    tools: ['ElevenLabs', 'CapCut', 'Canva', 'Image and video models'],
    evidence: [{ label: 'Samples not yet published' }],
  },
  {
    title: 'Kenyan voice technology',
    level: 'exploring',
    period: 'Product idea',
    summary: 'Voice technology that understands how Kenyans actually speak, switching between Kiswahili, Sheng and English in a single sentence. I\'ve explored existing Kiswahili speech-recognition models. Nothing is built yet.',
    tools: ['Speech recognition', 'Speech-to-text', 'Text-to-speech'],
    evidence: [],
  },
  {
    title: 'Machine learning foundations',
    level: 'studying',
    period: '2024',
    summary: 'Preparing data and engineering features for machine-learning models, with FAIR Forward, the German development programme for open and inclusive AI.',
    tools: ['Data preparation', 'Feature engineering'],
    evidence: [{ label: 'Course certificate', href: '/resume#training' }],
  },
];

/** Real parser output, recorded 21 Dec 2026 by running Tafuta Nyumba's parse-query.ts. */
export const parserDemo = {
  examples: [
    { q: 'keja poa Likii chini ya 10k', out: [['Estate', 'Likii'], ['Maximum', 'KSh 10,000']] },
    { q: 'vyumba mbili furnished tao under 25,000', out: [['Estate', 'Town Centre'], ['Type', '2 bedroom'], ['Furnished', 'Yes'], ['Maximum', 'KSh 25,000']] },
  ],
  gap: 'A price on its own, as in "2br Snow View 15k", isn\'t read yet. It needs a word in front, such as "under" or "chini ya".',
};
