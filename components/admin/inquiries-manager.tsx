'use client';

import React, { useState } from 'react';
import { updateInquiryDetailsAction } from '@/actions/cms';
import { deleteInquiryAction } from '@/actions';
import { formatDate } from '@/lib/utils';
import {
  MessageSquare,
  Trash2,
  Mail,
  Phone,
  Calendar,
  Search,
  Check,
} from 'lucide-react';

interface InquiryItem {
  id: string;
  name: string;
  email: string;
  phone: string | null;
  subject: string | null;
  message: string;
  status: 'PENDING' | 'CONTACTED' | 'RESOLVED';
  notes: string | null;
  createdAt: Date | string;
}

export function InquiriesManager({
  initialInquiries,
}: {
  initialInquiries: InquiryItem[];
}) {
  const [inquiries, setInquiries] = useState<InquiryItem[]>(initialInquiries);
  const [filter, setFilter] = useState<'ALL' | 'PENDING' | 'CONTACTED' | 'RESOLVED'>('ALL');
  const [search, setSearch] = useState('');
  const [notesDraft, setNotesDraft] = useState<Record<string, string>>({});
  const [toast, setToast] = useState('');

  const showToast = (msg: string) => {
    setToast(msg);
    setTimeout(() => setToast(''), 2500);
  };

  const filtered = inquiries.filter((inq) => {
    if (filter !== 'ALL' && inq.status !== filter) return false;
    if (!search.trim()) return true;
    const q = search.toLowerCase();
    return (
      inq.name.toLowerCase().includes(q) ||
      inq.email.toLowerCase().includes(q) ||
      (inq.subject || '').toLowerCase().includes(q) ||
      inq.message.toLowerCase().includes(q)
    );
  });

  const handleUpdate = async (
    inq: InquiryItem,
    nextStatus: 'PENDING' | 'CONTACTED' | 'RESOLVED'
  ) => {
    const note = notesDraft[inq.id] ?? inq.notes ?? '';
    await updateInquiryDetailsAction(inq.id, { status: nextStatus, notes: note });
    setInquiries((prev) =>
      prev.map((item) =>
        item.id === inq.id
          ? { ...item, status: nextStatus, notes: note }
          : item
      )
    );
    showToast(`Marked as ${nextStatus.toLowerCase()}.`);
  };

  const handleDelete = async (id: string) => {
    if (!confirm('Delete this client inquiry permanently?')) return;
    await deleteInquiryAction(id);
    setInquiries((prev) => prev.filter((item) => item.id !== id));
    showToast('Inquiry deleted.');
  };

  return (
    <div className="space-y-6">
      {toast && (
        <div className="p-3 bg-emerald-500/10 border border-emerald-500/30 text-emerald-600 dark:text-emerald-400 text-sm rounded-xl font-semibold flex items-center gap-2">
          <Check size={16} /> {toast}
        </div>
      )}

      <div>
        <h1 className="text-2xl font-bold text-slate-900 dark:text-white">
          Client Inquiries &amp; Quotation Requests ({inquiries.length})
        </h1>
        <p className="text-sm text-slate-500">
          Every inquiry submitted from the Homepage, Contact page, or Get a
          Quote page appears here automatically.
        </p>
      </div>

      {/* Filters & Search */}
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div className="flex flex-wrap gap-2">
          {(['ALL', 'PENDING', 'CONTACTED', 'RESOLVED'] as const).map((st) => (
            <button
              key={st}
              type="button"
              onClick={() => setFilter(st)}
              className={`px-3.5 py-1.5 rounded-xl text-xs font-bold transition ${
                filter === st
                  ? 'bg-blue-600 text-white shadow'
                  : 'bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 text-slate-600 dark:text-slate-300'
              }`}
            >
              {st === 'ALL' ? 'All Messages' : st}
            </button>
          ))}
        </div>

        <div className="relative w-full sm:w-64">
          <Search
            size={14}
            className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400"
          />
          <input
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Search name, email, topic..."
            className="w-full pl-9 pr-3 py-1.5 text-sm border rounded-xl bg-white dark:bg-slate-900 border-slate-200 dark:border-slate-800"
          />
        </div>
      </div>

      <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl overflow-hidden shadow-sm">
        {filtered.length === 0 ? (
          <div className="text-center py-16 text-slate-500 text-sm">
            <MessageSquare
              size={32}
              className="mx-auto mb-2 text-slate-400 opacity-50"
            />
            No matching inquiries found.
          </div>
        ) : (
          <div className="divide-y divide-slate-100 dark:divide-slate-800">
            {filtered.map((inq) => (
              <div
                key={inq.id}
                className="p-6 flex flex-col lg:flex-row lg:items-start justify-between gap-6"
              >
                <div className="space-y-2 flex-1">
                  <div className="flex flex-wrap items-center gap-3">
                    <h2 className="text-base font-bold text-slate-900 dark:text-white">
                      {inq.name}
                    </h2>
                    <span
                      className={`text-[10px] font-bold px-2.5 py-0.5 rounded-full border ${
                        inq.status === 'RESOLVED'
                          ? 'bg-emerald-50 dark:bg-emerald-950 text-emerald-700 dark:text-emerald-400 border-emerald-200 dark:border-emerald-900'
                          : inq.status === 'CONTACTED'
                          ? 'bg-blue-50 dark:bg-blue-950 text-blue-700 dark:text-blue-400 border-blue-200 dark:border-blue-900'
                          : 'bg-amber-50 dark:bg-amber-950 text-amber-700 dark:text-amber-400 border-amber-200 dark:border-amber-900'
                      }`}
                    >
                      {inq.status}
                    </span>
                    {inq.subject && (
                      <span className="text-xs font-semibold text-blue-600 dark:text-blue-400">
                        {inq.subject}
                      </span>
                    )}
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

                  <p className="text-sm text-slate-700 dark:text-slate-300 leading-relaxed pt-2 whitespace-pre-line">
                    {inq.message}
                  </p>

                  <div className="pt-2">
                    <input
                      type="text"
                      value={notesDraft[inq.id] ?? inq.notes ?? ''}
                      onChange={(e) =>
                        setNotesDraft({
                          ...notesDraft,
                          [inq.id]: e.target.value,
                        })
                      }
                      placeholder="Add private staff follow-up note..."
                      className="w-full max-w-xl px-3 py-1.5 text-xs border rounded-lg bg-slate-50 dark:bg-slate-950 border-slate-200 dark:border-slate-800"
                    />
                  </div>
                </div>

                <div className="flex flex-wrap items-center gap-2 shrink-0">
                  {inq.status !== 'CONTACTED' && (
                    <button
                      type="button"
                      onClick={() => handleUpdate(inq, 'CONTACTED')}
                      className="text-xs font-semibold px-3 py-1.5 rounded-lg border border-blue-500/30 text-blue-600 dark:text-blue-400 hover:bg-blue-500/10 transition"
                    >
                      Mark Contacted
                    </button>
                  )}
                  {inq.status !== 'RESOLVED' ? (
                    <button
                      type="button"
                      onClick={() => handleUpdate(inq, 'RESOLVED')}
                      className="text-xs font-semibold px-3 py-1.5 rounded-lg border border-emerald-500/30 text-emerald-600 dark:text-emerald-400 hover:bg-emerald-500/10 transition"
                    >
                      Mark Resolved
                    </button>
                  ) : (
                    <button
                      type="button"
                      onClick={() => handleUpdate(inq, 'PENDING')}
                      className="text-xs font-semibold px-3 py-1.5 rounded-lg border border-amber-500/30 text-amber-600 dark:text-amber-400 hover:bg-amber-500/10 transition"
                    >
                      Reopen
                    </button>
                  )}
                  <button
                    type="button"
                    onClick={() => handleDelete(inq.id)}
                    className="p-1.5 text-red-500 hover:bg-red-500/10 rounded-lg transition"
                    title="Delete inquiry"
                  >
                    <Trash2 size={16} />
                  </button>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
