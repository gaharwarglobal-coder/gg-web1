export function slugify(text: string): string {
  return text
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-|-$/g, '');
}

export const SITE_IMAGES = {
  heroBg:
    'https://images.unsplash.com/photo-1504917599217-d4dc5ebe6122?auto=format&fit=crop&w=1920&q=80',
  hero:
    'https://images.unsplash.com/photo-1581092160607-ee22621dd758?auto=format&fit=crop&w=1200&q=80',
  about:
    'https://images.unsplash.com/photo-1581091226825-a6a2a5aee158?auto=format&fit=crop&w=1000&q=80',
  aboutFallback:
    "data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 800 900' width='800' height='900'%3E%3Cdefs%3E%3ClinearGradient id='bg' x1='0%25' y1='0%25' x2='100%25' y2='100%25'%3E%3Cstop offset='0%25' stop-color='%23081c30'/%3E%3Cstop offset='100%25' stop-color='%23040e1a'/%3E%3C/linearGradient%3E%3ClinearGradient id='acc' x1='0%25' y1='0%25' x2='100%25' y2='100%25'%3E%3Cstop offset='0%25' stop-color='%2338bdf8'/%3E%3Cstop offset='100%25' stop-color='%2310b981'/%3E%3C/linearGradient%3E%3Cpattern id='grid' width='40' height='40' patternUnits='userSpaceOnUse'%3E%3Cpath d='M 40 0 L 0 0 0 40' fill='none' stroke='rgba(255,255,255,0.04)' stroke-width='1'/%3E%3C/pattern%3E%3C/defs%3E%3Crect width='800' height='900' fill='url(%23bg)'/%3E%3Crect width='800' height='900' fill='url(%23grid)'/%3E%3Ccircle cx='400' cy='360' r='180' fill='none' stroke='rgba(56,189,248,0.15)' stroke-width='2' stroke-dasharray='6 4'/%3E%3Ccircle cx='400' cy='360' r='140' fill='none' stroke='rgba(16,185,129,0.2)' stroke-width='1.5'/%3E%3Cpath d='M300 480 L500 480 L460 260 L340 260 Z' fill='none' stroke='url(%23acc)' stroke-width='3'/%3E%3Cpath d='M400 220 L400 500 M260 360 L540 360' stroke='rgba(56,189,248,0.25)' stroke-width='1.5' stroke-dasharray='4 4'/%3E%3Ccircle cx='400' cy='360' r='12' fill='%2338bdf8'/%3E%3Crect x='100' y='640' width='600' height='160' rx='12' fill='rgba(15,38,59,0.8)' stroke='rgba(56,189,248,0.3)' stroke-width='1'/%3E%3Ctext x='400' y='700' fill='%23ffffff' font-family='sans-serif' font-weight='800' font-size='24' text-anchor='middle' letter-spacing='2'%3EGAHARWAR GLOBAL%3C/text%3E%3Ctext x='400' y='735' fill='%232dd4bf' font-family='sans-serif' font-weight='700' font-size='15' text-anchor='middle' letter-spacing='3'%3EACCREDITED TECHNICAL LABORATORY%3C/text%3E%3Ctext x='400' y='765' fill='%2394a3b8' font-family='sans-serif' font-size='13' text-anchor='middle'%3EISO/IEC 17025 CALIBRATED %26bull; LEVEL III NDT TESTING%3C/text%3E%3C/svg%3E",
  vision:
    'https://images.unsplash.com/photo-1497366216548-37526070297c?auto=format&fit=crop&w=1000&q=80',
  services: {
    certification:
      'https://images.unsplash.com/photo-1450133064473-71024230f91b?auto=format&fit=crop&w=800&q=80',
    inspection:
      'https://images.unsplash.com/photo-1581092335397-9583fe92d232?auto=format&fit=crop&w=800&q=80',
    testing:
      'https://images.unsplash.com/photo-1532094349884-543bc11b234d?auto=format&fit=crop&w=800&q=80',
    auditing:
      'https://images.unsplash.com/photo-1454165804606-c3d57bc86b40?auto=format&fit=crop&w=800&q=80',
    training:
      'https://images.unsplash.com/photo-1524178232363-1fb2b075b655?auto=format&fit=crop&w=800&q=80',
    sustainability:
      'https://images.unsplash.com/photo-1466611653911-95081537e5b7?auto=format&fit=crop&w=800&q=80',
  } as Record<string, string>,
  industries: [
    'https://images.unsplash.com/photo-1617788138017-80ad40651399?auto=format&fit=crop&w=800&q=80',
    'https://images.unsplash.com/photo-1518709268805-4e9042af9f23?auto=format&fit=crop&w=800&q=80',
    'https://images.unsplash.com/photo-1581091226825-a6a2a5aee158?auto=format&fit=crop&w=800&q=80',
    'https://images.unsplash.com/photo-1541888946425-d0fbb18086f6?auto=format&fit=crop&w=800&q=80',
    'https://images.unsplash.com/photo-1544197150-b99a580bb7a8?auto=format&fit=crop&w=800&q=80',
    'https://images.unsplash.com/photo-1589923188900-85dae523342b?auto=format&fit=crop&w=800&q=80',
    'https://images.unsplash.com/photo-1516549655169-df83a0774514?auto=format&fit=crop&w=800&q=80',
    'https://images.unsplash.com/photo-1509391365360-2e959784a276?auto=format&fit=crop&w=800&q=80',
    'https://images.unsplash.com/photo-1585829365295-ab7cd400c167?auto=format&fit=crop&w=800&q=80',
    'https://images.unsplash.com/photo-1474487548417-781cb71495f3?auto=format&fit=crop&w=800&q=80',
    'https://images.unsplash.com/photo-1558494949-ef010cbdcc31?auto=format&fit=crop&w=800&q=80',
    'https://images.unsplash.com/photo-1523240795612-9a054b0db644?auto=format&fit=crop&w=800&q=80',
  ],
  inspections: [
    'https://images.unsplash.com/photo-1516937941344-00b4e0337589?auto=format&fit=crop&w=800&q=80',
    'https://images.unsplash.com/photo-1513694203232-719a280e022f?auto=format&fit=crop&w=800&q=80',
    'https://images.unsplash.com/photo-1503387762-592deb58ef4e?auto=format&fit=crop&w=800&q=80',
    'https://images.unsplash.com/photo-1563720223185-11003d516935?auto=format&fit=crop&w=800&q=80',
    'https://images.unsplash.com/photo-1508873696983-2df5703bc20d?auto=format&fit=crop&w=800&q=80',
    'https://images.unsplash.com/photo-1527689368864-3a821dbccc34?auto=format&fit=crop&w=800&q=80',
    'https://images.unsplash.com/photo-1582139329536-e7284fece509?auto=format&fit=crop&w=800&q=80',
    'https://images.unsplash.com/photo-1558441719-755589a850ca?auto=format&fit=crop&w=800&q=80',
    'https://images.unsplash.com/photo-1581092580497-e0d23cbdf1dc?auto=format&fit=crop&w=800&q=80',
  ],
  courses: [
    'https://images.unsplash.com/photo-1531482615713-2afd69097998?auto=format&fit=crop&w=800&q=80',
    'https://images.unsplash.com/photo-1517245386807-bb43f82c33c4?auto=format&fit=crop&w=800&q=80',
    'https://images.unsplash.com/photo-1522071820081-009f0129c71c?auto=format&fit=crop&w=800&q=80',
    'https://images.unsplash.com/photo-1550751827-4bd374c3f58b?auto=format&fit=crop&w=800&q=80',
    'https://images.unsplash.com/photo-1556911220-e15b29be8c8f?auto=format&fit=crop&w=800&q=80',
    'https://images.unsplash.com/photo-1581092162384-8987c1d64718?auto=format&fit=crop&w=800&q=80',
    'https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?auto=format&fit=crop&w=800&q=80',
    'https://images.unsplash.com/photo-1497366216548-37526070297c?auto=format&fit=crop&w=800&q=80',
    'https://images.unsplash.com/photo-1473341304170-971dccb5ac1e?auto=format&fit=crop&w=800&q=80',
    'https://images.unsplash.com/photo-1581092334651-ddf26d9a09d0?auto=format&fit=crop&w=800&q=80',
    'https://images.unsplash.com/photo-1517048676732-d65bc937f952?auto=format&fit=crop&w=800&q=80',
  ],
  blogs: [
    'https://images.unsplash.com/photo-1454165804606-c3d57bc86b40?auto=format&fit=crop&w=800&q=80',
    'https://images.unsplash.com/photo-1507679799987-c73779587ccf?auto=format&fit=crop&w=800&q=80',
    'https://images.unsplash.com/photo-1581092160607-ee22621dd758?auto=format&fit=crop&w=800&q=80',
    'https://images.unsplash.com/photo-1497435334941-8c899ee9e8e9?auto=format&fit=crop&w=800&q=80',
    'https://images.unsplash.com/photo-1524178232363-1fb2b075b655?auto=format&fit=crop&w=800&q=80',
    'https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?auto=format&fit=crop&w=800&q=80',
  ],
  team: [
    {
      name: 'Dr. R. K. Gaharwar',
      role: 'Managing Director & Global Chairman',
      img: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=600&q=80',
      bio: 'Over 28 years pioneering international standards, quality governance, and global conformity assessment frameworks.',
    },
    {
      name: 'Elena Vance, Lead Auditor',
      role: 'Director of Global Certification',
      img: 'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&w=600&q=80',
      bio: 'Senior IRCA Certified Lead Auditor specializing in ISO 9001, ISO 14001, and cross-border regulatory compliance.',
    },
    {
      name: 'Er. Vikramaditya Rathore',
      role: 'Head of Industrial Inspection & NDT',
      img: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=600&q=80',
      bio: 'Certified Level III NDT Specialist directing structural audits, pressure vessels, and mega infrastructure projects.',
    },
    {
      name: 'Sarah Lin, ESG Advisor',
      role: 'Head of Sustainability & Training',
      img: 'https://images.unsplash.com/photo-1580489944761-15a19d654956?auto=format&fit=crop&w=600&q=80',
      bio: 'Carbon accounting expert guiding enterprises through Scope 1-3 GHG protocols and ISO 42001 AI governance.',
    },
  ],
};

