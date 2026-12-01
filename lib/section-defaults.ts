import {
  ACCRED_BADGES,
  CORE_SERVICES,
  DOCS_LIST,
  FAQS,
  INDUSTRIES,
  INSIGHTS_POSTS,
  INSPECTIONS,
  ISO_STANDARDS,
  PARTNER_BRANDS,
  SITE_IMAGES,
  TRAINING_COURSES,
  WHY_PILLARS,
} from './site-data';

export interface DefaultSectionSeed {
  name: string;
  type: string;
  order: number;
  isVisible: boolean;
  config: Record<string, any>;
}

export const DEFAULT_HOME_SECTIONS: DefaultSectionSeed[] = [
  {
    name: 'Hero Banner (Top of Homepage)',
    type: 'HERO',
    order: 1,
    isVisible: true,
    config: {
      badge: 'ACCREDITED QUALITY & STANDARDS PARTNER • ISO/IEC 17021-1',
      heading: 'Building Trust Through',
      accentText: 'Quality, Standards',
      headingSuffix: '& Global Conformity.',
      description:
        'Empowering forward-thinking enterprises with globally recognized ISO certification, independent technical inspection, accredited auditor training, and sustainability ESG assurance.',
      backgroundImageUrl: SITE_IMAGES.heroBg,
      heroImageUrl: SITE_IMAGES.hero,
      statBadgeValue: '99.8%',
      statBadgeLabel: 'First-Time Compliance',
      cardTitle: 'Accredited Global Conformity',
      cardSubtitle: 'ISO/IEC 17021-1 CERTIFIED REGISTRAR',
      cardRating: '4.95 / 5.0',
      cardRatingLabel: 'Global Client Satisfaction',
      cardChecklist: [
        '100% Impartial Third-Party Assessment',
        'IRCA & IAF Benchmark Aligned',
        'Specialized Industrial & NDT Technical Audits',
        'Rapid Turnaround & Transparent Process',
      ],
      buttons: [
        { label: 'Explore Services & Standards', href: '/services', variant: 'primary' },
        { label: 'Request Audit Proposal', href: '/quote', variant: 'secondary' },
      ],
      items: [
        { title: '100% Impartial', subtitle: 'Third-Party Oversight' },
        { title: 'IRCA Aligned', subtitle: 'Lead Auditor Training' },
        { title: 'Global Recognition', subtitle: 'Accepted Worldwide' },
      ],
    },
  },
  {
    name: 'Key Numbers Strip',
    type: 'METRICS',
    order: 2,
    isVisible: true,
    config: {
      items: [
        { value: '25', unit: '+', label: 'Years of Multidisciplinary Experience' },
        { value: '14', unit: '+', label: 'Accredited ISO Management Standards' },
        { value: '100', unit: '%', label: 'Impartial Third-Party Assessments' },
        { value: '10000', unit: '+', label: 'Certified Lead Auditors Worldwide' },
      ],
    },
  },
  {
    name: 'About Company Section',
    type: 'ABOUT',
    order: 3,
    isVisible: true,
    config: {
      badge: 'ABOUT GAHARWAR GLOBAL',
      heading: 'Your Trusted Partner in Global Quality & Technical Assurance',
      subheading:
        '"We safeguard organizational reputation by delivering independent, unimpeachable audits recognized across global markets."',
      description:
        'Gaharwar Global operates at the intersection of international regulatory compliance and industrial operational distinction. Our accredited auditors and Level III inspection engineers assess complex assets, supply chains, and management systems across energy, manufacturing, infrastructure, and technology.',
      imageUrl: SITE_IMAGES.about,
      buttonLabel: 'Learn More About Our Governance',
      buttonHref: '/about',
      items: [
        {
          title: '100% Impartiality',
          description: 'Governed by strict ISO/IEC 17021 codes of conduct',
        },
        {
          title: 'Global Portability',
          description: 'Certificates aligned with international trade recognition',
        },
      ],
    },
  },
  {
    name: 'ISO Certifications Showcase',
    type: 'ISO_STANDARDS',
    order: 4,
    isVisible: true,
    config: {
      badge: 'INTERNATIONAL CONFORMITY',
      heading: 'Accredited ISO Management Certifications',
      description:
        'Impartial third-party assessment conforming to international IAF MLA benchmarks and regulatory codes.',
      items: ISO_STANDARDS,
    },
  },
  {
    name: 'Core Services Section',
    type: 'SERVICES',
    order: 5,
    isVisible: true,
    config: {
      badge: 'SPECIALIZED CAPABILITIES',
      heading: 'Comprehensive Technical Assurance',
      description:
        'From statutory management system certifications to critical engineering NDT inspections.',
    },
  },
  {
    name: 'Industry Sectors Grid',
    type: 'INDUSTRIES',
    order: 6,
    isVisible: true,
    config: {
      badge: 'CROSS-SECTORAL ASSURANCE',
      heading: 'Engineered for Global Industries',
      description:
        'Tailored conformity solutions aligned with high-consequence statutory and operational environments.',
      items: INDUSTRIES,
    },
  },
  {
    name: 'Technical Inspection & NDT',
    type: 'INSPECTIONS',
    order: 7,
    isVisible: true,
    config: {
      badge: 'ASSET INTEGRITY & NDT',
      heading: 'Independent Technical Inspection',
      description:
        'On-site technical evaluation, structural integrity audits, and non-destructive testing.',
      buttonLabel: 'Request On-Site Inspection',
      buttonHref: '/quote',
      items: INSPECTIONS.map((item) => ({
        ...item,
        tag: 'Third-Party Inspection',
        description:
          'Comprehensive technical inspection, ultrasonic NDT, asset condition monitoring, and safety verification certificates.',
      })),
    },
  },
  {
    name: 'Training Academy & Courses',
    type: 'TRAINING',
    order: 8,
    isVisible: true,
    config: {
      badge: 'EXECUTIVE ACADEMY',
      heading: 'Accredited Lead Auditor Qualifications',
      description:
        'Certified training programs benchmarked against international IRCA and Exemplar Global standards.',
      buttonLabel: 'Explore Training Calendar & Cohorts',
      buttonHref: '/calendar',
      items: TRAINING_COURSES,
    },
  },
  {
    name: 'Why Choose Us (8 Pillars)',
    type: 'WHY_US',
    order: 9,
    isVisible: true,
    config: {
      badge: 'THE GAHARWAR ASSURANCE',
      heading: 'Why Leading Organizations Choose Us',
      description:
        'Independent integrity, technical proficiency, and global regulatory credibility.',
      items: WHY_PILLARS.map((w) => ({
        title: w[0],
        description: w[1],
      })),
    },
  },
  {
    name: 'Accreditation & Standards Alignment',
    type: 'ACCREDITATION',
    order: 10,
    isVisible: true,
    config: {
      badge: 'GLOBAL RECOGNITION',
      heading: 'Accreditation & Standards Alignment',
      description: "Meeting the world's most demanding conformity frameworks.",
      items: ACCRED_BADGES,
    },
  },
  {
    name: 'Client & Partner Logos Marquee',
    type: 'MARQUEE',
    order: 11,
    isVisible: true,
    config: {
      items: PARTNER_BRANDS,
    },
  },
  {
    name: 'Technical Insights & Blog Section',
    type: 'INSIGHTS',
    order: 12,
    isVisible: true,
    config: {
      badge: 'EDITORIAL & REGULATORY',
      heading: 'Latest Technical Insights & Bulletins',
      description: "Perspectives from Gaharwar Global's audit directorate.",
    },
  },
  {
    name: 'Bottom Call-To-Action Banner',
    type: 'CTA',
    order: 13,
    isVisible: true,
    config: {
      heading: 'Ready to Strengthen Your Operational Excellence?',
      description:
        'Connect with our technical directorate to discuss accredited ISO certification, industrial plant inspections, or corporate auditor training programs.',
      buttons: [
        { label: 'Request Official Quotation', href: '/quote', variant: 'primary' },
        { label: 'Contact Technical Desk', href: '/contact', variant: 'secondary' },
      ],
    },
  },
  {
    name: 'Technical Desk Contact Section',
    type: 'CONTACT',
    order: 14,
    isVisible: true,
    config: {
      badge: 'TECHNICAL DESK',
      heading: 'Initiate an Inspection or Audit Inquiry',
      description:
        'Connect directly with our regional audit coordinators and lead engineers.',
      directorateTitle: 'Global Audit Directorate',
      auditEmail: 'audits@gaharwarglobal.com',
      imageUrl: SITE_IMAGES.vision,
    },
  },
  {
    name: 'Frequently Asked Questions',
    type: 'FAQS',
    order: 15,
    isVisible: false, // Shown on /faqs page, optional on homepage
    config: {
      badge: 'KNOWLEDGE BASE',
      heading: 'Frequently Asked Questions',
      description:
        'Clear information on audit timelines, certification cycles, and accreditations.',
      items: FAQS.map(([question, answer]) => ({ question, answer })),
    },
  },
  {
    name: 'Documents & Downloads',
    type: 'DOCS',
    order: 16,
    isVisible: false, // Shown on /docs page
    config: {
      badge: 'DOWNLOADS',
      heading: 'Official Guides & Application Forms',
      description: 'Essential compliance resources and guidance documents.',
      items: DOCS_LIST,
    },
  },
];

