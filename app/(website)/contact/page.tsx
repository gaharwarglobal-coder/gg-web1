import React from 'react';
import prisma from '@/lib/prisma';
import {
  PageHeaderTemplate,
  TechnicalDeskContactSection,
} from '@/components/website/sections';

export const revalidate = 0;

export default async function ContactPage() {
  let settings = null;
  try {
    settings = await prisma.siteSettings.findUnique({
      where: { id: 'default' },
    });
  } catch {
    // Fallback if DB is unreachable
  }

  return (
    <PageHeaderTemplate
      title="Contact Our Technical Desk"
      subtitle="Connect directly with our regional audit coordinators and lead engineers."
    >
      <TechnicalDeskContactSection
        email={settings?.email || 'info@gaharwarglobal.com'}
        phone={settings?.phone || '+91 (0) 800-GAHARWAR'}
        address={
          settings?.address || 'Central Operations & Regional Verification Hubs'
        }
      />
    </PageHeaderTemplate>
  );
}
