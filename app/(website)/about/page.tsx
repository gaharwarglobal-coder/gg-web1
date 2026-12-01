import React from 'react';
import { SITE_IMAGES } from '@/lib/site-data';
import {
  DetailBodyTemplate,
  PageHeaderTemplate,
} from '@/components/website/sections';

export default function AboutPage() {
  return (
    <PageHeaderTemplate
      title="About Gaharwar Global"
      subtitle="Building an enduring culture of unimpeachable quality, certified safety, and sustainable industrial growth."
    >
      <DetailBodyTemplate
        title="Corporate Profile"
        items={[
          'Independent third-party governance',
          'Multi-sectoral technical audit proficiency',
          'Fast, transparent, and technology-driven audit workflows',
          'Global recognition across international trade jurisdictions',
        ]}
        imageUrl={SITE_IMAGES.about}
      />
    </PageHeaderTemplate>
  );
}
