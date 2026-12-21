/**
 * Expertise, grouped into five professional pillars. Each skill carries the
 * strongest evidence that exists for it today.
 *
 *  shipped    – built and working: delivered work or demonstrated functionality
 *  practised  – hands-on work: exercises, experiments, labs, project work
 *  designed   – specified and documented in a real project, not yet built
 *  studying   – training and current learning
 *  exploring  – a product idea or an area of active interest
 *  null       – evidence not yet supplied (hidden tag in production)
 *
 * Levels describe evidence for a single capability. They never describe
 * Ivy's professional identity.
 */
export type Level = 'shipped' | 'practised' | 'designed' | 'studying' | 'exploring';
export type Evidence = { label: string; href?: string };
export type Skill = { name: string; level: Level | null; evidence: Evidence[]; note?: string };
export type Discipline = {
  id: string;
  title: string;
  /** Short name for compact lists (resume, home). */
  short: string;
  lead: string;
  skills: Skill[];
};

export const levelInfo: Record<Level, { label: string; meaning: string }> = {
  shipped: { label: 'Shipped', meaning: 'Built and working: delivered or demonstrated' },
  practised: { label: 'Practised', meaning: 'Hands-on work: experiments, exercises and projects' },
  designed: { label: 'Designed', meaning: 'Specified in a real project, not yet built' },
  studying: { label: 'Studying', meaning: 'Training and current learning' },
  exploring: { label: 'Exploring', meaning: 'A product idea or area of active interest' },
};

const sfi = { label: 'Static File Intelligence', href: '/work/static-file-intelligence' };
const sfiRepo = { label: 'SFI repository', href: 'https://github.com/IvyKanana/static-file-intelligence' };
const polypac = { label: 'PolyPac case study', href: '/work/polypac-traders' };
const tafuta = { label: 'Tafuta Nyumba Nanyuki', href: '/work/tafuta-nyumba-nanyuki' };
const tafutaAI = { label: 'Tafuta Nyumba: AI design', href: '/work/tafuta-nyumba-nanyuki#ai-design' };
const events = { label: 'Nanyuki Events', href: '/work/nanyuki-events' };
const studies = { label: 'Design studies', href: '/work#studies' };
const unpublished = { label: 'Samples not yet published' };
const cred = (label: string) => ({ label, href: '/resume#training' });

