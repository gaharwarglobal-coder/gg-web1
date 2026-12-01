'use client';

import React, { useState } from 'react';
import { upsertServiceAction, deleteServiceAction } from '@/actions/services';
import { syncWebsiteSectionsAction } from '@/actions/cms';
import { Plus, Edit2, Trash2, Check, X, CheckCircle, EyeOff } from 'lucide-react';

interface ServiceItem {
  id: string;
  title: string;
  slug: string;
  excerpt: string | null;
  description: string;
  icon: string | null;
  imageUrl: string | null;
  features: any;
  order: number;
  isPublished: boolean;
  isFeatured: boolean;
}

const ICON_OPTIONS = [
  { value: 'shield', label: 'Certification Shield' },
  { value: 'search', label: 'Inspection Magnifier' },
  { value: 'flask', label: 'Testing Laboratory Flask' },
  { value: 'clip', label: 'Auditing Clipboard' },
  { value: 'cap', label: 'Training Academy Cap' },
  { value: 'leaf', label: 'Sustainability Leaf' },
];

export function ServicesManager({
  initialServices,
}: {
  initialServices: ServiceItem[];
}) {
  const [services, setServices] = useState<ServiceItem[]>(initialServices);
  const [modalOpen, setModalOpen] = useState(false);
  const [editingId, setEditingId] = useState<string | null>(null);
  const [form, setForm] = useState({
    title: '',
    slug: '',
    excerpt: '',
    description: '',
    icon: 'shield',
    imageUrl: '',
    featuresText: '',
    order: 1,
    isPublished: true,
    isFeatured: true,
  });
  const [saving, setSaving] = useState(false);
  const [toast, setToast] = useState('');

  const showToast = (msg: string) => {
    setToast(msg);
    setTimeout(() => setToast(''), 3000);
  };

  const openNew = () => {
    setEditingId(null);
    setForm({
      title: '',
      slug: '',
      excerpt: '',
      description: '',
      icon: 'shield',
      imageUrl: '',
      featuresText:
        'Preliminary Scope Analysis & Gap Assessment\nDocumentation Review & Stage-1 Audit\nOn-Site Technical Verification\nOfficial Certification Issuance',
      order: services.length + 1,
      isPublished: true,
      isFeatured: true,
    });
    setModalOpen(true);
  };

  const openEdit = (srv: ServiceItem) => {
    setEditingId(srv.id);
    setForm({
      title: srv.title,
      slug: srv.slug,
      excerpt: srv.excerpt || '',
      description: srv.description,
      icon: srv.icon || 'shield',
      imageUrl: srv.imageUrl || '',
      featuresText: Array.isArray(srv.features)
        ? (srv.features as string[]).join('\n')
        : '',
      order: srv.order,
      isPublished: srv.isPublished,
      isFeatured: srv.isFeatured,
    });
    setModalOpen(true);
  };

  const handleSave = async (e: React.FormEvent) => {
    e.preventDefault();
    setSaving(true);
    try {
      const features = form.featuresText
        .split('\n')
        .map((s) => s.trim())
        .filter(Boolean);

      const res = await upsertServiceAction({
        id: editingId || undefined,
        title: form.title,
        slug: form.slug || undefined,
        excerpt: form.excerpt || undefined,
        description: form.description,
        icon: form.icon,
        imageUrl: form.imageUrl || undefined,
        features,
        order: Number(form.order) || 0,
        isPublished: form.isPublished,
        isFeatured: form.isFeatured,
      });

      if (res.service) {
        if (editingId) {
          setServices((prev) =>
            prev.map((s) => (s.id === editingId ? res.service : s))
          );
          showToast('Service updated on live website!');
        } else {
          setServices((prev) => [...prev, res.service]);
          showToast('New service published to live website!');
        }
      }
      setModalOpen(false);
    } catch (err: any) {
      alert(err.message || 'Error saving service');
    } finally {
      setSaving(false);
    }
  };

  const handleDelete = async (srv: ServiceItem) => {
    if (!confirm(`Delete "${srv.title}" permanently?`)) return;
    await deleteServiceAction(srv.id);
    setServices((prev) => prev.filter((s) => s.id !== srv.id));
    showToast('Service deleted.');
  };

  const handleLoadDefaults = async () => {
    setSaving(true);
    try {
      await syncWebsiteSectionsAction(false);
      window.location.reload();
    } finally {
      setSaving(false);
    }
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
            Services &amp; Capabilities ({services.length})
          </h1>
          <p className="text-sm text-slate-500">
            Add, edit, or hide services shown in the main navigation menu,
            Homepage, and Services page.
          </p>
        </div>

        <div className="flex items-center gap-2">
          {services.length === 0 && (
            <button
              type="button"
              disabled={saving}
              onClick={handleLoadDefaults}
              className="px-4 py-2.5 rounded-xl border border-slate-300 dark:border-slate-700 text-sm font-semibold hover:bg-slate-100 dark:hover:bg-slate-800 transition"
            >
              Import Default 6 Services
            </button>
          )}
          <button
            type="button"
            onClick={openNew}
            className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-blue-600 hover:bg-blue-500 text-white text-sm font-semibold shadow transition"
          >
            <Plus size={16} /> Add New Service
          </button>
        </div>
      </div>

      <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl overflow-hidden shadow-sm">
        <div className="overflow-x-auto">
          <table className="w-full text-left text-sm">
            <thead className="bg-slate-50 dark:bg-slate-800/60 border-b border-slate-200 dark:border-slate-800 text-xs font-bold text-slate-500 uppercase tracking-wider">
              <tr>
                <th className="p-4">Service</th>
                <th className="p-4">Web Address</th>
                <th className="p-4">Key Points</th>
                <th className="p-4">Visibility</th>
                <th className="p-4 text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100 dark:divide-slate-800">
              {services.map((srv) => (
                <tr
                  key={srv.id}
                  className="hover:bg-slate-50/50 dark:hover:bg-slate-800/30"
                >
                  <td className="p-4 flex items-center gap-3">
                    {srv.imageUrl && (
                      <img
                        src={srv.imageUrl}
                        alt={srv.title}
                        className="w-12 h-10 rounded-lg object-cover shrink-0"
                      />
                    )}
                    <div>
                      <p className="font-bold text-slate-900 dark:text-white">
                        {srv.title}
                      </p>
                      <p className="text-xs text-slate-500 line-clamp-1 max-w-md">
                        {srv.excerpt || srv.description}
                      </p>
                    </div>
                  </td>
                  <td className="p-4 font-mono text-xs text-slate-500">
                    /services/{srv.slug}
                  </td>
                  <td className="p-4 text-xs text-slate-500">
                    {Array.isArray(srv.features)
                      ? `${srv.features.length} milestones`
                      : 'Standard'}
                  </td>
                  <td className="p-4">
                    {srv.isPublished ? (
                      <span className="inline-flex items-center gap-1 text-xs font-semibold px-2.5 py-0.5 rounded-full bg-emerald-50 text-emerald-700 dark:bg-emerald-950 dark:text-emerald-400">
                        <CheckCircle size={12} /> Live
                      </span>
                    ) : (
                      <span className="inline-flex items-center gap-1 text-xs font-semibold px-2.5 py-0.5 rounded-full bg-slate-100 text-slate-500 dark:bg-slate-800">
                        <EyeOff size={12} /> Hidden
                      </span>
                    )}
                  </td>
                  <td className="p-4 text-right space-x-2">
                    <button
                      type="button"
                      onClick={() => openEdit(srv)}
                      className="inline-flex items-center gap-1 px-3 py-1.5 rounded-lg text-xs font-semibold bg-blue-600 text-white hover:bg-blue-500 transition"
                    >
                      <Edit2 size={12} /> Edit
                    </button>
                    <button
                      type="button"
                      onClick={() => handleDelete(srv)}
                      className="p-1.5 text-red-500 hover:bg-red-500/10 rounded-lg transition align-middle"
                      title="Delete Service"
                    >
                      <Trash2 size={16} />
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {modalOpen && (
        <div className="fixed inset-0 z-50 bg-slate-950/70 backdrop-blur-sm flex items-center justify-center p-4">
          <form
            onSubmit={handleSave}
            className="bg-white dark:bg-slate-900 rounded-2xl max-w-2xl w-full max-h-[90vh] overflow-y-auto border border-slate-200 dark:border-slate-800 shadow-2xl p-6 space-y-4"
          >
            <div className="flex items-center justify-between pb-3 border-b border-slate-200 dark:border-slate-800">
              <h2 className="text-lg font-bold text-slate-900 dark:text-white">
                {editingId ? `Edit: ${form.title}` : 'Add New Service'}
              </h2>
              <button
                type="button"
                onClick={() => setModalOpen(false)}
                className="text-slate-400 hover:text-slate-600 dark:hover:text-white"
              >
                <X size={20} />
              </button>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <div>
                <label className="text-xs font-bold text-slate-700 dark:text-slate-300 block mb-1">
                  Service Title *
                </label>
                <input
                  type="text"
                  required
                  value={form.title}
                  onChange={(e) => setForm({ ...form, title: e.target.value })}
                  placeholder="e.g. Certification Services"
                  className="w-full px-3 py-2 text-sm border rounded-lg bg-white dark:bg-slate-950 border-slate-300 dark:border-slate-700"
                />
              </div>
              <div>
                <label className="text-xs font-bold text-slate-700 dark:text-slate-300 block mb-1">
                  URL Slug (optional — auto-created from title)
                </label>
                <input
                  type="text"
                  value={form.slug}
                  onChange={(e) => setForm({ ...form, slug: e.target.value })}
                  placeholder="e.g. certification"
                  className="w-full px-3 py-2 text-sm border rounded-lg bg-white dark:bg-slate-950 border-slate-300 dark:border-slate-700"
                />
              </div>
            </div>

            <div>
              <label className="text-xs font-bold text-slate-700 dark:text-slate-300 block mb-1">
                Short Card Summary *
              </label>
              <input
                type="text"
                required
                value={form.excerpt}
                onChange={(e) => setForm({ ...form, excerpt: e.target.value })}
                placeholder="Shown on the service card on the homepage"
                className="w-full px-3 py-2 text-sm border rounded-lg bg-white dark:bg-slate-950 border-slate-300 dark:border-slate-700"
              />
            </div>

            <div>
              <label className="text-xs font-bold text-slate-700 dark:text-slate-300 block mb-1">
                Full Service Description *
              </label>
              <textarea
                rows={3}
                required
                value={form.description}
                onChange={(e) =>
                  setForm({ ...form, description: e.target.value })
                }
                className="w-full px-3 py-2 text-sm border rounded-lg bg-white dark:bg-slate-950 border-slate-300 dark:border-slate-700"
              />
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <div>
                <label className="text-xs font-bold text-slate-700 dark:text-slate-300 block mb-1">
                  Card Icon
                </label>
                <select
                  value={form.icon}
                  onChange={(e) => setForm({ ...form, icon: e.target.value })}
                  className="w-full px-3 py-2 text-sm border rounded-lg bg-white dark:bg-slate-950 border-slate-300 dark:border-slate-700"
                >
                  {ICON_OPTIONS.map((opt) => (
                    <option key={opt.value} value={opt.value}>
                      {opt.label}
                    </option>
                  ))}
                </select>
              </div>
              <div>
                <label className="text-xs font-bold text-slate-700 dark:text-slate-300 block mb-1">
                  Display Order
                </label>
                <input
                  type="number"
                  value={form.order}
                  onChange={(e) =>
                    setForm({ ...form, order: Number(e.target.value) })
                  }
                  className="w-full px-3 py-2 text-sm border rounded-lg bg-white dark:bg-slate-950 border-slate-300 dark:border-slate-700"
                />
              </div>
            </div>

            <div>
              <label className="text-xs font-bold text-slate-700 dark:text-slate-300 block mb-1">
                Service Photo URL
              </label>
              <div className="flex items-center gap-3">
                <input
                  type="text"
                  value={form.imageUrl}
                  onChange={(e) =>
                    setForm({ ...form, imageUrl: e.target.value })
                  }
                  placeholder="https://images.unsplash.com/..."
                  className="flex-1 px-3 py-2 text-sm border rounded-lg bg-white dark:bg-slate-950 border-slate-300 dark:border-slate-700"
                />
                {form.imageUrl && (
                  <img
                    src={form.imageUrl}
                    alt="Preview"
                    className="w-12 h-10 rounded-lg object-cover border border-slate-300 dark:border-slate-700"
                  />
                )}
              </div>
            </div>

            <div>
              <label className="text-xs font-bold text-slate-700 dark:text-slate-300 block mb-1">
                Key Audit &amp; Delivery Milestones (one per line)
              </label>
              <textarea
                rows={4}
                value={form.featuresText}
                onChange={(e) =>
                  setForm({ ...form, featuresText: e.target.value })
                }
                className="w-full px-3 py-2 text-sm border rounded-lg bg-white dark:bg-slate-950 border-slate-300 dark:border-slate-700"
              />
            </div>

            <div className="flex items-center gap-6 pt-1">
              <label className="flex items-center gap-2 text-sm font-medium text-slate-700 dark:text-slate-300 cursor-pointer">
                <input
                  type="checkbox"
                  checked={form.isPublished}
                  onChange={(e) =>
                    setForm({ ...form, isPublished: e.target.checked })
                  }
                  className="rounded"
                />
                Show on Live Website
              </label>
              <label className="flex items-center gap-2 text-sm font-medium text-slate-700 dark:text-slate-300 cursor-pointer">
                <input
                  type="checkbox"
                  checked={form.isFeatured}
                  onChange={(e) =>
                    setForm({ ...form, isFeatured: e.target.checked })
                  }
                  className="rounded"
                />
                Featured Service
              </label>
            </div>

            <div className="flex justify-end gap-3 pt-4 border-t border-slate-200 dark:border-slate-800">
              <button
                type="button"
                onClick={() => setModalOpen(false)}
                className="px-4 py-2 text-sm font-semibold text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800 rounded-lg"
              >
                Cancel
              </button>
              <button
                type="submit"
                disabled={saving}
                className="px-5 py-2 text-sm font-semibold bg-blue-600 hover:bg-blue-500 text-white rounded-lg shadow"
              >
                {saving ? 'Saving...' : 'Save Service'}
              </button>
            </div>
          </form>
        </div>
      )}
    </div>
  );
}
