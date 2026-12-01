import React from 'react';
import { SITE_IMAGES } from '@/lib/site-data';
import {
  DetailBodyTemplate,
  PageHeaderTemplate,
} from '@/components/website/sections';

export default function CareerPage() {
  return (
    <PageHeaderTemplate
      title="Career Opportunities at Gaharwar Global"
      subtitle="Join our team of international lead auditors, inspectors, and standards specialists."
    >
      <DetailBodyTemplate
        title="Careers at Gaharwar Global"
        items={[
          'Senior ISO Lead Auditor positions (IRCA / Exemplar Global Certified)',
          'NDT Level II & Level III Inspection Engineers',
          'Environmental & ESG Sustainability Analysts',
          'Send your CV directly to careers@gaharwarglobal.com',
        ]}
        imageUrl={SITE_IMAGES.about}
      />
    </PageHeaderTemplate>
  );
}
