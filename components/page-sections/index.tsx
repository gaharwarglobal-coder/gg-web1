import React from "react";
import { PageSectionConfig, SectionType } from "@/types";
import { HeroSection } from "./hero-section";
import { AboutSection } from "./about-section";
import { ServicesSection } from "./services-section";
import { PortfolioSection } from "./portfolio-section";
import { StatsSection } from "./stats-section";
import { TestimonialsSection } from "./testimonials-section";
import { TeamSection } from "./team-section";
import { PricingSection } from "./pricing-section";
import { FaqSection } from "./faq-section";
import { CtaSection } from "./cta-section";
import { CustomSection } from "./custom-section";

interface DynamicSectionRendererProps {
  type: string;
  config: PageSectionConfig | any;
  id?: string;
}

export function DynamicSectionRenderer({ type, config }: DynamicSectionRendererProps) {
  if (!config) return null;

  switch (type.toUpperCase()) {
    case "HERO":
      return <HeroSection config={config} />;
    case "ABOUT":
      return <AboutSection config={config} />;
    case "SERVICES":
      return <ServicesSection config={config} />;
    case "PORTFOLIO":
      return <PortfolioSection config={config} />;
    case "STATS":
      return <StatsSection config={config} />;
    case "TESTIMONIALS":
      return <TestimonialsSection config={config} />;
    case "TEAM":
      return <TeamSection config={config} />;
    case "PRICING":
      return <PricingSection config={config} />;
    case "FAQ":
      return <FaqSection config={config} />;
    case "CTA":
      return <CtaSection config={config} />;
    case "CUSTOM":
      return <CustomSection config={config} />;
    default:
      return <CustomSection config={config} />;
  }
}
