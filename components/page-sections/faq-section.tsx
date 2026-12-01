import React from "react";
import { PageSectionConfig } from "@/types";
import { HelpCircle } from "lucide-react";

interface FaqSectionProps {
  config: PageSectionConfig;
}

export function FaqSection({ config }: FaqSectionProps) {
  const items = config.items || [
    {
      title: "How does your engineering engagement model work?",
      description:
        "We offer dedicated agile engineering teams, fixed-scope turnkey project delivery, and specialized architectural consulting based on your timeline and organizational objectives.",
    },
    {
      title: "What tech stacks do you specialize in?",
      description:
        "Our core proficiency includes Next.js, React, Node.js, TypeScript, PostgreSQL (Neon/Prisma), AWS/GCP cloud environments, Docker/Kubernetes, and Python/AI integration.",
    },
    {
      title: "Can we manage all website content without engineers?",
      description:
        "Yes! Our production build features a full-fledged dynamic Admin Dashboard and Page Builder where admins can edit, reorder, create, or delete pages and sections without touching code.",
    },
    {
      title: "How do you ensure security and enterprise compliance?",
      description:
        "We adhere to OWASP security principles, strict role-based access control (RBAC), end-to-end data encryption in transit and at rest, and automated dependency vulnerability checks.",
    },
  ];

  return (
    <section className="py-20 md:py-28 bg-slate-50 dark:bg-slate-950/40">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 max-w-4xl">
        <div className="text-center mb-16">
          {config.badge && (
            <span className="text-xs font-bold tracking-wider uppercase text-blue-600 dark:text-blue-400 bg-blue-50 dark:bg-blue-950/60 px-3 py-1 rounded-full border border-blue-200 dark:border-blue-900 mb-3 inline-block">
              {config.badge}
            </span>
          )}
          <h2 className="text-3xl sm:text-4xl font-bold text-slate-900 dark:text-white tracking-tight mb-4">
            {config.heading || "Frequently Asked Questions"}
          </h2>
          <p className="text-slate-600 dark:text-slate-400 text-base sm:text-lg">
            {config.description ||
              "Common answers regarding our delivery lifecycle, technology stack, and partnership models."}
          </p>
        </div>

        <div className="space-y-4">
          {items.map((faq, idx) => (
            <div
              key={idx}
              className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-xl p-6 shadow-sm hover:border-blue-500/30 transition"
            >
              <h3 className="text-base sm:text-lg font-bold text-slate-900 dark:text-white flex items-start gap-3">
                <HelpCircle className="w-5 h-5 text-blue-600 dark:text-blue-400 shrink-0 mt-0.5" />
                <span>{faq.title}</span>
              </h3>
              <p className="text-sm text-slate-600 dark:text-slate-400 mt-3 pl-8 leading-relaxed">
                {faq.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
