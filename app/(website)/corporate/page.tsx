import React from 'react';
import { SITE_IMAGES } from '@/lib/site-data';
import {
  DetailBodyTemplate,
  PageHeaderTemplate,
} from '@/components/website/sections';

export default function CorporateTrainingPage() {
  return (
    <PageHeaderTemplate
      title="Corporate & In-House Workshops"
      subtitle="Customized training tailored to your organization's specific operational challenges."
      breadcrumb="Training"
      breadcrumbHref="/training"
    >
      <DetailBodyTemplate
        title="Corporate Training Solutions"
        items={[
          'Customized curriculum mapped to company SOPs',
          'Confidential on-site auditor training for enterprise teams',
          'Practical internal audit simulation on live processes',
          'Measurable pre- and post-training competency assessments',
        ]}
        imageUrl={SITE_IMAGES.courses[5]}
      />
    </PageHeaderTemplate>
  );
}
