import React from 'react';
import { notFound } from 'next/navigation';
import { getDynamicInspections } from '@/lib/cms-data';
import {
  DetailBodyTemplate,
  PageHeaderTemplate,
} from '@/components/website/sections';

export const revalidate = 0;

export default async function InspectionDetailPage({
  params,
}: {
  params: { slug: string };
}) {
  const inspections = await getDynamicInspections();
  const item = inspections.find((i) => i.slug === params.slug);
  if (!item) notFound();

  return (
    <PageHeaderTemplate
      title={item.name}
      subtitle="Independent technical verification and safety integrity assessment."
      breadcrumb="Inspection"
      breadcrumbHref="/services/inspection"
    >
      <DetailBodyTemplate
        title={`${item.name} Detailed Scope`}
        items={[
          'On-site physical inspection and non-destructive testing (NDT)',
          'Asset condition monitoring and mechanical failure analysis',
          'Regulatory statutory compliance reporting and third-party verification certificates',
          'Witness testing and vendor shop inspections',
        ]}
        imageUrl={item.image}
      />
    </PageHeaderTemplate>
  );
}
