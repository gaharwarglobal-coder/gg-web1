import React from 'react';
import prisma from '@/lib/prisma';
import { TeamManager } from '@/components/admin/team-manager';

export const dynamic = 'force-dynamic';

export default async function AdminTeamPage() {
  const team = await prisma.teamMember.findMany({
    orderBy: { order: 'asc' },
  });

  return <TeamManager initialTeam={team} />;
}
