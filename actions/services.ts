'use server';

import prisma from '@/lib/prisma';
import { requireAuth } from '@/lib/auth';
import { revalidatePath } from 'next/cache';
import { slugify } from '@/lib/utils';

export async function upsertServiceAction(data: {
  id?: string;
  title: string;
  slug?: string;
  excerpt?: string;
  description: string;
  icon?: string;
  imageUrl?: string;
  features?: string[];
  isPublished: boolean;
  isFeatured: boolean;
  order?: number;
}) {
  await requireAuth();

  const slug = data.slug ? slugify(data.slug) : slugify(data.title);

  if (data.id) {
    const updated = await prisma.service.update({
      where: { id: data.id },
      data: {
        title: data.title,
        slug,
        excerpt: data.excerpt,
        description: data.description,
        icon: data.icon,
        imageUrl: data.imageUrl,
        features: data.features,
        isPublished: data.isPublished,
        isFeatured: data.isFeatured,
        order: data.order ?? 0,
      },
    });
    revalidatePath('/', 'layout');
    revalidatePath('/');
    revalidatePath('/services');
    revalidatePath(`/services/${slug}`);
    revalidatePath('/admin/services');
    return { success: true, service: updated };
  }

  const created = await prisma.service.create({
    data: {
      title: data.title,
      slug,
      excerpt: data.excerpt,
      description: data.description,
      icon: data.icon,
      imageUrl: data.imageUrl,
      features: data.features,
      isPublished: data.isPublished,
      isFeatured: data.isFeatured,
      order: data.order ?? 0,
    },
  });

  revalidatePath('/', 'layout');
  revalidatePath('/');
  revalidatePath('/services');
  revalidatePath('/admin/services');
  return { success: true, service: created };
}

export async function deleteServiceAction(id: string) {
  await requireAuth();

  await prisma.service.delete({
    where: { id },
  });

  revalidatePath('/', 'layout');
  revalidatePath('/');
  revalidatePath('/services');
  revalidatePath('/admin/services');
}