export interface CoreServiceItem {
  slug: string;
  title: string;
  description: string;
  iconKey: 'shield' | 'search' | 'flask' | 'clip' | 'cap' | 'leaf';
  image: string;
  milestones: string[];
}

export const CORE_SERVICES: CoreServiceItem[] = [
  {
    slug: 'certification',
    title: 'Certification Services',
    description:
      'Accredited ISO management system certification and conformity assessment services.',
    iconKey: 'shield',
    image: SITE_IMAGES.services.certification,
    milestones: [
      'Preliminary Scope Analysis & Gap Assessment',
      'Documentation Review & Stage-1 Audit',
      'On-Site Technical Verification & Stage-2 Evaluation',
      'Official Certification Issuance & Annual Surveillance',
    ],
  },
  {
    slug: 'inspection',
    title: 'Inspection Services',
    description:
      'Independent third-party inspection, NDT, and industrial quality inspection.',
    iconKey: 'search',
    image: SITE_IMAGES.services.inspection,
    milestones: [
      'Level III Non-Destructive Testing (NDT) & Ultrasonic Flaw Detection',
      'Structural Integrity & Pressure Vessel Audits',
      'Third-Party Vendor & Shop Witness Inspections',
      'Safety & Statutory Verification Certificates',
    ],
  },
  {
    slug: 'testing',
    title: 'Testing & Verification',
    description:
      'Technical laboratory testing, verification, and precision validation services.',
    iconKey: 'flask',
    image: SITE_IMAGES.services.testing,
    milestones: [
      'Mechanical and metallurgical testing',
      'Chemical and environmental emission analysis',
      'Electrical safety and EMC testing',
      'On-site non-destructive testing (NDT)',
    ],
  },
  {
    slug: 'auditing',
    title: 'Auditing Services',
    description:
      'Comprehensive management system audits, supplier audits, and regulatory compliance assessments.',
    iconKey: 'clip',
    image: SITE_IMAGES.services.auditing,
    milestones: [
      'Internal audit outsourcing & readiness audits',
      'Supplier quality and ethical vendor audits',
      'Statutory compliance and safety audits',
      'Integrated management system (IMS) evaluation',
    ],
  },
  {
    slug: 'training',
    title: 'Business Training',
    description:
      'Executive lead auditor training, internal auditor courses, and corporate workshops.',
    iconKey: 'cap',
    image: SITE_IMAGES.services.training,
    milestones: [
      'IRCA & Exemplar Global benchmarked auditor syllabi',
      'Live interactive classrooms and mock audit simulations',
      'Globally verifiable course completion certification',
      'Continuous professional development (CPD) credits',
    ],
  },
  {
    slug: 'sustainability',
    title: 'Sustainability & ESG',
    description:
      'Environmental audits, carbon footprint accounting, GHG validation, and ESG governance.',
    iconKey: 'leaf',
    image: SITE_IMAGES.services.sustainability,
    milestones: [
      'ISO 14064 Carbon Footprint & GHG verification',
      'Energy management (ISO 50001) audits',
      'Corporate Sustainability Reporting (CSRD / BRSR)',
      'Renewable energy system validation',
    ],
  },
];