export const DEFAULT_BLOG_POSTS_SEED = INSIGHTS_POSTS.map((p, idx) => ({
  title: p.title,
  slug: p.slug,
  excerpt: p.excerpt,
  content:
    idx === 0
      ? `Organizations operating in competitive international markets face escalating regulatory scrutiny and stakeholder demand for verified quality. This technical briefing examines how proactive adoption of international standards builds enduring organizational resilience.

By aligning management systems with rigorous audit protocols, modern enterprises streamline operations, reduce waste, mitigate non-conformities, and unlock lucrative cross-border export opportunities.

Key drivers include:
1. Unified ISO 9001 and ISO 14001 integrated management frameworks.
2. Continuous digital auditing and sensor-driven conformance monitoring.
3. Rapid global vendor onboarding through accredited third-party verification.`
      : `Organizations operating in competitive international markets face escalating regulatory scrutiny and stakeholder demand for verified quality. This technical briefing examines how proactive adoption of international standards builds enduring organizational resilience.

By aligning management systems with rigorous audit protocols, modern enterprises streamline operations, reduce waste, mitigate non-conformities, and unlock lucrative cross-border export opportunities.`,
  coverImage: p.image,
  authorName: p.category,
  readTime: p.readTime,
  status: 'PUBLISHED' as const,
}));

export const DEFAULT_SERVICES_SEED = CORE_SERVICES.map((s, idx) => ({
  title: s.title,
  slug: s.slug,
  excerpt: s.description,
  description: s.description,
  icon: s.iconKey,
  imageUrl: s.image,
  features: s.milestones,
  order: idx + 1,
  isPublished: true,
  isFeatured: true,
}));
