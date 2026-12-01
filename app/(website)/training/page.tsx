import React from 'react';
import { getDynamicCourses, getHomePageSections } from '@/lib/cms-data';
import {
  ExecutiveCtaSection,
  PageHeaderTemplate,
  TrainingSection,
} from '@/components/website/sections';

export const revalidate = 0;

export default async function TrainingPage() {
  const [courses, { getSection }] = await Promise.all([
    getDynamicCourses(),
    getHomePageSections(),
  ]);

  return (
    <PageHeaderTemplate
      title="Business Training & Academy"
      subtitle="Accredited lead auditor courses, internal auditor workshops, and executive seminars."
    >
      <TrainingSection
        config={getSection('TRAINING')?.config || {}}
        courses={courses}
      />
      <ExecutiveCtaSection />
    </PageHeaderTemplate>
  );
}
