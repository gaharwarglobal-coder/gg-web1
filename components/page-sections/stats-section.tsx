import React from "react";
import { PageSectionConfig } from "@/types";
import { TrendingUp, Users, Award, Globe2 } from "lucide-react";

interface StatsSectionProps {
  config: PageSectionConfig;
}

const statIcons: Record<string, React.ReactNode> = {
  TrendingUp: <TrendingUp className="w-6 h-6" />,
  Users: <Users className="w-6 h-6" />,
  Award: <Award className="w-6 h-6" />,
  Globe2: <Globe2 className="w-6 h-6" />,
};

export function StatsSection({ config }: StatsSectionProps) {
  const items = config.items || [
    { title: "Enterprise Clients", value: "150+", subtitle: "Across 24 countries", icon: "Users" },
    { title: "Successful Deployments", value: "480+", subtitle: "With 99.99% uptime", icon: "TrendingUp" },
    { title: "Engineering Awards", value: "32", subtitle: "Global recognitions", icon: "Award" },
    { title: "Data Processed Daily", value: "25TB+", subtitle: "Ultra low latency", icon: "Globe2" },
  ];

  return (
    <section className="py-16 bg-slate-900 border-y border-slate-800 text-white">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 max-w-7xl">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8 lg:gap-12 text-center">
          {items.map((stat, idx) => (
            <div key={idx} className="flex flex-col items-center">
              <div className="text-4xl lg:text-5xl font-black text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-indigo-300 mb-2">
                {stat.value}
              </div>
              <div className="text-sm font-bold text-white uppercase tracking-wider mb-1">
                {stat.title}
              </div>
              {stat.subtitle && (
                <div className="text-xs text-slate-400">{stat.subtitle}</div>
              )}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
