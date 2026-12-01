import React from 'react';
import { getHomePageSections } from '@/lib/cms-data';
import { ISO_STANDARDS } from '@/lib/site-data';
import { StandardsManager } from '@/components/admin/standards-manager';

export const dynamic = 'force-dynamic';

export default async function AdminStandardsPage() {
  const { getSection } = await getHomePageSections();
  const isoSection = getSection('ISO_STANDARDS');

  return (
    <StandardsManager
      initialConfig={{
        badge: isoSection?.config?.badge || 'INTERNATIONAL CONFORMITY',
        heading:
          isoSection?.config?.heading ||
          'Accredited ISO Management Certifications',
        description:
          isoSection?.config?.description ||
          'Impartial third-party assessment conforming to international IAF MLA benchmarks and regulatory codes.',
        items: isoSection?.config?.items || ISO_STANDARDS,
      }}
    />
  );
}
