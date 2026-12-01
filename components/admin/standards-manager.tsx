'use client';

import React, { useState } from 'react';
import { updateSectionByTypeAction } from '@/actions/cms';
import { IsoSeal } from '@/components/website/iso-seal';
import type { IsoSealType, IsoStandardItem } from '@/lib/site-data';
import { Check, Edit2, Plus, Trash2, X, ArrowUp, ArrowDown } from 'lucide-react';

interface StandardsManagerProps {
  initialConfig: {
    badge?: string;
    heading?: string;
    description?: string;
    items: IsoStandardItem[];
  };
}

const SEAL_TYPES: { value: IsoSealType; label: string }[] = [
  { value: 'quality', label: 'Quality Checkmark (ISO 9001)' },
  { value: 'env', label: 'Environment Leaf (ISO 14001)' },
  { value: 'safety', label: 'Health & Safety Cross (ISO 45001)' },
  { value: 'security', label: 'Security Padlock (ISO 27001)' },
  { value: 'food', label: 'Food Safety Drop (ISO 22000)' },
  { value: 'energy', label: 'Energy Bolt (ISO 50001)' },
  { value: 'medical', label: 'Medical Pulse (ISO 13485)' },
  { value: 'continuity', label: 'Continuity Cycle (ISO 22301)' },
  { value: 'edu', label: 'Education Cap (ISO 21001)' },
  { value: 'bribery', label: 'Anti-Bribery Balance (ISO 37001)' },
  { value: 'auto', label: 'Automotive (IATF 16949)' },
  { value: 'privacy', label: 'Privacy Eye Shield (ISO 27701)' },
  { value: 'welding', label: 'Welding Flame (ISO 3834)' },
  { value: 'ai', label: 'AI Microchip (ISO 42001)' },
];

