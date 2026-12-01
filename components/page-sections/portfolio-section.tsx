import React from "react";
import Link from "next/link";
import { PageSectionConfig } from "@/types";
import { ExternalLink, Folder } from "lucide-react";

interface PortfolioSectionProps {
  config: PageSectionConfig;
}

export function PortfolioSection({ config }: PortfolioSectionProps) {
  const items = config.items || [
    {
      title: "FinTech Cloud Banking Portal",
      category: "Fintech & Cloud",
      imageUrl: "https://images.unsplash.com/photo-1551288049-bebda4e38f71?auto=format&fit=crop&w=800&q=80",
      description: "Real-time institutional liquidity management dashboard with sub-second WebSocket telemetry.",
      link: "/portfolio/fintech-portal",
    },
    {
      title: "HealthTech Telemedicine Suite",
      category: "Healthcare",
      imageUrl: "https://images.unsplash.com/photo-1576091160399-112ba8d25d1d?auto=format&fit=crop&w=800&q=80",
      description: "HIPAA-compliant encrypted video consults, electronic health records, and prescription dispatch.",
      link: "/portfolio/healthtech-suite",
    },
    {
      title: "Global Supply Chain Logistics",
      category: "Logistics & IoT",
      imageUrl: "https://images.unsplash.com/photo-1586528116311-ad8dd3c8310d?auto=format&fit=crop&w=800&q=80",
      description: "Automated route optimization, fleet tracking, and real-time sensor analytics across 40 countries.",
      link: "/portfolio/supply-chain",
    },
  ];

  return (
    <section className="py-20 md:py-28 bg-white dark:bg-slate-900 border-b border-slate-100 dark:border-slate-800">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 max-w-7xl">
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-16">
          <div className="max-w-2xl">
            {config.badge && (
              <span className="text-xs font-bold tracking-wider uppercase text-blue-600 dark:text-blue-400 bg-blue-50 dark:bg-blue-950/60 px-3 py-1 rounded-full border border-blue-200 dark:border-blue-900 mb-3 inline-block">
                {config.badge}
              </span>
            )}
            <h2 className="text-3xl sm:text-4xl font-bold text-slate-900 dark:text-white tracking-tight">
              {config.heading || "Featured Client Case Studies"}
            </h2>
            <p className="text-slate-600 dark:text-slate-400 text-base sm:text-lg mt-3">
              {config.description ||
                "A showcase of real-world enterprise engineering triumphs, complex integrations, and transformative digital experiences."}
            </p>
          </div>
          <Link
            href="/portfolio"
            className="mt-6 md:mt-0 inline-flex items-center gap-2 px-5 py-2.5 rounded-lg text-sm font-semibold border border-slate-200 dark:border-slate-800 hover:bg-slate-100 dark:hover:bg-slate-800 transition"
          >
            View All Projects
            <ExternalLink className="w-4 h-4" />
          </Link>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {items.map((item, idx) => (
            <div
              key={idx}
              className="group rounded-2xl overflow-hidden border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-950 shadow-sm hover:shadow-xl transition-all duration-300 flex flex-col"
            >
              <div className="relative aspect-[16/10] overflow-hidden bg-slate-100 dark:bg-slate-800">
                <img
                  src={item.imageUrl}
                  alt={item.title}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                />
                {item.category && (
                  <span className="absolute top-4 left-4 bg-slate-900/80 backdrop-blur-md text-white text-xs font-semibold px-3 py-1 rounded-full">
                    {item.category}
                  </span>
                )}
              </div>

              <div className="p-6 flex flex-col flex-1 justify-between">
                <div>
                  <h3 className="text-xl font-bold text-slate-900 dark:text-white group-hover:text-blue-600 dark:group-hover:text-blue-400 transition-colors">
                    {item.title}
                  </h3>
                  <p className="text-sm text-slate-600 dark:text-slate-400 mt-2 leading-relaxed">
                    {item.description}
                  </p>
                </div>

                <Link
                  href={item.link || "/portfolio"}
                  className="mt-6 inline-flex items-center gap-2 text-sm font-semibold text-blue-600 dark:text-blue-400 group-hover:underline"
                >
                  View Case Study
                  <ExternalLink className="w-3.5 h-3.5" />
                </Link>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
