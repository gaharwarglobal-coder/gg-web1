'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import {
  LayoutDashboard,
  Layers,
  Award,
  Briefcase,
  Grid,
  BookOpen,
  Users,
  MessageSquare,
  Image as ImageIcon,
  Settings,
  LogOut,
  ChevronLeft,
  ChevronRight,
  ExternalLink,
} from 'lucide-react';
import { logoutAction } from '@/actions';

const navigation = [
  { name: 'Dashboard', href: '/admin/dashboard', icon: LayoutDashboard },
  { name: 'Homepage Sections', href: '/admin/pages', icon: Layers },
  { name: 'ISO Standards', href: '/admin/standards', icon: Award },
  { name: 'Services', href: '/admin/services', icon: Briefcase },
  { name: 'Industries & Training', href: '/admin/catalog', icon: Grid },
  { name: 'Blog & Insights', href: '/admin/blogs', icon: BookOpen },
  { name: 'Leadership Team', href: '/admin/team', icon: Users },
  { name: 'Client Inquiries', href: '/admin/inquiries', icon: MessageSquare },
  { name: 'Image Library', href: '/admin/media', icon: ImageIcon },
  { name: 'Site Settings', href: '/admin/settings', icon: Settings },
];

export function AdminSidebar() {
  const pathname = usePathname();
  const [collapsed, setCollapsed] = useState(false);

  return (
    <aside
      className={`relative flex flex-col border-r border-slate-800 bg-slate-950 text-slate-300 transition-all duration-300 select-none ${
        collapsed ? 'w-20' : 'w-64'
      }`}
    >
      <div className="flex h-16 items-center justify-between border-b border-slate-800/80 px-4">
        {!collapsed ? (
          <Link href="/admin/dashboard" className="flex items-center gap-3">
            <img src="/logo.png" alt="Logo" className="w-8 h-8 object-contain" />
            <div className="flex flex-col">
              <span className="text-sm font-bold text-white tracking-wide">
                Gaharwar Global
              </span>
              <span className="text-[10px] uppercase font-semibold text-teal-400">
                Website Manager
              </span>
            </div>
          </Link>
        ) : (
          <img
            src="/logo.png"
            alt="Logo"
            className="w-8 h-8 object-contain mx-auto"
          />
        )}

        <button
          type="button"
          onClick={() => setCollapsed(!collapsed)}
          className="text-slate-400 hover:text-white p-1 rounded-md hover:bg-slate-800 transition"
          title={collapsed ? 'Expand Menu' : 'Collapse Menu'}
        >
          {collapsed ? <ChevronRight size={18} /> : <ChevronLeft size={18} />}
        </button>
      </div>

      <div className="flex-1 overflow-y-auto py-4 px-3 space-y-1">
        {navigation.map((item) => {
          const isActive =
            pathname === item.href || pathname.startsWith(`${item.href}/`);
          const Icon = item.icon;
          return (
            <Link
              key={item.name}
              href={item.href}
              className={`flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm font-medium transition-colors ${
                isActive
                  ? 'bg-blue-600 text-white shadow-sm'
                  : 'text-slate-400 hover:bg-slate-900 hover:text-white'
              }`}
              title={collapsed ? item.name : undefined}
            >
              <Icon size={18} className="shrink-0" />
              {!collapsed && <span>{item.name}</span>}
            </Link>
          );
        })}
      </div>

      <div className="border-t border-slate-800/80 p-3 space-y-2">
        <Link
          href="/"
          target="_blank"
          className="flex items-center gap-3 px-3 py-2 rounded-lg text-xs font-medium text-slate-300 bg-slate-900 hover:bg-slate-800 hover:text-white transition"
        >
          <ExternalLink size={16} className="shrink-0 text-teal-400" />
          {!collapsed && <span>View Live Website</span>}
        </Link>

        <form action={logoutAction}>
          <button
            type="submit"
            className="flex w-full items-center gap-3 px-3 py-2 rounded-lg text-xs font-medium text-red-400 hover:bg-red-500/10 hover:text-red-300 transition"
          >
            <LogOut size={16} className="shrink-0" />
            {!collapsed && <span>Sign Out</span>}
          </button>
        </form>
      </div>
    </aside>
  );
}