export function StandardsManager({ initialConfig }: StandardsManagerProps) {
  const [items, setItems] = useState<IsoStandardItem[]>(initialConfig.items || []);
  const [editingIndex, setEditingIndex] = useState<number | null>(null);
  const [isAdding, setIsAdding] = useState(false);
  const [draft, setDraft] = useState<IsoStandardItem>({
    code: '',
    title: '',
    subtitle: '',
    color: '#0284c7',
    type: 'quality',
  });
  const [saving, setSaving] = useState(false);
  const [toast, setToast] = useState('');

  const showToast = (msg: string) => {
    setToast(msg);
    setTimeout(() => setToast(''), 3000);
  };

  const persist = async (nextItems: IsoStandardItem[], msg: string) => {
    setSaving(true);
    try {
      await updateSectionByTypeAction('ISO_STANDARDS', {
        ...initialConfig,
        items: nextItems,
      });
      setItems(nextItems);
      showToast(msg);
    } catch (e: any) {
      alert(e.message || 'Error saving ISO standards');
    } finally {
      setSaving(false);
    }
  };

  const openAdd = () => {
    setIsAdding(true);
    setEditingIndex(null);
    setDraft({
      code: '',
      title: 'ISO ',
      subtitle: '',
      color: '#0284c7',
      type: 'quality',
    });
  };

  const openEdit = (idx: number) => {
    setIsAdding(false);
    setEditingIndex(idx);
    setDraft({ ...items[idx] });
  };

  const handleSaveDraft = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!draft.code.trim() || !draft.title.trim()) {
      alert('Please enter both the standard number (e.g. 9001) and title.');
      return;
    }
    const next = [...items];
    if (isAdding) {
      next.push({ ...draft, code: draft.code.trim() });
    } else if (editingIndex !== null) {
      next[editingIndex] = { ...draft, code: draft.code.trim() };
    }
    await persist(next, 'ISO standards updated on live website!');
    setIsAdding(false);
    setEditingIndex(null);
  };

  const handleMove = async (idx: number, dir: 'up' | 'down') => {
    const target = dir === 'up' ? idx - 1 : idx + 1;
    if (target < 0 || target >= items.length) return;
    const next = [...items];
    const [moved] = next.splice(idx, 1);
    next.splice(target, 0, moved);
    await persist(next, 'ISO display order updated!');
  };

  const handleDelete = async (idx: number) => {
    if (!confirm(`Remove "${items[idx].title}" from the website?`)) return;
    const next = items.filter((_, i) => i !== idx);
    await persist(next, 'ISO standard removed.');
  };

  return (
    <div className="space-y-6">
      {toast && (
        <div className="p-3.5 bg-emerald-500/10 border border-emerald-500/30 text-emerald-600 dark:text-emerald-400 text-sm rounded-xl font-semibold flex items-center gap-2">
          <Check size={16} /> {toast}
        </div>
      )}

      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-slate-900 dark:text-white">
            ISO Certification Seals ({items.length})
          </h1>
          <p className="text-sm text-slate-500">
            Manage all ISO badges shown on your Homepage, Certification page, and
            individual standard pages.
          </p>
        </div>
        <button
          type="button"
          onClick={openAdd}
          className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-blue-600 hover:bg-blue-500 text-white text-sm font-semibold shadow transition"
        >
          <Plus size={16} /> Add New ISO Standard
        </button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-4">
        {items.map((item, idx) => (
          <div
            key={`${item.code}-${idx}`}
            className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl p-4 shadow-sm flex items-center justify-between gap-3"
          >
            <div className="flex items-center gap-3 min-w-0">
              <div className="shrink-0">
                <IsoSeal code={item.code} color={item.color} type={item.type} />
              </div>
              <div className="min-w-0">
                <h3 className="text-sm font-bold text-slate-900 dark:text-white truncate">
                  {item.title}
                </h3>
                <p className="text-xs text-slate-500 line-clamp-2">
                  {item.subtitle}
                </p>
                <p className="text-[11px] font-mono text-slate-400 mt-1">
                  /standards/{item.code}
                </p>
              </div>
            </div>

            <div className="flex flex-col gap-1 shrink-0">
              <div className="flex items-center gap-1">
                <button
                  type="button"
                  disabled={idx === 0 || saving}
                  onClick={() => handleMove(idx, 'up')}
                  className="p-1 rounded hover:bg-slate-100 dark:hover:bg-slate-800 text-slate-400 disabled:opacity-30"
                  title="Move Earlier"
                >
                  <ArrowUp size={14} />
                </button>
                <button
                  type="button"
                  disabled={idx === items.length - 1 || saving}
                  onClick={() => handleMove(idx, 'down')}
                  className="p-1 rounded hover:bg-slate-100 dark:hover:bg-slate-800 text-slate-400 disabled:opacity-30"
                  title="Move Later"
                >
                  <ArrowDown size={14} />
                </button>
              </div>
              <div className="flex items-center gap-1">
                <button
                  type="button"
                  onClick={() => openEdit(idx)}
                  className="p-1.5 rounded-lg bg-blue-50 dark:bg-blue-950/60 text-blue-600 dark:text-blue-400 hover:bg-blue-600 hover:text-white transition"
                  title="Edit"
                >
                  <Edit2 size={14} />
                </button>
                <button
                  type="button"
                  disabled={saving}
                  onClick={() => handleDelete(idx)}
                  className="p-1.5 rounded-lg text-red-500 hover:bg-red-500/10 transition"
                  title="Delete"
                >
                  <Trash2 size={14} />
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>

      {(isAdding || editingIndex !== null) && (
        <div className="fixed inset-0 z-50 bg-slate-950/70 backdrop-blur-sm flex items-center justify-center p-4">
          <form
            onSubmit={handleSaveDraft}
            className="bg-white dark:bg-slate-900 rounded-2xl max-w-lg w-full border border-slate-200 dark:border-slate-800 shadow-2xl p-6 space-y-5"
          >
            <div className="flex items-center justify-between pb-3 border-b border-slate-200 dark:border-slate-800">
              <h2 className="text-lg font-bold text-slate-900 dark:text-white">
                {isAdding ? 'Add New ISO Standard' : `Edit ${draft.title}`}
              </h2>
              <button
                type="button"
                onClick={() => {
                  setIsAdding(false);
                  setEditingIndex(null);
                }}
                className="text-slate-400 hover:text-slate-600 dark:hover:text-white"
              >
                <X size={20} />
              </button>
            </div>

            <div className="flex items-center gap-4 p-4 rounded-xl bg-slate-50 dark:bg-slate-800/50 border border-slate-200 dark:border-slate-800">
              <IsoSeal
                code={draft.code || '9001'}
                color={draft.color}
                type={draft.type}
              />
              <div>
                <p className="text-xs font-semibold uppercase text-slate-400">
                  Live Badge Preview
                </p>
                <p className="text-sm font-bold text-slate-900 dark:text-white">
                  {draft.title || 'ISO Standard Title'}
                </p>
                <p className="text-xs text-slate-500">
                  {draft.subtitle || 'Management System Description'}
                </p>
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <div>
                <label className="text-xs font-bold text-slate-700 dark:text-slate-300 block mb-1">
                  Standard Code Number *
                </label>
                <input
                  type="text"
                  required
                  value={draft.code}
                  onChange={(e) => setDraft({ ...draft, code: e.target.value })}
                  placeholder="e.g. 9001"
                  className="w-full px-3 py-2 text-sm border rounded-lg bg-white dark:bg-slate-950 border-slate-300 dark:border-slate-700"
                />
              </div>
              <div>
                <label className="text-xs font-bold text-slate-700 dark:text-slate-300 block mb-1">
                  Badge Accent Color
                </label>
                <div className="flex items-center gap-2">
                  <input
                    type="color"
                    value={draft.color}
                    onChange={(e) =>
                      setDraft({ ...draft, color: e.target.value })
                    }
                    className="w-10 h-9 rounded border border-slate-300 dark:border-slate-700 cursor-pointer"
                  />
                  <input
                    type="text"
                    value={draft.color}
                    onChange={(e) =>
                      setDraft({ ...draft, color: e.target.value })
                    }
                    className="flex-1 px-3 py-2 text-sm border rounded-lg bg-white dark:bg-slate-950 border-slate-300 dark:border-slate-700 font-mono"
                  />
                </div>
              </div>
            </div>

            <div>
              <label className="text-xs font-bold text-slate-700 dark:text-slate-300 block mb-1">
                Display Title *
              </label>
              <input
                type="text"
                required
                value={draft.title}
                onChange={(e) => setDraft({ ...draft, title: e.target.value })}
                placeholder="e.g. ISO 9001:2015"
                className="w-full px-3 py-2 text-sm border rounded-lg bg-white dark:bg-slate-950 border-slate-300 dark:border-slate-700"
              />
            </div>

            <div>
              <label className="text-xs font-bold text-slate-700 dark:text-slate-300 block mb-1">
                Subtitle / Full Name *
              </label>
              <input
                type="text"
                required
                value={draft.subtitle}
                onChange={(e) =>
                  setDraft({ ...draft, subtitle: e.target.value })
                }
                placeholder="e.g. Quality Management System"
                className="w-full px-3 py-2 text-sm border rounded-lg bg-white dark:bg-slate-950 border-slate-300 dark:border-slate-700"
              />
            </div>

            <div>
              <label className="text-xs font-bold text-slate-700 dark:text-slate-300 block mb-1">
                Seal Icon Style
              </label>
              <select
                value={draft.type}
                onChange={(e) =>
                  setDraft({ ...draft, type: e.target.value as IsoSealType })
                }
                className="w-full px-3 py-2 text-sm border rounded-lg bg-white dark:bg-slate-950 border-slate-300 dark:border-slate-700"
              >
                {SEAL_TYPES.map((st) => (
                  <option key={st.value} value={st.value}>
                    {st.label}
                  </option>
                ))}
              </select>
            </div>

            <div className="flex justify-end gap-3 pt-3 border-t border-slate-200 dark:border-slate-800">
              <button
                type="button"
                onClick={() => {
                  setIsAdding(false);
                  setEditingIndex(null);
                }}
                className="px-4 py-2 text-sm font-semibold text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800 rounded-lg"
              >
                Cancel
              </button>
              <button
                type="submit"
                disabled={saving}
                className="px-5 py-2 text-sm font-semibold bg-blue-600 hover:bg-blue-500 text-white rounded-lg shadow"
              >
                {saving ? 'Saving...' : 'Save ISO Seal'}
              </button>
            </div>
          </form>
        </div>
      )}
    </div>
  );
}
