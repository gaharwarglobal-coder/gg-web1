'use client';

import React, { useState } from 'react';
import { useSearchParams } from 'next/navigation';
import { updateSectionByTypeAction } from '@/actions/cms';
import { slugify, TRAINING_CATEGORIES } from '@/lib/site-data';
import { Check, Edit2, Plus, Trash2, X } from 'lucide-react';

interface CatalogManagerProps {
  industriesConfig: any;
  inspectionsConfig: any;
  trainingConfig: any;
  faqsConfig: any;
  docsConfig: any;
}

type TabKey = 'industries' | 'inspections' | 'courses' | 'faqs';

export function CatalogManager({
  industriesConfig,
  inspectionsConfig,
  trainingConfig,
  faqsConfig,
  docsConfig,
}: CatalogManagerProps) {
  const searchParams = useSearchParams();
  const initialTab = (searchParams.get('tab') as TabKey) || 'industries';
  const [tab, setTab] = useState<TabKey>(
    ['industries', 'inspections', 'courses', 'faqs'].includes(initialTab)
      ? initialTab
      : 'industries'
  );

  const [industries, setIndustries] = useState<any[]>(
    industriesConfig?.items || []
  );
  const [inspections, setInspections] = useState<any[]>(
    inspectionsConfig?.items || []
  );
  const [courses, setCourses] = useState<any[]>(trainingConfig?.items || []);
  const [faqs, setFaqs] = useState<any[]>(faqsConfig?.items || []);
  const [docs, setDocs] = useState<any[]>(docsConfig?.items || []);

  const [saving, setSaving] = useState(false);
  const [toast, setToast] = useState('');

  // Modal state
  const [modalKind, setModalKind] = useState<
    null | 'industry' | 'inspection' | 'course' | 'faq' | 'doc'
  >(null);
  const [editIdx, setEditIdx] = useState<number | null>(null);
  const [draft, setDraft] = useState<any>({});

  const showToast = (msg: string) => {
    setToast(msg);
    setTimeout(() => setToast(''), 3000);
  };

  const saveIndustryList = async (next: any[], msg: string) => {
    setSaving(true);
    try {
      await updateSectionByTypeAction('INDUSTRIES', {
        ...industriesConfig,
        items: next,
      });
      setIndustries(next);
      showToast(msg);
    } finally {
      setSaving(false);
    }
  };

  const saveInspectionList = async (next: any[], msg: string) => {
    setSaving(true);
    try {
      await updateSectionByTypeAction('INSPECTIONS', {
        ...inspectionsConfig,
        items: next,
      });
      setInspections(next);
      showToast(msg);
    } finally {
      setSaving(false);
    }
  };

  const saveCourseList = async (next: any[], msg: string) => {
    setSaving(true);
    try {
      await updateSectionByTypeAction('TRAINING', {
        ...trainingConfig,
        items: next,
      });
      setCourses(next);
      showToast(msg);
    } finally {
      setSaving(false);
    }
  };

  const saveFaqList = async (next: any[], msg: string) => {
    setSaving(true);
    try {
      await updateSectionByTypeAction('FAQS', { ...faqsConfig, items: next });
      setFaqs(next);
      showToast(msg);
    } finally {
      setSaving(false);
    }
  };

  const saveDocList = async (next: any[], msg: string) => {
    setSaving(true);
    try {
      await updateSectionByTypeAction('DOCS', { ...docsConfig, items: next });
      setDocs(next);
      showToast(msg);
    } finally {
      setSaving(false);
    }
  };

  const handleModalSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (modalKind === 'industry') {
      const entry = {
        name: draft.name,
        slug: draft.slug || slugify(draft.name),
        image: draft.image,
        sectorCode:
          draft.sectorCode ||
          `SECTOR 0${editIdx !== null ? editIdx + 1 : industries.length + 1}`,
      };
      const next = [...industries];
      if (editIdx !== null) next[editIdx] = entry;
      else next.push(entry);
      await saveIndustryList(next, 'Industry sector saved!');
    } else if (modalKind === 'inspection') {
      const entry = {
        name: draft.name,
        slug: draft.slug || slugify(draft.name),
        image: draft.image,
        tag: draft.tag || 'Third-Party Inspection',
        description: draft.description,
      };
      const next = [...inspections];
      if (editIdx !== null) next[editIdx] = entry;
      else next.push(entry);
      await saveInspectionList(next, 'Inspection service saved!');
    } else if (modalKind === 'course') {
      const entry = {
        id: editIdx !== null ? courses[editIdx].id : courses.length,
        title: draft.title,
        category: draft.category || 'Lead Auditor',
        mode: draft.mode || 'Online',
        duration: draft.duration || '5 Days (40 Hours)',
        rating: draft.rating || '4.9 ★★★★★',
        image: draft.image,
      };
      const next = [...courses];
      if (editIdx !== null) next[editIdx] = entry;
      else next.push(entry);
      await saveCourseList(next, 'Training course saved!');
    } else if (modalKind === 'faq') {
      const entry = { question: draft.question, answer: draft.answer };
      const next = [...faqs];
      if (editIdx !== null) next[editIdx] = entry;
      else next.push(entry);
      await saveFaqList(next, 'FAQ saved!');
    } else if (modalKind === 'doc') {
      const entry = {
        title: draft.title,
        category: draft.category,
        format: draft.format,
        action: draft.action || 'Request Copy',
      };
      const next = [...docs];
      if (editIdx !== null) next[editIdx] = entry;
      else next.push(entry);
      await saveDocList(next, 'Document entry saved!');
    }
    setModalKind(null);
    setEditIdx(null);
  };

  return (
    <div className="space-y-6">
      {toast && (
        <div className="p-3.5 bg-emerald-500/10 border border-emerald-500/30 text-emerald-600 dark:text-emerald-400 text-sm rounded-xl font-semibold flex items-center gap-2">
          <Check size={16} /> {toast}
        </div>
      )}

      <div>
        <h1 className="text-2xl font-bold text-slate-900 dark:text-white">
          Industries, Inspections, Courses &amp; FAQs
        </h1>
        <p className="text-sm text-slate-500">
          Manage every industry tile, inspection discipline, training course,
          and FAQ shown on the live website.
        </p>
      </div>

      {/* Tabs */}
      <div className="flex flex-wrap gap-2 border-b border-slate-200 dark:border-slate-800 pb-3">
        {[
          { key: 'industries', label: `Industries (${industries.length})` },
          { key: 'inspections', label: `Inspections (${inspections.length})` },
          { key: 'courses', label: `Training Courses (${courses.length})` },
          { key: 'faqs', label: `FAQs & Documents (${faqs.length + docs.length})` },
        ].map((t) => (
          <button
            key={t.key}
            type="button"
            onClick={() => setTab(t.key as TabKey)}
            className={`px-4 py-2 rounded-xl text-xs font-bold transition ${
              tab === t.key
                ? 'bg-blue-600 text-white shadow'
                : 'bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 text-slate-600 dark:text-slate-300 hover:bg-slate-50 dark:hover:bg-slate-800'
            }`}
          >
            {t.label}
          </button>
        ))}
      </div>

      {/* INDUSTRIES TAB */}
      {tab === 'industries' && (
        <div className="space-y-4">
          <div className="flex justify-end">
            <button
              type="button"
              onClick={() => {
                setModalKind('industry');
                setEditIdx(null);
                setDraft({ name: '', image: '', sectorCode: '' });
              }}
              className="inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-blue-600 hover:bg-blue-500 text-white text-xs font-bold shadow"
            >
              <Plus size={15} /> Add Industry Sector
            </button>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {industries.map((ind, idx) => (
              <div
                key={`${ind.slug}-${idx}`}
                className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl overflow-hidden shadow-sm flex flex-col"
              >
                {ind.image && (
                  <img
                    src={ind.image}
                    alt={ind.name}
                    className="w-full h-32 object-cover"
                  />
                )}
                <div className="p-4 flex items-center justify-between gap-2">
                  <div>
                    <span className="text-[10px] font-bold text-teal-500 uppercase">
                      {ind.sectorCode || `SECTOR 0${idx + 1}`}
                    </span>
                    <h3 className="text-sm font-bold text-slate-900 dark:text-white">
                      {ind.name}
                    </h3>
                  </div>
                  <div className="flex gap-1">
                    <button
                      type="button"
                      onClick={() => {
                        setModalKind('industry');
                        setEditIdx(idx);
                        setDraft({ ...ind });
                      }}
                      className="p-1.5 rounded-lg bg-blue-50 dark:bg-blue-950/60 text-blue-600 dark:text-blue-400"
                    >
                      <Edit2 size={14} />
                    </button>
                    <button
                      type="button"
                      disabled={saving}
                      onClick={() => {
                        if (confirm(`Remove "${ind.name}"?`)) {
                          saveIndustryList(
                            industries.filter((_, i) => i !== idx),
                            'Industry removed.'
                          );
                        }
                      }}
                      className="p-1.5 rounded-lg text-red-500 hover:bg-red-500/10"
                    >
                      <Trash2 size={14} />
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* INSPECTIONS TAB */}
      {tab === 'inspections' && (
        <div className="space-y-4">
          <div className="flex justify-end">
            <button
              type="button"
              onClick={() => {
                setModalKind('inspection');
                setEditIdx(null);
                setDraft({
                  name: '',
                  tag: 'Third-Party Inspection',
                  description:
                    'Comprehensive technical inspection, ultrasonic NDT, asset condition monitoring, and safety verification certificates.',
                  image: '',
                });
              }}
              className="inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-blue-600 hover:bg-blue-500 text-white text-xs font-bold shadow"
            >
              <Plus size={15} /> Add Inspection Service
            </button>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {inspections.map((item, idx) => (
              <div
                key={`${item.slug}-${idx}`}
                className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl overflow-hidden shadow-sm flex flex-col justify-between"
              >
                {item.image && (
                  <img
                    src={item.image}
                    alt={item.name}
                    className="w-full h-32 object-cover"
                  />
                )}
                <div className="p-4 space-y-2 flex-1 flex flex-col justify-between">
                  <div>
                    <span className="text-[10px] font-bold uppercase text-teal-500">
                      {item.tag || 'Third-Party Inspection'}
                    </span>
                    <h3 className="text-sm font-bold text-slate-900 dark:text-white">
                      {item.name}
                    </h3>
                    <p className="text-xs text-slate-500 mt-1 line-clamp-2">
                      {item.description}
                    </p>
                  </div>
                  <div className="flex justify-end gap-1 pt-2 border-t border-slate-100 dark:border-slate-800">
                    <button
                      type="button"
                      onClick={() => {
                        setModalKind('inspection');
                        setEditIdx(idx);
                        setDraft({ ...item });
                      }}
                      className="px-2.5 py-1 rounded-lg bg-blue-600 text-white text-xs font-semibold inline-flex items-center gap-1"
                    >
                      <Edit2 size={12} /> Edit
                    </button>
                    <button
                      type="button"
                      disabled={saving}
                      onClick={() => {
                        if (confirm(`Remove "${item.name}"?`)) {
                          saveInspectionList(
                            inspections.filter((_, i) => i !== idx),
                            'Inspection removed.'
                          );
                        }
                      }}
                      className="p-1.5 rounded-lg text-red-500 hover:bg-red-500/10"
                    >
                      <Trash2 size={14} />
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* COURSES TAB */}
      {tab === 'courses' && (
        <div className="space-y-4">
          <div className="flex justify-end">
            <button
              type="button"
              onClick={() => {
                setModalKind('course');
                setEditIdx(null);
                setDraft({
                  title: '',
                  category: 'Lead Auditor',
                  mode: 'Online',
                  duration: '5 Days (40 Hours)',
                  rating: '4.9 ★★★★★',
                  image: '',
                });
              }}
              className="inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-blue-600 hover:bg-blue-500 text-white text-xs font-bold shadow"
            >
              <Plus size={15} /> Add Training Course
            </button>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {courses.map((course, idx) => (
              <div
                key={`${course.title}-${idx}`}
                className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl overflow-hidden shadow-sm flex flex-col justify-between"
              >
                {course.image && (
                  <img
                    src={course.image}
                    alt={course.title}
                    className="w-full h-32 object-cover"
                  />
                )}
                <div className="p-4 space-y-2 flex-1 flex flex-col justify-between">
                  <div>
                    <div className="flex gap-1.5 flex-wrap mb-1">
                      <span className="text-[10px] font-bold px-2 py-0.5 rounded-full bg-blue-50 dark:bg-blue-950 text-blue-600 dark:text-blue-400">
                        {course.category}
                      </span>
                      <span className="text-[10px] font-bold px-2 py-0.5 rounded-full bg-emerald-50 dark:bg-emerald-950 text-emerald-600 dark:text-emerald-400">
                        {course.mode}
                      </span>
                    </div>
                    <h3 className="text-sm font-bold text-slate-900 dark:text-white">
                      {course.title}
                    </h3>
                    <p className="text-xs text-slate-500 mt-1">
                      {course.duration} · {course.rating}
                    </p>
                  </div>
                  <div className="flex justify-end gap-1 pt-2 border-t border-slate-100 dark:border-slate-800">
                    <button
                      type="button"
                      onClick={() => {
                        setModalKind('course');
                        setEditIdx(idx);
                        setDraft({ ...course });
                      }}
                      className="px-2.5 py-1 rounded-lg bg-blue-600 text-white text-xs font-semibold inline-flex items-center gap-1"
                    >
                      <Edit2 size={12} /> Edit
                    </button>
                    <button
                      type="button"
                      disabled={saving}
                      onClick={() => {
                        if (confirm(`Remove "${course.title}"?`)) {
                          saveCourseList(
                            courses.filter((_, i) => i !== idx),
                            'Course removed.'
                          );
                        }
                      }}
                      className="p-1.5 rounded-lg text-red-500 hover:bg-red-500/10"
                    >
                      <Trash2 size={14} />
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* FAQS & DOCS TAB */}
      {tab === 'faqs' && (
        <div className="space-y-8">
          <div className="space-y-3">
            <div className="flex items-center justify-between">
              <h2 className="text-lg font-bold text-slate-900 dark:text-white">
                Frequently Asked Questions ({faqs.length})
              </h2>
              <button
                type="button"
                onClick={() => {
                  setModalKind('faq');
                  setEditIdx(null);
                  setDraft({ question: '', answer: '' });
                }}
                className="inline-flex items-center gap-2 px-3 py-1.5 rounded-lg bg-blue-600 text-white text-xs font-bold"
              >
                <Plus size={14} /> Add FAQ
              </button>
            </div>
            <div className="space-y-2">
              {faqs.map((f, idx) => (
                <div
                  key={idx}
                  className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-xl p-4 flex items-start justify-between gap-4"
                >
                  <div>
                    <h3 className="text-sm font-bold text-slate-900 dark:text-white">
                      {f.question}
                    </h3>
                    <p className="text-xs text-slate-500 mt-1">{f.answer}</p>
                  </div>
                  <div className="flex gap-1 shrink-0">
                    <button
                      type="button"
                      onClick={() => {
                        setModalKind('faq');
                        setEditIdx(idx);
                        setDraft({ ...f });
                      }}
                      className="p-1.5 rounded-lg bg-blue-50 dark:bg-blue-950/60 text-blue-600 dark:text-blue-400"
                    >
                      <Edit2 size={14} />
                    </button>
                    <button
                      type="button"
                      disabled={saving}
                      onClick={() => {
                        if (confirm('Delete this FAQ?')) {
                          saveFaqList(
                            faqs.filter((_, i) => i !== idx),
                            'FAQ deleted.'
                          );
                        }
                      }}
                      className="p-1.5 rounded-lg text-red-500 hover:bg-red-500/10"
                    >
                      <Trash2 size={14} />
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="space-y-3">
            <div className="flex items-center justify-between">
              <h2 className="text-lg font-bold text-slate-900 dark:text-white">
                Downloadable Documents ({docs.length})
              </h2>
              <button
                type="button"
                onClick={() => {
                  setModalKind('doc');
                  setEditIdx(null);
                  setDraft({
                    title: '',
                    category: 'Application Form',
                    format: 'PDF (1.5 MB)',
                    action: 'Request Copy',
                  });
                }}
                className="inline-flex items-center gap-2 px-3 py-1.5 rounded-lg bg-blue-600 text-white text-xs font-bold"
              >
                <Plus size={14} /> Add Document
              </button>
            </div>
            <div className="space-y-2">
              {docs.map((d, idx) => (
                <div
                  key={idx}
                  className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-xl p-4 flex items-center justify-between gap-4"
                >
                  <div>
                    <h3 className="text-sm font-bold text-slate-900 dark:text-white">
                      {d.title}
                    </h3>
                    <p className="text-xs text-slate-500">
                      {d.category} · {d.format}
                    </p>
                  </div>
                  <div className="flex gap-1 shrink-0">
                    <button
                      type="button"
                      onClick={() => {
                        setModalKind('doc');
                        setEditIdx(idx);
                        setDraft({ ...d });
                      }}
                      className="p-1.5 rounded-lg bg-blue-50 dark:bg-blue-950/60 text-blue-600 dark:text-blue-400"
                    >
                      <Edit2 size={14} />
                    </button>
                    <button
                      type="button"
                      disabled={saving}
                      onClick={() => {
                        if (confirm('Delete this document row?')) {
                          saveDocList(
                            docs.filter((_, i) => i !== idx),
                            'Document removed.'
                          );
                        }
                      }}
                      className="p-1.5 rounded-lg text-red-500 hover:bg-red-500/10"
                    >
                      <Trash2 size={14} />
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}

      {/* Modal */}
      {modalKind && (
        <div className="fixed inset-0 z-50 bg-slate-950/70 backdrop-blur-sm flex items-center justify-center p-4">
          <form
            onSubmit={handleModalSubmit}
            className="bg-white dark:bg-slate-900 rounded-2xl max-w-lg w-full border border-slate-200 dark:border-slate-800 shadow-2xl p-6 space-y-4"
          >
            <div className="flex items-center justify-between pb-3 border-b border-slate-200 dark:border-slate-800">
              <h2 className="text-lg font-bold text-slate-900 dark:text-white">
                {editIdx !== null ? 'Edit Item' : 'Add New Item'}
              </h2>
              <button
                type="button"
                onClick={() => setModalKind(null)}
                className="text-slate-400 hover:text-slate-600 dark:hover:text-white"
              >
                <X size={20} />
              </button>
            </div>

            {modalKind === 'industry' && (
              <>
                <div>
                  <label className="text-xs font-bold block mb-1">
                    Industry Name *
                  </label>
                  <input
                    required
                    value={draft.name || ''}
                    onChange={(e) =>
                      setDraft({ ...draft, name: e.target.value })
                    }
                    className="w-full px-3 py-2 text-sm border rounded-lg bg-white dark:bg-slate-950 border-slate-300 dark:border-slate-700"
                  />
                </div>
                <div>
                  <label className="text-xs font-bold block mb-1">
                    Sector Label (e.g. SECTOR 01)
                  </label>
                  <input
                    value={draft.sectorCode || ''}
                    onChange={(e) =>
                      setDraft({ ...draft, sectorCode: e.target.value })
                    }
                    className="w-full px-3 py-2 text-sm border rounded-lg bg-white dark:bg-slate-950 border-slate-300 dark:border-slate-700"
                  />
                </div>
                <div>
                  <label className="text-xs font-bold block mb-1">
                    Background Photo URL
                  </label>
                  <input
                    value={draft.image || ''}
                    onChange={(e) =>
                      setDraft({ ...draft, image: e.target.value })
                    }
                    className="w-full px-3 py-2 text-sm border rounded-lg bg-white dark:bg-slate-950 border-slate-300 dark:border-slate-700"
                  />
                </div>
              </>
            )}

            {modalKind === 'inspection' && (
              <>
                <div>
                  <label className="text-xs font-bold block mb-1">
                    Inspection Name *
                  </label>
                  <input
                    required
                    value={draft.name || ''}
                    onChange={(e) =>
                      setDraft({ ...draft, name: e.target.value })
                    }
                    className="w-full px-3 py-2 text-sm border rounded-lg bg-white dark:bg-slate-950 border-slate-300 dark:border-slate-700"
                  />
                </div>
                <div>
                  <label className="text-xs font-bold block mb-1">
                    Badge Tag
                  </label>
                  <input
                    value={draft.tag || ''}
                    onChange={(e) =>
                      setDraft({ ...draft, tag: e.target.value })
                    }
                    className="w-full px-3 py-2 text-sm border rounded-lg bg-white dark:bg-slate-950 border-slate-300 dark:border-slate-700"
                  />
                </div>
                <div>
                  <label className="text-xs font-bold block mb-1">
                    Short Description *
                  </label>
                  <textarea
                    rows={3}
                    required
                    value={draft.description || ''}
                    onChange={(e) =>
                      setDraft({ ...draft, description: e.target.value })
                    }
                    className="w-full px-3 py-2 text-sm border rounded-lg bg-white dark:bg-slate-950 border-slate-300 dark:border-slate-700"
                  />
                </div>
                <div>
                  <label className="text-xs font-bold block mb-1">
                    Photo URL
                  </label>
                  <input
                    value={draft.image || ''}
                    onChange={(e) =>
                      setDraft({ ...draft, image: e.target.value })
                    }
                    className="w-full px-3 py-2 text-sm border rounded-lg bg-white dark:bg-slate-950 border-slate-300 dark:border-slate-700"
                  />
                </div>
              </>
            )}

            {modalKind === 'course' && (
              <>
                <div>
                  <label className="text-xs font-bold block mb-1">
                    Course Title *
                  </label>
                  <input
                    required
                    value={draft.title || ''}
                    onChange={(e) =>
                      setDraft({ ...draft, title: e.target.value })
                    }
                    className="w-full px-3 py-2 text-sm border rounded-lg bg-white dark:bg-slate-950 border-slate-300 dark:border-slate-700"
                  />
                </div>
                <div className="grid grid-cols-2 gap-3">
                  <div>
                    <label className="text-xs font-bold block mb-1">
                      Category
                    </label>
                    <select
                      value={draft.category || 'Lead Auditor'}
                      onChange={(e) =>
                        setDraft({ ...draft, category: e.target.value })
                      }
                      className="w-full px-3 py-2 text-sm border rounded-lg bg-white dark:bg-slate-950 border-slate-300 dark:border-slate-700"
                    >
                      {TRAINING_CATEGORIES.filter((c) => c !== 'All').map(
                        (cat) => (
                          <option key={cat} value={cat}>
                            {cat}
                          </option>
                        )
                      )}
                    </select>
                  </div>
                  <div>
                    <label className="text-xs font-bold block mb-1">
                      Delivery Mode
                    </label>
                    <select
                      value={draft.mode || 'Online'}
                      onChange={(e) =>
                        setDraft({ ...draft, mode: e.target.value })
                      }
                      className="w-full px-3 py-2 text-sm border rounded-lg bg-white dark:bg-slate-950 border-slate-300 dark:border-slate-700"
                    >
                      <option value="Online">Online</option>
                      <option value="Classroom">Classroom</option>
                      <option value="Corporate">Corporate</option>
                    </select>
                  </div>
                </div>
                <div className="grid grid-cols-2 gap-3">
                  <div>
                    <label className="text-xs font-bold block mb-1">
                      Duration
                    </label>
                    <input
                      value={draft.duration || ''}
                      onChange={(e) =>
                        setDraft({ ...draft, duration: e.target.value })
                      }
                      placeholder="5 Days (40 Hours)"
                      className="w-full px-3 py-2 text-sm border rounded-lg bg-white dark:bg-slate-950 border-slate-300 dark:border-slate-700"
                    />
                  </div>
                  <div>
                    <label className="text-xs font-bold block mb-1">
                      Rating Display
                    </label>
                    <input
                      value={draft.rating || ''}
                      onChange={(e) =>
                        setDraft({ ...draft, rating: e.target.value })
                      }
                      placeholder="4.9 ★★★★★"
                      className="w-full px-3 py-2 text-sm border rounded-lg bg-white dark:bg-slate-950 border-slate-300 dark:border-slate-700"
                    />
                  </div>
                </div>
                <div>
                  <label className="text-xs font-bold block mb-1">
                    Cover Photo URL
                  </label>
                  <input
                    value={draft.image || ''}
                    onChange={(e) =>
                      setDraft({ ...draft, image: e.target.value })
                    }
                    className="w-full px-3 py-2 text-sm border rounded-lg bg-white dark:bg-slate-950 border-slate-300 dark:border-slate-700"
                  />
                </div>
              </>
            )}

            {modalKind === 'faq' && (
              <>
                <div>
                  <label className="text-xs font-bold block mb-1">
                    Question *
                  </label>
                  <input
                    required
                    value={draft.question || ''}
                    onChange={(e) =>
                      setDraft({ ...draft, question: e.target.value })
                    }
                    className="w-full px-3 py-2 text-sm border rounded-lg bg-white dark:bg-slate-950 border-slate-300 dark:border-slate-700"
                  />
                </div>
                <div>
                  <label className="text-xs font-bold block mb-1">
                    Answer *
                  </label>
                  <textarea
                    rows={4}
                    required
                    value={draft.answer || ''}
                    onChange={(e) =>
                      setDraft({ ...draft, answer: e.target.value })
                    }
                    className="w-full px-3 py-2 text-sm border rounded-lg bg-white dark:bg-slate-950 border-slate-300 dark:border-slate-700"
                  />
                </div>
              </>
            )}

            {modalKind === 'doc' && (
              <>
                <div>
                  <label className="text-xs font-bold block mb-1">
                    Document Title *
                  </label>
                  <input
                    required
                    value={draft.title || ''}
                    onChange={(e) =>
                      setDraft({ ...draft, title: e.target.value })
                    }
                    className="w-full px-3 py-2 text-sm border rounded-lg bg-white dark:bg-slate-950 border-slate-300 dark:border-slate-700"
                  />
                </div>
                <div className="grid grid-cols-2 gap-3">
                  <div>
                    <label className="text-xs font-bold block mb-1">
                      Category
                    </label>
                    <input
                      value={draft.category || ''}
                      onChange={(e) =>
                        setDraft({ ...draft, category: e.target.value })
                      }
                      className="w-full px-3 py-2 text-sm border rounded-lg bg-white dark:bg-slate-950 border-slate-300 dark:border-slate-700"
                    />
                  </div>
                  <div>
                    <label className="text-xs font-bold block mb-1">
                      Format / Size
                    </label>
                    <input
                      value={draft.format || ''}
                      onChange={(e) =>
                        setDraft({ ...draft, format: e.target.value })
                      }
                      className="w-full px-3 py-2 text-sm border rounded-lg bg-white dark:bg-slate-950 border-slate-300 dark:border-slate-700"
                    />
                  </div>
                </div>
                <div>
                  <label className="text-xs font-bold block mb-1">
                    Button Text
                  </label>
                  <input
                    value={draft.action || ''}
                    onChange={(e) =>
                      setDraft({ ...draft, action: e.target.value })
                    }
                    className="w-full px-3 py-2 text-sm border rounded-lg bg-white dark:bg-slate-950 border-slate-300 dark:border-slate-700"
                  />
                </div>
              </>
            )}

            <div className="flex justify-end gap-3 pt-3 border-t border-slate-200 dark:border-slate-800">
              <button
                type="button"
                onClick={() => setModalKind(null)}
                className="px-4 py-2 text-sm font-semibold text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800 rounded-lg"
              >
                Cancel
              </button>
              <button
                type="submit"
                disabled={saving}
                className="px-5 py-2 text-sm font-semibold bg-blue-600 hover:bg-blue-500 text-white rounded-lg shadow"
              >
                {saving ? 'Saving...' : 'Save Changes'}
              </button>
            </div>
          </form>
        </div>
      )}
    </div>
  );
}
