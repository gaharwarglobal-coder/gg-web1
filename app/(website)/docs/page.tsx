import React from 'react';
import Link from 'next/link';
import { getDynamicDocs } from '@/lib/cms-data';
import { PageHeaderTemplate } from '@/components/website/sections';

export const revalidate = 0;

export default async function DocsPage() {
  const docs = await getDynamicDocs();

  return (
    <PageHeaderTemplate
      title="Documents & Resources"
      subtitle="Download official standard briefs, application forms, and audit brochures."
      breadcrumb="Resources"
      breadcrumbHref="/blog"
    >
      <section className="sec">
        <div className="w">
          <div className="sec-head reveal-up">
            <div className="eyebrow">DOWNLOADS</div>
            <h2>Official Guides &amp; Application Forms</h2>
            <p>Essential compliance resources and guidance documents.</p>
          </div>
          <div style={{ overflowX: 'auto' }}>
            <table>
              <thead>
                <tr>
                  <th>Document Title</th>
                  <th>Category</th>
                  <th>Format</th>
                  <th>Action</th>
                </tr>
              </thead>
              <tbody>
                {docs.map((doc: any, idx: number) => (
                  <tr key={`${doc.title}-${idx}`}>
                    <td>
                      <strong>{doc.title}</strong>
                    </td>
                    <td>{doc.category}</td>
                    <td>{doc.format}</td>
                    <td>
                      <Link className="sec-link" href="/quote">
                        {doc.action || 'Request Copy'}
                      </Link>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </section>
    </PageHeaderTemplate>
  );
}
