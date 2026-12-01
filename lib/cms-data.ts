import prisma from './prisma';
import { DEFAULT_HOME_SECTIONS } from './section-defaults';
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
  slugify,
  type CoreServiceItem,
  type InsightPostItem,
  type IsoStandardItem,
  type NavMenuItem,
  type SearchEntry,
  type TrainingCourseItem,
} from './site-data';

export async function getSiteSettingsData() {
  let settings = null;
  try {
    settings = await prisma.siteSettings.findUnique({
      where: { id: 'default' },
    });
  } catch {
    // Graceful fallback
  }

  return {
    companyName: settings?.companyName || 'Gaharwar Global',
    tagline:
      settings?.tagline || 'Standards · Certification · Trust',
    logoUrl: settings?.logoUrl || '/logo.png',
    email: settings?.email || 'info@gaharwarglobal.com',
    phone: settings?.phone || '+91 (0) 800-GAHARWAR',
    address:
      settings?.address || 'Central Operations & Regional Verification Hubs',
    copyrightText:
      settings?.copyrightText ||
      '© 2026 Gaharwar Global. All rights reserved. International standards conformity assessment.',
    socialLinks: (settings?.socialLinks as Record<string, string>) || {
      linkedin: 'https://linkedin.com',
      twitter: 'https://twitter.com',
      facebook: 'https://facebook.com',
    },
    metaTitle:
      settings?.metaTitle ||
      'Gaharwar Global – Standards, Certification & Technical Inspection',
    metaDescription:
      settings?.metaDescription ||
      'Independent standards, accredited ISO management system certification, industrial inspection, and executive auditor qualifications.',
  };
}

export async function getHomePageSections() {
  let dbSections: Array<{
    id: string;
    name: string;
    type: string;
    order: number;
    isVisible: boolean;
    config: any;
  }> = [];

  try {
    const home = await prisma.page.findUnique({
      where: { slug: 'home' },
      include: {
        sections: {
          orderBy: { order: 'asc' },
        },
      },
    });
    if (home?.sections) {
      dbSections = home.sections;
    }
  } catch {
    // Fallback to defaults
  }

  const byType = new Map<string, typeof dbSections[number]>();
  for (const sec of dbSections) {
    byType.set(sec.type.toUpperCase(), sec);
  }

  const getSection = (type: string) => {
    const found = byType.get(type.toUpperCase());
    if (found) return found;
    const def = DEFAULT_HOME_SECTIONS.find(
      (s) => s.type.toUpperCase() === type.toUpperCase()
    );
    return def
      ? {
          id: `default-${def.type}`,
          name: def.name,
          type: def.type,
          order: def.order,
          isVisible: def.isVisible,
          config: def.config,
        }
      : null;
  };

  return {
    orderedSections: dbSections.length > 0 ? dbSections : DEFAULT_HOME_SECTIONS,
    getSection,
  };
}

export async function getDynamicIsoStandards(): Promise<IsoStandardItem[]> {
  const { getSection } = await getHomePageSections();
  const sec = getSection('ISO_STANDARDS');
  const items = sec?.config?.items;
  if (Array.isArray(items) && items.length > 0) {
    return items;
  }
  return ISO_STANDARDS;
}

export async function getDynamicIndustries() {
  const { getSection } = await getHomePageSections();
  const sec = getSection('INDUSTRIES');
  const items = sec?.config?.items;
  if (Array.isArray(items) && items.length > 0) {
    return items.map((item: any, idx: number) => ({
      name: item.name || 'Industry Sector',
      slug: item.slug || slugify(item.name || `sector-${idx + 1}`),
      image:
        item.image ||
        SITE_IMAGES.industries[idx % SITE_IMAGES.industries.length],
      sectorCode: item.sectorCode || `SECTOR 0${idx + 1}`,
    }));
  }
  return INDUSTRIES;
}

export async function getDynamicInspections() {
  const { getSection } = await getHomePageSections();
  const sec = getSection('INSPECTIONS');
  const items = sec?.config?.items;
  if (Array.isArray(items) && items.length > 0) {
    return items.map((item: any, idx: number) => ({
      name: item.name || 'Technical Inspection',
      slug: item.slug || slugify(item.name || `inspection-${idx + 1}`),
      image:
        item.image ||
        SITE_IMAGES.inspections[idx % SITE_IMAGES.inspections.length],
      tag: item.tag || 'Third-Party Inspection',
      description:
        item.description ||
        'Comprehensive technical inspection, ultrasonic NDT, asset condition monitoring, and safety verification certificates.',
    }));
  }
  return INSPECTIONS.map((item) => ({
    ...item,
    tag: 'Third-Party Inspection',
    description:
      'Comprehensive technical inspection, ultrasonic NDT, asset condition monitoring, and safety verification certificates.',
  }));
}

export async function getDynamicCourses(): Promise<TrainingCourseItem[]> {
  const { getSection } = await getHomePageSections();
  const sec = getSection('TRAINING');
  const items = sec?.config?.items;
  if (Array.isArray(items) && items.length > 0) {
    return items.map((c: any, idx: number) => ({
      id: typeof c.id === 'number' ? c.id : idx,
      title: c.title || 'Training Course',
      category: c.category || 'Lead Auditor',
      mode: c.mode || 'Online',
      duration: c.duration || '5 Days (40 Hours)',
      rating: c.rating || '4.9 ★★★★★',
      image: c.image || SITE_IMAGES.courses[idx % SITE_IMAGES.courses.length],
    }));
  }
  return TRAINING_COURSES;
}

