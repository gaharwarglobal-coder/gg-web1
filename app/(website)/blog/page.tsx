import React from 'react';
import prisma from '@/lib/prisma';
import Link from 'next/link';
import { formatDate } from '@/lib/utils';
import { ArrowRight, BookOpen } from 'lucide-react';

export const revalidate = 0;

export default async function BlogListingPage() {
  const posts = await prisma.blogPost.findMany({
    where: { status: 'PUBLISHED' },
    orderBy: { publishedAt: 'desc' },
  });

  return (
    <div className="py-16 sm:py-24">
      <div className="container mx-auto px-4 max-w-7xl">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <span className="text-xs font-bold tracking-widest uppercase text-teal-400 bg-teal-950/60 border border-teal-800 px-3 py-1 rounded-full mb-4 inline-block">
            EDITORIAL & REGULATORY
          </span>
          <h1 className="text-3xl sm:text-5xl font-extrabold tracking-tight text-white mb-4">
            Technical Insights & Bulletins
          </h1>
          <p className="text-slate-400 text-base sm:text-lg">
            Perspectives from Gaharwar Global's audit directorate on international ISO conformance, industrial asset integrity, and ESG standards.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {posts.map((post) => (
            <article
              key={post.id}
              className="bg-[#0b1d2d] border border-white/10 rounded-2xl overflow-hidden shadow-lg hover:border-teal-500/50 transition-all flex flex-col justify-between"
            >
              {post.coverImage && (
                <div className="relative aspect-video overflow-hidden">
                  <img
                    src={post.coverImage}
                    alt={post.title}
                    className="w-full h-full object-cover"
                  />
                </div>
              )}

              <div className="p-6 flex-1 flex flex-col justify-between">
                <div>
                  <div className="flex items-center justify-between text-xs text-slate-400 mb-3">
                    <span>{formatDate(post.publishedAt)}</span>
                    <span>{post.readTime || '5 min read'}</span>
                  </div>

                  <h2 className="text-xl font-bold text-white mb-3 hover:text-teal-400 transition">
                    <Link href={`/blog/${post.slug}`}>{post.title}</Link>
                  </h2>

                  <p className="text-sm text-slate-300 leading-relaxed mb-6 line-clamp-3">
                    {post.excerpt}
                  </p>
                </div>

                <div className="pt-4 border-t border-white/10 flex items-center justify-between">
                  <span className="text-xs text-slate-400 font-semibold">
                    By {post.authorName}
                  </span>
                  <Link
                    href={`/blog/${post.slug}`}
                    className="inline-flex items-center gap-1.5 text-xs font-bold text-teal-400 hover:text-teal-300"
                  >
                    Read Article <ArrowRight size={14} />
                  </Link>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </div>
  );
}
