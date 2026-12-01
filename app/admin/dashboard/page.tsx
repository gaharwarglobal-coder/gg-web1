import React from 'react';
import prisma from '@/lib/prisma';
import Link from 'next/link';
import {
  Layers,
  Briefcase,
  BookOpen,
  MessageSquare,
  Award,
  Users,
  Settings,
  ExternalLink,
  CheckCircle,
  ArrowRight,
  Grid,
} from 'lucide-react';
import { formatDate } from '@/lib/utils';

export const dynamic = 'force-dynamic';

export default async function AdminDashboardOverview() {
  const [
    totalSections,
    totalServices,
    totalBlogs,
    pendingInquiries,
    totalInquiries,
    totalTeam,
    recentInquiries,
    services,
  ] = await Promise.all([
    prisma.pageSection.count(),
    prisma.service.count(),
    prisma.blogPost.count(),
    prisma.contactInquiry.count({ where: { status: 'PENDING' } }),
    prisma.contactInquiry.count(),
    prisma.teamMember.count(),
    prisma.contactInquiry.findMany({
      take: 5,
      orderBy: { createdAt: 'desc' },
    }),
    prisma.service.findMany({
      take: 6,
      orderBy: { order: 'asc' },
    }),
  ]);

  const cards = [
    {
      title: 'Website Sections',
      subtitle: 'Hero, About, Pillars, CTA',
      count: totalSections,
      href: '/admin/pages',
      icon: Layers,
      color: 'text-blue-500',
    },
    {
      title: 'Services',
      subtitle: 'Published capabilities',
      count: totalServices,
      href: '/admin/services',
      icon: Briefcase,
      color: 'text-teal-500',
    },
    {
      title: 'Blog & Insights',
      subtitle: 'Articles & bulletins',
      count: totalBlogs,
      href: '/admin/blogs',
      icon: BookOpen,
      color: 'text-purple-500',
    },
    {
      title: 'Pending Inquiries',
      subtitle: `${totalInquiries} total messages`,
      count: pendingInquiries,
      href: '/admin/inquiries',
      icon: MessageSquare,
      color: pendingInquiries > 0 ? 'text-amber-500' : 'text-emerald-500',
    },
  ];

  const quickActions = [
    {
      title: 'Edit Homepage Text & Photos',
      desc: 'Update Hero headline, About quote, metrics, Why Choose Us, and CTA.',
      href: '/admin/pages',
      icon: Layers,
    },
    {
      title: 'Manage ISO Seals',
      desc: 'Edit ISO 9001, 14001, 27001, and add new certification badges.',
      href: '/admin/standards',
      icon: Award,
    },
    {
      title: 'Update Services',
      desc: 'Add, edit, or hide Certification, Inspection, Testing, and ESG services.',
      href: '/admin/services',
      icon: Briefcase,
    },
    {
      title: 'Industries, Training & FAQs',
      desc: 'Edit industry sectors, inspection types, training courses, and FAQs.',
      href: '/admin/catalog',
      icon: Grid,
    },
    {
      title: 'Leadership & Audit Team',
      desc: 'Update team member photos, titles, and biographies.',
      href: '/admin/team',
      icon: Users,
    },
    {
      title: 'Phone, Email & Brand Settings',
      desc: 'Change contact email, phone number, address, and Google SEO title.',
      href: '/admin/settings',
      icon: Settings,
    },
  ];

  return (
    <div className="space-y-8">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 bg-gradient-to-r from-slate-900 to-slate-800 text-white p-6 sm:p-8 rounded-2xl border border-slate-700/80 shadow-md">
        <div>
          <h1 className="text-2xl sm:text-3xl font-extrabold tracking-tight">
            Welcome to Website Manager
          </h1>
          <p className="text-slate-300 text-sm mt-1">
            Update any text, image, ISO badge, service, course, or contact
            detail without writing code. Changes go live immediately.
          </p>
        </div>
        <div className="flex items-center gap-3 shrink-0">
          <Link
            href="/"
            target="_blank"
            className="inline-flex items-center gap-2 bg-slate-700 hover:bg-slate-600 text-white px-4 py-2.5 rounded-lg text-sm font-semibold transition"
          >
            <ExternalLink size={16} />
            Open Live Site
          </Link>
          <Link
            href="/admin/pages"
            className="inline-flex items-center gap-2 bg-blue-600 hover:bg-blue-500 text-white px-4 py-2.5 rounded-lg text-sm font-semibold shadow transition"
          >
            <Layers size={16} />
            Edit Homepage
          </Link>
        </div>
      </div>

      {/* Metric Cards */}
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
                <p className="text-3xl font-black text-slate-900 dark:text-white mt-1.5">
                  {card.count}
                </p>
                <p className="text-[11px] text-slate-400 mt-1">
                  {card.subtitle}
                </p>
              </div>
              <div
                className={`p-3 rounded-xl bg-slate-50 dark:bg-slate-800/80 ${card.color} group-hover:scale-110 transition-transform`}
              >
                <Icon size={24} />
              </div>
            </Link>
          );
        })}
      </div>

      {/* What would you like to update? */}
      <div>
        <h2 className="text-lg font-bold text-slate-900 dark:text-white mb-4">
          What would you like to update today?
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {quickActions.map((act) => {
            const Icon = act.icon;
            return (
              <Link
                key={act.href}
                href={act.href}
                className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 hover:border-blue-500/50 rounded-2xl p-5 shadow-sm transition group flex items-start gap-4"
              >
                <div className="p-2.5 rounded-xl bg-blue-50 dark:bg-blue-950/60 text-blue-600 dark:text-blue-400 shrink-0 group-hover:bg-blue-600 group-hover:text-white transition-colors">
                  <Icon size={20} />
                </div>
                <div>
                  <h3 className="text-sm font-bold text-slate-900 dark:text-white group-hover:text-blue-500 transition-colors">
                    {act.title}
                  </h3>
                  <p className="text-xs text-slate-500 dark:text-slate-400 mt-1 leading-relaxed">
                    {act.desc}
                  </p>
                </div>
              </Link>
            );
          })}
        </div>
      </div>

      {/* Recent Inquiries & Published Services */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl p-6 shadow-sm">
          <div className="flex items-center justify-between pb-4 border-b border-slate-100 dark:border-slate-800 mb-4">
            <h2 className="text-lg font-bold text-slate-900 dark:text-white flex items-center gap-2">
              <MessageSquare size={18} className="text-amber-500" />
              Recent Client Inquiries
            </h2>
            <Link
              href="/admin/inquiries"
              className="text-xs font-semibold text-blue-600 dark:text-blue-400 hover:underline inline-flex items-center gap-1"
            >
              Manage All <ArrowRight size={12} />
            </Link>
          </div>

          {recentInquiries.length === 0 ? (
            <div className="text-center py-8 text-slate-500 text-sm">
              No client messages received yet.
            </div>
          ) : (
            <div className="divide-y divide-slate-100 dark:divide-slate-800">
              {recentInquiries.map((inq) => (
                <div
                  key={inq.id}
                  className="py-3 flex items-start justify-between gap-4"
                >
                  <div>
                    <h3 className="text-sm font-semibold text-slate-900 dark:text-white">
                      {inq.name}
                    </h3>
                    <p className="text-xs text-slate-500">{inq.email}</p>
                    <p className="text-xs text-slate-700 dark:text-slate-300 mt-1 line-clamp-1">
                      {inq.subject ? `${inq.subject}: ` : ''}
                      {inq.message}
                    </p>
                  </div>
                  <div className="text-right shrink-0">
                    <span
                      className={`text-[10px] font-semibold px-2 py-0.5 rounded-full border ${
                        inq.status === 'RESOLVED'
                          ? 'bg-emerald-50 dark:bg-emerald-950/60 text-emerald-700 dark:text-emerald-400 border-emerald-200 dark:border-emerald-900'
                          : inq.status === 'CONTACTED'
                          ? 'bg-blue-50 dark:bg-blue-950/60 text-blue-700 dark:text-blue-400 border-blue-200 dark:border-blue-900'
                          : 'bg-amber-50 dark:bg-amber-950/60 text-amber-700 dark:text-amber-400 border-amber-200 dark:border-amber-900'
                      }`}
                    >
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

        <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl p-6 shadow-sm">
          <div className="flex items-center justify-between pb-4 border-b border-slate-100 dark:border-slate-800 mb-4">
            <h2 className="text-lg font-bold text-slate-900 dark:text-white flex items-center gap-2">
              <Briefcase size={18} className="text-teal-500" />
              Active Website Services ({services.length})
            </h2>
            <Link
              href="/admin/services"
              className="text-xs font-semibold text-blue-600 dark:text-blue-400 hover:underline inline-flex items-center gap-1"
            >
              Edit Services <ArrowRight size={12} />
            </Link>
          </div>

          <div className="space-y-2.5">
            {services.map((srv) => (
              <div
                key={srv.id}
                className="flex items-center justify-between p-3 rounded-xl bg-slate-50 dark:bg-slate-800/50 border border-slate-100 dark:border-slate-800"
              >
                <div className="flex items-center gap-3">
                  {srv.imageUrl && (
                    <img
                      src={srv.imageUrl}
                      alt={srv.title}
                      className="w-9 h-9 rounded-lg object-cover"
                    />
                  )}
                  <div>
                    <h3 className="text-sm font-bold text-slate-900 dark:text-white">
                      {srv.title}
                    </h3>
                    <p className="text-xs text-slate-500">
                      Team size: {totalTeam} members active
                    </p>
                  </div>
                </div>
                <span className="text-[11px] font-semibold text-emerald-600 dark:text-emerald-400 flex items-center gap-1">
                  <CheckCircle size={12} />{' '}
                  {srv.isPublished ? 'Live' : 'Hidden'}
                </span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
