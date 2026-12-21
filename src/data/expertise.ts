/**
 * Expertise, grouped by discipline. Each skill carries the strongest
 * evidence that exists for it today.
 *
 *  shipped    – delivered work or demonstrated, working functionality
 *  practised  – verified practical exercises, labs, project work
 *  studying   – current learning and development
 *  exploring  – an area of professional interest
 *  null       – evidence not yet supplied (hidden tag in production)
 *
 * Levels describe evidence for a single capability. They never describe
 * Ivy's professional identity.
 */
export type Level = 'shipped' | 'practised' | 'studying' | 'exploring';
export type Evidence = { label: string; href?: string };
export type Skill = { name: string; level: Level | null; evidence: Evidence[]; note?: string };
export type Discipline = { id: string; title: string; lead: string; skills: Skill[] };

export const levelInfo: Record<Level, { label: string; meaning: string }> = {
  shipped: { label: 'Shipped', meaning: 'Delivered work or demonstrated functionality' },
  practised: { label: 'Practised', meaning: 'Verified practical work, exercises and labs' },
  studying: { label: 'Studying', meaning: 'Current learning and development' },
  exploring: { label: 'Exploring', meaning: 'An area of professional interest' },
};

const sfi = { label: 'Static File Intelligence', href: '/work/static-file-intelligence' };
const polypac = { label: 'PolyPac case study', href: '/work/polypac-traders' };
const tafuta = { label: 'Tafuta Nyumba Nanyuki', href: '/work/tafuta-nyumba-nanyuki' };
const events = { label: 'Nanyuki Events', href: '/work/nanyuki-events' };
const cred = (label: string) => ({ label, href: '/resume#training' });

export const disciplines: Discipline[] = [
  {
    id: 'cybersecurity',
    title: 'Cybersecurity',
    lead: 'My primary discipline. I look at systems the way an adversary would, then work out what it takes to make them hold.',
    skills: [
      { name: 'Cybersecurity analysis', level: 'practised', evidence: [sfi, cred('Cybrary · CASP+ GRC')] },
      { name: 'Malware analysis', level: 'practised', evidence: [sfi], note: 'Static analysis only. Samples are never executed.' },
      { name: 'Security research', level: 'practised', evidence: [sfi, tafuta] },
      { name: 'Vulnerability assessment', level: 'practised', evidence: [polypac], note: 'Review of my own public repositories for exposed personal data.' },
      { name: 'Threat investigation', level: 'studying', evidence: [] },
      { name: 'Ethical hacking', level: 'studying', evidence: [] },
      { name: 'Network security', level: 'studying', evidence: [cred('atingi · Digital Safety and Security')] },
      { name: 'Governance, risk and compliance', level: 'studying', evidence: [cred('Cybrary · CASP+ GRC')] },
    ],
  },
  {
    id: 'development',
    title: 'Software and development',
    lead: 'Building is how I understand systems from the inside, and how I turn analysis into something people can use.',
    skills: [
      { name: 'Web development', level: 'shipped', evidence: [polypac, { label: 'Design studies', href: '/work#studies' }] },
      { name: 'Software engineering', level: 'shipped', evidence: [polypac, cred('Saylor · CS302'), cred('Power Learn Project')] },
      { name: 'Python', level: 'practised', evidence: [sfi, cred('Power Learn Project')] },
      { name: 'APIs', level: 'shipped', evidence: [polypac] },
      { name: 'Databases', level: 'practised', evidence: [tafuta, cred('Power Learn Project')] },
      { name: 'Digital product development', level: 'shipped', evidence: [polypac, tafuta, events] },
      { name: 'Machine learning data preparation', level: 'exploring', evidence: [cred('atingi · Machine Learning')] },
    ],
  },
  {
    id: 'digital-practice',
    title: 'Digital Practice',
    lead: 'Technology succeeds or fails with the people who use it. This is the work of reaching them: communication, content and operations.',
    skills: [
      { name: 'Digital operations', level: 'shipped', evidence: [polypac], note: 'Paper waste-collection receipts replaced with a mobile workflow.' },
      { name: 'Business communication', level: 'practised', evidence: [cred('Saylor · BUS210')] },
      { name: 'Digital marketing', level: 'practised', evidence: [cred('atingi · Digital and Social Media Marketing')] },
      { name: 'Social media management', level: null, evidence: [] },
      { name: 'Content creation', level: null, evidence: [] },
      { name: 'Branding', level: null, evidence: [] },
    ],
  },
];
