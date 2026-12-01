import React from 'react';
import prisma from '@/lib/prisma';
import { InquiriesManager } from '@/components/admin/inquiries-manager';

export const dynamic = 'force-dynamic';

export default async function AdminInquiriesPage() {
  const inquiries = await prisma.contactInquiry.findMany({
    orderBy: { createdAt: 'desc' },
  });

  return <InquiriesManager initialInquiries={inquiries} />;
}
