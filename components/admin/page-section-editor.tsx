'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import {
  updatePageSectionAction,
  reorderSectionsAction,
} from '@/actions/pages';
import { syncWebsiteSectionsAction } from '@/actions/cms';
import {
  ArrowUp,
  ArrowDown,
  Eye,
  EyeOff,
  Edit2,
  Check,
  X,
  Plus,
  Trash2,
  RefreshCw,
  ExternalLink,
} from 'lucide-react';

interface PageSectionEditorProps {
  page: {
    id: string;
    title: string;
    slug: string;
    sections: any[];
  };
}

const SECTION_DESCRIPTIONS: Record<string, string> = {
  HERO: 'Top banner: main headline, buttons, photo, 99.8% badge, and conformity card',
  METRICS: '4 animated counters (25+ years, 14+ standards, 100%, 10,000+ auditors)',
  ABOUT: 'Company overview, quote, highlight boxes, and laboratory photo',
  ISO_STANDARDS: '14 ISO certification seal cards (edit individual seals in ISO Standards)',
  SERVICES: 'Core Services heading (edit individual service cards in Services)',
  INDUSTRIES: '12 industry sector tiles (edit sectors in Industries & Training)',
  INSPECTIONS: '9 technical inspection cards (edit inspections in Industries & Training)',
  TRAINING: 'Training academy & courses (edit courses in Industries & Training)',
  WHY_US: '8 "Why Choose Us" pillars',
  ACCREDITATION: '4 global accreditation & recognition boxes',
  MARQUEE: 'Scrolling partner brand logos strip',
  INSIGHTS: 'Latest Technical Insights heading (edit articles in Blog & Insights)',
  CTA: 'Bottom "Ready to Strengthen Your Operational Excellence?" call-to-action',
  CONTACT: 'Homepage contact form & Global Audit Directorate card',
  FAQS: 'Frequently Asked Questions (shown on /faqs page)',
  DOCS: 'Official Guides & Forms table (shown on /docs page)',
};

const DEDICATED_MANAGER_LINKS: Record<
  string,
  { label: string; href: string }
> = {
  ISO_STANDARDS: { label: 'Manage All ISO Seals', href: '/admin/standards' },
  SERVICES: { label: 'Manage Service Cards', href: '/admin/services' },
  INDUSTRIES: {
    label: 'Manage Industry Tiles',
    href: '/admin/catalog?tab=industries',
  },
  INSPECTIONS: {
    label: 'Manage Inspection Cards',
    href: '/admin/catalog?tab=inspections',
  },
  TRAINING: {
    label: 'Manage Training Courses',
    href: '/admin/catalog?tab=courses',
  },
  INSIGHTS: { label: 'Manage Blog Articles', href: '/admin/blogs' },
  FAQS: { label: 'Manage FAQs', href: '/admin/catalog?tab=faqs' },
  DOCS: { label: 'Manage Documents', href: '/admin/catalog?tab=faqs' },
};

function FieldInput({
  label,
  value,
  onChange,
  placeholder,
  multiline = false,
  rows = 3,
}: {
  label: string;
  value: string;
  onChange: (val: string) => void;
  placeholder?: string;
  multiline?: boolean;
  rows?: number;
}) {
  return (
    <div>
      <label className="text-xs font-bold text-slate-700 dark:text-slate-300 block mb-1.5">
        {label}
      </label>
      {multiline ? (
        <textarea
          rows={rows}
          value={value}
          onChange={(e) => onChange(e.target.value)}
          placeholder={placeholder}
          className="w-full px-3 py-2 text-sm border rounded-lg bg-white dark:bg-slate-950 border-slate-300 dark:border-slate-700 text-slate-900 dark:text-white"
        />
      ) : (
        <input
          type="text"
          value={value}
          onChange={(e) => onChange(e.target.value)}
          placeholder={placeholder}
          className="w-full px-3 py-2 text-sm border rounded-lg bg-white dark:bg-slate-950 border-slate-300 dark:border-slate-700 text-slate-900 dark:text-white"
        />
      )}
    </div>
  );
}

