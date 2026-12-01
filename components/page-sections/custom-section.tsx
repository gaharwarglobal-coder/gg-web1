import React from "react";
import { PageSectionConfig } from "@/types";

interface CustomSectionProps {
  config: PageSectionConfig;
}

export function CustomSection({ config }: CustomSectionProps) {
  if (config.customHtml) {
    return (
      <section className="py-16">
        <div className="container mx-auto px-4 max-w-7xl">
          <div dangerouslySetInnerHTML={{ __html: config.customHtml }} />
        </div>
      </section>
    );
  }

  return (
    <section className="py-16 bg-white dark:bg-slate-900">
      <div className="container mx-auto px-4 max-w-4xl text-center">
        {config.heading && (
          <h2 className="text-3xl font-bold text-slate-900 dark:text-white mb-4">
            {config.heading}
          </h2>
        )}
        {config.description && (
          <p className="text-slate-600 dark:text-slate-300 text-lg leading-relaxed">
            {config.description}
          </p>
        )}
      </div>
    </section>
  );
}
