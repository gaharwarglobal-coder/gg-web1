'use client';

import React, { useState } from 'react';
import { upsertTeamMemberAction, deleteTeamMemberAction } from '@/actions/cms';
import { Plus, Edit2, Trash2, Check, X, Users } from 'lucide-react';

interface TeamMemberItem {
  id: string;
  name: string;
  role: string;
  bio: string | null;
  avatarUrl: string | null;
  order: number;
  isActive: boolean;
}

export function TeamManager({
  initialTeam,
}: {
  initialTeam: TeamMemberItem[];
}) {
  const [team, setTeam] = useState<TeamMemberItem[]>(initialTeam);
  const [modalOpen, setModalOpen] = useState(false);
  const [editingId, setEditingId] = useState<string | null>(null);
  const [form, setForm] = useState({
    name: '',
    role: '',
    bio: '',
    avatarUrl: '',
    order: 1,
    isActive: true,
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
      name: '',
      role: '',
      bio: '',
      avatarUrl: '',
      order: team.length + 1,
      isActive: true,
    });
    setModalOpen(true);
  };

  const openEdit = (m: TeamMemberItem) => {
    setEditingId(m.id);
    setForm({
      name: m.name,
      role: m.role,
      bio: m.bio || '',
      avatarUrl: m.avatarUrl || '',
      order: m.order,
      isActive: m.isActive,
    });
    setModalOpen(true);
  };

  const handleSave = async (e: React.FormEvent) => {
    e.preventDefault();
    setSaving(true);
    try {
      await upsertTeamMemberAction({
        id: editingId || undefined,
        name: form.name,
        role: form.role,
        bio: form.bio,
        avatarUrl: form.avatarUrl,
        order: Number(form.order) || 1,
        isActive: form.isActive,
      });
      window.location.reload();
    } catch (err: any) {
      alert(err.message || 'Error saving team member');
      setSaving(false);
    }
  };

  const handleDelete = async (m: TeamMemberItem) => {
    if (!confirm(`Remove "${m.name}" from the team page?`)) return;
    await deleteTeamMemberAction(m.id);
    setTeam((prev) => prev.filter((item) => item.id !== m.id));
    showToast('Team member removed.');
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
            Leadership &amp; Audit Council ({team.length})
          </h1>
          <p className="text-sm text-slate-500">
            Manage team profiles displayed on your Our Team page (/team).
          </p>
        </div>

        <button
          type="button"
          onClick={openNew}
          className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-blue-600 hover:bg-blue-500 text-white text-sm font-semibold shadow"
        >
          <Plus size={16} /> Add Team Member
        </button>
      </div>

      {team.length === 0 ? (
        <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl p-12 text-center text-slate-500">
          <Users size={32} className="mx-auto mb-2 opacity-40" />
          No team members added yet.
        </div>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {team.map((m) => (
            <div
              key={m.id}
              className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl overflow-hidden shadow-sm flex flex-col justify-between"
            >
              {m.avatarUrl && (
                <img
                  src={m.avatarUrl}
                  alt={m.name}
                  className="w-full h-48 object-cover"
                />
              )}
              <div className="p-4 space-y-2 flex-1 flex flex-col justify-between">
                <div>
                  <h3 className="text-sm font-bold text-slate-900 dark:text-white">
                    {m.name}
                  </h3>
                  <p className="text-xs font-semibold text-blue-600 dark:text-blue-400">
                    {m.role}
                  </p>
                  <p className="text-xs text-slate-500 mt-2 line-clamp-3">
                    {m.bio}
                  </p>
                </div>
                <div className="pt-3 border-t border-slate-100 dark:border-slate-800 flex items-center justify-between">
                  <span
                    className={`text-[10px] font-bold px-2 py-0.5 rounded-full ${
                      m.isActive
                        ? 'bg-emerald-50 dark:bg-emerald-950 text-emerald-600 dark:text-emerald-400'
                        : 'bg-slate-100 text-slate-500'
                    }`}
                  >
                    {m.isActive ? 'Visible' : 'Hidden'}
                  </span>
                  <div className="flex gap-1">
                    <button
                      type="button"
                      onClick={() => openEdit(m)}
                      className="p-1.5 rounded-lg bg-blue-50 dark:bg-blue-950/60 text-blue-600 dark:text-blue-400"
                    >
                      <Edit2 size={14} />
                    </button>
                    <button
                      type="button"
                      onClick={() => handleDelete(m)}
                      className="p-1.5 rounded-lg text-red-500 hover:bg-red-500/10"
                    >
                      <Trash2 size={14} />
                    </button>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}

      {modalOpen && (
        <div className="fixed inset-0 z-50 bg-slate-950/70 backdrop-blur-sm flex items-center justify-center p-4">
          <form
            onSubmit={handleSave}
            className="bg-white dark:bg-slate-900 rounded-2xl max-w-lg w-full border border-slate-200 dark:border-slate-800 shadow-2xl p-6 space-y-4"
          >
            <div className="flex items-center justify-between pb-3 border-b border-slate-200 dark:border-slate-800">
              <h2 className="text-lg font-bold text-slate-900 dark:text-white">
                {editingId ? `Edit ${form.name}` : 'Add Team Member'}
              </h2>
              <button
                type="button"
                onClick={() => setModalOpen(false)}
                className="text-slate-400 hover:text-slate-600 dark:hover:text-white"
              >
                <X size={20} />
              </button>
            </div>

            <div>
              <label className="text-xs font-bold block mb-1">Full Name *</label>
              <input
                required
                value={form.name}
                onChange={(e) => setForm({ ...form, name: e.target.value })}
                className="w-full px-3 py-2 text-sm border rounded-lg bg-white dark:bg-slate-950 border-slate-300 dark:border-slate-700"
              />
            </div>

            <div>
              <label className="text-xs font-bold block mb-1">
                Job Title / Role *
              </label>
              <input
                required
                value={form.role}
                onChange={(e) => setForm({ ...form, role: e.target.value })}
                className="w-full px-3 py-2 text-sm border rounded-lg bg-white dark:bg-slate-950 border-slate-300 dark:border-slate-700"
              />
            </div>

            <div>
              <label className="text-xs font-bold block mb-1">Photo URL</label>
              <div className="flex items-center gap-3">
                <input
                  value={form.avatarUrl}
                  onChange={(e) =>
                    setForm({ ...form, avatarUrl: e.target.value })
                  }
                  className="flex-1 px-3 py-2 text-sm border rounded-lg bg-white dark:bg-slate-950 border-slate-300 dark:border-slate-700"
                />
                {form.avatarUrl && (
                  <img
                    src={form.avatarUrl}
                    alt="Preview"
                    className="w-10 h-10 rounded-full object-cover border border-slate-300 dark:border-slate-700"
                  />
                )}
              </div>
            </div>

            <div>
              <label className="text-xs font-bold block mb-1">
                Short Biography
              </label>
              <textarea
                rows={3}
                value={form.bio}
                onChange={(e) => setForm({ ...form, bio: e.target.value })}
                className="w-full px-3 py-2 text-sm border rounded-lg bg-white dark:bg-slate-950 border-slate-300 dark:border-slate-700"
              />
            </div>

            <div className="flex items-center justify-between">
              <label className="flex items-center gap-2 text-sm font-medium cursor-pointer">
                <input
                  type="checkbox"
                  checked={form.isActive}
                  onChange={(e) =>
                    setForm({ ...form, isActive: e.target.checked })
                  }
                />
                Show on Website
              </label>
              <div className="flex items-center gap-2">
                <label className="text-xs font-bold">Order:</label>
                <input
                  type="number"
                  value={form.order}
                  onChange={(e) =>
                    setForm({ ...form, order: Number(e.target.value) })
                  }
                  className="w-16 px-2 py-1 text-sm border rounded-lg bg-white dark:bg-slate-950 border-slate-300 dark:border-slate-700"
                />
              </div>
            </div>

            <div className="flex justify-end gap-3 pt-3 border-t border-slate-200 dark:border-slate-800">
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
                {saving ? 'Saving...' : 'Save Member'}
              </button>
            </div>
          </form>
        </div>
      )}
    </div>
  );
}
