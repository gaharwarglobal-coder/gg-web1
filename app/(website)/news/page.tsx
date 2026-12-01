import React from 'react';
import Link from 'next/link';
import { getDynamicInsights } from '@/lib/cms-data';
import { PageHeaderTemplate } from '@/components/website/sections';

export const revalidate = 0;

export default async function NewsPage() {
  const posts = await getDynamicInsights();
  const list = posts.length > 3 ? posts.slice(3) : posts;

  return (
    <PageHeaderTemplate
      title="Company News & Regulatory Updates"
      subtitle="The latest accreditations, industry recognitions, and regulatory bulletins."
      breadcrumb="Insights"
      breadcrumbHref="/blog"
    >
      <section className="sec">
        <div className="w">
          <div className="sec-head reveal-up">
            <div className="eyebrow">ANNOUNCEMENTS</div>
            <h2>Press Releases &amp; Accreditations</h2>
            <p>Official notices and standard updates.</p>
          </div>
          <div className="course-grid reveal-up">
            {list.map((p) => (
              <Link
                key={p.slug}
                className="course-card"
                href={`/blog/${p.slug}`}
              >
                <div className="course-media">
                  <img src={p.image} alt={p.title} loading="lazy" />
                </div>
                <div className="course-body">
                  <div className="course-meta-tags">
                    <span className="course-pill blue">{p.category}</span>
                  </div>
                  <h3>{p.title}</h3>
                  <p>{p.excerpt}</p>
                  <span className="sec-link">Read Bulletin →</span>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>
    </PageHeaderTemplate>
  );
}
