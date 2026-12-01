import React from 'react';
import { getSessionUser } from '@/lib/auth';
import { AdminSidebar } from '@/components/admin/admin-sidebar';
import { AdminHeader } from '@/components/admin/admin-header';
import { AdminShell } from '@/components/admin/admin-shell';

export const dynamic = 'force-dynamic';

export default async function AdminLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const user = await getSessionUser();

  if (!user) {
    return (
      <AdminShell isAuthenticated={false} sidebar={null} header={null}>
        {children}
      </AdminShell>
    );
  }

  return (
    <AdminShell
      isAuthenticated={true}
      sidebar={<AdminSidebar />}
      header={<AdminHeader />}
    >
      {children}
    </AdminShell>
  );
}
