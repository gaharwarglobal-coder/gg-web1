import React from 'react';
import { notFound } from 'next/navigation';
import prisma from '@/lib/prisma';
import {
  getDynamicInspections,
  getDynamicIsoStandards,
  getDynamicCourses,
  getHomePageSections,
} from '@/lib/cms-data';
import { CORE_SERVICES } from '@/lib/site-data';
import {
  DetailBodyTemplate,
  ExecutiveCtaSection,
  InspectionSection,
  IsoCertSection,
  PageHeaderTemplate,
  TrainingSection,
} from '@/components/website/sections';

export const revalidate = 0;

export default async function ServiceDetailPage({
  params,
}: {
  params: { slug: string };
}) {
  const { getSection } = await getHomePageSections();

  if (params.slug === 'certification') {
    const standards = await getDynamicIsoStandards();
    return (
      <PageHeaderTemplate
        title="Accredited Certification Services"
        subtitle="Management system certification conforming to international ISO standards."
        breadcrumb="Services"
        breadcrumbHref="/services"
      >
        <IsoCertSection
          config={getSection('ISO_STANDARDS')?.config || {}}
          standards={standards}
        />
        <ExecutiveCtaSection />
      </PageHeaderTemplate>
    );
  }

  if (params.slug === 'inspection') {
    const inspections = await getDynamicInspections();
    return (
      <PageHeaderTemplate
        title="Independent Inspection Services"
        subtitle="Third-party asset integrity verification, non-destructive testing, and vendor inspections."
        breadcrumb="Services"
        breadcrumbHref="/services"
      >
        <InspectionSection
          config={getSection('INSPECTIONS')?.config || {}}
          inspections={inspections}
        />
        <ExecutiveCtaSection />
      </PageHeaderTemplate>
    );
  }

  if (params.slug === 'training') {
    const courses = await getDynamicCourses();
    return (
      <PageHeaderTemplate
        title="Business Training & Academy"
        subtitle="Accredited lead auditor courses, internal auditor workshops, and executive seminars."
        breadcrumb="Services"
        breadcrumbHref="/services"
      >
        <TrainingSection
          config={getSection('TRAINING')?.config || {}}
          courses={courses}
        />
        <ExecutiveCtaSection />
      </PageHeaderTemplate>
    );
  }

  let dbService = null;
  try {
    dbService = await prisma.service.findUnique({
      where: { slug: params.slug },
    });
  } catch {
    // Fallback
  }

  const staticService = CORE_SERVICES.find((s) => s.slug === params.slug);
  const title =
    dbService?.title ||
    (staticService?.slug === 'testing'
      ? 'Testing & Verification Services'
      : staticService?.slug === 'auditing'
      ? 'Auditing & Compliance Assessments'
      : staticService?.slug === 'sustainability'
      ? 'Sustainability & ESG Assurance'
      : staticService?.title);

  if (!title) notFound();

  const subtitle =
    dbService?.excerpt ||
    staticService?.description ||
    'Comprehensive technical assurance and accredited conformity services.';

  const milestones = Array.isArray(dbService?.features)
    ? (dbService.features as string[])
    : staticService?.milestones;

  const imageUrl = dbService?.imageUrl || staticService?.image;

  return (
    <PageHeaderTemplate
      title={title}
      subtitle={subtitle}
      breadcrumb="Services"
      breadcrumbHref="/services"
    >
      <DetailBodyTemplate
        title={title}
        items={milestones}
        imageUrl={imageUrl}
      />
    </PageHeaderTemplate>
  );
}
