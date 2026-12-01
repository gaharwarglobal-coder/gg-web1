'use client';

import React, { useEffect } from 'react';
import { usePathname, useRouter } from 'next/navigation';

interface AdminShellProps {
  isAuthenticated: boolean;
  sidebar: React.ReactNode;
  header: React.ReactNode;
  children: React.ReactNode;
}

export function AdminShell({
  isAuthenticated,
  sidebar,
  header,
  children,
}: AdminShellProps) {
  const pathname = usePathname();
  const router = useRouter();
  const isLoginPage = pathname === '/admin/login';

  useEffect(() => {
    if (!isAuthenticated && !isLoginPage) {
      router.replace('/admin/login');
    }
  }, [isAuthenticated, isLoginPage, router]);

  if (!isAuthenticated || isLoginPage) {
    return <div className="min-h-screen bg-slate-950">{children}</div>;
  }

  return (
    <div className="flex h-screen bg-slate-100 dark:bg-slate-950 overflow-hidden font-sans">
      {sidebar}
      <div className="flex flex-col flex-1 overflow-hidden">
        {header}
        <main className="flex-1 overflow-y-auto p-6 md:p-8">
          <div className="max-w-7xl mx-auto">{children}</div>
        </main>
      </div>
    </div>
  );
}
