'use client';

import React, { useState } from 'react';
import { upsertMediaAction, deleteMediaAction } from '@/actions/cms';
import { Copy, Check, Plus, Trash2, Image as ImageIcon } from 'lucide-react';

interface MediaItem {
  id: string;
  title: string;
  url: string;
  folder: string | null;
}

export function MediaManager({
  initialMedia,
  builtinGallery,
}: {
  initialMedia: MediaItem[];
  builtinGallery: { title: string; url: string; folder: string }[];
}) {
  const [media, setMedia] = useState<MediaItem[]>(initialMedia);
  const [title, setTitle] = useState('');
  const [url, setUrl] = useState('');
  const [folder, setFolder] = useState('uploads');
  const [saving, setSaving] = useState(false);
  const [copiedUrl, setCopiedUrl] = useState('');

  const handleCopy = async (link: string) => {
    try {
      await navigator.clipboard.writeText(link);
      setCopiedUrl(link);
      setTimeout(() => setCopiedUrl(''), 2000);
    } catch {
      alert(link);
    }
  };

  const handleAdd = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!title.trim() || !url.trim()) return;
    setSaving(true);
    try {
      await upsertMediaAction({ title: title.trim(), url: url.trim(), folder });
      window.location.reload();
    } finally {
      setSaving(false);
    }
  };

  const handleDelete = async (id: string) => {
    if (!confirm('Remove this image from your saved library?')) return;
    await deleteMediaAction(id);
    setMedia((prev) => prev.filter((m) => m.id !== id));
  };

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-slate-900 dark:text-white">
          Website Image Library
        </h1>
        <p className="text-sm text-slate-500">
          Save image links here and click &quot;Copy Link&quot; to paste them
          into any section, service, course, or article.
        </p>
      </div>

      {/* Quick Add Image */}
      <form
        onSubmit={handleAdd}
        className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl p-5 shadow-sm grid grid-cols-1 md:grid-cols-4 gap-3 items-end"
      >
        <div>
          <label className="text-xs font-bold block mb-1">Image Name *</label>
          <input
            required
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            placeholder="e.g. Refinery Inspection"
            className="w-full px-3 py-2 text-sm border rounded-lg bg-white dark:bg-slate-950 border-slate-300 dark:border-slate-700"
          />
        </div>
        <div className="md:col-span-2">
          <label className="text-xs font-bold block mb-1">Image URL *</label>
          <input
            required
            value={url}
            onChange={(e) => setUrl(e.target.value)}
            placeholder="https://images.unsplash.com/..."
            className="w-full px-3 py-2 text-sm border rounded-lg bg-white dark:bg-slate-950 border-slate-300 dark:border-slate-700"
          />
        </div>
        <button
          type="submit"
          disabled={saving}
          className="inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl bg-blue-600 hover:bg-blue-500 text-white text-sm font-semibold shadow"
        >
          <Plus size={16} /> {saving ? 'Saving...' : 'Save Image'}
        </button>
      </form>

      {/* Saved Custom Media */}
      {media.length > 0 && (
        <div className="space-y-3">
          <h2 className="text-sm font-bold uppercase tracking-wider text-slate-500">
            Your Saved Images ({media.length})
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {media.map((m) => (
              <div
                key={m.id}
                className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl overflow-hidden shadow-sm"
              >
                <img
                  src={m.url}
                  alt={m.title}
                  className="w-full h-36 object-cover"
                />
                <div className="p-3 space-y-2">
                  <p className="text-xs font-bold text-slate-900 dark:text-white truncate">
                    {m.title}
                  </p>
                  <div className="flex items-center justify-between gap-2">
                    <button
                      type="button"
                      onClick={() => handleCopy(m.url)}
                      className="flex-1 px-2.5 py-1.5 rounded-lg bg-slate-100 dark:bg-slate-800 text-xs font-semibold hover:bg-blue-600 hover:text-white transition inline-flex items-center justify-center gap-1"
                    >
                      {copiedUrl === m.url ? (
                        <>
                          <Check size={12} /> Copied!
                        </>
                      ) : (
                        <>
                          <Copy size={12} /> Copy Link
                        </>
                      )}
                    </button>
                    <button
                      type="button"
                      onClick={() => handleDelete(m.id)}
                      className="p-1.5 text-red-500 hover:bg-red-500/10 rounded-lg"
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

      {/* Built-in Website Photography */}
      <div className="space-y-3">
        <h2 className="text-sm font-bold uppercase tracking-wider text-slate-500 flex items-center gap-2">
          <ImageIcon size={15} /> Current Website Photos ({builtinGallery.length})
        </h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {builtinGallery.map((img, i) => (
            <div
              key={`${img.url}-${i}`}
              className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl overflow-hidden shadow-sm"
            >
              <img
                src={img.url}
                alt={img.title}
                className="w-full h-32 object-cover"
                loading="lazy"
              />
              <div className="p-3 space-y-2">
                <div className="flex items-center justify-between gap-2">
                  <p className="text-xs font-bold text-slate-900 dark:text-white truncate">
                    {img.title}
                  </p>
                  <span className="text-[10px] text-slate-400">
                    {img.folder}
                  </span>
                </div>
                <button
                  type="button"
                  onClick={() => handleCopy(img.url)}
                  className="w-full px-2.5 py-1.5 rounded-lg bg-slate-100 dark:bg-slate-800 text-xs font-semibold hover:bg-blue-600 hover:text-white transition inline-flex items-center justify-center gap-1"
                >
                  {copiedUrl === img.url ? (
                    <>
                      <Check size={12} /> Copied!
                    </>
                  ) : (
                    <>
                      <Copy size={12} /> Copy Image Link
                    </>
                  )}
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
