import React from 'react';
import prisma from '@/lib/prisma';
import { notFound } from 'next/navigation';
import Link from 'next/link';
import { formatDate } from '@/lib/utils';
import { ArrowLeft, Calendar, User, Clock } from 'lucide-react';

interface BlogPostPageProps {
  params: {
    slug: string;
  };
}

export const revalidate = 0;

export default async function BlogPostPage({ params }: BlogPostPageProps) {
  const post = await prisma.blogPost.findUnique({
    where: { slug: params.slug },
  });

  if (!post) {
    notFound();
  }

  return (
    <div className="py-16 sm:py-24">
      <div className="container mx-auto px-4 max-w-4xl">
        <Link
          href="/blog"
          className="inline-flex items-center gap-2 text-sm text-slate-400 hover:text-white transition mb-8"
        >
          <ArrowLeft size={16} /> Back to All Articles
        </Link>

        <h1 className="text-3xl sm:text-5xl font-extrabold text-white mb-6 leading-tight">
          {post.title}
        </h1>

        <div className="flex flex-wrap items-center gap-6 text-xs text-slate-400 pb-8 mb-8 border-b border-white/10">
          <span className="flex items-center gap-1.5">
            <User size={14} className="text-teal-400" />
            {post.authorName}
          </span>
          <span className="flex items-center gap-1.5">
            <Calendar size={14} className="text-teal-400" />
            {formatDate(post.publishedAt)}
          </span>
          {post.readTime && (
            <span className="flex items-center gap-1.5">
              <Clock size={14} className="text-teal-400" />
              {post.readTime}
            </span>
          )}
        </div>

        {post.coverImage && (
          <div className="relative aspect-video rounded-2xl overflow-hidden mb-10 border border-white/10 shadow-2xl">
            <img
              src={post.coverImage}
              alt={post.title}
              className="w-full h-full object-cover"
            />
          </div>
        )}

        <div className="prose prose-invert prose-lg max-w-none text-slate-300 space-y-6 leading-relaxed whitespace-pre-line">
          {post.content}
        </div>
      </div>
    </div>
  );
}
