import React from 'react';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import prisma from '@/lib/prisma';
import { INSIGHTS_POSTS } from '@/lib/site-data';
import { PageHeaderTemplate } from '@/components/website/sections';

export const revalidate = 0;

export default async function BlogPostPage({
  params,
}: {
  params: { slug: string };
}) {
  let dbPost = null;
  try {
    dbPost = await prisma.blogPost.findUnique({
      where: { slug: params.slug },
    });
  } catch {
    // Fallback to static insights
  }

  const staticPost =
    INSIGHTS_POSTS.find((p) => p.slug === params.slug) ||
    INSIGHTS_POSTS.find((p) => String(p.id) === params.slug);

  if (!dbPost && !staticPost) {
    notFound();
  }

  const title = dbPost?.title || staticPost!.title;
  const subtitle = dbPost
    ? `${dbPost.authorName} · ${dbPost.readTime || '5 min read'}`
    : `${staticPost!.category} · Published ${staticPost!.date} · ${staticPost!.readTime}`;
  const image = dbPost?.coverImage || staticPost!.image;

  return (
    <PageHeaderTemplate
      title={title}
      subtitle={subtitle}
      breadcrumb="Insights"
      breadcrumbHref="/blog"
    >
      <section className="sec">
        <div className="w">
          <div className="about-editorial-grid">
            <div>
              {dbPost ? (
                <div
                  style={{
                    fontSize: '1.08rem',
                    lineHeight: 1.8,
                    whiteSpace: 'pre-line',
                    marginBottom: 28,
                    color: 'var(--tx-soft)',
                  }}
                >
                  {dbPost.content}
                </div>
              ) : (
                <>
                  <p
                    style={{
                      fontSize: '1.15rem',
                      lineHeight: 1.8,
                      marginBottom: 20,
                    }}
                  >
                    Organizations operating in competitive international markets
                    face escalating regulatory scrutiny and stakeholder demand
                    for verified quality. This technical briefing examines how
                    proactive adoption of international standards builds
                    enduring organizational resilience.
                  </p>
                  <p
                    style={{
                      color: 'var(--tx-muted)',
                      lineHeight: 1.8,
                      marginBottom: 28,
                    }}
                  >
                    By aligning management systems with rigorous audit
                    protocols, modern enterprises streamline operations, reduce
                    waste, mitigate non-conformities, and unlock lucrative
                    cross-border export opportunities.
                  </p>
                </>
              )}
              <Link className="btn btn-primary" href="/quote">
                Consult with the Author
              </Link>
            </div>

            <div className="about-photo-wrapper">
              <img src={image} alt={title} />
            </div>
          </div>
        </div>
      </section>
    </PageHeaderTemplate>
  );
}
