import React from 'react';
import { getDynamicIndustries, getHomePageSections } from '@/lib/cms-data';
import {
  ExecutiveCtaSection,
  IndustriesSection,
  PageHeaderTemplate,
} from '@/components/website/sections';

export const revalidate = 0;

export default async function IndustriesPage() {
  const [industries, { getSection }] = await Promise.all([
    getDynamicIndustries(),
    getHomePageSections(),
  ]);

  return (
    <PageHeaderTemplate
      title="Industries We Serve"
      subtitle="Engineered conformity solutions tailored to specific statutory and operating environments."
    >
      <IndustriesSection
        config={getSection('INDUSTRIES')?.config || {}}
        industries={industries}
      />
      <ExecutiveCtaSection />
    </PageHeaderTemplate>
  );
}
