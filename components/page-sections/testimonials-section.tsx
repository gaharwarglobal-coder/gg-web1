import React from "react";
import { PageSectionConfig } from "@/types";
import { Star, Quote } from "lucide-react";

interface TestimonialsSectionProps {
  config: PageSectionConfig;
}

export function TestimonialsSection({ config }: TestimonialsSectionProps) {
  const items = config.items || [
    {
      title: "Sarah Jenkins",
      subtitle: "CTO, CloudScale Global",
      description:
        "The engineering excellence and architectural rigor displayed by this team cut our system response times by 68% while allowing us to deploy 10x faster.",
      value: "5",
      imageUrl: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&w=200&q=80",
    },
    {
      title: "David Chen",
      subtitle: "Head of Product, FinVerse",
      description:
        "Our digital transformation was delivered 3 weeks ahead of schedule and with zero security vulnerabilities. They are true partners, not just vendors.",
      value: "5",
      imageUrl: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=200&q=80",
    },
    {
      title: "Elena Rostova",
      subtitle: "VP of Engineering, Apex Health",
      description:
        "Their expertise in mission-critical compliance and Next.js full-stack development gave our enterprise platform the resilience and speed our patients depend on.",
      value: "5",
      imageUrl: "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&w=200&q=80",
    },
  ];

  return (
    <section className="py-20 md:py-28 bg-slate-900 text-white relative overflow-hidden">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 max-w-7xl relative">
        <div className="text-center max-w-3xl mx-auto mb-16">
          {config.badge && (
            <span className="text-xs font-bold tracking-wider uppercase text-blue-400 bg-blue-500/10 px-3 py-1 rounded-full border border-blue-500/20 mb-3 inline-block">
              {config.badge}
            </span>
          )}
          <h2 className="text-3xl sm:text-4xl font-bold tracking-tight mb-4">
            {config.heading || "Trusted by Visionary Industry Leaders"}
          </h2>
          <p className="text-slate-400 text-base sm:text-lg">
            {config.description ||
              "Hear directly from the technology leaders and founders who partner with us to engineer high-impact solutions."}
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {items.map((t, idx) => (
            <div
              key={idx}
              className="bg-slate-800/80 backdrop-blur-sm border border-slate-700/60 rounded-2xl p-8 flex flex-col justify-between hover:border-blue-500/50 transition-colors"
            >
              <div>
                <div className="flex items-center gap-1 text-amber-400 mb-6">
                  {[...Array(5)].map((_, i) => (
                    <Star key={i} className="w-4 h-4 fill-amber-400" />
                  ))}
                </div>
                <p className="text-slate-300 leading-relaxed text-sm mb-8 italic">
                  "{t.description}"
                </p>
              </div>

              <div className="flex items-center gap-4 pt-4 border-t border-slate-700/50">
                {t.imageUrl && (
                  <img
                    src={t.imageUrl}
                    alt={t.title}
                    className="w-12 h-12 rounded-full object-cover border border-slate-600"
                  />
                )}
                <div>
                  <h4 className="font-semibold text-white text-sm">{t.title}</h4>
                  <p className="text-xs text-slate-400">{t.subtitle}</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
