'use client';

import React, { useState } from 'react';
import { updateSiteSettingsAction } from '@/actions';
import { Check } from 'lucide-react';

interface SiteSettingsProps {
  settings: any;
}

export function SiteSettingsForm({ settings }: SiteSettingsProps) {
  const [formData, setFormData] = useState({
    companyName: settings?.companyName || 'Gaharwar Global',
    tagline: settings?.tagline || 'Standards, Certification & Technical Inspection',
    email: settings?.email || 'info@gaharwarglobal.com',
    phone: settings?.phone || '+91 (0) 800-GAHARWAR',
    address: settings?.address || 'Central Operations & Regional Verification Hubs, India',
    copyrightText: settings?.copyrightText || '© 2026 Gaharwar Global. All rights reserved.',
    metaTitle: settings?.metaTitle || 'Gaharwar Global – Standards, Certification & Technical Inspection',
    metaDescription: settings?.metaDescription || 'Accredited ISO management system certification, industrial inspection, and executive auditor qualifications.',
  });

  const [saving, setSaving] = useState(false);
  const [message, setMessage] = useState('');

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setSaving(true);
    try {
      await updateSiteSettingsAction(formData);
      setMessage('Site settings saved and revalidated across public website!');
      setTimeout(() => setMessage(''), 3000);
    } catch (err: any) {
      alert(err.message || 'Error updating settings');
    } finally {
      setSaving(false);
    }
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-6 max-w-4xl">
      {message && (
        <div className="p-3 bg-emerald-500/10 border border-emerald-500/20 text-emerald-600 dark:text-emerald-400 text-sm rounded-lg font-semibold flex items-center gap-2">
          <Check size={16} /> {message}
        </div>
      )}

      <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl p-6 sm:p-8 space-y-4 shadow-sm">
        <h2 className="text-lg font-bold text-slate-900 dark:text-white pb-3 border-b border-slate-100 dark:border-slate-800">
          General Brand Identity
        </h2>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div>
            <label className="text-xs font-bold text-slate-700 dark:text-slate-300">
              Company Name
            </label>
            <input
              type="text"
              value={formData.companyName}
              onChange={(e) => setFormData({ ...formData, companyName: e.target.value })}
              className="w-full mt-1.5 px-3 py-2 text-sm border rounded-lg bg-white dark:bg-slate-950 border-slate-300 dark:border-slate-700"
              required
            />
          </div>

          <div>
            <label className="text-xs font-bold text-slate-700 dark:text-slate-300">
              Company Tagline
            </label>
            <input
              type="text"
              value={formData.tagline}
              onChange={(e) => setFormData({ ...formData, tagline: e.target.value })}
              className="w-full mt-1.5 px-3 py-2 text-sm border rounded-lg bg-white dark:bg-slate-950 border-slate-300 dark:border-slate-700"
            />
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div>
            <label className="text-xs font-bold text-slate-700 dark:text-slate-300">
              Official Email
            </label>
            <input
              type="email"
              value={formData.email}
              onChange={(e) => setFormData({ ...formData, email: e.target.value })}
              className="w-full mt-1.5 px-3 py-2 text-sm border rounded-lg bg-white dark:bg-slate-950 border-slate-300 dark:border-slate-700"
              required
            />
          </div>

          <div>
            <label className="text-xs font-bold text-slate-700 dark:text-slate-300">
              Phone Number
            </label>
            <input
              type="text"
              value={formData.phone}
              onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
              className="w-full mt-1.5 px-3 py-2 text-sm border rounded-lg bg-white dark:bg-slate-950 border-slate-300 dark:border-slate-700"
              required
            />
          </div>
        </div>

        <div>
          <label className="text-xs font-bold text-slate-700 dark:text-slate-300">
            Corporate Address
          </label>
          <input
            type="text"
            value={formData.address}
            onChange={(e) => setFormData({ ...formData, address: e.target.value })}
            className="w-full mt-1.5 px-3 py-2 text-sm border rounded-lg bg-white dark:bg-slate-950 border-slate-300 dark:border-slate-700"
            required
          />
        </div>

        <div>
          <label className="text-xs font-bold text-slate-700 dark:text-slate-300">
            Footer Copyright Text
          </label>
          <input
            type="text"
            value={formData.copyrightText}
            onChange={(e) => setFormData({ ...formData, copyrightText: e.target.value })}
            className="w-full mt-1.5 px-3 py-2 text-sm border rounded-lg bg-white dark:bg-slate-950 border-slate-300 dark:border-slate-700"
            required
          />
        </div>
      </div>

      <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl p-6 sm:p-8 space-y-4 shadow-sm">
        <h2 className="text-lg font-bold text-slate-900 dark:text-white pb-3 border-b border-slate-100 dark:border-slate-800">
          Global SEO Defaults
        </h2>

        <div>
          <label className="text-xs font-bold text-slate-700 dark:text-slate-300">
            Default Meta Title
          </label>
          <input
            type="text"
            value={formData.metaTitle}
            onChange={(e) => setFormData({ ...formData, metaTitle: e.target.value })}
            className="w-full mt-1.5 px-3 py-2 text-sm border rounded-lg bg-white dark:bg-slate-950 border-slate-300 dark:border-slate-700"
            required
          />
        </div>

        <div>
          <label className="text-xs font-bold text-slate-700 dark:text-slate-300">
            Default Meta Description
          </label>
          <textarea
            rows={3}
            value={formData.metaDescription}
            onChange={(e) => setFormData({ ...formData, metaDescription: e.target.value })}
            className="w-full mt-1.5 px-3 py-2 text-sm border rounded-lg bg-white dark:bg-slate-950 border-slate-300 dark:border-slate-700"
            required
          />
        </div>
      </div>

      <div className="flex justify-end">
        <button
          type="submit"
          disabled={saving}
          className="px-6 py-2.5 bg-blue-600 hover:bg-blue-500 text-white font-semibold text-sm rounded-lg shadow transition"
        >
          {saving ? 'Updating Neon DB...' : 'Save Site Settings'}
        </button>
      </div>
    </form>
  );
}
