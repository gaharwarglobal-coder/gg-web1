import React from 'react';
import { SITE_IMAGES } from '@/lib/site-data';
import {
  DetailBodyTemplate,
  PageHeaderTemplate,
} from '@/components/website/sections';

export default function OnlineTrainingPage() {
  return (
    <PageHeaderTemplate
      title="Online Live Interactive Training"
      subtitle="Virtual training delivered by accredited lead auditors with real-time case studies."
      breadcrumb="Training"
      breadcrumbHref="/training"
    >
      <DetailBodyTemplate
        title="Virtual Learning Experience"
        items={[
          'Live interactive virtual classrooms with master lead auditors',
          'Comprehensive digital course materials and mock audit workshops',
          'Globally verifiable course completion certification',
          'Flexible weekend and evening cohort schedules',
        ]}
        imageUrl={SITE_IMAGES.courses[3]}
      />
    </PageHeaderTemplate>
  );
}