export type IsoSealType =
  | 'quality'
  | 'env'
  | 'safety'
  | 'security'
  | 'food'
  | 'energy'
  | 'medical'
  | 'continuity'
  | 'edu'
  | 'bribery'
  | 'auto'
  | 'privacy'
  | 'welding'
  | 'ai';

export interface IsoStandardItem {
  code: string;
  title: string;
  subtitle: string;
  color: string;
  type: IsoSealType;
}

export const ISO_STANDARDS: IsoStandardItem[] = [
  { code: '9001', title: 'ISO 9001:2015', subtitle: 'Quality Management System', color: '#0284c7', type: 'quality' },
  { code: '14001', title: 'ISO 14001:2015', subtitle: 'Environmental Management System', color: '#10b981', type: 'env' },
  { code: '45001', title: 'ISO 45001:2018', subtitle: 'Occupational Health & Safety', color: '#f59e0b', type: 'safety' },
  { code: '27001', title: 'ISO/IEC 27001:2022', subtitle: 'Information Security Management', color: '#6366f1', type: 'security' },
  { code: '22000', title: 'ISO 22000:2018', subtitle: 'Food Safety Management System', color: '#0d9488', type: 'food' },
  { code: '50001', title: 'ISO 50001:2018', subtitle: 'Energy Management System', color: '#06b6d4', type: 'energy' },
  { code: '13485', title: 'ISO 13485:2016', subtitle: 'Medical Devices Quality Management', color: '#e11d48', type: 'medical' },
  { code: '22301', title: 'ISO 22301:2019', subtitle: 'Business Continuity Management', color: '#8b5cf6', type: 'continuity' },
  { code: '21001', title: 'ISO 21001:2018', subtitle: 'Educational Organizations Management', color: '#3b82f6', type: 'edu' },
  { code: '37001', title: 'ISO 37001:2016', subtitle: 'Anti-Bribery Management System', color: '#dc2626', type: 'bribery' },
  { code: '16949', title: 'IATF 16949:2016', subtitle: 'Automotive Quality Management System', color: '#64748b', type: 'auto' },
  { code: '27701', title: 'ISO 27701:2019', subtitle: 'Privacy Information Management', color: '#2563eb', type: 'privacy' },
  { code: '3834', title: 'ISO 3834:2021', subtitle: 'Quality Requirements for Fusion Welding', color: '#d97706', type: 'welding' },
  { code: '42001', title: 'ISO 42001:2023', subtitle: 'Artificial Intelligence Management System', color: '#a855f7', type: 'ai' },
];

