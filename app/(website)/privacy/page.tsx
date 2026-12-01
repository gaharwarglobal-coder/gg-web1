import React from 'react';
import { PageHeaderTemplate } from '@/components/website/sections';

export default function PrivacyPage() {
  return (
    <PageHeaderTemplate
      title="Privacy & Confidentiality Policy"
      subtitle="Our commitment to data protection and information confidentiality."
    >
      <section className="sec">
        <div className="w">
          <div className="why-card" style={{ padding: 36 }}>
            <p style={{ fontSize: '1.05rem', lineHeight: 1.8 }}>
              Gaharwar Global respects your privacy and ensures all client
              documentation, audit findings, proprietary trade secrets, and
              organizational data submitted for conformity assessment are
              maintained in absolute confidence in compliance with ISO/IEC 17021
              and international privacy regulations.
            </p>
          </div>
        </div>
      </section>
    </PageHeaderTemplate>
  );
}
