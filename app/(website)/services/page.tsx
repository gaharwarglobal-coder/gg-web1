import React from 'react';
import { getDynamicServices, getHomePageSections } from '@/lib/cms-data';
import {
  CoreServicesSection,
  ExecutiveCtaSection,
  PageHeaderTemplate,
} from '@/components/website/sections';

export const revalidate = 0;

export default async function ServicesPage() {
  const [services, { getSection }] = await Promise.all([
    getDynamicServices(),
    getHomePageSections(),
  ]);
  const sec = getSection('SERVICES');

  return (
    <PageHeaderTemplate
      title="Our Core Services"
      subtitle="Comprehensive conformity assessment, technical inspection, laboratory testing, and accredited training."
    >
      <CoreServicesSection
        config={sec?.config || {}}
        services={services}
      />
      <ExecutiveCtaSection />
    </PageHeaderTemplate>
  );
}
