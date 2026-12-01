import React from 'react';
import prisma from '@/lib/prisma';
import Link from 'next/link';
import { Linkedin, Twitter, Mail } from 'lucide-react';

export const revalidate = 0;

export default async function AboutPage() {
  const team = await prisma.teamMember.findMany({
    orderBy: { order: 'asc' },
  });

  return (
    <div className="py-16 sm:py-24">
      <div className="container mx-auto px-4 max-w-7xl">
        {/* Editorial About Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <span className="text-xs font-bold tracking-widest uppercase text-teal-400 bg-teal-950/60 border border-teal-800 px-3 py-1 rounded-full mb-4 inline-block">
            ABOUT GAHARWAR GLOBAL
          </span>
          <h1 className="text-3xl sm:text-5xl font-extrabold tracking-tight text-white mb-6">
            Standards, Certification & Technical Assurance
          </h1>
          <p className="text-slate-300 text-base sm:text-lg leading-relaxed">
            Gaharwar Global operates at the intersection of international regulatory compliance and industrial operational distinction. Our accredited auditors and Level III inspection engineers assess complex assets, supply chains, and management systems across energy, manufacturing, infrastructure, and technology.
          </p>
        </div>

        {/* Pillars / Values */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 my-16">
          <div className="bg-[#0b1d2d] border border-white/10 rounded-2xl p-8">
            <span className="text-xs font-bold text-teal-400 uppercase tracking-widest">
              PILLAR 01
            </span>
            <h3 className="text-xl font-bold text-white my-3">100% Impartiality</h3>
            <p className="text-sm text-slate-300 leading-relaxed">
              Governed by strict ISO/IEC 17021-1 codes of conduct, ensuring zero conflict of interest and unimpeachable validity worldwide.
            </p>
          </div>

          <div className="bg-[#0b1d2d] border border-white/10 rounded-2xl p-8">
            <span className="text-xs font-bold text-teal-400 uppercase tracking-widest">
              PILLAR 02
            </span>
            <h3 className="text-xl font-bold text-white my-3">Global Recognition</h3>
            <p className="text-sm text-slate-300 leading-relaxed">
              International trade recognition adhering to IAF Multilateral Recognition Arrangements (MLA) for effortless cross-border exports.
            </p>
          </div>

          <div className="bg-[#0b1d2d] border border-white/10 rounded-2xl p-8">
            <span className="text-xs font-bold text-teal-400 uppercase tracking-widest">
              PILLAR 03
            </span>
            <h3 className="text-xl font-bold text-white my-3">Technical Precision</h3>
            <p className="text-sm text-slate-300 leading-relaxed">
              Staffed by senior IRCA certified lead auditors, Level III NDT specialists, and PhD engineering consultants.
            </p>
          </div>
        </div>

        {/* Leadership Team Section */}
        <div id="team" className="pt-16 border-t border-white/10">
          <div className="text-center max-w-2xl mx-auto mb-12">
            <h2 className="text-3xl font-extrabold text-white">
              Executive Leadership & Audit Council
            </h2>
            <p className="text-slate-400 text-sm mt-2">
              Distinguished technical directors guiding international conformity and technical excellence.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
            {team.map((member) => (
              <div
                key={member.id}
                className="bg-[#0b1d2d] border border-white/10 rounded-2xl overflow-hidden shadow-lg hover:border-teal-500/50 transition-all flex flex-col"
              >
                {member.avatarUrl && (
                  <div className="relative aspect-square overflow-hidden bg-slate-900">
                    <img
                      src={member.avatarUrl}
                      alt={member.name}
                      className="w-full h-full object-cover"
                    />
                  </div>
                )}
                <div className="p-6 flex-1 flex flex-col justify-between">
                  <div>
                    <h3 className="font-bold text-white text-lg">{member.name}</h3>
                    <p className="text-xs font-semibold text-teal-400 mt-1 mb-3">
                      {member.role}
                    </p>
                    <p className="text-xs text-slate-300 leading-relaxed">
                      {member.bio}
                    </p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
