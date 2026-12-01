import React from 'react';
import prisma from '@/lib/prisma';
import Link from 'next/link';
import {
  Layers,
  Briefcase,
  BookOpen,
  MessageSquare,
  TrendingUp,
  ExternalLink,
  CheckCircle,
  Clock,
  ArrowRight,
} from 'lucide-react';
import { formatDate } from '@/lib/utils';

export default async function AdminDashboardOverview() {
  const [
    totalPages,
    totalServices,
    totalBlogs,
    totalInquiries,
    recentInquiries,
    services,
  ] = await Promise.all([
    prisma.page.count(),
    prisma.service.count(),
    prisma.blogPost.count(),
    prisma.contactInquiry.count(),
    prisma.contactInquiry.findMany({
      take: 5,
      orderBy: { createdAt: 'desc' },
    }),
    prisma.service.findMany({
      take: 4,
      orderBy: { createdAt: 'desc' },
    }),
  ]);

  const cards = [
    { title: 'Total CMS Pages', count: totalPages, href: '/admin/pages', icon: Layers, color: 'text-blue-500' },
    { title: 'Active Services', count: totalServices, href: '/admin/services', icon: Briefcase, color: 'text-teal-500' },
    { title: 'Published Bulletins', count: totalBlogs, href: '/admin/blogs', icon: BookOpen, color: 'text-purple-500' },
    { title: 'Contact Inquiries', count: totalInquiries, href: '/admin/inquiries', icon: MessageSquare, color: 'text-amber-500' },
  ];

  return (
    <div className="space-y-8">
      {/* Page Title & Banner */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 bg-gradient-to-r from-slate-900 to-slate-800 text-white p-6 sm:p-8 rounded-2xl border border-slate-700/80 shadow-md">
        <div>
          <h1 className="text-2xl sm:text-3xl font-extrabold tracking-tight">
            Dashboard Overview
          </h1>
          <p className="text-slate-300 text-sm mt-1">
            Real-time management for Gaharwar Global website content and compliance inquiries.
          </p>
        </div>
        <div className="flex items-center gap-3">
          <Link
            href="/admin/pages"
            className="inline-flex items-center gap-2 bg-blue-600 hover:bg-blue-500 text-white px-4 py-2.5 rounded-lg text-sm font-semibold shadow transition"
          >
            <Layers size={16} />
            Edit Live Sections
          </Link>
        </div>
      </div>

      {/* Metric Cards Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
        {cards.map((card) => {
          const Icon = card.icon;
          return (
            <Link
              key={card.title}
              href={card.href}
              className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 p-6 rounded-2xl shadow-sm hover:shadow-md transition flex items-center justify-between group"
            >
              <div>
                <p className="text-xs font-semibold uppercase tracking-wider text-slate-500 dark:text-slate-400">
                  {card.title}
                </p>
                <p className="text-3xl font-black text-slate-900 dark:text-white mt-2">
                  {card.count}
                </p>
              </div>
              <div className={`p-3 rounded-xl bg-slate-50 dark:bg-slate-800/80 ${card.color} group-hover:scale-110 transition-transform`}>
                <Icon size={24} />
              </div>
            </Link>
          );
        })}
      </div>

      {/* Two Column Grid: Recent Inquiries & Services Overview */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        {/* Recent Inquiries */}
        <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl p-6 shadow-sm">
          <div className="flex items-center justify-between pb-4 border-b border-slate-100 dark:border-slate-800 mb-4">
            <h2 className="text-lg font-bold text-slate-900 dark:text-white flex items-center gap-2">
              <MessageSquare size={18} className="text-amber-500" />
              Recent Audit & Inspection Inquiries
            </h2>
            <Link
              href="/admin/inquiries"
              className="text-xs font-semibold text-blue-600 dark:text-blue-400 hover:underline inline-flex items-center gap-1"
            >
              View All <ArrowRight size={12} />
            </Link>
          </div>

          {recentInquiries.length === 0 ? (
            <div className="text-center py-8 text-slate-500 text-sm">
              No inquiries received yet.
            </div>
          ) : (
            <div className="divide-y divide-slate-100 dark:divide-slate-800">
              {recentInquiries.map((inq) => (
                <div key={inq.id} className="py-3 flex items-start justify-between">
                  <div>
                    <h3 className="text-sm font-semibold text-slate-900 dark:text-white">
                      {inq.name}
                    </h3>
                    <p className="text-xs text-slate-500">{inq.email}</p>
                    <p className="text-xs text-slate-700 dark:text-slate-300 mt-1 line-clamp-1">
                      {inq.message}
                    </p>
                  </div>
                  <div className="text-right shrink-0">
                    <span className="text-[10px] font-semibold px-2 py-0.5 rounded-full bg-amber-50 dark:bg-amber-950/60 text-amber-700 dark:text-amber-400 border border-amber-200 dark:border-amber-900">
                      {inq.status}
                    </span>
                    <p className="text-[10px] text-slate-400 mt-1">
                      {formatDate(inq.createdAt)}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>

        {/* Live Services & Standards */}
        <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl p-6 shadow-sm">
          <div className="flex items-center justify-between pb-4 border-b border-slate-100 dark:border-slate-800 mb-4">
            <h2 className="text-lg font-bold text-slate-900 dark:text-white flex items-center gap-2">
              <Briefcase size={18} className="text-teal-500" />
              Published Services & Capabilities
            </h2>
            <Link
              href="/admin/services"
              className="text-xs font-semibold text-blue-600 dark:text-blue-400 hover:underline inline-flex items-center gap-1"
            >
              Manage Services <ArrowRight size={12} />
            </Link>
          </div>

          <div className="space-y-3">
            {services.map((srv) => (
              <div
                key={srv.id}
                className="flex items-center justify-between p-3 rounded-xl bg-slate-50 dark:bg-slate-800/50 border border-slate-100 dark:border-slate-800"
              >
                <div>
                  <h3 className="text-sm font-bold text-slate-900 dark:text-white">
                    {srv.title}
                  </h3>
                  <p className="text-xs text-slate-500">
                    Slug: /{srv.slug}
                  </p>
                </div>
                <div className="flex items-center gap-2">
                  <span className="text-[11px] font-semibold text-emerald-600 dark:text-emerald-400 flex items-center gap-1">
                    <CheckCircle size={12} /> Live
                  </span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