export async function getDynamicFaqs(): Promise<{ question: string; answer: string }[]> {
  const { getSection } = await getHomePageSections();
  const sec = getSection('FAQS');
  const items = sec?.config?.items;
  if (Array.isArray(items) && items.length > 0) {
    return items;
  }
  return FAQS.map(([question, answer]) => ({ question, answer }));
}

export async function getDynamicDocs() {
  const { getSection } = await getHomePageSections();
  const sec = getSection('DOCS');
  const items = sec?.config?.items;
  if (Array.isArray(items) && items.length > 0) {
    return items;
  }
  return DOCS_LIST;
}

export async function getDynamicServices(): Promise<CoreServiceItem[]> {
  try {
    const dbServices = await prisma.service.findMany({
      where: { isPublished: true },
      orderBy: { order: 'asc' },
    });
    if (dbServices.length > 0) {
      return dbServices.map((s, idx) => ({
        slug: s.slug,
        title: s.title,
        description: s.excerpt || s.description,
        iconKey: (['shield', 'search', 'flask', 'clip', 'cap', 'leaf'].includes(
          s.icon || ''
        )
          ? s.icon
          : ['shield', 'search', 'flask', 'clip', 'cap', 'leaf'][idx % 6]) as CoreServiceItem['iconKey'],
        image:
          s.imageUrl ||
          SITE_IMAGES.services[s.slug] ||
          SITE_IMAGES.services.certification,
        milestones: Array.isArray(s.features)
          ? (s.features as string[])
          : [
              'Preliminary Scope Analysis & Gap Assessment',
              'Documentation Review & Stage-1 Audit',
              'On-Site Technical Verification & Stage-2 Evaluation',
              'Official Certification Issuance & Annual Surveillance',
            ],
      }));
    }
  } catch {
    // Fallback
  }
  return CORE_SERVICES;
}

export async function getDynamicInsights(): Promise<InsightPostItem[]> {
  try {
    const posts = await prisma.blogPost.findMany({
      where: { status: 'PUBLISHED' },
      orderBy: { publishedAt: 'desc' },
    });
    if (posts.length > 0) {
      return posts.map((p, idx) => ({
        id: idx,
        slug: p.slug,
        category: p.authorName || 'Technical Desk',
        title: p.title,
        date: new Date(p.publishedAt).toLocaleDateString('en-US', {
          month: 'short',
          year: 'numeric',
        }),
        readTime: p.readTime || '5 min read',
        image: p.coverImage || SITE_IMAGES.blogs[idx % SITE_IMAGES.blogs.length],
        excerpt:
          p.excerpt ||
          'Technical briefing from Gaharwar Global audit directorate.',
      }));
    }
  } catch {
    // Fallback
  }
  return INSIGHTS_POSTS;
}

export async function getDynamicTeam() {
  try {
    const dbTeam = await prisma.teamMember.findMany({
      where: { isActive: true },
      orderBy: { order: 'asc' },
    });
    if (dbTeam.length > 0) {
      return dbTeam.map((m, idx) => ({
        id: m.id,
        name: m.name,
        role: m.role,
        bio: m.bio || '',
        img: m.avatarUrl || SITE_IMAGES.team[idx % SITE_IMAGES.team.length].img,
      }));
    }
  } catch {
    // Fallback
  }
  return SITE_IMAGES.team.map((m, idx) => ({
    id: String(idx),
    name: m.name,
    role: m.role,
    bio: m.bio,
    img: m.img,
  }));
}

export async function getDynamicNavAndSearch(): Promise<{
  navMenus: NavMenuItem[];
  searchIndex: SearchEntry[];
}> {
  const [services, standards, industries, inspections, courses, posts] =
    await Promise.all([
      getDynamicServices(),
      getDynamicIsoStandards(),
      getDynamicIndustries(),
      getDynamicInspections(),
      getDynamicCourses(),
      getDynamicInsights(),
    ]);

  const navMenus: NavMenuItem[] = [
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
      children: services.map((s) => ({
        label: s.title,
        href: `/services/${s.slug}`,
      })),
    },
    {
      label: 'Industries',
      href: '/industries',
      twoColumn: true,
      children: industries.map((ind) => ({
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

  const searchIndex: SearchEntry[] = [
    { title: 'Home', href: '/' },
    { title: 'About Us', href: '/about' },
    { title: 'Our Team — Executive Leadership & Audit Council', href: '/team' },
    { title: 'Purpose, Vision & Core Values', href: '/vision' },
    { title: 'Core Services', href: '/services' },
    ...services.map((s) => ({ title: s.title, href: `/services/${s.slug}` })),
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
    ...standards.map((c) => ({
      title: `${c.title} ${c.subtitle}`,
      href: `/standards/${c.code}`,
    })),
    ...industries.map((i) => ({
      title: `${i.name} Industry Solutions`,
      href: `/industries/${i.slug}`,
    })),
    ...courses.map((c) => ({
      title: c.title,
      href: `/courses/${c.id}`,
    })),
    ...inspections.map((n) => ({
      title: n.name,
      href: `/inspections/${n.slug}`,
    })),
    ...posts.map((p) => ({
      title: p.title,
      href: `/blog/${p.slug}`,
    })),
  ];

  return { navMenus, searchIndex };
}

export const STATIC_SECTION_FALLBACKS = {
  WHY_PILLARS,
  ACCRED_BADGES,
  PARTNER_BRANDS,
};
