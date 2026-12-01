import React from 'react';
import prisma from '@/lib/prisma';
import { SiteSettingsForm } from '@/components/admin/site-settings-form';

export default async function AdminSettingsPage() {
  const settings = await prisma.siteSettings.findUnique({
    where: { id: 'default' },
  });

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-slate-900 dark:text-white">
          Global Website Settings
        </h1>
        <p className="text-sm text-slate-500">
          Update company branding, contact details, footer copyright, and global SEO metadata.
        </p>
      </div>

      <SiteSettingsForm settings={settings} />
    </div>
  );
}
