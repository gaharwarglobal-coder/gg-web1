import React from 'react';
import { getDynamicTeam } from '@/lib/cms-data';
import {
  ExecutiveCtaSection,
  PageHeaderTemplate,
} from '@/components/website/sections';

export const revalidate = 0;

export default async function TeamPage() {
  const members = await getDynamicTeam();

  return (
    <PageHeaderTemplate
      title="Executive Leadership & Audit Council"
      subtitle="Distinguished technical directors, lead auditors, and sustainability experts guiding Gaharwar Global."
      breadcrumb="About Us"
      breadcrumbHref="/about"
    >
      <section className="sec">
        <div className="w">
          <div className="sec-head reveal-up">
            <div className="eyebrow">LEADERSHIP COUNCIL</div>
            <h2>Executive Board &amp; Lead Auditors</h2>
            <p>
              Guiding international conformity, impartiality, and technical
              excellence.
            </p>
          </div>
          <div className="team-grid reveal-up">
            {members.map((m) => (
              <div key={m.id} className="team-member-card">
                <div className="tm-photo">
                  <img src={m.img} alt={m.name} loading="lazy" />
                </div>
                <div className="tm-info">
                  <h3>{m.name}</h3>
                  <span className="tm-role">{m.role}</span>
                  <p>{m.bio}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
      <ExecutiveCtaSection />
    </PageHeaderTemplate>
  );
}
