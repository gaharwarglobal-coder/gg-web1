import React from 'react';
import { notFound } from 'next/navigation';
import { getDynamicIsoStandards } from '@/lib/cms-data';
import { SITE_IMAGES } from '@/lib/site-data';
import {
  DetailBodyTemplate,
  PageHeaderTemplate,
} from '@/components/website/sections';

export const revalidate = 0;

export default async function StandardDetailPage({
  params,
}: {
  params: { code: string };
}) {
  const standards = await getDynamicIsoStandards();
  const std = standards.find((c) => c.code === params.code);
  if (!std) notFound();

  return (
    <PageHeaderTemplate
      title={`${std.title} – ${std.subtitle}`}
      subtitle="Accredited international standard certification for organizational excellence."
      breadcrumb="Certification"
      breadcrumbHref="/services/certification"
    >
      <DetailBodyTemplate
        title={`${std.code} Certification Scope`}
        items={[
          'ISO Standard Requirements & Organizational Gap Analysis',
          'Stage 1 Documentation Review & Stage 2 On-Site Verification',
          'Certification Issuance with IAF Recognition Conformity',
          'Annual Surveillance Audits and Continuous Re-Certification',
        ]}
        imageUrl={SITE_IMAGES.services.certification}
      />
    </PageHeaderTemplate>
  );
}
