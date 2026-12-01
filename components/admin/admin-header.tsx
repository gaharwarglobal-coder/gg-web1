import React from 'react';
import { getSessionUser } from '@/lib/auth';
import { Bell, ShieldCheck } from 'lucide-react';

export async function AdminHeader() {
  const user = await getSessionUser();

  return (
    <header className="h-16 border-b border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 px-6 flex items-center justify-between">
      <div className="flex items-center gap-2">
        <span className="text-xs font-semibold px-2.5 py-1 rounded-full bg-teal-50 dark:bg-teal-950/60 text-teal-700 dark:text-teal-400 border border-teal-200 dark:border-teal-900 flex items-center gap-1.5">
          <ShieldCheck size={14} />
          Neon PostgreSQL Connected
        </span>
      </div>

      <div className="flex items-center gap-4">
        <div className="text-right">
          <p className="text-sm font-semibold text-slate-900 dark:text-white leading-tight">
            {user?.name || 'Administrator'}
          </p>
          <p className="text-xs text-slate-500 dark:text-slate-400">{user?.email}</p>
        </div>
        <div className="w-9 h-9 rounded-full bg-blue-600 text-white font-bold flex items-center justify-center text-sm shadow">
          {user?.name ? user.name.charAt(0).toUpperCase() : 'A'}
        </div>
      </div>
    </header>
  );
}
