import React from 'react';
import prisma from '@/lib/prisma';
import Link from 'next/link';
import { Plus, Edit2, Trash2, CheckCircle, XCircle } from 'lucide-react';
import { deleteServiceAction } from '@/actions/services';

export default async function AdminServicesList() {
  const services = await prisma.service.findMany({
    orderBy: { order: 'asc' },
  });

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-slate-900 dark:text-white">
            Services & Standards Management
          </h1>
          <p className="text-sm text-slate-500">
            Create, edit, and organize inspection and ISO certification services.
          </p>
        </div>
      </div>

      <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl overflow-hidden shadow-sm">
        <div className="overflow-x-auto">
          <table className="w-full text-left text-sm">
            <thead className="bg-slate-50 dark:bg-slate-800/60 border-b border-slate-200 dark:border-slate-800 text-xs font-bold text-slate-500 uppercase tracking-wider">
              <tr>
                <th className="p-4">Service</th>
                <th className="p-4">Slug</th>
                <th className="p-4">Features</th>
                <th className="p-4">Status</th>
                <th className="p-4 text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100 dark:divide-slate-800">
              {services.map((srv) => (
                <tr key={srv.id} className="hover:bg-slate-50/50 dark:hover:bg-slate-800/30">
                  <td className="p-4 flex items-center gap-3">
                    {srv.imageUrl && (
                      <img
                        src={srv.imageUrl}
                        alt={srv.title}
                        className="w-10 h-10 rounded-lg object-cover"
                      />
                    )}
                    <div>
                      <p className="font-bold text-slate-900 dark:text-white">{srv.title}</p>
                      <p className="text-xs text-slate-500 line-clamp-1">{srv.excerpt}</p>
                    </div>
                  </td>
                  <td className="p-4 font-mono text-xs text-slate-500">/{srv.slug}</td>
                  <td className="p-4 text-xs text-slate-500">
                    {Array.isArray(srv.features) ? `${srv.features.length} points` : 'Standard'}
                  </td>
                  <td className="p-4">
                    <span className="inline-flex items-center gap-1 text-xs font-semibold px-2 py-0.5 rounded-full bg-emerald-50 text-emerald-700 dark:bg-emerald-950 dark:text-emerald-400">
                      <CheckCircle size={12} /> Published
                    </span>
                  </td>
                  <td className="p-4 text-right">
                    <form action={deleteServiceAction.bind(null, srv.id)} className="inline">
                      <button
                        type="submit"
                        className="p-1.5 text-red-500 hover:bg-red-500/10 rounded-md transition"
                        title="Delete Service"
                      >
                        <Trash2 size={16} />
                      </button>
                    </form>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
