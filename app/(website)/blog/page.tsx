import React from 'react';
import Link from 'next/link';
import { getDynamicInsights, getHomePageSections } from '@/lib/cms-data';
import {
  InsightsSection,
  PageHeaderTemplate,
} from '@/components/website/sections';

export const revalidate = 0;

export default async function BlogListingPage() {
  const [posts, { getSection }] = await Promise.all([
    getDynamicInsights(),
    getHomePageSections(),
  ]);

  return (
    <PageHeaderTemplate
      title="Knowledge Hub & Insights"
      subtitle="Authoritative perspectives on quality, ISO standards, and technical safety."
    >
      <InsightsSection config={getSection('INSIGHTS')?.config || {}} posts={posts} />

      <section className="sec">
        <div className="w">
          <div className="sec-head reveal-up">
            <div className="eyebrow">ALL BRIEFINGS</div>
            <h2>Technical Library &amp; Articles</h2>
            <p>
              In-depth articles on ISO conformance, industrial inspection, and
              corporate ESG compliance.
            </p>
          </div>
          <div className="course-grid reveal-up">
            {posts.map((item) => (
              <Link
                key={item.slug}
                href={`/blog/${item.slug}`}
                className="course-card"
              >
                <div className="course-media">
                  <img src={item.image} alt={item.title} loading="lazy" />
                </div>
                <div className="course-body">
                  <div className="course-meta-tags">
                    <span className="course-pill blue">{item.category}</span>
                    <span className="course-pill green">{item.readTime}</span>
                  </div>
                  <h3>{item.title}</h3>
                  <p>{item.excerpt}</p>
                  <span className="sec-link">Read Article →</span>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>
    </PageHeaderTemplate>
  );
}
