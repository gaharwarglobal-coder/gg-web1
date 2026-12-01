import React from "react";
import Link from "next/link";
import { PageSectionConfig } from "@/types";
import {
  Code,
  Cloud,
  Cpu,
  Layers,
  ShieldCheck,
  Zap,
  ArrowRight,
  Database,
  Smartphone,
  Globe,
} from "lucide-react";

interface ServicesSectionProps {
  config: PageSectionConfig;
}

const iconMap: Record<string, React.ReactNode> = {
  Code: <Code className="w-6 h-6" />,
  Cloud: <Cloud className="w-6 h-6" />,
  Cpu: <Cpu className="w-6 h-6" />,
  Layers: <Layers className="w-6 h-6" />,
  ShieldCheck: <ShieldCheck className="w-6 h-6" />,
  Zap: <Zap className="w-6 h-6" />,
  Database: <Database className="w-6 h-6" />,
  Smartphone: <Smartphone className="w-6 h-6" />,
  Globe: <Globe className="w-6 h-6" />,
};

export function ServicesSection({ config }: ServicesSectionProps) {
  const items = config.items || [
    {
      title: "Custom Web Application Development",
      description: "Modern, scalable, and responsive web platforms built with React, Next.js, and TypeScript.",
      icon: "Code",
      link: "/services/web-development",
    },
    {
      title: "Cloud Architecture & DevOps",
      description: "Automated CI/CD pipelines, container orchestration, and serverless cloud solutions on AWS & GCP.",
      icon: "Cloud",
      link: "/services/cloud-devops",
    },
    {
      title: "Enterprise Mobile Applications",
      description: "Cross-platform iOS and Android apps with native performance, offline capabilities, and sleek UI.",
      icon: "Smartphone",
      link: "/services/mobile-apps",
    },
    {
      title: "API & Microservices Architecture",
      description: "Resilient high-throughput REST and GraphQL APIs with rock-solid security and observability.",
      icon: "Database",
      link: "/services/api-development",
    },
    {
      title: "Cybersecurity & Compliance",
      description: "Proactive penetration testing, automated vulnerability scanning, and SOC2/HIPAA compliance readiness.",
      icon: "ShieldCheck",
      link: "/services/security",
    },
    {
      title: "AI Integration & Machine Learning",
      description: "Intelligent automation, LLM workflows, conversational bots, and predictive data engineering.",
      icon: "Cpu",
      link: "/services/ai-solutions",
    },
  ];

  return (
    <section className="py-20 md:py-28 bg-slate-50 dark:bg-slate-950/50">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 max-w-7xl">
        <div className="text-center max-w-3xl mx-auto mb-16">
          {config.badge && (
            <span className="text-xs font-bold tracking-wider uppercase text-blue-600 dark:text-blue-400 bg-blue-50 dark:bg-blue-950/60 px-3 py-1 rounded-full border border-blue-200 dark:border-blue-900 mb-3 inline-block">
              {config.badge}
            </span>
          )}
          <h2 className="text-3xl sm:text-4xl font-bold text-slate-900 dark:text-white tracking-tight mb-4">
            {config.heading || "Comprehensive Engineering & Digital Services"}
          </h2>
          <p className="text-slate-600 dark:text-slate-400 text-base sm:text-lg">
            {config.description ||
              "From strategic roadmap to enterprise deployment, we engineer digital products that give your business an undeniable competitive edge."}
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {items.map((service, idx) => {
            const iconElement = (service.icon && iconMap[service.icon]) || <Zap className="w-6 h-6" />;
            return (
              <div
                key={idx}
                className="group relative bg-white dark:bg-slate-900 rounded-2xl p-8 border border-slate-200/80 dark:border-slate-800 shadow-sm hover:shadow-xl transition-all duration-300 hover:-translate-y-1.5 flex flex-col justify-between"
              >
                <div>
                  <div className="w-12 h-12 rounded-xl bg-blue-50 dark:bg-blue-950/80 text-blue-600 dark:text-blue-400 flex items-center justify-center mb-6 group-hover:bg-blue-600 group-hover:text-white transition-colors duration-300">
                    {iconElement}
                  </div>
                  <h3 className="text-xl font-bold text-slate-900 dark:text-white mb-3">
                    {service.title}
                  </h3>
                  <p className="text-sm text-slate-600 dark:text-slate-400 leading-relaxed mb-6">
                    {service.description}
                  </p>
                </div>

                <Link
                  href={service.link || "/services"}
                  className="inline-flex items-center gap-2 text-sm font-semibold text-blue-600 dark:text-blue-400 group-hover:text-blue-700 dark:group-hover:text-blue-300 mt-auto"
                >
                  Learn more
                  <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
                </Link>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