export const disciplines: Discipline[] = [
  {
    id: 'cybersecurity',
    title: 'Cybersecurity & Digital Security',
    short: 'Cybersecurity',
    lead: 'My primary discipline. I look at systems the way an adversary would, then work out what it takes to make them hold.',
    skills: [
      { name: 'Cybersecurity analysis', level: 'practised', evidence: [sfi, cred('Cybrary · CASP+ GRC')] },
      { name: 'Malware analysis', level: 'practised', evidence: [sfi], note: 'Static analysis only. Samples are never executed.' },
      { name: 'Security research', level: 'practised', evidence: [sfi, tafuta] },
      { name: 'Vulnerability assessment', level: 'practised', evidence: [polypac], note: 'Review of my own public repositories for exposed personal data, and the clean-up that followed.' },
      { name: 'Fraud and scam detection design', level: 'designed', evidence: [tafuta], note: 'Rules that flag rental-scam patterns, including payment requests written in Kiswahili and Sheng.' },
      { name: 'Threat investigation', level: 'studying', evidence: [] },
      { name: 'Ethical hacking', level: 'studying', evidence: [] },
      { name: 'Network security', level: 'studying', evidence: [cred('atingi · Digital Safety and Security')] },
      { name: 'Governance, risk and compliance', level: 'studying', evidence: [cred('Cybrary · CASP+ GRC')] },
    ],
  },
  {
    id: 'ai',
    title: 'Artificial Intelligence & Machine Learning',
    short: 'AI and machine learning',
    lead: 'I build with AI, design products around it and test where it helps and where it fails. A security mindset applies here too: every model output is a claim to be checked.',
    skills: [
      { name: 'AI-assisted software development', level: 'practised', evidence: [sfiRepo, { label: 'This website', href: 'https://github.com/IvyKanana/portfolio' }], note: 'Built with Claude Code as a development partner. I direct the work, review every change and keep the tests passing.' },
      { name: 'Natural language processing', level: 'practised', evidence: [tafuta], note: 'Built into the Tafuta app (in development): a rule-based search parser that reads mixed Sheng, Kiswahili and English queries, such as "keja Likii chini ya 10k".' },
      { name: 'African language technology', level: 'practised', evidence: [tafuta], note: 'A Kiswahili-first app interface and Sheng-aware search, built for how Nanyuki actually talks.' },
      { name: 'AI application and workflow design', level: 'designed', evidence: [tafutaAI], note: 'Prompt templates and the model choice per task, with safety checks in code rather than in the prompt.' },
      { name: 'Generative AI and large language models', level: 'practised', evidence: [sfiRepo, unpublished], note: 'Claude for software and technical writing; image, video and voice models for media work.' },
      { name: 'AI-assisted research and technical writing', level: 'practised', evidence: [sfiRepo], note: 'Documentation drafted with AI and checked by me, such as the Static File Intelligence README and architecture notes.' },
      { name: 'Speech and voice AI', level: 'practised', evidence: [unpublished], note: 'Text-to-speech voiceovers with ElevenLabs. Speech recognition for Kiswahili and Sheng is an area I\'m exploring.' },
      { name: 'Machine learning', level: 'studying', evidence: [cred('FAIR Forward · Machine Learning')], note: 'Data preparation and feature engineering.' },
      { name: 'AI evaluation and output safety', level: 'designed', evidence: [tafutaAI], note: 'Checks that run on every generated listing: no number the landlord didn\'t supply, a discrimination filter, and a human confirmation before publishing.' },
      { name: 'Speech recognition for Kiswahili and Sheng', level: 'exploring', evidence: [], note: 'Product idea: voice technology that understands Kenyan code-switching. I\'ve explored existing Kiswahili ASR models.' },
    ],
  },
  {
    id: 'development',
    title: 'Software Engineering & Development',
    short: 'Software engineering',
    lead: 'Building is how I understand systems from the inside, and how I turn analysis into something people can use.',
    skills: [
      { name: 'Web development', level: 'shipped', evidence: [polypac, studies] },
      { name: 'Software engineering', level: 'shipped', evidence: [polypac, cred('Saylor · CS302'), cred('Power Learn Project')] },
      { name: 'Python', level: 'shipped', evidence: [sfi, cred('Power Learn Project')], note: 'Static File Intelligence: 26 automated tests, all passing.' },
      { name: 'Mobile development', level: 'practised', evidence: [tafuta], note: 'Expo and React Native, running on sample data.' },
      { name: 'APIs', level: 'shipped', evidence: [polypac] },
      { name: 'Databases', level: 'practised', evidence: [tafuta, cred('Power Learn Project')] },
      { name: 'Digital product development', level: 'shipped', evidence: [polypac, tafuta, events] },
    ],
  },
  {
    id: 'creative',
    title: 'Digital Media & Creative Technology',
    short: 'Creative technology',
    lead: 'Generative tools have changed how media is made. I use them to produce images, video and voice, and I design the workflows that keep the result consistent and on-brand.',
    skills: [
      { name: 'AI video and content workflows', level: 'practised', evidence: [unpublished], note: 'Generated images and short video, voiced with ElevenLabs and edited in CapCut.' },
      { name: 'AI voice and audio', level: 'practised', evidence: [unpublished], note: 'ElevenLabs voiceovers for narrated video.' },
      { name: 'Consistent AI characters', level: 'practised', evidence: [unpublished], note: 'Prompting that holds one character\'s identity across many images and scenes.' },
      { name: 'Visual design', level: 'practised', evidence: [studies], note: 'Canva for graphics; web layouts in the design studies.' },
      { name: 'Video editing', level: 'practised', evidence: [unpublished], note: 'CapCut.' },
      { name: 'Content creation', level: null, evidence: [] },
      { name: 'Branding', level: null, evidence: [] },
    ],
  },
  {
    id: 'strategy',
    title: 'Digital Strategy & Operations',
    short: 'Digital strategy',
    lead: 'Technology succeeds or fails with the people who use it. This is the work of reaching them and fitting tools to how a business really runs.',
    skills: [
      { name: 'Digital operations', level: 'shipped', evidence: [polypac], note: 'Paper waste-collection receipts replaced with a mobile workflow.' },
      { name: 'Product strategy', level: 'designed', evidence: [tafuta], note: 'Market research, requirements and a go-to-market plan for a rental platform.' },
      { name: 'Intelligent automation', level: 'designed', evidence: [tafutaAI], note: 'Where AI should and shouldn\'t automate a workflow, and what stays with a person.' },
      { name: 'Business communication', level: 'practised', evidence: [cred('Saylor · BUS210')] },
      { name: 'Digital marketing', level: 'practised', evidence: [cred('atingi · Digital and Social Media Marketing')] },
      { name: 'Social media management', level: null, evidence: [] },
    ],
  },
];
