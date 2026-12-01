import React from "react";
import { PageSectionConfig } from "@/types";
import { Check, ArrowRight } from "lucide-react";
import Link from "next/link";

interface PricingSectionProps {
  config: PageSectionConfig;
}

export function PricingSection({ config }: PricingSectionProps) {
  const items = config.items || [
    {
      title: "Starter Sprint",
      value: "$4,500",
      subtitle: "Per Sprint",
      description: "Ideal for early-stage MVPs, architectural reviews, or targeted feature launches.",
      category: "2 Weeks Duration",
      link: "/contact",
    },
    {
      title: "Growth Engine",
      value: "$12,500",
      subtitle: "Per Month",
      description: "Dedicated pod of senior developers, designer, and QA engineer driving continuous innovation.",
      category: "Most Popular",
      link: "/contact",
    },
    {
      title: "Enterprise Scale",
      value: "Custom",
      subtitle: "Annual Contract",
      description: "Full enterprise architecture, multi-region high availability, SOC2 compliance, and 24/7 SLA.",
      category: "Tailored Strategy",
      link: "/contact",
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
            {config.heading || "Predictable, Value-Driven Investment Plans"}
          </h2>
          <p className="text-slate-600 dark:text-slate-400 text-base sm:text-lg">
            {config.description ||
              "Transparent models tailored to your stage—from nimble venture validation to planetary enterprise scaling."}
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 items-stretch">
          {items.map((plan, idx) => {
            const isFeatured = idx === 1;
            return (
              <div
                key={idx}
                className={`relative rounded-2xl p-8 flex flex-col justify-between transition-all duration-300 ${
                  isFeatured
                    ? "bg-slate-900 text-white shadow-2xl ring-2 ring-blue-500 scale-105 z-10"
                    : "bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 hover:shadow-lg"
                }`}
              >
                {isFeatured && (
                  <span className="absolute -top-3.5 left-1/2 -translate-x-1/2 bg-blue-600 text-white text-xs font-bold tracking-wider uppercase px-4 py-1 rounded-full shadow-md">
                    Recommended
                  </span>
                )}
                <div>
                  <div className="flex justify-between items-start mb-4">
                    <div>
                      <h3
                        className={`text-xl font-bold ${
                          isFeatured ? "text-white" : "text-slate-900 dark:text-white"
                        }`}
                      >
                        {plan.title}
                      </h3>
                      <p
                        className={`text-xs mt-1 ${
                          isFeatured ? "text-slate-400" : "text-slate-500 dark:text-slate-400"
                        }`}
                      >
                        {plan.category}
                      </p>
                    </div>
                  </div>

                  <div className="my-6">
                    <span className="text-4xl font-extrabold tracking-tight">
                      {plan.value}
                    </span>
                    <span
                      className={`text-sm ml-2 ${
                        isFeatured ? "text-slate-400" : "text-slate-500 dark:text-slate-400"
                      }`}
                    >
                      {plan.subtitle}
                    </span>
                  </div>

                  <p
                    className={`text-sm leading-relaxed mb-6 ${
                      isFeatured ? "text-slate-300" : "text-slate-600 dark:text-slate-400"
                    }`}
                  >
                    {plan.description}
                  </p>
                </div>

                <Link
                  href={plan.link || "/contact"}
                  className={`w-full text-center py-3 px-4 rounded-lg text-sm font-semibold transition ${
                    isFeatured
                      ? "bg-blue-600 hover:bg-blue-500 text-white shadow"
                      : "bg-slate-900 hover:bg-slate-800 dark:bg-white dark:text-slate-900 dark:hover:bg-slate-100 text-white"
                  }`}
                >
                  Get Started
                </Link>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
