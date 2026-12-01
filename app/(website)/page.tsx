import React from 'react';
import {
  getDynamicCourses,
  getDynamicIndustries,
  getDynamicInsights,
  getDynamicInspections,
  getDynamicIsoStandards,
  getDynamicServices,
  getHomePageSections,
  getSiteSettingsData,
} from '@/lib/cms-data';
import {
  AccreditationSection,
  CoreServicesSection,
  ExecutiveCtaSection,
  HomeAboutSection,
  HomeHeroSection,
  IndustriesSection,
  InsightsSection,
  InspectionSection,
  IsoCertSection,
  MetricsStrip,
  PartnersMarquee,
  TechnicalDeskContactSection,
  TrainingSection,
  WhyChooseUsSection,
} from '@/components/website/sections';

export const revalidate = 0;

export default async function HomePage() {
  const [
    settings,
    { orderedSections },
    services,
    standards,
    industries,
    inspections,
    courses,
    insights,
  ] = await Promise.all([
    getSiteSettingsData(),
    getHomePageSections(),
    getDynamicServices(),
    getDynamicIsoStandards(),
    getDynamicIndustries(),
    getDynamicInspections(),
    getDynamicCourses(),
    getDynamicInsights(),
  ]);

  const visibleSections = orderedSections.filter((s) => s.isVisible);

  return (
    <>
      {visibleSections.map((sec, idx) => {
        const type = (sec.type || '').toUpperCase();
        const cfg = (sec.config || {}) as Record<string, any>;
        const key = `${type}-${idx}`;

        switch (type) {
          case 'HERO':
            return <HomeHeroSection key={key} config={cfg} />;
          case 'METRICS':
            return <MetricsStrip key={key} config={cfg} />;
          case 'ABOUT':
            return <HomeAboutSection key={key} config={cfg} />;
          case 'ISO_STANDARDS':
            return (
              <IsoCertSection key={key} config={cfg} standards={standards} />
            );
          case 'SERVICES':
            return (
              <CoreServicesSection key={key} config={cfg} services={services} />
            );
          case 'INDUSTRIES':
            return (
              <IndustriesSection
                key={key}
                config={cfg}
                industries={industries}
              />
            );
          case 'INSPECTIONS':
            return (
              <InspectionSection
                key={key}
                config={cfg}
                inspections={inspections}
              />
            );
          case 'TRAINING':
            return <TrainingSection key={key} config={cfg} courses={courses} />;
          case 'WHY_US':
            return <WhyChooseUsSection key={key} config={cfg} />;
          case 'ACCREDITATION':
            return <AccreditationSection key={key} config={cfg} />;
          case 'MARQUEE':
            return <PartnersMarquee key={key} config={cfg} />;
          case 'INSIGHTS':
            return <InsightsSection key={key} config={cfg} posts={insights} />;
          case 'CTA':
            return <ExecutiveCtaSection key={key} config={cfg} />;
          case 'CONTACT':
            return (
              <TechnicalDeskContactSection
                key={key}
                config={cfg}
                email={settings.email}
                phone={settings.phone}
                address={settings.address}
              />
            );
          default:
            return null;
        }
      })}
    </>
  );
}
