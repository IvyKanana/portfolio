/**
 * Training records, verified against the certificate files on 21 Dec 2026.
 * None of these is a professional certification from a certifying body;
 * each is labelled with what it actually is.
 */
export type Credential = {
  id: string;
  title: string;
  provider: string;
  platform?: string;
  date: string; // ISO, for sorting
  display: string; // as printed on the certificate
  kind: 'Programme certificate' | 'Course certificate' | 'Continuing education';
  note: string;
  credentialId?: string;
  verifyUrl?: string;
};

export const credentials: Credential[] = [
  {
    id: 'cybrary-grc',
    title: 'CASP+: Governance, Risk, and Compliance',
    provider: 'Cybrary',
    date: '2025-01-01',
    display: '1 January 2025',
    kind: 'Continuing education',
    note: 'Two-hour course (2 CEUs/CPEs) on security governance, risk management and compliance, part of the CASP+ preparation track. This is training, not the CompTIA CASP+ certification.',
    credentialId: 'CC-6dead6d7-0d52-4d79-9c74-793ac905f3d3',
  },
  {
    id: 'plp',
    title: 'Software Development Programme',
    provider: 'Power Learn Project',
    date: '2024-12-01',
    display: 'December 2024',
    kind: 'Programme certificate',
    note: 'Sixteen-week programme covering Python, web technologies, database management, software engineering essentials, and startup building and employability.',
  },
  {
    id: 'saylor-cs302',
    title: 'CS302: Software Engineering',
    provider: 'Saylor Academy',
    date: '2024-06-25',
    display: '25 June 2024',
    kind: 'Course certificate',
    note: 'Software development life cycle, requirements, design, testing and maintenance.',
    credentialId: '8797139719IK',
    verifyUrl: 'https://learn.saylor.org/admin/tool/certificate/index.php?code=8797139719IK',
  },
  {
    id: 'saylor-bus210',
    title: 'BUS210: Business Communication',
    provider: 'Saylor Academy',
    date: '2024-06-10',
    display: '10 June 2024',
    kind: 'Course certificate',
    note: 'Writing, presenting and communicating clearly in professional and business settings.',
    credentialId: '9153858515IK',
    verifyUrl: 'https://learn.saylor.org/admin/tool/certificate/index.php?code=9153858515IK',
  },
  {
    id: 'atingi-safety',
    title: 'Digital Safety and Security',
    provider: 'atingi',
    date: '2024-02-17',
    display: '17 February 2024',
    kind: 'Course certificate',
    note: 'Personal and organisational digital safety: threats, safe practices and protecting accounts and data.',
    credentialId: '31947497',
  },
  {
    id: 'atingi-marketing',
    title: 'Digital and Social Media Marketing',
    provider: 'atingi',
    date: '2024-02-17',
    display: '17 February 2024',
    kind: 'Course certificate',
    note: 'Planning and running digital and social media marketing for organisations.',
    credentialId: '31961226',
  },
  {
    id: 'atingi-ml',
    title: 'Machine Learning: Data Preparation and Feature Engineering',
    provider: 'FAIR Forward',
    platform: 'atingi',
    date: '2024-02-06',
    display: '6 February 2024',
    kind: 'Course certificate',
    note: 'Preparing data and engineering features for machine-learning models.',
  },
  {
    id: 'yoma-bca',
    title: 'Basic Computer Applications',
    provider: 'Yoma',
    platform: 'atingi',
    date: '2024-02-05',
    display: '5 February 2024',
    kind: 'Course certificate',
    note: 'Core computer and productivity applications.',
  },
];
