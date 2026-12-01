import React from "react";
import Link from "next/link";
import { PageSectionConfig } from "@/types";
import { ArrowRight, Play, CheckCircle } from "lucide-react";

interface HeroSectionProps {
  config: PageSectionConfig;
}

export function HeroSection({ config }: HeroSectionProps) {
  const alignClass =
    config.align === "center"
      ? "text-center items-center mx-auto"
      : config.align === "right"
      ? "text-right items-end ml-auto"
      : "text-left items-start";

  const bgStyle = config.backgroundImageUrl
    ? { backgroundImage: `linear-gradient(rgba(15, 23, 42, 0.85), rgba(15, 23, 42, 0.9)), url(${config.backgroundImageUrl})` }
    : undefined;

  return (
    <section
      className="relative overflow-hidden py-24 md:py-32 bg-slate-900 text-white bg-cover bg-center"
      style={bgStyle}
    >
      <div className="absolute inset-0 bg-grid-white/[0.05] bg-[size:30px_30px] pointer-events-none" />
      <div className="container relative mx-auto px-4 sm:px-6 lg:px-8 max-w-7xl">
        <div className={`flex flex-col max-w-3xl ${alignClass}`}>
          {config.badge && (
            <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full text-xs font-semibold uppercase tracking-wider bg-blue-500/10 text-blue-400 border border-blue-500/20 mb-6">
              <span className="w-2 h-2 rounded-full bg-blue-500 animate-pulse" />
              {config.badge}
            </div>
          )}

          <h1 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold tracking-tight leading-tight text-white mb-6">
            {config.heading || "Accelerate Your Digital Evolution"}
          </h1>

          {config.subheading && (
            <h2 className="text-xl sm:text-2xl font-medium text-slate-300 mb-4">
              {config.subheading}
            </h2>
          )}

          {config.description && (
            <p className="text-base sm:text-lg text-slate-300 leading-relaxed mb-8 max-w-2xl">
              {config.description}
            </p>
          )}

          {config.buttons && config.buttons.length > 0 && (
            <div className="flex flex-wrap items-center gap-4">
              {config.buttons.map((btn, idx) => {
                const isPrimary = btn.variant === "primary" || !btn.variant;
                return (
                  <Link
                    key={idx}
                    href={btn.href}
                    target={btn.openNewTab ? "_blank" : undefined}
                    className={`inline-flex items-center gap-2 px-6 py-3.5 rounded-lg text-sm font-semibold transition-all shadow-md ${
                      isPrimary
                        ? "bg-blue-600 hover:bg-blue-500 text-white shadow-blue-500/25"
                        : "bg-slate-800 hover:bg-slate-700 text-slate-100 border border-slate-700"
                    }`}
                  >
                    {btn.label}
                    {isPrimary && <ArrowRight className="w-4 h-4" />}
                  </Link>
                );
              })}
            </div>
          )}

          {config.items && config.items.length > 0 && (
            <div className="grid grid-cols-2 sm:grid-cols-3 gap-6 pt-12 border-t border-slate-800/80 mt-12 w-full">
              {config.items.map((item, idx) => (
                <div key={idx} className="flex flex-col">
                  <span className="text-2xl sm:text-3xl font-extrabold text-blue-400">
                    {item.value || item.title}
                  </span>
                  <span className="text-xs sm:text-sm text-slate-400 mt-1">
                    {item.subtitle || item.description}
                  </span>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
