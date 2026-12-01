import React from 'react';
import { SITE_IMAGES } from '@/lib/site-data';
import {
  ExecutiveCtaSection,
  PageHeaderTemplate,
} from '@/components/website/sections';

export default function VisionPage() {
  const pillars = [
    {
      title: 'Our Purpose',
      desc: 'To protect life, property, and environmental integrity by establishing unquestioned conformity and excellence in global commerce.',
      img: SITE_IMAGES.services.certification,
    },
    {
      title: 'Our Vision',
      desc: "To be the world's most trusted benchmark for independent conformity assessment, technical inspection, and workforce empowerment.",
      img: SITE_IMAGES.vision,
    },
    {
      title: 'Our Core Values',
      desc: 'Impartiality, technical precision, relentless client commitment, environmental stewardship, and continuous innovation.',
      img: SITE_IMAGES.services.sustainability,
    },
  ];

  return (
    <PageHeaderTemplate
      title="Purpose, Vision & Core Values"
      subtitle="Our foundational philosophy powering industrial trust and conformity worldwide."
      breadcrumb="About Us"
      breadcrumbHref="/about"
    >
      <section className="sec">
        <div className="w">
          <div className="services-editorial-grid reveal-up">
            {pillars.map((v) => (
              <div key={v.title} className="service-editorial-card">
                <div className="sec-media">
                  <img src={v.img} alt={v.title} loading="lazy" />
                </div>
                <div className="sec-content">
                  <h3>{v.title}</h3>
                  <p>{v.desc}</p>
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
