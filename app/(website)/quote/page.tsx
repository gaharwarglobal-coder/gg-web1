import React from 'react';
import { InquiryForm } from '@/components/website/inquiry-form';
import { PageHeaderTemplate } from '@/components/website/sections';

export default function QuotePage() {
  return (
    <PageHeaderTemplate
      title="Request an Official Quotation"
      subtitle="Submit your company scope to receive an itemized, competitive audit proposal."
    >
      <section className="sec">
        <div className="w" style={{ maxWidth: 800, margin: 'auto' }}>
          <div className="why-card" style={{ padding: 36 }}>
            <div className="sec-head reveal-up">
              <div className="eyebrow">QUOTATION REQUEST</div>
              <h2>Accredited Audit Proposal</h2>
              <p>
                Receive a transparent, itemized quotation tailored to your
                scope.
              </p>
            </div>
            <InquiryForm isQuote />
          </div>
        </div>
      </section>
    </PageHeaderTemplate>
  );
}
