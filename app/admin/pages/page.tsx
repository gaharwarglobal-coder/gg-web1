import React from 'react';
import prisma from '@/lib/prisma';
import Link from 'next/link';
import { Layers, ArrowRight, Eye, Edit3 } from 'lucide-react';

export default async function AdminPagesList() {
  const pages = await prisma.page.findMany({
    include: {
      sections: {
        orderBy: { order: 'asc' },
      },
    },
    orderBy: { createdAt: 'asc' },
  });

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-slate-900 dark:text-white">
            Website Pages & Visual Sections
          </h1>
          <p className="text-sm text-slate-500">
            Select any page below to reorder, edit, hide, or customize its live sections.
          </p>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {pages.map((page) => (
          <div
            key={page.id}
            className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl p-6 shadow-sm hover:shadow-md transition flex flex-col justify-between"
          >
            <div>
              <div className="flex items-center justify-between mb-3">
                <span className="text-xs font-bold uppercase tracking-wider text-blue-600 bg-blue-50 dark:bg-blue-950 px-2.5 py-1 rounded-md">
                  {page.isSystem ? 'Core Page' : 'Custom Page'}
                </span>
                <span className="text-xs text-slate-400">
                  {page.sections.length} Sections
                </span>
              </div>

              <h2 className="text-xl font-bold text-slate-900 dark:text-white mb-1">
                {page.title}
              </h2>
              <p className="text-xs font-mono text-slate-500 mb-4">
                /{page.slug === 'home' ? '' : page.slug}
              </p>

              <div className="space-y-1.5 my-4">
                {page.sections.map((sec, idx) => (
                  <div
                    key={sec.id}
                    className="text-xs text-slate-600 dark:text-slate-400 flex items-center justify-between bg-slate-50 dark:bg-slate-800/50 px-2.5 py-1.5 rounded"
                  >
                    <span>
                      {idx + 1}. {sec.name} ({sec.type})
                    </span>
                    <span
                      className={`w-2 h-2 rounded-full ${
                        sec.isVisible ? 'bg-emerald-500' : 'bg-slate-400'
                      }`}
                    />
                  </div>
                ))}
              </div>
            </div>

            <div className="pt-4 border-t border-slate-100 dark:border-slate-800 flex items-center justify-between">
              <Link
                href={`/${page.slug === 'home' ? '' : page.slug}`}
                target="_blank"
                className="text-xs text-slate-500 hover:text-slate-700 dark:hover:text-slate-300 inline-flex items-center gap-1"
              >
                <Eye size={14} /> Preview
              </Link>
              <Link
                href={`/admin/pages/${page.id}`}
                className="inline-flex items-center gap-1.5 text-xs font-semibold px-3 py-1.5 bg-blue-600 text-white rounded-lg hover:bg-blue-500 transition shadow"
              >
                <Edit3 size={14} /> Configure Sections
              </Link>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
