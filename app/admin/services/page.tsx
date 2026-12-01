import React from 'react';
import prisma from '@/lib/prisma';
import { ServicesManager } from '@/components/admin/services-manager';

export const dynamic = 'force-dynamic';

export default async function AdminServicesPage() {
  const services = await prisma.service.findMany({
    orderBy: { order: 'asc' },
  });

  return <ServicesManager initialServices={services} />;
}
