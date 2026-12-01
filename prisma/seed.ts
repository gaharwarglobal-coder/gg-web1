import { PrismaClient } from '@prisma/client';
import bcrypt from 'bcryptjs';

const prisma = new PrismaClient();

async function main() {
  console.log('Seeding Gaharwar Global real data into Neon DB...');

  // 1. Create or update Default Admin User
  const passwordHash = await bcrypt.hash('admin123', 12);
  const adminUser = await prisma.user.upsert({
    where: { email: 'admin@gaharwarglobal.com' },
    update: { passwordHash },
    create: {
      name: 'Global Administrator',
      email: 'admin@gaharwarglobal.com',
      passwordHash,
      role: 'SUPER_ADMIN',
    },
  });
  console.log('Admin user ready:', adminUser.email);

  // 2. Site Settings
  await prisma.siteSettings.upsert({
    where: { id: 'default' },
    update: {
      companyName: 'Gaharwar Global',
      tagline: 'Standards, Certification & Technical Inspection',
      logoUrl: '/logo.png',
      email: 'info@gaharwarglobal.com',
      phone: '+91 (0) 800-GAHARWAR',
      address: 'Central Operations & Regional Verification Hubs, India',
      socialLinks: {
        linkedin: 'https://linkedin.com',
        twitter: 'https://twitter.com',
        facebook: 'https://facebook.com',
      },
      headerNavigation: [
        { label: 'Home', href: '/', order: 1 },
        { label: 'About Us', href: '/about', order: 2 },
        { label: 'Services', href: '/services', order: 3 },
        { label: 'Industries', href: '/industries', order: 4 },
        { label: 'Training', href: '/training', order: 5 },
        { label: 'Blog', href: '/blog', order: 6 },
        { label: 'Contact', href: '/contact', order: 7 },
      ],
      footerNavigation: {
        columns: [
          {
            title: 'Quick Navigation',
            links: [
              { label: 'About Gaharwar Global', href: '/about' },
              { label: 'Conformity Services', href: '/services' },
              { label: 'Industry Coverage', href: '/industries' },
              { label: 'Training Academy', href: '/training' },
              { label: 'Audit Council', href: '/about#team' },
              { label: 'Technical Inquiries', href: '/contact' },
            ],
          },
          {
            title: 'Core Capabilities',
            links: [
              { label: 'Certification Services', href: '/services/certification' },
              { label: 'Inspection Services', href: '/services/inspection' },
              { label: 'Testing & Verification', href: '/services/testing' },
              { label: 'Auditing Services', href: '/services/auditing' },
              { label: 'Business Training', href: '/training' },
              { label: 'Sustainability & ESG', href: '/services/sustainability' },
            ],
          },
          {
            title: 'Regulatory',
            links: [
              { label: 'Privacy & Confidentiality', href: '/privacy' },
              { label: 'Terms of Engagement', href: '/terms' },
              { label: 'Frequently Asked Questions', href: '/faqs' },
              { label: 'Request Quotation', href: '/contact' },
            ],
          },
        ],
      },
      copyrightText: '© 2026 Gaharwar Global. All rights reserved. International standards conformity assessment.',
      metaTitle: 'Gaharwar Global – Standards, Certification & Technical Inspection',
      metaDescription: 'Independent standards, accredited ISO management system certification, industrial inspection, and executive auditor qualifications.',
    },
    create: {
      id: 'default',
      companyName: 'Gaharwar Global',
      tagline: 'Standards, Certification & Technical Inspection',
      logoUrl: '/logo.png',
      email: 'info@gaharwarglobal.com',
      phone: '+91 (0) 800-GAHARWAR',
      address: 'Central Operations & Regional Verification Hubs, India',
      socialLinks: {
        linkedin: 'https://linkedin.com',
        twitter: 'https://twitter.com',
        facebook: 'https://facebook.com',
      },
      headerNavigation: [
        { label: 'Home', href: '/', order: 1 },
        { label: 'About Us', href: '/about', order: 2 },
        { label: 'Services', href: '/services', order: 3 },
        { label: 'Industries', href: '/industries', order: 4 },
        { label: 'Training', href: '/training', order: 5 },
        { label: 'Blog', href: '/blog', order: 6 },
        { label: 'Contact', href: '/contact', order: 7 },
      ],
      footerNavigation: {
        columns: [
          {
            title: 'Quick Navigation',
            links: [
              { label: 'About Gaharwar Global', href: '/about' },
              { label: 'Conformity Services', href: '/services' },
              { label: 'Industry Coverage', href: '/industries' },
              { label: 'Training Academy', href: '/training' },
              { label: 'Audit Council', href: '/about#team' },
              { label: 'Technical Inquiries', href: '/contact' },
            ],
          },
          {
            title: 'Core Capabilities',
            links: [
              { label: 'Certification Services', href: '/services/certification' },
              { label: 'Inspection Services', href: '/services/inspection' },
              { label: 'Testing & Verification', href: '/services/testing' },
              { label: 'Auditing Services', href: '/services/auditing' },
              { label: 'Business Training', href: '/training' },
              { label: 'Sustainability & ESG', href: '/services/sustainability' },
            ],
          },
          {
            title: 'Regulatory',
            links: [
              { label: 'Privacy & Confidentiality', href: '/privacy' },
              { label: 'Terms of Engagement', href: '/terms' },
              { label: 'Frequently Asked Questions', href: '/faqs' },
              { label: 'Request Quotation', href: '/contact' },
            ],
          },
        ],
      },
      copyrightText: '© 2026 Gaharwar Global. All rights reserved. International standards conformity assessment.',
      metaTitle: 'Gaharwar Global – Standards, Certification & Technical Inspection',
      metaDescription: 'Independent standards, accredited ISO management system certification, industrial inspection, and executive auditor qualifications.',
    },
  });

  // 3. Services Categories & Services
  const catCompliance = await prisma.serviceCategory.upsert({
    where: { slug: 'standards-certification' },
    update: {},
    create: {
      name: 'Standards & Certification',
      slug: 'standards-certification',
      description: 'Accredited management system certifications conforming to international IAF benchmarks.',
    },
  });

  const realServices = [
    {
      title: 'Certification Services',
      slug: 'certification',
      excerpt: 'Accredited ISO management system certification and conformity assessment services.',
      description: 'Gaharwar Global delivers accredited third-party management system certification across ISO 9001, 14001, 45001, 27001, 22000, 50001, and IATF 16949. Conforming strictly to ISO/IEC 17021 requirements, our international audit credentials provide borderless market access.',
      icon: 'ShieldCheck',
      imageUrl: 'https://images.unsplash.com/photo-1450133064473-71024230f91b?auto=format&fit=crop&w=800&q=80',
      features: ['ISO 9001 / 14001 / 45001 / 27001', 'IAF MLA Standards Alignment', 'Stage 1 & Stage 2 Audit Verification', 'Annual Surveillance Support'],
      categoryId: catCompliance.id,
      order: 1,
      isFeatured: true,
    },
    {
      title: 'Inspection Services',
      slug: 'inspection',
      excerpt: 'Independent third-party inspection, NDT, and industrial quality inspection.',
      description: 'Physical technical verification including non-destructive testing (NDT), ultrasonic flaw detection, weld inspection, asset integrity management, and third-party vendor shop audits across oil & gas, infrastructure, and heavy engineering.',
      icon: 'Search',
      imageUrl: 'https://images.unsplash.com/photo-1581092335397-9583fe92d232?auto=format&fit=crop&w=800&q=80',
      features: ['Level III NDT Inspection', 'Structural Integrity Audits', 'Vendor & Equipment Witness Testing', 'Third-Party Verification Certificates'],
      categoryId: catCompliance.id,
      order: 2,
      isFeatured: true,
    },
    {
      title: 'Testing & Verification',
      slug: 'testing',
      excerpt: 'Technical laboratory testing, verification, and precision validation services.',
      description: 'Comprehensive material characterization, mechanical and metallurgical testing, environmental emissions analysis, and electrical compliance testing with high-precision calibrated equipment.',
      icon: 'Zap',
      imageUrl: 'https://images.unsplash.com/photo-1532094349884-543bc11b234d?auto=format&fit=crop&w=800&q=80',
      features: ['Mechanical & Metallurgical Testing', 'Chemical & Emission Analysis', 'Electrical Safety Validation', 'Calibrated Instrument Verification'],
      categoryId: catCompliance.id,
      order: 3,
      isFeatured: true,
    },
    {
      title: 'Auditing Services',
      slug: 'auditing',
      excerpt: 'Comprehensive management system audits, supplier audits, and regulatory compliance assessments.',
      description: 'Impartial second-party supplier quality audits, ethical trade audits, gap assessments, and statutory compliance reviews designed to safeguard your corporate brand across global supply chains.',
      icon: 'Layers',
      imageUrl: 'https://images.unsplash.com/photo-1454165804606-c3d57bc86b40?auto=format&fit=crop&w=800&q=80',
      features: ['Second-Party Supplier Audits', 'Regulatory Compliance Checkups', 'Internal Audit Readiness', 'Integrated Management Systems (IMS)'],
      categoryId: catCompliance.id,
      order: 4,
      isFeatured: true,
    },
    {
      title: 'Business Training',
      slug: 'training',
      excerpt: 'Executive lead auditor training, internal auditor courses, and corporate workshops.',
      description: 'Certified auditor academies benchmarked against international IRCA and Exemplar Global standards. Formats include live interactive webinars, classroom cohorts, and private corporate on-site workshops.',
      icon: 'Award',
      imageUrl: 'https://images.unsplash.com/photo-1524178232363-1fb2b075b655?auto=format&fit=crop&w=800&q=80',
      features: ['IRCA Benchmark Lead Auditor Syllabi', 'Practical Mock Audit Simulations', 'Global Verifiable Credentials', 'Continuous CPD Credits'],
      categoryId: catCompliance.id,
      order: 5,
      isFeatured: true,
    },
    {
      title: 'Sustainability & ESG',
      slug: 'sustainability',
      excerpt: 'Environmental audits, carbon footprint accounting, GHG validation, and ESG governance.',
      description: 'Independent validation of Scope 1, 2, and 3 greenhouse gas emissions conforming to ISO 14064, energy efficiency audits under ISO 50001, and corporate sustainability reporting frameworks (BRSR/CSRD).',
      icon: 'Globe',
      imageUrl: 'https://images.unsplash.com/photo-1466611653911-95081537e5b7?auto=format&fit=crop&w=800&q=80',
      features: ['ISO 14064 GHG Accounting', 'ISO 50001 Energy Management', 'Corporate ESG Verification', 'Renewable Energy Validation'],
      categoryId: catCompliance.id,
      order: 6,
      isFeatured: true,
    },
  ];

  for (const s of realServices) {
    await prisma.service.upsert({
      where: { slug: s.slug },
      update: s,
      create: s,
    });
  }

  // 4. Team Members
  const team = [
    {
      name: 'Dr. R. K. Gaharwar',
      role: 'Managing Director & Global Chairman',
      bio: 'Over 28 years pioneering international standards, quality governance, and global conformity assessment frameworks.',
      avatarUrl: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=600&q=80',
      order: 1,
    },
    {
      name: 'Elena Vance, Lead Auditor',
      role: 'Director of Global Certification',
      bio: 'Senior IRCA Certified Lead Auditor specializing in ISO 9001, ISO 14001, and cross-border regulatory compliance.',
      avatarUrl: 'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&w=600&q=80',
      order: 2,
    },
    {
      name: 'Er. Vikramaditya Rathore',
      role: 'Head of Industrial Inspection & NDT',
      bio: 'Certified Level III NDT Specialist directing structural audits, pressure vessels, and mega infrastructure projects.',
      avatarUrl: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=600&q=80',
      order: 3,
    },
    {
      name: 'Sarah Lin, ESG Advisor',
      role: 'Head of Sustainability & Training',
      bio: 'Carbon accounting expert guiding enterprises through Scope 1-3 GHG protocols and ISO 42001 AI governance.',
      avatarUrl: 'https://images.unsplash.com/photo-1580489944761-15a19d654956?auto=format&fit=crop&w=600&q=80',
      order: 4,
    },
  ];

  await prisma.teamMember.deleteMany({});
  for (const m of team) {
    await prisma.teamMember.create({ data: m });
  }

  // 5. Blog Posts
  const catQuality = await prisma.blogCategory.upsert({
    where: { slug: 'quality-management' },
    update: {},
    create: { name: 'Quality Management', slug: 'quality-management' },
  });

  const catStandards = await prisma.blogCategory.upsert({
    where: { slug: 'standards-update' },
    update: {},
    create: { name: 'Standards Update', slug: 'standards-update' },
  });

  const posts = [
    {
      title: 'Strategic Quality Management: Transitioning to Smart ISO Conformance',
      slug: 'strategic-quality-management',
      excerpt: 'Transitioning from routine compliance to proactive smart management systems that optimize operational yield and market access.',
      content: `Organizations operating in competitive international markets face escalating regulatory scrutiny and stakeholder demand for verified quality. This technical briefing examines how proactive adoption of international standards builds enduring organizational resilience.

By aligning management systems with rigorous audit protocols, modern enterprises streamline operations, reduce waste, mitigate non-conformities, and unlock lucrative cross-border export opportunities.

Key drivers include:
1. Unified ISO 9001 and ISO 14001 integrated management frameworks.
2. Continuous digital auditing and sensor-driven conformance monitoring.
3. Rapid global vendor onboarding through accredited third-party verification.`,
      coverImage: 'https://images.unsplash.com/photo-1454165804606-c3d57bc86b40?auto=format&fit=crop&w=800&q=80',
      authorName: 'Dr. R. K. Gaharwar',
      readTime: '6 min read',
      categoryId: catQuality.id,
    },
    {
      title: 'Unlocking Global Trade & Export Markets with Accredited Certifications',
      slug: 'unlocking-global-trade',
      excerpt: 'How IAF MLA accredited certifications remove international trade barriers for manufacturing and automotive exporters.',
      content: `International trade agreements increasingly demand third-party validation conforming to IAF multilateral recognition arrangements. When an organization holds an accredited ISO certificate, it proves adherence to globally harmonized safety and reliability criteria.`,
      coverImage: 'https://images.unsplash.com/photo-1507679799987-c73779587ccf?auto=format&fit=crop&w=800&q=80',
      authorName: 'Elena Vance',
      readTime: '5 min read',
      categoryId: catStandards.id,
    },
    {
      title: 'The Future of Non-Destructive Testing (NDT) in Critical Infrastructure',
      slug: 'future-of-ndt-inspection',
      excerpt: 'Advancements in phased array ultrasonic testing and acoustic emission for high-consequence asset monitoring.',
      content: `Non-destructive testing (NDT) is the backbone of asset longevity in oil refineries, civil bridges, and high-pressure steam systems. Our Level III inspection engineers discuss recent breakthroughs in ultrasonic mapping.`,
      coverImage: 'https://images.unsplash.com/photo-1581092160607-ee22621dd758?auto=format&fit=crop&w=800&q=80',
      authorName: 'Er. Vikramaditya Rathore',
      readTime: '7 min read',
      categoryId: catStandards.id,
    },
  ];

  for (const p of posts) {
    await prisma.blogPost.upsert({
      where: { slug: p.slug },
      update: p,
      create: p,
    });
  }

  // 6. Home Page with Configurable Dynamic Sections
  const homePage = await prisma.page.upsert({
    where: { slug: 'home' },
    update: {
      title: 'Home',
      isPublished: true,
      isSystem: true,
      metaTitle: 'Gaharwar Global – Standards, Certification & Technical Inspection',
      metaDescription: 'Accredited ISO management system certification, industrial inspection, and executive auditor qualifications.',
    },
    create: {
      title: 'Home',
      slug: 'home',
      isPublished: true,
      isSystem: true,
      metaTitle: 'Gaharwar Global – Standards, Certification & Technical Inspection',
      metaDescription: 'Accredited ISO management system certification, industrial inspection, and executive auditor qualifications.',
    },
  });

  // Clear existing sections to seed clean real data
  await prisma.pageSection.deleteMany({ where: { pageId: homePage.id } });

  const homeSections = [
    {
      pageId: homePage.id,
      name: 'Hero Section',
      type: 'HERO',
      order: 1,
      isVisible: true,
      config: {
        badge: 'ACCREDITED QUALITY & STANDARDS PARTNER • ISO/IEC 17021-1',
        heading: 'Building Trust Through Quality, Standards & Global Conformity',
        subheading: 'Standards · Certification · Technical Inspection · Lead Auditor Qualifications',
        description: 'Empowering forward-thinking enterprises with globally recognized ISO certification, independent technical inspection, accredited auditor training, and sustainability ESG assurance.',
        backgroundImageUrl: 'https://images.unsplash.com/photo-1504917599217-d4dc5ebe6122?auto=format&fit=crop&w=1920&q=80',
        buttons: [
          { label: 'Explore Services & Standards', href: '/services', variant: 'primary' },
          { label: 'Request Audit Proposal', href: '/contact', variant: 'secondary' },
        ],
        items: [
          { title: 'Experience', value: '25+', subtitle: 'Years Multidisciplinary Audit History' },
          { title: 'Standards', value: '14+', subtitle: 'Accredited ISO Management Standards' },
          { title: 'Auditors', value: '10,000+', subtitle: 'Certified Lead Auditors Worldwide' },
        ],
      },
    },
    {
      pageId: homePage.id,
      name: 'About Company Section',
      type: 'ABOUT',
      order: 2,
      isVisible: true,
      config: {
        badge: 'ABOUT GAHARWAR GLOBAL',
        heading: 'Your Trusted Partner in Global Quality & Technical Assurance',
        subheading: '"We safeguard organizational reputation by delivering independent, unimpeachable audits recognized across global markets."',
        description: 'Gaharwar Global operates at the intersection of international regulatory compliance and industrial operational distinction. Our accredited auditors and Level III inspection engineers assess complex assets, supply chains, and management systems across energy, manufacturing, infrastructure, and technology.',
        images: [{ url: 'https://images.unsplash.com/photo-1581091226825-a6a2a5aee158?auto=format&fit=crop&w=1000&q=80', alt: 'Gaharwar Global Technical Facility' }],
        items: [
          { title: '100% Impartiality', description: 'Governed by strict ISO/IEC 17021 codes of conduct.' },
          { title: 'Global Portability', description: 'Certificates aligned with international IAF trade recognition.' },
          { title: 'Technical Integrity', description: 'Certified Level III NDT Engineers and IRCA Lead Auditors.' },
          { title: 'Rapid Turnaround', description: 'Transparent audit milestones without bureaucratic delays.' },
        ],
        buttons: [{ label: 'Learn More About Our Governance', href: '/about' }],
      },
    },
    {
      pageId: homePage.id,
      name: 'Services Section',
      type: 'SERVICES',
      order: 3,
      isVisible: true,
      config: {
        badge: 'SPECIALIZED CAPABILITIES',
        heading: 'Comprehensive Technical Assurance & Compliance',
        description: 'From statutory management system certifications to critical engineering NDT inspections.',
        items: [
          {
            title: 'Certification Services',
            description: 'Accredited ISO management system certification across ISO 9001, 14001, 45001, 27001, and IATF 16949.',
            icon: 'ShieldCheck',
            link: '/services/certification',
          },
          {
            title: 'Inspection Services',
            description: 'Independent third-party inspection, ultrasonic NDT, and industrial asset integrity verification.',
            icon: 'Search',
            link: '/services/inspection',
          },
          {
            title: 'Testing & Verification',
            description: 'Precision laboratory testing, chemical and emissions analysis, and mechanical validation.',
            icon: 'Zap',
            link: '/services/testing',
          },
          {
            title: 'Auditing Services',
            description: 'Comprehensive second-party supplier audits, ethical vendor reviews, and statutory gap analysis.',
            icon: 'Layers',
            link: '/services/auditing',
          },
          {
            title: 'Business Training',
            description: 'Executive lead auditor courses and corporate workshops benchmarked to IRCA frameworks.',
            icon: 'Award',
            link: '/training',
          },
          {
            title: 'Sustainability & ESG',
            description: 'ISO 14064 carbon footprint accounting, ISO 50001 energy audits, and ESG assurance.',
            icon: 'Globe',
            link: '/services/sustainability',
          },
        ],
      },
    },
    {
      pageId: homePage.id,
      name: 'Stats & Achievements',
      type: 'STATS',
      order: 4,
      isVisible: true,
      config: {
        items: [
          { title: 'Years Experience', value: '25+', subtitle: 'Decades of Technical Precision', icon: 'Award' },
          { title: 'ISO Standards', value: '14+', subtitle: 'Accredited Global Frameworks', icon: 'TrendingUp' },
          { title: 'Third-Party Audits', value: '100%', subtitle: 'Completely Impartial Verification', icon: 'Users' },
          { title: 'Lead Auditors Certified', value: '10,000+', subtitle: 'Graduates Operating Worldwide', icon: 'Globe2' },
        ],
      },
    },
    {
      pageId: homePage.id,
      name: 'Client Testimonials',
      type: 'TESTIMONIALS',
      order: 5,
      isVisible: true,
      config: {
        badge: 'EXECUTIVE REPUTATION',
        heading: 'Trusted by Global Enterprise Leaders',
        description: 'Hear from technology directors and plant heads who rely on Gaharwar Global for uncompromised certification and technical inspection.',
        items: [
          {
            title: 'Rajesh K. Sharma',
            subtitle: 'VP of Quality, Heavy Engineering Works',
            description: 'Gaharwar Global’s rigorous Level III NDT inspection and ISO 9001 audit allowed us to qualify as a Tier-1 vendor for critical public infrastructure projects.',
            imageUrl: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=200&q=80',
          },
          {
            title: 'Dr. Ananya Sen',
            subtitle: 'Director of Operations, Pharma BioTech',
            description: 'Their clean and disciplined ISO 14001 and ISO 45001 certification lifecycle helped us achieve environmental compliance across our three manufacturing units.',
            imageUrl: 'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&w=200&q=80',
          },
          {
            title: 'Marcus Thorne',
            subtitle: 'Head of Supply Chain, Automotive Assemblies',
            description: 'The auditor team possessed genuine shop-floor engineering insight. Their IATF 16949 audit was thorough, objective, and deeply professional.',
            imageUrl: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=200&q=80',
          },
        ],
      },
    },
    {
      pageId: homePage.id,
      name: 'Executive CTA',
      type: 'CTA',
      order: 6,
      isVisible: true,
      config: {
        badge: 'IMPARTIAL VERIFICATION',
        heading: 'Ready to Strengthen Your Operational Excellence?',
        description: 'Connect with our technical directorate to discuss accredited ISO certification, industrial plant inspections, or corporate auditor training programs.',
        buttons: [
          { label: 'Request Official Quotation', href: '/contact', variant: 'primary' },
          { label: 'Explore Core Standards', href: '/services', variant: 'secondary' },
        ],
      },
    },
  ];

  for (const sec of homeSections) {
    await prisma.pageSection.create({ data: sec });
  }

  console.log('Seeding completed successfully!');
}

main()
  .catch((e) => {
    console.error('Error during seeding:', e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
