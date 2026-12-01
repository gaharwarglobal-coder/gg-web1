import React from 'react';
import prisma from '@/lib/prisma';
import { notFound } from 'next/navigation';
import { PageSectionEditor } from '@/components/admin/page-section-editor';
import Link from 'next/link';
import { ArrowLeft, ExternalLink } from 'lucide-react';

interface PageEditorProps {
  params: {
    id: string;
  };
}

export default async function AdminPageDetail({ params }: PageEditorProps) {
  const page = await prisma.page.findUnique({
    where: { id: params.id },
    include: {
      sections: {
        orderBy: { order: 'asc' },
      },
    },
  });

  if (!page) {
    notFound();
  }

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between pb-4 border-b border-slate-200 dark:border-slate-800">
        <div className="flex items-center gap-3">
          <Link
            href="/admin/pages"
            className="p-2 rounded-lg border border-slate-200 dark:border-slate-800 text-slate-500 hover:bg-slate-50 dark:hover:bg-slate-800 transition"
          >
            <ArrowLeft size={16} />
          </Link>
          <div>
            <h1 className="text-2xl font-bold text-slate-900 dark:text-white">
              Editing: {page.title}
            </h1>
            <p className="text-xs text-slate-500 font-mono">
              Live Path: /{page.slug === 'home' ? '' : page.slug}
            </p>
          </div>
        </div>

        <Link
          href={`/${page.slug === 'home' ? '' : page.slug}`}
          target="_blank"
          className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-semibold border border-slate-200 dark:border-slate-800 hover:bg-slate-50 dark:hover:bg-slate-800 transition"
        >
          <ExternalLink size={14} /> Open Live Page
        </Link>
      </div>

      <PageSectionEditor page={page} />
    </div>
  );
}