export const INDUSTRIES = [
  'Automotive',
  'Oil & Gas',
  'Manufacturing',
  'Construction & Infrastructure',
  'Telecommunications',
  'Food Processing',
  'Healthcare',
  'Energy & Renewable Energy',
  'Water Infrastructure',
  'Railways',
  'Information Technology',
  'Education',
].map((name, idx) => ({
  name,
  slug: slugify(name),
  image: SITE_IMAGES.industries[idx % SITE_IMAGES.industries.length],
  sectorCode: `SECTOR 0${idx + 1}`,
}));

export const INSPECTIONS = [
  'Oil & Gas Inspection',
  'Road & Bridge Inspection',
  'Structural Audits',
  'Automotive Inspection',
  'Renewable Energy Inspection',
  'Water Infrastructure Inspection',
  'Fire Safety Inspection',
  'EV Charging Infrastructure Inspection',
  'Industrial Equipment Inspection',
].map((name, idx) => ({
  name,
  slug: slugify(name),
  image: SITE_IMAGES.inspections[idx % SITE_IMAGES.inspections.length],
}));

export const TRAINING_CATEGORIES = [
  'All',
  'Lead Auditor',
  'Internal Auditor',
  'Professional Training',
  'Corporate Workshops',
  'Awareness Training',
] as const;

