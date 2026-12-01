import React from 'react';
import { PageHeaderTemplate } from '@/components/website/sections';

export default function TermsPage() {
  return (
    <PageHeaderTemplate
      title="Terms of Engagement"
      subtitle="Governing principles for audit, inspection, and certification services."
    >
      <section className="sec">
        <div className="w">
          <div className="why-card" style={{ padding: 36 }}>
            <p style={{ fontSize: '1.05rem', lineHeight: 1.8 }}>
              All audit and certification agreements are executed under formal,
              legally binding confidentiality agreements and standard conformity
              assessment codes. Gaharwar Global maintains rigorous impartiality
              across all inspection and auditing activities.
            </p>
          </div>
        </div>
      </section>
    </PageHeaderTemplate>
  );
}
