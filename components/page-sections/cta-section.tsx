import React from "react";
import Link from "next/link";
import { PageSectionConfig } from "@/types";
import { ArrowRight } from "lucide-react";

interface CtaSectionProps {
  config: PageSectionConfig;
}

export function CtaSection({ config }: CtaSectionProps) {
  return (
    <section className="py-20 md:py-24 bg-gradient-to-r from-blue-700 via-blue-600 to-indigo-700 text-white relative overflow-hidden">
      <div className="absolute inset-0 bg-grid-white/[0.1] bg-[size:24px_24px] pointer-events-none" />
      <div className="container relative mx-auto px-4 sm:px-6 lg:px-8 max-w-5xl text-center">
        {config.badge && (
          <span className="text-xs font-bold tracking-wider uppercase bg-white/20 px-3 py-1 rounded-full text-white mb-4 inline-block backdrop-blur-sm">
            {config.badge}
          </span>
        )}
        <h2 className="text-3xl sm:text-4xl md:text-5xl font-extrabold tracking-tight mb-6">
          {config.heading || "Ready to Accelerate Your Digital Transformation?"}
        </h2>
        <p className="text-lg text-blue-100 max-w-2xl mx-auto mb-10 leading-relaxed">
          {config.description ||
            "Partner with our senior software architects and engineers to build mission-critical digital products that scale effortlessly."}
        </p>

        <div className="flex flex-wrap justify-center gap-4">
          <Link
            href={config.buttons?.[0]?.href || "/contact"}
            className="inline-flex items-center gap-2 px-8 py-3.5 rounded-lg text-base font-semibold bg-white text-blue-700 hover:bg-blue-50 transition shadow-lg hover:shadow-xl"
          >
            {config.buttons?.[0]?.label || "Schedule a Strategy Call"}
            <ArrowRight className="w-4 h-4" />
          </Link>
          <Link
            href={config.buttons?.[1]?.href || "/services"}
            className="inline-flex items-center gap-2 px-8 py-3.5 rounded-lg text-base font-semibold bg-blue-800/60 hover:bg-blue-800/80 text-white border border-white/20 transition backdrop-blur-sm"
          >
            {config.buttons?.[1]?.label || "Explore Our Services"}
          </Link>
        </div>
      </div>
    </section>
  );
}