export interface TrainingCourseItem {
  id: number;
  title: string;
  category: string;
  mode: string;
  duration: string;
  rating: string;
  image: string;
}

export const TRAINING_COURSES: TrainingCourseItem[] = [
  ['ISO 9001 Lead Auditor Training', 'Lead Auditor', 'Classroom', '5 Days (40 Hours)', '4.9 ★★★★★'],
  ['ISO 14001 Lead Auditor Training', 'Lead Auditor', 'Online', '5 Days (40 Hours)', '4.9 ★★★★★'],
  ['ISO 45001 Lead Auditor Training', 'Lead Auditor', 'Online', '5 Days (40 Hours)', '4.8 ★★★★★'],
  ['ISO 27001 Lead Auditor Training', 'Lead Auditor', 'Online', '5 Days (40 Hours)', '5.0 ★★★★★'],
  ['ISO 22000 Internal Auditor Training', 'Internal Auditor', 'Classroom', '3 Days (24 Hours)', '4.8 ★★★★★'],
  ['IATF 16949 Internal Auditor Training', 'Internal Auditor', 'Corporate', '3 Days (24 Hours)', '4.9 ★★★★★'],
  ['ISO 42001 AI Management Training', 'Professional Training', 'Online', '4 Days (32 Hours)', '5.0 ★★★★★'],
  ['ESG Awareness Training', 'Awareness Training', 'Online', '2 Days (16 Hours)', '4.8 ★★★★★'],
  ['Carbon Footprint & GHG Training', 'Professional Training', 'Corporate', '3 Days (24 Hours)', '4.9 ★★★★★'],
  ['Automotive Core Tools Training', 'Professional Training', 'Classroom', '4 Days (32 Hours)', '4.9 ★★★★★'],
  ['ISO 22301 Business Continuity Training', 'Lead Auditor', 'Corporate', '4 Days (32 Hours)', '4.9 ★★★★★'],
].map((c, idx) => ({
  id: idx,
  title: c[0],
  category: c[1],
  mode: c[2],
  duration: c[3],
  rating: c[4],
  image: SITE_IMAGES.courses[idx % SITE_IMAGES.courses.length],
}));

export interface InsightPostItem {
  id: number;
  slug: string;
  category: string;
  title: string;
  date: string;
  readTime: string;
  image: string;
  excerpt: string;
}

export const INSIGHTS_POSTS: InsightPostItem[] = [
  ['Quality Management', 'Strategic Quality Management: Transitioning to Smart ISO Conformance', 'Nov 2026', '6 min read'],
  ['ISO Certification', 'Unlocking Global Trade & Export Markets with Accredited Certifications', 'Nov 2026', '5 min read'],
  ['Industrial Inspection', 'The Future of Non-Destructive Testing (NDT) in Critical Infrastructure', 'Oct 2026', '7 min read'],
  ['Sustainability & ESG', 'Navigating Corporate ESG Compliance: Measuring Scope 1, 2 & 3 Emissions', 'Oct 2026', '8 min read'],
  ['Business Training', 'Why Executive Lead Auditor Certifications Transform Organizational Culture', 'Sep 2026', '5 min read'],
  ['Industry Updates', 'ISO 42001: Establishing Trust & Ethical Governance in Artificial Intelligence', 'Sep 2026', '6 min read'],
].map((p, idx) => ({
  id: idx,
  slug: slugify(p[1]),
  category: p[0],
  title: p[1],
  date: p[2],
  readTime: p[3],
  image: SITE_IMAGES.blogs[idx % SITE_IMAGES.blogs.length],
  excerpt:
    idx === 0
      ? 'Transitioning from routine compliance to proactive smart management systems that optimize operational yield and market access.'
      : `${p[2]} — Technical briefing for industry practitioners.`,
}));

