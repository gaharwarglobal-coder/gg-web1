'use server';

import prisma from '@/lib/prisma';
import { requireAuth } from '@/lib/auth';
import { revalidatePath } from 'next/cache';
import { slugify } from '@/lib/utils';

export async function upsertBlogAction(data: {
  id?: string;
  title: string;
  slug?: string;
  excerpt?: string;
  content: string;
  coverImage?: string;
  authorName?: string;
  status: 'DRAFT' | 'PUBLISHED';
  readTime?: string;
  categoryId?: string | null;
}) {
  await requireAuth();

  const slug = data.slug ? slugify(data.slug) : slugify(data.title);

  if (data.id) {
    const updated = await prisma.blogPost.update({
      where: { id: data.id },
      data: {
        title: data.title,
        slug,
        excerpt: data.excerpt,
        content: data.content,
        coverImage: data.coverImage,
        authorName: data.authorName || 'Admin',
        status: data.status,
        readTime: data.readTime,
        categoryId: data.categoryId,
      },
    });
    revalidatePath('/', 'layout');
    revalidatePath('/');
    revalidatePath('/blog');
    revalidatePath('/news');
    revalidatePath(`/blog/${slug}`);
    revalidatePath('/admin/blogs');
    return { success: true, post: updated };
  }

  const created = await prisma.blogPost.create({
    data: {
      title: data.title,
      slug,
      excerpt: data.excerpt,
      content: data.content,
      coverImage: data.coverImage,
      authorName: data.authorName || 'Admin',
      status: data.status,
      readTime: data.readTime,
      categoryId: data.categoryId,
    },
  });

  revalidatePath('/', 'layout');
  revalidatePath('/');
  revalidatePath('/blog');
  revalidatePath('/news');
  revalidatePath('/admin/blogs');
  return { success: true, post: created };
}

export async function deleteBlogAction(id: string) {
  await requireAuth();

  await prisma.blogPost.delete({
    where: { id },
  });

  revalidatePath('/', 'layout');
  revalidatePath('/');
  revalidatePath('/blog');
  revalidatePath('/news');
  revalidatePath('/admin/blogs');
  return { success: true };
}
