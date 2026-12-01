import React from 'react';
import type { Metadata } from 'next';
import prisma from '@/lib/prisma';
import '@/app/globals.css';

export async function generateMetadata(): Promise<Metadata> {
  const settings = await prisma.siteSettings.findUnique({
    where: { id: 'default' },
  });

  return {
    title: settings?.metaTitle || 'Gaharwar Global – Standards, Certification & Technical Inspection',
    description: settings?.metaDescription || 'Accredited ISO certification and industrial inspection.',
    icons: {
      icon: '/logo.png',
      shortcut: '/logo.png',
      apple: '/logo.png',
    },
  };
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className="dark">
      <body className="min-h-screen bg-[#061421] text-white antialiased font-sans">
        {children}
      </body>
    </html>
  );
}