export const WHY_PILLARS = [
  ['Professional Expertise', 'Decades of multidisciplinary engineering and accredited auditing experience across global markets.'],
  ['Customer-Centric Approach', 'Tailored conformity solutions that integrate seamlessly with your operational workflow.'],
  ['Industry-Focused Solutions', 'Deep sectoral knowledge across automotive, oil & gas, defense, healthcare, and infrastructure.'],
  ['Independent & Impartial', 'Rigorous third-party evaluation ensuring unimpeachable credibility and compliance.'],
  ['Commitment to Quality', 'Zero-compromise standards alignment adhering to IAF MLA benchmarks and international codes.'],
  ['Transparent Processes', 'Predictable timelines, clear audit milestones, and transparent quotation without hidden costs.'],
  ['Customized Training Solutions', 'Globally recognized coursework delivered via classroom, online live, and corporate formats.'],
  ['Continuous Improvement', 'Ongoing surveillance audits and expert insights to foster long-term organizational excellence.'],
];

export const FAQS = [
  [
    'How do I start the ISO certification process with Gaharwar Global?',
    "Simply submit a consultation or quote request. Our lead auditor team will review your organization's scope, perform a preliminary gap analysis, and provide a clear stage-1 and stage-2 certification roadmap.",
  ],
  [
    'Are your training courses certified and available online?',
    'Yes, our courses follow international standard frameworks (including IRCA & Exemplar Global benchmarks) and are offered via interactive live online webinars, corporate on-site workshops, and classroom seminars.',
  ],
  [
    'What is the distinction between your inspection and certification services?',
    'Certification verifies management system compliance against standards like ISO 9001/14001, whereas Inspection is physical, technical verification (NDT, pressure testing, structural audits) of equipment, plants, and materials.',
  ],
  [
    'How long does an ISO certification remain valid?',
    'Standard ISO certificates are valid for three years, subject to successful annual surveillance audits that ensure continued conformity and continuous improvement.',
  ],
  [
    'Can Gaharwar Global handle multi-site and international enterprise certifications?',
    'Yes, we provide structured group and multi-site certification programs for multinational corporations operating across different territories and regulatory jurisdictions.',
  ],
];

export const ACCRED_BADGES = [
  {
    title: 'IAF MLA Alignment',
    sub: 'Signatory standards conformity for international trade recognition',
    color: '#0284c7',
    icon: '<path d="M12 2L2 7l10 5 10-5-10-5zM2 17l10 5 10-5M2 12l10 5 10-5"/>',
  },
  {
    title: 'ISO/IEC 17021 Conformity',
    sub: 'Auditing and certification body operational excellence',
    color: '#10b981',
    icon: '<path d="M12 3l8 3v6c0 5-3.5 8-8 9-4.5-1-8-4-8-9V6z"/><path d="M9 12l2 2 4-4"/>',
  },
  {
    title: 'IRCA Benchmark Syllabus',
    sub: 'Auditor competency mapped to international benchmark criteria',
    color: '#f59e0b',
    icon: '<path d="M22 10v6M2 10l10-5 10 5-10 5z"/><path d="M6 12v5c3 3 9 3 12 0v-5"/>',
  },
  {
    title: 'Independent NDT & CE Mark',
    sub: 'Structural integrity, ultrasonic testing, and third-party verification',
    color: '#8b5cf6',
    icon: '<circle cx="12" cy="12" r="10"/><path d="M12 6v6l4 2"/>',
  },
];

export const PARTNER_BRANDS = [
  { name: 'SIEMENS', sub: 'Energy & Automation' },
  { name: 'BOSCH', sub: 'Engineering' },
  { name: 'ABB', sub: 'Robotics & Motion' },
  { name: 'SCHNEIDER', sub: 'Electric Systems' },
  { name: 'SHELL', sub: 'Global Energy' },
  { name: 'HYUNDAI', sub: 'Heavy Industries' },
  { name: 'TATA', sub: 'Projects Limited' },
  { name: 'GE', sub: 'Power & Aviation' },
  { name: 'ALSTOM', sub: 'Rail Infrastructure' },
  { name: 'VESTAS', sub: 'Wind Power' },
  { name: 'PHILIPS', sub: 'Healthcare Tech' },
  { name: 'TOYOTA', sub: 'Manufacturing' },
];

