import React from "react";
import Link from "next/link";
import { PageSectionConfig } from "@/types";
import { ArrowRight, CheckCircle2 } from "lucide-react";

interface AboutSectionProps {
  config: PageSectionConfig;
}

export function AboutSection({ config }: AboutSectionProps) {
  const imageUrl =
    config.images?.[0]?.url ||
    "https://images.unsplash.com/photo-1522071820081-009f0129c71c?auto=format&fit=crop&w=1200&q=80";

  return (
    <section className="py-20 md:py-28 bg-white dark:bg-slate-900 border-b border-slate-100 dark:border-slate-800">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 max-w-7xl">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16 items-center">
          {/* Left Text */}
          <div>
            {config.badge && (
              <span className="text-xs font-bold tracking-wider uppercase text-blue-600 dark:text-blue-400 bg-blue-50 dark:bg-blue-950/60 px-3 py-1 rounded-full border border-blue-200 dark:border-blue-900 mb-4 inline-block">
                {config.badge}
              </span>
            )}
            <h2 className="text-3xl sm:text-4xl font-bold text-slate-900 dark:text-white tracking-tight mb-6">
              {config.heading || "Engineering High-Performance Business Solutions"}
            </h2>
            {config.subheading && (
              <p className="text-lg font-medium text-blue-600 dark:text-blue-400 mb-4">
                {config.subheading}
              </p>
            )}
            <p className="text-slate-600 dark:text-slate-300 leading-relaxed mb-6">
              {config.description ||
                "We are a forward-thinking technology company dedicated to building transformative digital products, resilient enterprise platforms, and scalable cloud solutions for high-growth enterprises worldwide."}
            </p>

            {config.items && config.items.length > 0 && (
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 mb-8">
                {config.items.map((item, idx) => (
                  <div key={idx} className="flex items-start gap-2.5">
                    <CheckCircle2 className="w-5 h-5 text-blue-600 dark:text-blue-400 shrink-0 mt-0.5" />
                    <div>
                      <p className="text-sm font-semibold text-slate-900 dark:text-white">
                        {item.title}
                      </p>
                      {item.description && (
                        <p className="text-xs text-slate-500 dark:text-slate-400">
                          {item.description}
                        </p>
                      )}
                    </div>
                  </div>
                ))}
              </div>
            )}

            {config.buttons && config.buttons.length > 0 && (
              <div className="flex gap-4">
                {config.buttons.map((btn, idx) => (
                  <Link
                    key={idx}
                    href={btn.href}
                    className="inline-flex items-center gap-2 px-5 py-3 rounded-lg text-sm font-semibold bg-slate-900 dark:bg-white text-white dark:text-slate-900 hover:bg-slate-800 dark:hover:bg-slate-100 transition shadow"
                  >
                    {btn.label}
                    <ArrowRight className="w-4 h-4" />
                  </Link>
                ))}
              </div>
            )}
          </div>

          {/* Right Image */}
          <div className="relative">
            <div className="relative rounded-2xl overflow-hidden shadow-2xl border border-slate-200 dark:border-slate-800">
              <img
                src={imageUrl}
                alt={config.images?.[0]?.alt || "About company"}
                className="w-full h-[400px] sm:h-[480px] object-cover hover:scale-105 transition-transform duration-500"
              />
            </div>
            {/* Experience badge */}
            <div className="absolute -bottom-6 -left-6 bg-blue-600 text-white p-6 rounded-2xl shadow-xl hidden sm:block border-4 border-white dark:border-slate-900">
              <div className="text-3xl font-extrabold">12+</div>
              <div className="text-xs uppercase tracking-wider text-blue-100 font-medium">
                Years of Excellence
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
