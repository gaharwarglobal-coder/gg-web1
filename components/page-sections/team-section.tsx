import React from "react";
import { PageSectionConfig } from "@/types";
import { Linkedin, Twitter, Mail } from "lucide-react";

interface TeamSectionProps {
  config: PageSectionConfig;
}

export function TeamSection({ config }: TeamSectionProps) {
  const items = config.items || [
    {
      title: "Alexander Vance",
      subtitle: "Chief Executive Officer & Founder",
      description: "Former Principal Architect at Tier-1 tech firms with 18+ years leading enterprise systems.",
      imageUrl: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=400&q=80",
    },
    {
      title: "Dr. Marcus Bell",
      subtitle: "Chief Technology Officer",
      description: "PhD in Distributed Computing from MIT. Specializes in cloud infrastructure and low-latency databases.",
      imageUrl: "https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?auto=format&fit=crop&w=400&q=80",
    },
    {
      title: "Sophia Martinez",
      subtitle: "Head of Product Design",
      description: "Award-winning UI/UX director focused on human-centric SaaS products and design systems.",
      imageUrl: "https://images.unsplash.com/photo-1580489944761-15a19d654956?auto=format&fit=crop&w=400&q=80",
    },
    {
      title: "Kenji Sato",
      subtitle: "VP of Engineering",
      description: "Leads our global engineering squad in building bulletproof full-stack web and mobile architectures.",
      imageUrl: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=400&q=80",
    },
  ];

  return (
    <section className="py-20 md:py-28 bg-white dark:bg-slate-900 border-b border-slate-100 dark:border-slate-800">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 max-w-7xl">
        <div className="text-center max-w-3xl mx-auto mb-16">
          {config.badge && (
            <span className="text-xs font-bold tracking-wider uppercase text-blue-600 dark:text-blue-400 bg-blue-50 dark:bg-blue-950/60 px-3 py-1 rounded-full border border-blue-200 dark:border-blue-900 mb-3 inline-block">
              {config.badge}
            </span>
          )}
          <h2 className="text-3xl sm:text-4xl font-bold text-slate-900 dark:text-white tracking-tight mb-4">
            {config.heading || "Led by World-Class Technology Innovators"}
          </h2>
          <p className="text-slate-600 dark:text-slate-400 text-base sm:text-lg">
            {config.description ||
              "Our multidisciplinary leadership team brings deep domain experience across cloud platforms, AI, enterprise security, and product engineering."}
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
          {items.map((member, idx) => (
            <div
              key={idx}
              className="group bg-slate-50 dark:bg-slate-950 rounded-2xl overflow-hidden border border-slate-200/80 dark:border-slate-800 hover:shadow-lg transition-all"
            >
              <div className="relative aspect-square overflow-hidden bg-slate-200 dark:bg-slate-800">
                <img
                  src={member.imageUrl}
                  alt={member.title}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                />
              </div>
              <div className="p-6">
                <h3 className="font-bold text-slate-900 dark:text-white text-lg">
                  {member.title}
                </h3>
                <p className="text-xs font-semibold text-blue-600 dark:text-blue-400 uppercase tracking-wider mb-2">
                  {member.subtitle}
                </p>
                <p className="text-xs text-slate-600 dark:text-slate-400 leading-relaxed mb-4">
                  {member.description}
                </p>
                <div className="flex items-center gap-3 text-slate-400">
                  <a href="#" className="hover:text-blue-600 transition">
                    <Linkedin className="w-4 h-4" />
                  </a>
                  <a href="#" className="hover:text-blue-600 transition">
                    <Twitter className="w-4 h-4" />
                  </a>
                  <a href="#" className="hover:text-blue-600 transition">
                    <Mail className="w-4 h-4" />
                  </a>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