export const DOCS_LIST = [
  { title: 'Gaharwar Global Corporate Capabilities Brochure', category: 'Corporate Profile', format: 'PDF (3.2 MB)', action: 'Request Copy' },
  { title: 'ISO Certification Application & Scope Questionnaire', category: 'Application Form', format: 'PDF (1.1 MB)', action: 'Download Form' },
  { title: 'Industrial Inspection & NDT Service Catalog', category: 'Technical Catalog', format: 'PDF (4.5 MB)', action: 'Request Copy' },
  { title: 'Lead Auditor Training Prospectus 2026-2027', category: 'Training Guide', format: 'PDF (2.8 MB)', action: 'Download Guide' },
];

export interface NavMenuItem {
  label: string;
  href: string;
  twoColumn?: boolean;
  children?: { label: string; href: string }[];
}

export const NAV_MENUS: NavMenuItem[] = [
  { label: 'Home', href: '/' },
  {
    label: 'About Us',
    href: '/about',
    children: [
      { label: 'About Us', href: '/about' },
      { label: 'Our Team', href: '/team' },
      { label: 'Purpose, Vision & Mission', href: '/vision' },
    ],
  },
  {
    label: 'Services',
    href: '/services',
    children: [
      ...CORE_SERVICES.slice(0, 4).map((s) => ({
        label: s.title,
        href: `/services/${s.slug}`,
      })),
      {
        label: CORE_SERVICES[5].title,
        href: `/services/${CORE_SERVICES[5].slug}`,
      },
    ],
  },
  {
    label: 'Industries',
    href: '/industries',
    twoColumn: true,
    children: INDUSTRIES.map((ind) => ({
      label: ind.name,
      href: `/industries/${ind.slug}`,
    })),
  },
  {
    label: 'Training',
    href: '/training',
    children: [
      { label: 'Training Categories', href: '/training' },
      { label: 'Training Calendar', href: '/calendar' },
      { label: 'Online Training', href: '/online' },
      { label: 'Corporate Training', href: '/corporate' },
    ],
  },
  {
    label: 'Insights',
    href: '/blog',
    children: [
      { label: 'Blogs & Articles', href: '/blog' },
      { label: 'News & Bulletins', href: '/news' },
      { label: 'Documents & Forms', href: '/docs' },
      { label: 'FAQs', href: '/faqs' },
    ],
  },
  { label: 'Contact', href: '/contact' },
];

export interface SearchEntry {
  title: string;
  href: string;
}

export const SEARCH_INDEX: SearchEntry[] = [
  { title: 'Home', href: '/' },
  { title: 'About Us', href: '/about' },
  { title: 'Our Team — Executive Leadership & Audit Council', href: '/team' },
  { title: 'Purpose, Vision & Core Values', href: '/vision' },
  { title: 'Core Services', href: '/services' },
  ...CORE_SERVICES.map((s) => ({ title: s.title, href: `/services/${s.slug}` })),
  { title: 'Industries We Serve', href: '/industries' },
  { title: 'Training & Executive Academy', href: '/training' },
  { title: 'Training Calendar 2026-2027', href: '/calendar' },
  { title: 'Online Live Interactive Training', href: '/online' },
  { title: 'Corporate & In-House Workshops', href: '/corporate' },
  { title: 'Knowledge Hub & Insights', href: '/blog' },
  { title: 'Company News & Regulatory Updates', href: '/news' },
  { title: 'Documents & Forms', href: '/docs' },
  { title: 'Frequently Asked Questions (FAQs)', href: '/faqs' },
  { title: 'Career Opportunities', href: '/career' },
  { title: 'Contact Technical Desk', href: '/contact' },
  { title: 'Request an Official Quotation', href: '/quote' },
  { title: 'Privacy & Confidentiality Policy', href: '/privacy' },
  { title: 'Terms of Engagement', href: '/terms' },
  ...ISO_STANDARDS.map((c) => ({
    title: `${c.title} ${c.subtitle}`,
    href: `/standards/${c.code}`,
  })),
  ...INDUSTRIES.map((i) => ({
    title: `${i.name} Industry Solutions`,
    href: `/industries/${i.slug}`,
  })),
  ...TRAINING_COURSES.map((c) => ({
    title: c.title,
    href: `/courses/${c.id}`,
  })),
  ...INSPECTIONS.map((n) => ({
    title: n.name,
    href: `/inspections/${n.slug}`,
  })),
];
