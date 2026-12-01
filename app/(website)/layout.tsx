import React from 'react';
import { Navbar } from '@/components/website/navbar';
import { Footer } from '@/components/website/footer';
import { ScrollEffects } from '@/components/website/scroll-effects';
import '@/app/website-theme.css';

export default function WebsiteLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div className="gg-site">
      <Navbar />
      <main>{children}</main>
      <Footer />
      <ScrollEffects />
    </div>
  );
}
