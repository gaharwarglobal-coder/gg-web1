'use client';

import React, { useState } from 'react';
import { updatePageSectionAction, deletePageSectionAction, reorderSectionsAction } from '@/actions/pages';
import { ArrowUp, ArrowDown, Eye, EyeOff, Trash2, Edit2, Check, X } from 'lucide-react';

interface PageSectionEditorProps {
  page: {
    id: string;
    title: string;
    slug: string;
    sections: any[];
  };
}

export function PageSectionEditor({ page }: PageSectionEditorProps) {
  const [sections, setSections] = useState(page.sections);
  const [editingSection, setEditingSection] = useState<any | null>(null);
  const [jsonConfig, setJsonConfig] = useState('');
  const [statusMessage, setStatusMessage] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);

  // Quick field states for easier inline editing
  const [heading, setHeading] = useState('');
  const [subheading, setSubheading] = useState('');
  const [description, setDescription] = useState('');
  const [badge, setBadge] = useState('');

  const handleEditClick = (sec: any) => {
    setEditingSection(sec);
    setJsonConfig(JSON.stringify(sec.config, null, 2));
    setHeading(sec.config?.heading || '');
    setSubheading(sec.config?.subheading || '');
    setDescription(sec.config?.description || '');
    setBadge(sec.config?.badge || '');
  };

  const handleToggleVisibility = async (sec: any) => {
    try {
      const updated = await updatePageSectionAction(sec.id, {
        isVisible: !sec.isVisible,
      });
      setSections(sections.map((s) => (s.id === sec.id ? { ...s, isVisible: !sec.isVisible } : s)));
      setStatusMessage('Visibility updated!');
      setTimeout(() => setStatusMessage(''), 2500);
    } catch (e: any) {
      alert(e.message || 'Error updating visibility');
    }
  };

  const handleMoveOrder = async (index: number, direction: 'up' | 'down') => {
    const targetIndex = direction === 'up' ? index - 1 : index + 1;
    if (targetIndex < 0 || targetIndex >= sections.length) return;

    const newSections = [...sections];
    const [moved] = newSections.splice(index, 1);
    newSections.splice(targetIndex, 0, moved);

    const reordered = newSections.map((s, idx) => ({ ...s, order: idx + 1 }));
    setSections(reordered);

    await reorderSectionsAction(reordered.map((s) => ({ id: s.id, order: s.order })));
  };

  const handleSaveSection = async () => {
    if (!editingSection) return;
    setIsSubmitting(true);
    try {
      let parsedConfig = {};
      try {
        parsedConfig = JSON.parse(jsonConfig);
      } catch (err) {
        alert('Invalid JSON formatting in custom config. Please check your syntax.');
        setIsSubmitting(false);
        return;
      }

      // Merge inline form fields into config
      parsedConfig = {
        ...parsedConfig,
        badge,
        heading,
        subheading,
        description,
      };

      await updatePageSectionAction(editingSection.id, {
        name: editingSection.name,
        config: parsedConfig,
      });

      setSections(
        sections.map((s) =>
          s.id === editingSection.id
            ? { ...s, name: editingSection.name, config: parsedConfig }
            : s
        )
      );
      setEditingSection(null);
      setStatusMessage('Section updated successfully in Neon DB!');
      setTimeout(() => setStatusMessage(''), 3000);
    } catch (e: any) {
      alert(e.message || 'Error updating section');
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleDeleteSection = async (id: string) => {
    if (!confirm('Are you sure you want to delete this section?')) return;
    try {
      await deletePageSectionAction(id);
      setSections(sections.filter((s) => s.id !== id));
      setStatusMessage('Section removed.');
      setTimeout(() => setStatusMessage(''), 2500);
    } catch (e: any) {
      alert(e.message || 'Error deleting section');
    }
  };

  return (
    <div className="space-y-6">
      {statusMessage && (
        <div className="p-3 bg-emerald-500/10 border border-emerald-500/20 text-emerald-600 dark:text-emerald-400 text-sm rounded-lg font-semibold flex items-center gap-2">
          <Check size={16} />
          {statusMessage}
        </div>
      )}

      {/* Sections List */}
      <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl overflow-hidden shadow-sm">
        <div className="p-4 bg-slate-50 dark:bg-slate-800/60 border-b border-slate-200 dark:border-slate-800 flex justify-between items-center">
          <span className="text-sm font-bold text-slate-800 dark:text-white">
            Live Page Sections ({sections.length})
          </span>
          <span className="text-xs text-slate-500">
            Drag/Move, Edit Headings, or Toggle Visibility
          </span>
        </div>

        <div className="divide-y divide-slate-100 dark:divide-slate-800">
          {sections.map((sec, idx) => (
            <div
              key={sec.id}
              className={`p-4 flex items-center justify-between transition-colors ${
                sec.isVisible ? 'hover:bg-slate-50/50 dark:hover:bg-slate-800/30' : 'opacity-60 bg-slate-50/30'
              }`}
            >
              <div className="flex items-center gap-4">
                <span className="w-6 h-6 rounded-full bg-slate-100 dark:bg-slate-800 text-slate-500 text-xs font-bold flex items-center justify-center">
                  {idx + 1}
                </span>
                <div>
                  <div className="flex items-center gap-2">
                    <h3 className="text-sm font-bold text-slate-900 dark:text-white">
                      {sec.name}
                    </h3>
                    <span className="text-[10px] uppercase font-bold tracking-wider px-2 py-0.5 rounded bg-blue-50 dark:bg-blue-950 text-blue-600 dark:text-blue-400">
                      {sec.type}
                    </span>
                  </div>
                  <p className="text-xs text-slate-500 line-clamp-1 mt-0.5">
                    {sec.config?.heading || 'No heading defined'}
                  </p>
                </div>
              </div>

              <div className="flex items-center gap-2">
                <button
                  onClick={() => handleMoveOrder(idx, 'up')}
                  disabled={idx === 0}
                  className="p-1.5 rounded hover:bg-slate-100 dark:hover:bg-slate-800 text-slate-500 disabled:opacity-30"
                  title="Move Up"
                >
                  <ArrowUp size={16} />
                </button>
                <button
                  onClick={() => handleMoveOrder(idx, 'down')}
                  disabled={idx === sections.length - 1}
                  className="p-1.5 rounded hover:bg-slate-100 dark:hover:bg-slate-800 text-slate-500 disabled:opacity-30"
                  title="Move Down"
                >
                  <ArrowDown size={16} />
                </button>
                <button
                  onClick={() => handleToggleVisibility(sec)}
                  className={`p-1.5 rounded hover:bg-slate-100 dark:hover:bg-slate-800 ${
                    sec.isVisible ? 'text-emerald-600' : 'text-slate-400'
                  }`}
                  title={sec.isVisible ? 'Visible on frontend' : 'Hidden from frontend'}
                >
                  {sec.isVisible ? <Eye size={16} /> : <EyeOff size={16} />}
                </button>
                <button
                  onClick={() => handleEditClick(sec)}
                  className="px-3 py-1.5 rounded-lg text-xs font-semibold bg-blue-600 text-white hover:bg-blue-500 transition shadow flex items-center gap-1"
                >
                  <Edit2 size={12} /> Edit Content
                </button>
                <button
                  onClick={() => handleDeleteSection(sec.id)}
                  className="p-1.5 rounded hover:bg-red-500/10 text-red-500 transition"
                  title="Delete Section"
                >
                  <Trash2 size={16} />
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Edit Section Modal / Drawer */}
      {editingSection && (
        <div className="fixed inset-0 z-50 bg-slate-900/60 backdrop-blur-sm flex items-center justify-center p-4">
          <div className="bg-white dark:bg-slate-900 rounded-2xl max-w-3xl w-full max-h-[90vh] overflow-y-auto border border-slate-200 dark:border-slate-800 shadow-2xl p-6 sm:p-8 space-y-6">
            <div className="flex items-center justify-between pb-4 border-b border-slate-200 dark:border-slate-800">
              <div>
                <h2 className="text-xl font-bold text-slate-900 dark:text-white">
                  Edit Section: {editingSection.name}
                </h2>
                <span className="text-xs text-slate-500">
                  Type: {editingSection.type}
                </span>
              </div>
              <button
                onClick={() => setEditingSection(null)}
                className="p-1 rounded-md text-slate-400 hover:text-slate-600 dark:hover:text-white"
              >
                <X size={20} />
              </button>
            </div>

            <div className="space-y-4">
              <div>
                <label className="text-xs font-bold text-slate-700 dark:text-slate-300">
                  Section Display Name
                </label>
                <input
                  type="text"
                  value={editingSection.name}
                  onChange={(e) =>
                    setEditingSection({ ...editingSection, name: e.target.value })
                  }
                  className="w-full mt-1.5 px-3 py-2 text-sm border rounded-lg bg-white dark:bg-slate-950 border-slate-300 dark:border-slate-700"
                />
              </div>

              <div>
                <label className="text-xs font-bold text-slate-700 dark:text-slate-300">
                  Eyebrow / Badge Text
                </label>
                <input
                  type="text"
                  value={badge}
                  onChange={(e) => setBadge(e.target.value)}
                  placeholder="e.g. ACCREDITED QUALITY & STANDARDS"
                  className="w-full mt-1.5 px-3 py-2 text-sm border rounded-lg bg-white dark:bg-slate-950 border-slate-300 dark:border-slate-700"
                />
              </div>

              <div>
                <label className="text-xs font-bold text-slate-700 dark:text-slate-300">
                  Main Section Heading
                </label>
                <input
                  type="text"
                  value={heading}
                  onChange={(e) => setHeading(e.target.value)}
                  className="w-full mt-1.5 px-3 py-2 text-sm border rounded-lg bg-white dark:bg-slate-950 border-slate-300 dark:border-slate-700 font-semibold"
                />
              </div>

              <div>
                <label className="text-xs font-bold text-slate-700 dark:text-slate-300">
                  Subheading / Quote
                </label>
                <input
                  type="text"
                  value={subheading}
                  onChange={(e) => setSubheading(e.target.value)}
                  className="w-full mt-1.5 px-3 py-2 text-sm border rounded-lg bg-white dark:bg-slate-950 border-slate-300 dark:border-slate-700"
                />
              </div>

              <div>
                <label className="text-xs font-bold text-slate-700 dark:text-slate-300">
                  Section Description Paragraph
                </label>
                <textarea
                  rows={4}
                  value={description}
                  onChange={(e) => setDescription(e.target.value)}
                  className="w-full mt-1.5 px-3 py-2 text-sm border rounded-lg bg-white dark:bg-slate-950 border-slate-300 dark:border-slate-700"
                />
              </div>

              <div>
                <label className="text-xs font-bold text-slate-700 dark:text-slate-300 flex items-center justify-between">
                  <span>Advanced JSON Configuration (Buttons, Images, Items)</span>
                  <span className="text-[11px] font-normal text-slate-400">
                    Direct database payload
                  </span>
                </label>
                <textarea
                  rows={8}
                  value={jsonConfig}
                  onChange={(e) => setJsonConfig(e.target.value)}
                  className="w-full mt-1.5 font-mono text-xs p-3 border rounded-lg bg-slate-950 text-slate-200 border-slate-800"
                />
              </div>
            </div>

            <div className="flex justify-end gap-3 pt-4 border-t border-slate-200 dark:border-slate-800">
              <button
                type="button"
                onClick={() => setEditingSection(null)}
                className="px-4 py-2 text-sm font-semibold text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800 rounded-lg transition"
              >
                Cancel
              </button>
              <button
                type="button"
                disabled={isSubmitting}
                onClick={handleSaveSection}
                className="px-6 py-2 text-sm font-semibold bg-blue-600 hover:bg-blue-500 text-white rounded-lg transition shadow"
              >
                {isSubmitting ? 'Saving...' : 'Save & Publish Live'}
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
