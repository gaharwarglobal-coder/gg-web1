import React from 'react';
import { notFound } from 'next/navigation';
import { getDynamicIndustries } from '@/lib/cms-data';
import {
  DetailBodyTemplate,
  PageHeaderTemplate,
} from '@/components/website/sections';

export const revalidate = 0;

export default async function IndustryDetailPage({
  params,
}: {
  params: { slug: string };
}) {
  const industries = await getDynamicIndustries();
  const ind = industries.find((i) => i.slug === params.slug);
  if (!ind) notFound();

  return (
    <PageHeaderTemplate
      title={`${ind.name} Industry Solutions`}
      subtitle={`Engineered conformity, quality inspection, and risk mitigation for the ${ind.name} sector.`}
      breadcrumb="Industry"
      breadcrumbHref="/industries"
    >
      <DetailBodyTemplate
        title={`${ind.name} Sector Overview`}
        items={[
          'Industry-specific regulatory compliance and audit protocols',
          'Statutory quality inspection, asset integrity, and safety assessments',
          'Supply chain verification and Tier-1 / Tier-2 supplier audits',
          'Executive auditor training customized to sector standards',
        ]}
        imageUrl={ind.image}
      />
    </PageHeaderTemplate>
  );
}
