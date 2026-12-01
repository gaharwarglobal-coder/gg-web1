import React from 'react';
import prisma from '@/lib/prisma';
import { formatDate } from '@/lib/utils';
import { updateInquiryStatusAction, deleteInquiryAction } from '@/actions';
import { MessageSquare, Trash2, Mail, Phone, Calendar } from 'lucide-react';

export default async function AdminInquiriesPage() {
  const inquiries = await prisma.contactInquiry.findMany({
    orderBy: { createdAt: 'desc' },
  });

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-slate-900 dark:text-white">
          Client Inquiries & Audit Requests
        </h1>
        <p className="text-sm text-slate-500">
          Submissions received from the public website contact form and quotation modal.
        </p>
      </div>

      <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl overflow-hidden shadow-sm">
        {inquiries.length === 0 ? (
          <div className="text-center py-16 text-slate-500 text-sm">
            <MessageSquare size={32} className="mx-auto mb-2 text-slate-400 opacity-50" />
            No inquiries logged in the database yet.
          </div>
        ) : (
          <div className="divide-y divide-slate-100 dark:divide-slate-800">
            {inquiries.map((inq) => (
              <div key={inq.id} className="p-6 flex flex-col md:flex-row md:items-start justify-between gap-4">
                <div className="space-y-2 max-w-3xl">
                  <div className="flex items-center gap-3">
                    <h2 className="text-base font-bold text-slate-900 dark:text-white">
                      {inq.name}
                    </h2>
                    <span className="text-[10px] font-bold px-2 py-0.5 rounded-full bg-amber-50 dark:bg-amber-950 text-amber-700 dark:text-amber-400 border border-amber-200">
                      {inq.status}
                    </span>
                  </div>

                  <div className="flex flex-wrap items-center gap-4 text-xs text-slate-500">
                    <span className="flex items-center gap-1">
                      <Mail size={13} /> {inq.email}
                    </span>
                    {inq.phone && (
                      <span className="flex items-center gap-1">
                        <Phone size={13} /> {inq.phone}
                      </span>
                    )}
                    <span className="flex items-center gap-1">
                      <Calendar size={13} /> {formatDate(inq.createdAt)}
                    </span>
                  </div>

                  <p className="text-sm text-slate-700 dark:text-slate-300 leading-relaxed pt-2">
                    {inq.message}
                  </p>
                </div>

                <div className="flex items-center gap-2 self-start">
                  <form action={updateInquiryStatusAction.bind(null, inq.id, 'RESOLVED')}>
                    <button
                      type="submit"
                      className="text-xs font-semibold px-3 py-1.5 rounded-lg border border-emerald-500/30 text-emerald-600 hover:bg-emerald-500/10 transition"
                    >
                      Mark Resolved
                    </button>
                  </form>
                  <form action={deleteInquiryAction.bind(null, inq.id)}>
                    <button
                      type="submit"
                      className="p-1.5 text-red-500 hover:bg-red-500/10 rounded-lg transition"
                      title="Delete inquiry"
                    >
                      <Trash2 size={16} />
                    </button>
                  </form>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
