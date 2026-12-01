import React from 'react';
import { getDynamicFaqs } from '@/lib/cms-data';
import { PageHeaderTemplate } from '@/components/website/sections';

export const revalidate = 0;

export default async function FaqsPage() {
  const faqs = await getDynamicFaqs();

  return (
    <PageHeaderTemplate
      title="Frequently Asked Questions"
      subtitle="Clear answers regarding certification steps, timelines, costs, and audit scope."
      breadcrumb="Insights"
      breadcrumbHref="/blog"
    >
      <section className="sec">
        <div className="w">
          <div className="sec-head reveal-up">
            <div className="eyebrow">KNOWLEDGE BASE</div>
            <h2>Frequently Asked Questions</h2>
            <p>
              Clear information on audit timelines, certification cycles, and
              accreditations.
            </p>
          </div>
          {faqs.map((item, idx) => (
            <details key={`${item.question}-${idx}`}>
              <summary>{item.question}</summary>
              <p>{item.answer}</p>
            </details>
          ))}
        </div>
      </section>
    </PageHeaderTemplate>
  );
}
