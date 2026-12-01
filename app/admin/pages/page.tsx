import React from 'react';
import Link from 'next/link';
import { ensureHomePageExistsAndSynced } from '@/actions/cms';
import { PageSectionEditor } from '@/components/admin/page-section-editor';
import { ExternalLink } from 'lucide-react';

export const dynamic = 'force-dynamic';

export default async function AdminPagesList() {
  const homePage = await ensureHomePageExistsAndSynced(false);

  if (!homePage) {
    return (
      <div className="p-8 text-center text-slate-500">
        Unable to load homepage sections. Please check your database connection.
      </div>
    );
  }

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-slate-900 dark:text-white">
            Homepage Sections Editor
          </h1>
          <p className="text-sm text-slate-500">
            Edit any headline, paragraph, photo, button, or card on your
            website. No coding needed.
          </p>
        </div>

        <Link
          href="/"
          target="_blank"
          className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl text-xs font-semibold border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 text-slate-700 dark:text-slate-200 hover:bg-slate-50 dark:hover:bg-slate-800 transition shadow-sm"
        >
          <ExternalLink size={14} /> Preview Live Website
        </Link>
      </div>

      <PageSectionEditor page={homePage} />
    </div>
  );
}
