import React from 'react';
import prisma from '@/lib/prisma';
import { BlogsManager } from '@/components/admin/blogs-manager';

export const dynamic = 'force-dynamic';

export default async function AdminBlogsPage() {
  const posts = await prisma.blogPost.findMany({
    orderBy: { publishedAt: 'desc' },
  });

  return <BlogsManager initialPosts={posts} />;
}
