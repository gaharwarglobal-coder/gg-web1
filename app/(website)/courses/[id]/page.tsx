import React from 'react';
import { notFound } from 'next/navigation';
import { getDynamicCourses } from '@/lib/cms-data';
import {
  DetailBodyTemplate,
  PageHeaderTemplate,
} from '@/components/website/sections';

export const revalidate = 0;

export default async function CourseDetailPage({
  params,
}: {
  params: { id: string };
}) {
  const idNum = Number(params.id);
  const courses = await getDynamicCourses();
  const course = courses.find((c) => c.id === idNum) || courses[idNum];
  if (!course) notFound();

  return (
    <PageHeaderTemplate
      title={course.title}
      subtitle={`${course.category} · ${course.mode} · Duration: ${course.duration}`}
      breadcrumb="Training"
      breadcrumbHref="/training"
    >
      <DetailBodyTemplate
        title={course.title}
        items={[
          'Accredited lead auditor syllabus aligned with international bodies',
          'Live case studies, real-world mock audits, and interactive group work',
          'Comprehensive examination and globally verifiable credential',
          'Continuous professional development (CPD) credits awarded',
        ]}
        imageUrl={course.image}
      />
    </PageHeaderTemplate>
  );
}
