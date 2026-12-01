import React from 'react';
import Link from 'next/link';
import { Mail, Phone, Shield, ArrowRight } from 'lucide-react';
import prisma from '@/lib/prisma';

export async function Navbar() {
  const settings = await prisma.siteSettings.findUnique({
    where: { id: 'default' },
  });

  const navLinks = (settings?.headerNavigation as any[]) || [
    { label: 'Home', href: '/' },
    { label: 'About Us', href: '/about' },
    { label: 'Services', href: '/services' },
    { label: 'Industries', href: '/industries' },
    { label: 'Training', href: '/training' },
    { label: 'Blog', href: '/blog' },
    { label: 'Contact', href: '/contact' },
  ];

  return (
    <>
      {/* Top Utility Bar */}
      <div className="bg-[#040e17] text-slate-400 text-xs border-b border-white/5 py-2">
        <div className="container mx-auto px-4 max-w-7xl flex flex-col sm:flex-row items-center justify-between gap-2">
          <div className="flex items-center gap-6">
            <span className="flex items-center gap-1.5">
              <Mail size={13} className="text-teal-400" />
              {settings?.email || 'info@gaharwarglobal.com'}
            </span>
            <span className="flex items-center gap-1.5">
              <Phone size={13} className="text-teal-400" />
              {settings?.phone || '+91 (0) 800-GAHARWAR'}
            </span>
          </div>
          <div className="flex items-center gap-4 text-[11px] text-slate-400">
            <span>IAF MLA Standards Alignment · ISO/IEC 17021 Body</span>
            <Link href="/admin/dashboard" className="text-teal-400 hover:underline">
              Admin Portal
            </Link>
          </div>
        </div>
      </div>

      {/* Main Sticky Header */}
      <header className="sticky top-0 z-50 bg-[#061421]/95 backdrop-blur-md border-b border-white/10 text-white">
        <div className="container mx-auto px-4 max-w-7xl flex items-center justify-between h-20">
          <Link href="/" className="flex items-center gap-3.5">
            <img
              src={settings?.logoUrl || '/logo.png'}
              alt={settings?.companyName || 'Gaharwar Global'}
              className="w-12 h-12 object-contain"
            />
            <div className="flex flex-col">
              <span className="text-xl font-extrabold tracking-wide text-white leading-none">
                {settings?.companyName || 'GAHARWAR GLOBAL'}
              </span>
              <span className="text-[10px] uppercase font-bold tracking-[0.2em] text-teal-400 mt-1">
                Standards · Certification · Trust
              </span>
            </div>
          </Link>

          {/* Navigation Links */}
          <nav className="hidden lg:flex items-center gap-1">
            {navLinks.map((link) => (
              <Link
                key={link.label}
                href={link.href}
                className="px-3.5 py-2 rounded-lg text-sm font-semibold text-slate-200 hover:text-white hover:bg-white/5 transition"
              >
                {link.label}
              </Link>
            ))}
          </nav>

          {/* CTA & Quote button */}
          <div className="flex items-center gap-3">
            <Link
              href="/contact"
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-lg text-sm font-bold bg-emerald-600 hover:bg-emerald-500 text-white shadow-lg shadow-emerald-600/25 transition"
            >
              Get a Quote
            </Link>
          </div>
        </div>
      </header>
    </>
  );
}
