import React from 'react';
import prisma from '@/lib/prisma';
import Link from 'next/link';
import { ShieldCheck, ArrowRight, Award, CheckCircle2 } from 'lucide-react';

export const revalidate = 0;

export default async function ServicesPage() {
  const services = await prisma.service.findMany({
    where: { isPublished: true },
    orderBy: { order: 'asc' },
  });

  return (
    <div className="py-16 sm:py-24">
      {/* Header */}
      <div className="container mx-auto px-4 max-w-7xl mb-16 text-center">
        <span className="text-xs font-bold tracking-widest uppercase text-teal-400 bg-teal-950/60 border border-teal-800 px-3 py-1 rounded-full mb-4 inline-block">
          SPECIALIZED CAPABILITIES
        </span>
        <h1 className="text-3xl sm:text-5xl font-extrabold tracking-tight text-white mb-4">
          Accredited Services & Standards
        </h1>
        <p className="text-slate-400 max-w-2xl mx-auto text-base sm:text-lg">
          Impartial third-party assessment conforming to international IAF MLA benchmarks, industrial NDT inspections, and executive lead auditor qualifications.
        </p>
      </div>

      {/* Services Grid */}
      <div className="container mx-auto px-4 max-w-7xl">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {services.map((service) => (
            <div
              key={service.id}
              className="group bg-[#0b1d2d] border border-white/10 rounded-2xl overflow-hidden shadow-lg hover:border-teal-500/50 transition-all flex flex-col justify-between"
            >
              {service.imageUrl && (
                <div className="relative aspect-video overflow-hidden">
                  <img
                    src={service.imageUrl}
                    alt={service.title}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#0b1d2d] via-transparent to-transparent" />
                </div>
              )}

              <div className="p-6 flex-1 flex flex-col justify-between">
                <div>
                  <h2 className="text-xl font-bold text-white mb-3">
                    {service.title}
                  </h2>
                  <p className="text-sm text-slate-300 leading-relaxed mb-6">
                    {service.description}
                  </p>

                  {Array.isArray(service.features) && (
                    <div className="space-y-2 mb-6">
                      {(service.features as any[]).map((feat: any, idx: number) => (
                        <div key={idx} className="flex items-center gap-2 text-xs text-slate-400">
                          <CheckCircle2 size={14} className="text-teal-400 shrink-0" />
                          <span>{String(feat)}</span>
                        </div>
                      ))}
                    </div>
                  )}
                </div>

                <Link
                  href={`/services/${service.slug}`}
                  className="inline-flex items-center gap-2 text-sm font-bold text-teal-400 group-hover:text-teal-300 transition"
                >
                  Explore Service Scope <ArrowRight size={16} />
                </Link>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
