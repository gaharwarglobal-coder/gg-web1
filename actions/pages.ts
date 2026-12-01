'use server';

import prisma from '@/lib/prisma';
import { requireAuth } from '@/lib/auth';
import { revalidatePath } from 'next/cache';

export async function updatePageSectionAction(
  sectionId: string,
  data: {
    name?: string;
    isVisible?: boolean;
    order?: number;
    config?: any;
  }
) {
  await requireAuth();

  const updated = await prisma.pageSection.update({
    where: { id: sectionId },
    data,
    include: { page: true },
  });

  // Revalidate both admin and public route
  revalidatePath('/', 'layout');
  revalidatePath('/');
  revalidatePath('/services');
  revalidatePath('/industries');
  revalidatePath('/training');
  revalidatePath('/calendar');
  revalidatePath('/faqs');
  revalidatePath('/docs');
  revalidatePath(`/${updated.page.slug === 'home' ? '' : updated.page.slug}`);
  revalidatePath(`/admin/pages/${updated.pageId}`);

  return { success: true, section: updated };
}

export async function createPageSectionAction(data: {
  pageId: string;
  name: string;
  type: string;
  order: number;
  isVisible: boolean;
  config: any;
}) {
  await requireAuth();

  const created = await prisma.pageSection.create({
    data,
    include: { page: true },
  });

  revalidatePath('/');
  revalidatePath(`/${created.page.slug === 'home' ? '' : created.page.slug}`);
  revalidatePath(`/admin/pages/${created.pageId}`);

  return { success: true, section: created };
}

export async function deletePageSectionAction(sectionId: string) {
  await requireAuth();

  const section = await prisma.pageSection.delete({
    where: { id: sectionId },
    include: { page: true },
  });

  revalidatePath('/');
  revalidatePath(`/${section.page.slug === 'home' ? '' : section.page.slug}`);
  revalidatePath(`/admin/pages/${section.pageId}`);

  return { success: true };
}

export async function reorderSectionsAction(sectionOrders: { id: string; order: number }[]) {
  await requireAuth();

  await prisma.$transaction(
    sectionOrders.map((item) =>
      prisma.pageSection.update({
        where: { id: item.id },
        data: { order: item.order },
      })
    )
  );

  revalidatePath('/');
  return { success: true };
}
