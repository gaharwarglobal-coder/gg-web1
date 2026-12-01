import React from 'react';
import prisma from '@/lib/prisma';
import { ContactForm } from '@/components/website/contact-form';
import { Mail, Phone, MapPin, ShieldCheck } from 'lucide-react';

export const revalidate = 0;

export default async function ContactPage() {
  const settings = await prisma.siteSettings.findUnique({
    where: { id: 'default' },
  });

  return (
    <div className="py-16 sm:py-24">
      <div className="container mx-auto px-4 max-w-7xl">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <span className="text-xs font-bold tracking-widest uppercase text-teal-400 bg-teal-950/60 border border-teal-800 px-3 py-1 rounded-full mb-4 inline-block">
            TECHNICAL AUDIT DESK
          </span>
          <h1 className="text-3xl sm:text-5xl font-extrabold tracking-tight text-white mb-4">
            Initiate an Inspection or Audit Inquiry
          </h1>
          <p className="text-slate-400 text-base sm:text-lg">
            Connect directly with our regional audit coordinators and Level III engineers to receive an itemized proposal.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-start">
          {/* Left Form */}
          <div className="bg-[#0b1d2d] border border-white/10 rounded-2xl p-6 sm:p-8 shadow-xl">
            <h2 className="text-xl font-bold text-white mb-6">
              Request an Official Quotation
            </h2>
            <ContactForm />
          </div>

          {/* Right Corporate Info */}
          <div className="space-y-6">
            <div className="bg-[#0b1d2d] border border-white/10 rounded-2xl p-8 space-y-6 shadow-xl">
              <h3 className="text-xl font-bold text-white">
                Global Audit Directorate
              </h3>

              <div className="space-y-4 text-sm text-slate-300">
                <div className="flex items-start gap-3">
                  <Phone size={18} className="text-teal-400 shrink-0 mt-0.5" />
                  <div>
                    <strong className="block text-white">Direct Technical Desk:</strong>
                    <span>{settings?.phone || '+91 (0) 800-GAHARWAR'}</span>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <Mail size={18} className="text-teal-400 shrink-0 mt-0.5" />
                  <div>
                    <strong className="block text-white">Auditing Coordinator:</strong>
                    <span>{settings?.email || 'info@gaharwarglobal.com'}</span>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <MapPin size={18} className="text-teal-400 shrink-0 mt-0.5" />
                  <div>
                    <strong className="block text-white">Corporate Locations:</strong>
                    <span>{settings?.address}</span>
                  </div>
                </div>
              </div>

              <div className="pt-4 border-t border-white/10 flex flex-wrap gap-2">
                <span className="text-xs px-2.5 py-1 rounded bg-teal-950/80 text-teal-400 border border-teal-800 font-semibold">
                  ✓ IAF Standards Aligned
                </span>
                <span className="text-xs px-2.5 py-1 rounded bg-blue-950/80 text-blue-400 border border-blue-800 font-semibold">
                  ✓ ISO/IEC 17021 Body
                </span>
              </div>
            </div>

            <div className="rounded-2xl overflow-hidden border border-white/10 aspect-video shadow-xl">
              <img
                src="https://images.unsplash.com/photo-1497366216548-37526070297c?auto=format&fit=crop&w=1000&q=80"
                alt="Corporate Operations"
                className="w-full h-full object-cover"
              />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
