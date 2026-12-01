import React from 'react';
import { getHomePageSections } from '@/lib/cms-data';
import { CatalogManager } from '@/components/admin/catalog-manager';

export const dynamic = 'force-dynamic';

export default async function AdminCatalogPage() {
  const { getSection } = await getHomePageSections();

  return (
    <CatalogManager
      industriesConfig={getSection('INDUSTRIES')?.config || { items: [] }}
      inspectionsConfig={getSection('INSPECTIONS')?.config || { items: [] }}
      trainingConfig={getSection('TRAINING')?.config || { items: [] }}
      faqsConfig={getSection('FAQS')?.config || { items: [] }}
      docsConfig={getSection('DOCS')?.config || { items: [] }}
    />
  );
}
