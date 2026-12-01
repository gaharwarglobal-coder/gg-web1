import React from 'react';
import prisma from '@/lib/prisma';
import { DynamicSectionRenderer } from '@/components/page-sections';
import Link from 'next/link';

export const revalidate = 0; // Ensure fresh dynamic rendering from Neon DB

export default async function HomePage() {
  const page = await prisma.page.findUnique({
    where: { slug: 'home' },
    include: {
      sections: {
        where: { isVisible: true },
        orderBy: { order: 'asc' },
      },
    },
  });

  if (!page || !page.sections.length) {
    return (
      <div className="py-24 text-center">
        <h1 className="text-3xl font-bold">Welcome to Gaharwar Global</h1>
        <p className="text-slate-400 mt-2">Loading dynamic page sections from database...</p>
      </div>
    );
  }

  return (
    <div>
      {page.sections.map((section) => (
        <DynamicSectionRenderer
          key={section.id}
          id={section.id}
          type={section.type}
          config={section.config as any}
        />
      ))}
    </div>
  );
}
