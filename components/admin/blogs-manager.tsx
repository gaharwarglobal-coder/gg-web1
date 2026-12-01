'use client';

import React, { useState } from 'react';
import { upsertBlogAction, deleteBlogAction } from '@/actions/blogs';
import { syncWebsiteSectionsAction } from '@/actions/cms';
import { formatDate } from '@/lib/utils';
import { Plus, Edit2, Trash2, Check, X, BookOpen } from 'lucide-react';

interface BlogItem {
  id: string;
  title: string;
  slug: string;
  excerpt: string | null;
  content: string;
  coverImage: string | null;
  authorName: string;
  status: 'DRAFT' | 'PUBLISHED';
  publishedAt: Date | string;
  readTime: string | null;
}

export function BlogsManager({ initialPosts }: { initialPosts: BlogItem[] }) {
  const [posts, setPosts] = useState<BlogItem[]>(initialPosts);
  const [modalOpen, setModalOpen] = useState(false);
  const [editingId, setEditingId] = useState<string | null>(null);
  const [form, setForm] = useState({
    title: '',
    slug: '',
    excerpt: '',
    content: '',
    coverImage: '',
    authorName: 'Quality Management',
    readTime: '5 min read',
    status: 'PUBLISHED' as 'DRAFT' | 'PUBLISHED',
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
      content: '',
      coverImage:
        'https://images.unsplash.com/photo-1454165804606-c3d57bc86b40?auto=format&fit=crop&w=800&q=80',
      authorName: 'Quality Management',
      readTime: '5 min read',
      status: 'PUBLISHED',
    });
    setModalOpen(true);
  };

  const openEdit = (post: BlogItem) => {
    setEditingId(post.id);
    setForm({
      title: post.title,
      slug: post.slug,
      excerpt: post.excerpt || '',
      content: post.content,
      coverImage: post.coverImage || '',
      authorName: post.authorName,
      readTime: post.readTime || '5 min read',
      status: post.status,
    });
    setModalOpen(true);
  };

  const handleSave = async (e: React.FormEvent) => {
    e.preventDefault();
    setSaving(true);
    try {
      const res = await upsertBlogAction({
        id: editingId || undefined,
        title: form.title,
        slug: form.slug || undefined,
        excerpt: form.excerpt || undefined,
        content: form.content,
        coverImage: form.coverImage || undefined,
        authorName: form.authorName,
        readTime: form.readTime,
        status: form.status,
      });
      if (res.post) {
        if (editingId) {
          setPosts((prev) =>
            prev.map((p) => (p.id === editingId ? res.post : p))
          );
          showToast('Article updated on live website!');
        } else {
          setPosts((prev) => [res.post, ...prev]);
          showToast('New article published!');
        }
      }
      setModalOpen(false);
    } catch (err: any) {
      alert(err.message || 'Error saving article');
    } finally {
      setSaving(false);
    }
  };

  const handleDelete = async (post: BlogItem) => {
    if (!confirm(`Delete "${post.title}" permanently?`)) return;
    await deleteBlogAction(post.id);
    setPosts((prev) => prev.filter((p) => p.id !== post.id));
    showToast('Article deleted.');
  };

  const handleImportDefaults = async () => {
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
            Blog &amp; Technical Insights ({posts.length})
          </h1>
          <p className="text-sm text-slate-500">
            Write and publish technical bulletins, ISO news, and insights shown
            on the Homepage and Insights pages.
          </p>
        </div>

        <div className="flex items-center gap-2">
          {posts.length === 0 && (
            <button
              type="button"
              disabled={saving}
              onClick={handleImportDefaults}
              className="px-4 py-2.5 rounded-xl border border-slate-300 dark:border-slate-700 text-sm font-semibold hover:bg-slate-100 dark:hover:bg-slate-800"
            >
              Import Default 6 Articles
            </button>
          )}
          <button
            type="button"
            onClick={openNew}
            className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-blue-600 hover:bg-blue-500 text-white text-sm font-semibold shadow"
          >
            <Plus size={16} /> Write New Article
          </button>
        </div>
      </div>

      {posts.length === 0 ? (
        <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl p-12 text-center text-slate-500">
          <BookOpen size={32} className="mx-auto mb-2 opacity-40" />
          No articles in the database yet. Click &quot;Write New Article&quot;
          or &quot;Import Default 6 Articles&quot;.
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
          {posts.map((post) => (
            <div
              key={post.id}
              className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl overflow-hidden shadow-sm flex flex-col justify-between"
            >
              {post.coverImage && (
                <img
                  src={post.coverImage}
                  alt={post.title}
                  className="w-full h-40 object-cover"
                />
              )}
              <div className="p-5 flex-1 flex flex-col justify-between space-y-4">
                <div>
                  <div className="flex items-center justify-between gap-2 mb-2">
                    <span className="text-[11px] font-bold text-blue-600 dark:text-blue-400">
                      {post.authorName}
                    </span>
                    <span
                      className={`text-[10px] font-bold px-2 py-0.5 rounded-full ${
                        post.status === 'PUBLISHED'
                          ? 'bg-emerald-50 dark:bg-emerald-950 text-emerald-600 dark:text-emerald-400'
                          : 'bg-amber-50 dark:bg-amber-950 text-amber-600 dark:text-amber-400'
                      }`}
                    >
                      {post.status === 'PUBLISHED' ? 'Live' : 'Draft'}
                    </span>
                  </div>
                  <h3 className="text-sm font-bold text-slate-900 dark:text-white line-clamp-2">
                    {post.title}
                  </h3>
                  <p className="text-xs text-slate-500 mt-1 line-clamp-2">
                    {post.excerpt || post.content}
                  </p>
                </div>

                <div className="pt-3 border-t border-slate-100 dark:border-slate-800 flex items-center justify-between">
                  <span className="text-[11px] text-slate-400">
                    {formatDate(post.publishedAt)} · {post.readTime || '5 min'}
                  </span>
                  <div className="flex gap-1">
                    <button
                      type="button"
                      onClick={() => openEdit(post)}
                      className="px-2.5 py-1 rounded-lg bg-blue-600 text-white text-xs font-semibold inline-flex items-center gap-1"
                    >
                      <Edit2 size={12} /> Edit
                    </button>
                    <button
                      type="button"
                      onClick={() => handleDelete(post)}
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
            className="bg-white dark:bg-slate-900 rounded-2xl max-w-2xl w-full max-h-[90vh] overflow-y-auto border border-slate-200 dark:border-slate-800 shadow-2xl p-6 space-y-4"
          >
            <div className="flex items-center justify-between pb-3 border-b border-slate-200 dark:border-slate-800">
              <h2 className="text-lg font-bold text-slate-900 dark:text-white">
                {editingId ? 'Edit Article' : 'Write New Article'}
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
              <label className="text-xs font-bold block mb-1">
                Article Headline *
              </label>
              <input
                required
                value={form.title}
                onChange={(e) => setForm({ ...form, title: e.target.value })}
                className="w-full px-3 py-2 text-sm border rounded-lg bg-white dark:bg-slate-950 border-slate-300 dark:border-slate-700"
              />
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
              <div>
                <label className="text-xs font-bold block mb-1">
                  Topic / Author
                </label>
                <input
                  value={form.authorName}
                  onChange={(e) =>
                    setForm({ ...form, authorName: e.target.value })
                  }
                  placeholder="e.g. ISO Certification"
                  className="w-full px-3 py-2 text-sm border rounded-lg bg-white dark:bg-slate-950 border-slate-300 dark:border-slate-700"
                />
              </div>
              <div>
                <label className="text-xs font-bold block mb-1">
                  Read Time
                </label>
                <input
                  value={form.readTime}
                  onChange={(e) =>
                    setForm({ ...form, readTime: e.target.value })
                  }
                  placeholder="5 min read"
                  className="w-full px-3 py-2 text-sm border rounded-lg bg-white dark:bg-slate-950 border-slate-300 dark:border-slate-700"
                />
              </div>
              <div>
                <label className="text-xs font-bold block mb-1">Status</label>
                <select
                  value={form.status}
                  onChange={(e) =>
                    setForm({
                      ...form,
                      status: e.target.value as 'DRAFT' | 'PUBLISHED',
                    })
                  }
                  className="w-full px-3 py-2 text-sm border rounded-lg bg-white dark:bg-slate-950 border-slate-300 dark:border-slate-700"
                >
                  <option value="PUBLISHED">Published (Live)</option>
                  <option value="DRAFT">Draft (Hidden)</option>
                </select>
              </div>
            </div>

            <div>
              <label className="text-xs font-bold block mb-1">
                Cover Image URL
              </label>
              <div className="flex items-center gap-3">
                <input
                  value={form.coverImage}
                  onChange={(e) =>
                    setForm({ ...form, coverImage: e.target.value })
                  }
                  className="flex-1 px-3 py-2 text-sm border rounded-lg bg-white dark:bg-slate-950 border-slate-300 dark:border-slate-700"
                />
                {form.coverImage && (
                  <img
                    src={form.coverImage}
                    alt="Preview"
                    className="w-12 h-10 rounded-lg object-cover border border-slate-300 dark:border-slate-700"
                  />
                )}
              </div>
            </div>

            <div>
              <label className="text-xs font-bold block mb-1">
                Short Summary (shown on cards)
              </label>
              <textarea
                rows={2}
                value={form.excerpt}
                onChange={(e) => setForm({ ...form, excerpt: e.target.value })}
                className="w-full px-3 py-2 text-sm border rounded-lg bg-white dark:bg-slate-950 border-slate-300 dark:border-slate-700"
              />
            </div>

            <div>
              <label className="text-xs font-bold block mb-1">
                Full Article Content *
              </label>
              <textarea
                rows={6}
                required
                value={form.content}
                onChange={(e) => setForm({ ...form, content: e.target.value })}
                className="w-full px-3 py-2 text-sm border rounded-lg bg-white dark:bg-slate-950 border-slate-300 dark:border-slate-700"
              />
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
                {saving ? 'Saving...' : 'Publish Article'}
              </button>
            </div>
          </form>
        </div>
      )}
    </div>
  );
}