function ImageField({
  label,
  value,
  onChange,
}: {
  label: string;
  value: string;
  onChange: (val: string) => void;
}) {
  return (
    <div>
      <label className="text-xs font-bold text-slate-700 dark:text-slate-300 block mb-1.5">
        {label}
      </label>
      <div className="flex items-center gap-3">
        <input
          type="text"
          value={value}
          onChange={(e) => onChange(e.target.value)}
          placeholder="https://images.unsplash.com/..."
          className="flex-1 px-3 py-2 text-sm border rounded-lg bg-white dark:bg-slate-950 border-slate-300 dark:border-slate-700 text-slate-900 dark:text-white"
        />
        {value && (
          <img
            src={value}
            alt="Preview"
            className="w-12 h-10 rounded-lg object-cover border border-slate-200 dark:border-slate-700 shrink-0"
          />
        )}
      </div>
    </div>
  );
}

export function PageSectionEditor({ page }: PageSectionEditorProps) {
  const [sections, setSections] = useState(page.sections);
  const [editingSection, setEditingSection] = useState<any | null>(null);
  const [formConfig, setFormConfig] = useState<Record<string, any>>({});
  const [statusMessage, setStatusMessage] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isResetting, setIsResetting] = useState(false);

  const showToast = (msg: string) => {
    setStatusMessage(msg);
    setTimeout(() => setStatusMessage(''), 3000);
  };

  const handleEditClick = (sec: any) => {
    setEditingSection({ ...sec });
    setFormConfig(JSON.parse(JSON.stringify(sec.config || {})));
  };

  const updateCfg = (key: string, value: any) => {
    setFormConfig((prev) => ({ ...prev, [key]: value }));
  };

  const handleToggleVisibility = async (sec: any) => {
    try {
      await updatePageSectionAction(sec.id, { isVisible: !sec.isVisible });
      setSections((prev) =>
        prev.map((s) =>
          s.id === sec.id ? { ...s, isVisible: !sec.isVisible } : s
        )
      );
      showToast(
        !sec.isVisible
          ? `"${sec.name}" is now visible on the live website.`
          : `"${sec.name}" is now hidden from the live website.`
      );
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

    await reorderSectionsAction(
      reordered.map((s) => ({ id: s.id, order: s.order }))
    );
    showToast('Section order updated on live website!');
  };

  const handleSaveSection = async () => {
    if (!editingSection) return;
    setIsSubmitting(true);
    try {
      await updatePageSectionAction(editingSection.id, {
        name: editingSection.name,
        config: formConfig,
      });

      setSections((prev) =>
        prev.map((s) =>
          s.id === editingSection.id
            ? { ...s, name: editingSection.name, config: formConfig }
            : s
        )
      );
      setEditingSection(null);
      showToast('Changes saved and published to your live website!');
    } catch (e: any) {
      alert(e.message || 'Error saving section');
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleResetDefaults = async () => {
    if (
      !confirm(
        'Restore all homepage sections to their original default text and layout? Any custom section edits will be replaced.'
      )
    ) {
      return;
    }
    setIsResetting(true);
    try {
      await syncWebsiteSectionsAction(true);
      window.location.reload();
    } catch (e: any) {
      alert(e.message || 'Error restoring sections');
      setIsResetting(false);
    }
  };

  const secType = (editingSection?.type || '').toUpperCase();
  const managerLink = DEDICATED_MANAGER_LINKS[secType];

  return (
    <div className="space-y-6">
      {statusMessage && (
        <div className="p-3.5 bg-emerald-500/10 border border-emerald-500/30 text-emerald-600 dark:text-emerald-400 text-sm rounded-xl font-semibold flex items-center gap-2">
          <Check size={16} />
          {statusMessage}
        </div>
      )}

      <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl overflow-hidden shadow-sm">
        <div className="p-4 sm:p-5 bg-slate-50 dark:bg-slate-800/60 border-b border-slate-200 dark:border-slate-800 flex flex-wrap justify-between items-center gap-3">
          <div>
            <span className="text-sm font-bold text-slate-800 dark:text-white block">
              All Website Sections ({sections.length})
            </span>
            <span className="text-xs text-slate-500">
              Use arrows to reorder, click the eye icon to show/hide, or click
              &quot;Edit Content&quot; to change text and photos.
            </span>
          </div>
          <button
            type="button"
            disabled={isResetting}
            onClick={handleResetDefaults}
            className="inline-flex items-center gap-1.5 text-xs font-semibold px-3 py-1.5 rounded-lg border border-slate-300 dark:border-slate-700 text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800 transition"
          >
            <RefreshCw size={13} className={isResetting ? 'animate-spin' : ''} />
            Restore Default Sections
          </button>
        </div>

        <div className="divide-y divide-slate-100 dark:divide-slate-800">
          {sections.map((sec, idx) => {
            const typeKey = (sec.type || '').toUpperCase();
            const quickMgr = DEDICATED_MANAGER_LINKS[typeKey];
            return (
              <div
                key={sec.id}
                className={`p-4 flex flex-col sm:flex-row sm:items-center justify-between gap-4 transition-colors ${
                  sec.isVisible
                    ? 'hover:bg-slate-50/50 dark:hover:bg-slate-800/30'
                    : 'opacity-55 bg-slate-50/30 dark:bg-slate-900/40'
                }`}
              >
                <div className="flex items-start sm:items-center gap-4">
                  <span className="w-7 h-7 rounded-full bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300 text-xs font-bold flex items-center justify-center shrink-0">
                    {idx + 1}
                  </span>
                  <div>
                    <div className="flex flex-wrap items-center gap-2">
                      <h3 className="text-sm font-bold text-slate-900 dark:text-white">
                        {sec.name}
                      </h3>
                      <span
                        className={`text-[10px] font-bold px-2 py-0.5 rounded-full ${
                          sec.isVisible
                            ? 'bg-emerald-50 dark:bg-emerald-950/60 text-emerald-700 dark:text-emerald-400'
                            : 'bg-slate-100 dark:bg-slate-800 text-slate-500'
                        }`}
                      >
                        {sec.isVisible ? 'Shown on Site' : 'Hidden'}
                      </span>
                    </div>
                    <p className="text-xs text-slate-500 mt-0.5">
                      {SECTION_DESCRIPTIONS[typeKey] ||
                        sec.config?.heading ||
                        'Customizable website section'}
                    </p>
                  </div>
                </div>

                <div className="flex flex-wrap items-center gap-2 shrink-0">
                  <button
                    type="button"
                    onClick={() => handleMoveOrder(idx, 'up')}
                    disabled={idx === 0}
                    className="p-1.5 rounded-lg hover:bg-slate-100 dark:hover:bg-slate-800 text-slate-500 disabled:opacity-30"
                    title="Move Up"
                  >
                    <ArrowUp size={16} />
                  </button>
                  <button
                    type="button"
                    onClick={() => handleMoveOrder(idx, 'down')}
                    disabled={idx === sections.length - 1}
                    className="p-1.5 rounded-lg hover:bg-slate-100 dark:hover:bg-slate-800 text-slate-500 disabled:opacity-30"
                    title="Move Down"
                  >
                    <ArrowDown size={16} />
                  </button>
                  <button
                    type="button"
                    onClick={() => handleToggleVisibility(sec)}
                    className={`px-2.5 py-1.5 rounded-lg text-xs font-semibold border transition flex items-center gap-1 ${
                      sec.isVisible
                        ? 'border-emerald-500/30 text-emerald-600 dark:text-emerald-400 hover:bg-emerald-500/10'
                        : 'border-slate-300 dark:border-slate-700 text-slate-400 hover:bg-slate-100 dark:hover:bg-slate-800'
                    }`}
                    title={sec.isVisible ? 'Click to hide' : 'Click to show'}
                  >
                    {sec.isVisible ? <Eye size={14} /> : <EyeOff size={14} />}
                    {sec.isVisible ? 'Visible' : 'Hidden'}
                  </button>
                  {quickMgr && (
                    <Link
                      href={quickMgr.href}
                      className="px-3 py-1.5 rounded-lg text-xs font-semibold border border-slate-300 dark:border-slate-700 text-slate-700 dark:text-slate-200 hover:bg-slate-100 dark:hover:bg-slate-800 transition inline-flex items-center gap-1"
                    >
                      {quickMgr.label} <ExternalLink size={11} />
                    </Link>
                  )}
                  <button
                    type="button"
                    onClick={() => handleEditClick(sec)}
                    className="px-3 py-1.5 rounded-lg text-xs font-semibold bg-blue-600 text-white hover:bg-blue-500 transition shadow flex items-center gap-1"
                  >
                    <Edit2 size={12} /> Edit Content
                  </button>
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* Visual Non-Technical Editor Modal */}
      {editingSection && (
        <div className="fixed inset-0 z-50 bg-slate-950/70 backdrop-blur-sm flex items-center justify-center p-4">
          <div className="bg-white dark:bg-slate-900 rounded-2xl max-w-3xl w-full max-h-[90vh] overflow-y-auto border border-slate-200 dark:border-slate-800 shadow-2xl p-6 sm:p-8 space-y-6">
            <div className="flex items-center justify-between pb-4 border-b border-slate-200 dark:border-slate-800">
              <div>
                <h2 className="text-xl font-bold text-slate-900 dark:text-white">
                  Edit: {editingSection.name}
                </h2>
                <p className="text-xs text-slate-500 mt-0.5">
                  {SECTION_DESCRIPTIONS[secType] || 'Update text and images below'}
                </p>
              </div>
              <button
                type="button"
                onClick={() => setEditingSection(null)}
                className="p-1.5 rounded-lg text-slate-400 hover:text-slate-700 dark:hover:text-white"
              >
                <X size={20} />
              </button>
            </div>

            {managerLink && (
              <div className="p-4 rounded-xl bg-blue-50 dark:bg-blue-950/40 border border-blue-200 dark:border-blue-900 flex flex-wrap items-center justify-between gap-3">
                <p className="text-xs text-blue-700 dark:text-blue-300">
                  Here you can edit this section&apos;s heading and description.
                  To add, edit, or delete individual cards in this section, use
                  the dedicated editor:
                </p>
                <Link
                  href={managerLink.href}
                  className="px-3 py-1.5 rounded-lg bg-blue-600 text-white text-xs font-bold hover:bg-blue-500 transition inline-flex items-center gap-1"
                >
                  {managerLink.label} <ExternalLink size={12} />
                </Link>
              </div>
            )}

            <div className="space-y-4">
              <FieldInput
                label="Section Name (for your reference in Admin)"
                value={editingSection.name || ''}
                onChange={(val) =>
                  setEditingSection({ ...editingSection, name: val })
                }
              />

              {/* HERO FIELDS */}
              {secType === 'HERO' && (
                <>
                  <FieldInput
                    label="Top Pill Badge Text"
                    value={formConfig.badge || ''}
                    onChange={(v) => updateCfg('badge', v)}
                  />
                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                    <FieldInput
                      label="Headline Start"
                      value={formConfig.heading || ''}
                      onChange={(v) => updateCfg('heading', v)}
                    />
                    <FieldInput
                      label="Highlighted Words (Gradient)"
                      value={formConfig.accentText || ''}
                      onChange={(v) => updateCfg('accentText', v)}
                    />
                    <FieldInput
                      label="Headline End"
                      value={formConfig.headingSuffix || ''}
                      onChange={(v) => updateCfg('headingSuffix', v)}
                    />
                  </div>
                  <FieldInput
                    label="Hero Description Paragraph"
                    value={formConfig.description || ''}
                    onChange={(v) => updateCfg('description', v)}
                    multiline
                  />
                  <ImageField
                    label="Hero Right Feature Photo URL"
                    value={formConfig.heroImageUrl || ''}
                    onChange={(v) => updateCfg('heroImageUrl', v)}
                  />
                  <ImageField
                    label="Hero Subtle Background Photo URL"
                    value={formConfig.backgroundImageUrl || ''}
                    onChange={(v) => updateCfg('backgroundImageUrl', v)}
                  />
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    <FieldInput
                      label="Top-Right Badge Number (e.g. 99.8%)"
                      value={formConfig.statBadgeValue || ''}
                      onChange={(v) => updateCfg('statBadgeValue', v)}
                    />
                    <FieldInput
                      label="Top-Right Badge Subtitle"
                      value={formConfig.statBadgeLabel || ''}
                      onChange={(v) => updateCfg('statBadgeLabel', v)}
                    />
                  </div>
                  <div className="p-4 rounded-xl bg-slate-50 dark:bg-slate-800/40 border border-slate-200 dark:border-slate-800 space-y-3">
                    <h3 className="text-xs font-bold uppercase tracking-wider text-slate-500">
                      Floating Conformity Card
                    </h3>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                      <FieldInput
                        label="Card Title"
                        value={formConfig.cardTitle || ''}
                        onChange={(v) => updateCfg('cardTitle', v)}
                      />
                      <FieldInput
                        label="Card Subtitle"
                        value={formConfig.cardSubtitle || ''}
                        onChange={(v) => updateCfg('cardSubtitle', v)}
                      />
                    </div>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                      <FieldInput
                        label="Client Rating Score"
                        value={formConfig.cardRating || ''}
                        onChange={(v) => updateCfg('cardRating', v)}
                      />
                      <FieldInput
                        label="Rating Caption"
                        value={formConfig.cardRatingLabel || ''}
                        onChange={(v) => updateCfg('cardRatingLabel', v)}
                      />
                    </div>
                    <FieldInput
                      label="Checklist Bullet Points (one per line)"
                      value={(formConfig.cardChecklist || []).join('\n')}
                      onChange={(v) =>
                        updateCfg(
                          'cardChecklist',
                          v.split('\n').map((s) => s.trim()).filter(Boolean)
                        )
                      }
                      multiline
                      rows={4}
                    />
                  </div>
                  <div className="p-4 rounded-xl bg-slate-50 dark:bg-slate-800/40 border border-slate-200 dark:border-slate-800 space-y-3">
                    <h3 className="text-xs font-bold uppercase tracking-wider text-slate-500">
                      Action Buttons
                    </h3>
                    {(formConfig.buttons || []).map((btn: any, i: number) => (
                      <div
                        key={i}
                        className="grid grid-cols-1 sm:grid-cols-2 gap-3"
                      >
                        <FieldInput
                          label={`Button ${i + 1} Text`}
                          value={btn.label || ''}
                          onChange={(v) => {
                            const next = [...(formConfig.buttons || [])];
                            next[i] = { ...next[i], label: v };
                            updateCfg('buttons', next);
                          }}
                        />
                        <FieldInput
                          label={`Button ${i + 1} Destination Link`}
                          value={btn.href || ''}
                          onChange={(v) => {
                            const next = [...(formConfig.buttons || [])];
                            next[i] = { ...next[i], href: v };
                            updateCfg('buttons', next);
                          }}
                        />
                      </div>
                    ))}
                  </div>
                </>
              )}

              {/* METRICS FIELDS */}
              {secType === 'METRICS' && (
                <div className="space-y-3">
                  <label className="text-xs font-bold text-slate-700 dark:text-slate-300 block">
                    4 Counter Numbers
                  </label>
                  {(formConfig.items || []).map((item: any, idx: number) => (
                    <div
                      key={idx}
                      className="grid grid-cols-1 sm:grid-cols-3 gap-3 p-3 rounded-xl bg-slate-50 dark:bg-slate-800/40 border border-slate-200 dark:border-slate-800"
                    >
                      <FieldInput
                        label="Number (e.g. 25 or 10000)"
                        value={String(item.value || '')}
                        onChange={(v) => {
                          const next = [...(formConfig.items || [])];
                          next[idx] = { ...next[idx], value: v };
                          updateCfg('items', next);
                        }}
                      />
                      <FieldInput
                        label="Symbol (e.g. + or %)"
                        value={item.unit || ''}
                        onChange={(v) => {
                          const next = [...(formConfig.items || [])];
                          next[idx] = { ...next[idx], unit: v };
                          updateCfg('items', next);
                        }}
                      />
                      <FieldInput
                        label="Label"
                        value={item.label || ''}
                        onChange={(v) => {
                          const next = [...(formConfig.items || [])];
                          next[idx] = { ...next[idx], label: v };
                          updateCfg('items', next);
                        }}
                      />
                    </div>
                  ))}
                </div>
              )}

              {/* COMMON HEADER FIELDS FOR OTHER SECTIONS */}
              {secType !== 'HERO' &&
                secType !== 'METRICS' &&
                secType !== 'MARQUEE' && (
                  <>
                    {secType !== 'CTA' && (
                      <FieldInput
                        label="Small Eyebrow Label (above heading)"
                        value={formConfig.badge || ''}
                        onChange={(v) => updateCfg('badge', v)}
                      />
                    )}
                    <FieldInput
                      label="Main Heading"
                      value={formConfig.heading || ''}
                      onChange={(v) => updateCfg('heading', v)}
                    />
                    {secType === 'ABOUT' && (
                      <FieldInput
                        label="Highlighted Quote"
                        value={formConfig.subheading || ''}
                        onChange={(v) => updateCfg('subheading', v)}
                        multiline
                        rows={2}
                      />
                    )}
                    <FieldInput
                      label="Description Text"
                      value={formConfig.description || ''}
                      onChange={(v) => updateCfg('description', v)}
                      multiline
                    />
                  </>
                )}

              {/* ABOUT SPECIFIC */}
              {secType === 'ABOUT' && (
                <>
                  <ImageField
                    label="About Section Photo URL"
                    value={formConfig.imageUrl || ''}
                    onChange={(v) => updateCfg('imageUrl', v)}
                  />
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    <FieldInput
                      label="Button Text"
                      value={formConfig.buttonLabel || ''}
                      onChange={(v) => updateCfg('buttonLabel', v)}
                    />
                    <FieldInput
                      label="Button Link"
                      value={formConfig.buttonHref || ''}
                      onChange={(v) => updateCfg('buttonHref', v)}
                    />
                  </div>
                  <div className="space-y-3">
                    <div className="flex items-center justify-between">
                      <label className="text-xs font-bold text-slate-700 dark:text-slate-300">
                        Highlight Boxes
                      </label>
                      <button
                        type="button"
                        onClick={() =>
                          updateCfg('items', [
                            ...(formConfig.items || []),
                            { title: 'New Highlight', description: '' },
                          ])
                        }
                        className="text-xs font-semibold text-blue-600 inline-flex items-center gap-1"
                      >
                        <Plus size={14} /> Add Box
                      </button>
                    </div>
                    {(formConfig.items || []).map((item: any, idx: number) => (
                      <div
                        key={idx}
                        className="p-3 rounded-xl bg-slate-50 dark:bg-slate-800/40 border border-slate-200 dark:border-slate-800 space-y-2"
                      >
                        <div className="flex justify-between items-center">
                          <span className="text-xs font-bold text-slate-500">
                            Box #{idx + 1}
                          </span>
                          <button
                            type="button"
                            onClick={() => {
                              const next = [...(formConfig.items || [])];
                              next.splice(idx, 1);
                              updateCfg('items', next);
                            }}
                            className="text-red-500 text-xs inline-flex items-center gap-1"
                          >
                            <Trash2 size={12} /> Remove
                          </button>
                        </div>
                        <FieldInput
                          label="Title"
                          value={item.title || ''}
                          onChange={(v) => {
                            const next = [...(formConfig.items || [])];
                            next[idx] = { ...next[idx], title: v };
                            updateCfg('items', next);
                          }}
                        />
                        <FieldInput
                          label="Short Description"
                          value={item.description || ''}
                          onChange={(v) => {
                            const next = [...(formConfig.items || [])];
                            next[idx] = { ...next[idx], description: v };
                            updateCfg('items', next);
                          }}
                        />
                      </div>
                    ))}
                  </div>
                </>
              )}

              {/* WHY_US / ACCREDITATION REPEATABLE CARDS */}
              {(secType === 'WHY_US' || secType === 'ACCREDITATION') && (
                <div className="space-y-3">
                  <div className="flex items-center justify-between">
                    <label className="text-xs font-bold text-slate-700 dark:text-slate-300">
                      Cards in This Section ({(formConfig.items || []).length})
                    </label>
                    <button
                      type="button"
                      onClick={() =>
                        updateCfg('items', [
                          ...(formConfig.items || []),
                          secType === 'WHY_US'
                            ? { title: 'New Pillar', description: '' }
                            : { title: 'New Accreditation', sub: '', color: '#0284c7' },
                        ])
                      }
                      className="text-xs font-semibold text-blue-600 inline-flex items-center gap-1"
                    >
                      <Plus size={14} /> Add Card
                    </button>
                  </div>
                  {(formConfig.items || []).map((item: any, idx: number) => (
                    <div
                      key={idx}
                      className="p-3 rounded-xl bg-slate-50 dark:bg-slate-800/40 border border-slate-200 dark:border-slate-800 space-y-2"
                    >
                      <div className="flex justify-between items-center">
                        <span className="text-xs font-bold text-slate-500">
                          Card #{idx + 1}
                        </span>
                        <button
                          type="button"
                          onClick={() => {
                            const next = [...(formConfig.items || [])];
                            next.splice(idx, 1);
                            updateCfg('items', next);
                          }}
                          className="text-red-500 text-xs inline-flex items-center gap-1"
                        >
                          <Trash2 size={12} /> Remove
                        </button>
                      </div>
                      <FieldInput
                        label="Card Title"
                        value={item.title || ''}
                        onChange={(v) => {
                          const next = [...(formConfig.items || [])];
                          next[idx] = { ...next[idx], title: v };
                          updateCfg('items', next);
                        }}
                      />
                      <FieldInput
                        label="Card Text"
                        value={item.description || item.sub || ''}
                        onChange={(v) => {
                          const next = [...(formConfig.items || [])];
                          if (secType === 'ACCREDITATION') {
                            next[idx] = { ...next[idx], sub: v };
                          } else {
                            next[idx] = { ...next[idx], description: v };
                          }
                          updateCfg('items', next);
                        }}
                        multiline
                        rows={2}
                      />
                    </div>
                  ))}
                </div>
              )}

              {/* MARQUEE PARTNER LOGOS */}
              {secType === 'MARQUEE' && (
                <div className="space-y-3">
                  <div className="flex items-center justify-between">
                    <label className="text-xs font-bold text-slate-700 dark:text-slate-300">
                      Partner Brand Logos ({(formConfig.items || []).length})
                    </label>
                    <button
                      type="button"
                      onClick={() =>
                        updateCfg('items', [
                          ...(formConfig.items || []),
                          { name: 'PARTNER', sub: 'Industry Sector' },
                        ])
                      }
                      className="text-xs font-semibold text-blue-600 inline-flex items-center gap-1"
                    >
                      <Plus size={14} /> Add Brand
                    </button>
                  </div>
                  {(formConfig.items || []).map((b: any, idx: number) => (
                    <div
                      key={idx}
                      className="grid grid-cols-1 sm:grid-cols-3 gap-2 items-end p-2.5 rounded-xl bg-slate-50 dark:bg-slate-800/40 border border-slate-200 dark:border-slate-800"
                    >
                      <FieldInput
                        label="Brand Name"
                        value={b.name || ''}
                        onChange={(v) => {
                          const next = [...(formConfig.items || [])];
                          next[idx] = { ...next[idx], name: v };
                          updateCfg('items', next);
                        }}
                      />
                      <FieldInput
                        label="Subtitle"
                        value={b.sub || ''}
                        onChange={(v) => {
                          const next = [...(formConfig.items || [])];
                          next[idx] = { ...next[idx], sub: v };
                          updateCfg('items', next);
                        }}
                      />
                      <button
                        type="button"
                        onClick={() => {
                          const next = [...(formConfig.items || [])];
                          next.splice(idx, 1);
                          updateCfg('items', next);
                        }}
                        className="px-3 py-2 text-xs font-semibold text-red-500 hover:bg-red-500/10 rounded-lg inline-flex items-center justify-center gap-1"
                      >
                        <Trash2 size={13} /> Remove
                      </button>
                    </div>
                  ))}
                </div>
              )}

              {/* CTA BUTTONS */}
              {secType === 'CTA' && (
                <div className="space-y-3">
                  {(formConfig.buttons || []).map((btn: any, i: number) => (
                    <div
                      key={i}
                      className="grid grid-cols-1 sm:grid-cols-2 gap-3"
                    >
                      <FieldInput
                        label={`Button ${i + 1} Text`}
                        value={btn.label || ''}
                        onChange={(v) => {
                          const next = [...(formConfig.buttons || [])];
                          next[i] = { ...next[i], label: v };
                          updateCfg('buttons', next);
                        }}
                      />
                      <FieldInput
                        label={`Button ${i + 1} Link`}
                        value={btn.href || ''}
                        onChange={(v) => {
                          const next = [...(formConfig.buttons || [])];
                          next[i] = { ...next[i], href: v };
                          updateCfg('buttons', next);
                        }}
                      />
                    </div>
                  ))}
                </div>
              )}

              {/* CONTACT SECTION */}
              {secType === 'CONTACT' && (
                <>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    <FieldInput
                      label="Info Card Title"
                      value={formConfig.directorateTitle || ''}
                      onChange={(v) => updateCfg('directorateTitle', v)}
                    />
                    <FieldInput
                      label="Auditing Coordinator Email"
                      value={formConfig.auditEmail || ''}
                      onChange={(v) => updateCfg('auditEmail', v)}
                    />
                  </div>
                  <ImageField
                    label="Corporate Office Photo URL"
                    value={formConfig.imageUrl || ''}
                    onChange={(v) => updateCfg('imageUrl', v)}
                  />
                </>
              )}

              {/* BUTTON LABEL FOR INSPECTIONS / TRAINING */}
              {(secType === 'INSPECTIONS' || secType === 'TRAINING') && (
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  <FieldInput
                    label="Bottom Button Text"
                    value={formConfig.buttonLabel || ''}
                    onChange={(v) => updateCfg('buttonLabel', v)}
                  />
                  <FieldInput
                    label="Bottom Button Link"
                    value={formConfig.buttonHref || ''}
                    onChange={(v) => updateCfg('buttonHref', v)}
                  />
                </div>
              )}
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
