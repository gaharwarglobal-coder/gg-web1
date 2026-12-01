import React from 'react';
import prisma from '@/lib/prisma';
import { notFound } from 'next/navigation';
import Link from 'next/link';
import { ArrowLeft, CheckCircle, ArrowRight } from 'lucide-react';

interface ServiceDetailProps {
  params: {
    slug: string;
  };
}

export const revalidate = 0;

export default async function ServiceDetailPage({ params }: ServiceDetailProps) {
  const service = await prisma.service.findUnique({
    where: { slug: params.slug },
  });

  if (!service) {
    notFound();
  }

  return (
    <div className="py-16 sm:py-24">
      <div className="container mx-auto px-4 max-w-5xl">
        <Link
          href="/services"
          className="inline-flex items-center gap-2 text-sm text-slate-400 hover:text-white transition mb-8"
        >
          <ArrowLeft size={16} /> Back to All Services
        </Link>

        {service.imageUrl && (
          <div className="relative aspect-[21/9] rounded-2xl overflow-hidden mb-10 border border-white/10 shadow-2xl">
            <img
              src={service.imageUrl}
              alt={service.title}
              className="w-full h-full object-cover"
            />
          </div>
        )}

        <h1 className="text-3xl sm:text-5xl font-extrabold text-white mb-6">
          {service.title}
        </h1>

        <p className="text-lg text-slate-300 leading-relaxed mb-10">
          {service.description}
        </p>

        {Array.isArray(service.features) && (
          <div className="bg-[#0b1d2d] border border-white/10 rounded-2xl p-8 mb-12">
            <h2 className="text-lg font-bold text-white mb-4">
              Audit & Assessment Scope:
            </h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {(service.features as any[]).map((feat: any, idx: number) => (
                <div key={idx} className="flex items-center gap-3 text-sm text-slate-300">
                  <CheckCircle size={18} className="text-teal-400 shrink-0" />
                  <span>{String(feat)}</span>
                </div>
              ))}
            </div>
          </div>
        )}

        <div className="bg-gradient-to-r from-teal-900/40 via-blue-900/40 to-slate-900 p-8 rounded-2xl border border-teal-500/30 flex flex-col sm:flex-row items-center justify-between gap-6">
          <div>
            <h3 className="text-xl font-bold text-white">
              Ready to initiate certification or inspection?
            </h3>
            <p className="text-sm text-slate-300 mt-1">
              Connect with our lead auditors for an itemized scope quotation.
            </p>
          </div>
          <Link
            href="/contact"
            className="px-6 py-3 rounded-lg bg-emerald-600 hover:bg-emerald-500 text-white font-bold text-sm shadow transition shrink-0"
          >
            Request Quotation
          </Link>
        </div>
      </div>
    </div>
  );
}
