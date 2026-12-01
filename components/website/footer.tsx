import React from 'react';
import Link from 'next/link';
import prisma from '@/lib/prisma';

export async function Footer() {
  const settings = await prisma.siteSettings.findUnique({
    where: { id: 'default' },
  });

  const footerNav = settings?.footerNavigation as any;
  const columns = footerNav?.columns || [];

  return (
    <footer className="bg-[#040e17] text-slate-400 border-t border-white/10 pt-16 pb-8 text-sm">
      <div className="container mx-auto px-4 max-w-7xl">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 pb-12 border-b border-white/10">
          {/* Brand Col */}
          <div className="space-y-4">
            <div className="flex items-center gap-3">
              <img
                src={settings?.logoUrl || '/logo.png'}
                alt="Logo"
                className="w-10 h-10 object-contain"
              />
              <span className="text-lg font-bold text-white tracking-wide">
                {settings?.companyName || 'GAHARWAR GLOBAL'}
              </span>
            </div>
            <p className="text-slate-400 text-xs leading-relaxed">
              Your accredited international partner in ISO certification, technical inspection, and workforce excellence.
            </p>
            <div className="text-xs text-slate-500">
              <p>{settings?.address}</p>
              <p className="mt-1">{settings?.phone}</p>
            </div>
          </div>

          {/* Dynamic Footer Columns */}
          {columns.map((col: any, idx: number) => (
            <div key={idx} className="space-y-3">
              <h3 className="text-sm font-bold text-white uppercase tracking-wider">
                {col.title}
              </h3>
              <ul className="space-y-2 text-xs">
                {col.links?.map((link: any, linkIdx: number) => (
                  <li key={linkIdx}>
                    <Link
                      href={link.href}
                      className="hover:text-teal-400 transition"
                    >
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-slate-500">
          <p>{settings?.copyrightText || '© 2026 Gaharwar Global. All rights reserved.'}</p>
          <p>Committed to IAF MLA & ISO Benchmarks · ISO/IEC 17021 Body</p>
        </div>
      </div>
    </footer>
  );
}
