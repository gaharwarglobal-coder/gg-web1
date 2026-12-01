'use client';

import React, { useState } from 'react';
import { updateSiteSettingsAction } from '@/actions';
import { Check } from 'lucide-react';

interface SiteSettingsProps {
  settings: any;
}

export function SiteSettingsForm({ settings }: SiteSettingsProps) {
  const existingSocial = (settings?.socialLinks as Record<string, string>) || {};

  const [formData, setFormData] = useState({
    companyName: settings?.companyName || 'Gaharwar Global',
    tagline:
      settings?.tagline || 'Standards · Certification · Trust',
    logoUrl: settings?.logoUrl || '/logo.png',
    email: settings?.email || 'info@gaharwarglobal.com',
    phone: settings?.phone || '+91 (0) 800-GAHARWAR',
    address:
      settings?.address ||
      'Central Operations & Regional Verification Hubs, India',
    copyrightText:
      settings?.copyrightText ||
      '© 2026 Gaharwar Global. All rights reserved. International standards conformity assessment.',
    metaTitle:
      settings?.metaTitle ||
      'Gaharwar Global – Standards, Certification & Technical Inspection',
    metaDescription:
      settings?.metaDescription ||
      'Independent standards, accredited ISO management system certification, industrial inspection, and executive auditor qualifications.',
    linkedin: existingSocial.linkedin || 'https://linkedin.com',
    twitter: existingSocial.twitter || 'https://twitter.com',
    facebook: existingSocial.facebook || 'https://facebook.com',
  });

  const [saving, setSaving] = useState(false);
  const [message, setMessage] = useState('');

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setSaving(true);
    try {
      await updateSiteSettingsAction({
        companyName: formData.companyName,
        tagline: formData.tagline,
        logoUrl: formData.logoUrl,
        email: formData.email,
        phone: formData.phone,
        address: formData.address,
        copyrightText: formData.copyrightText,
        metaTitle: formData.metaTitle,
        metaDescription: formData.metaDescription,
        socialLinks: {
          linkedin: formData.linkedin,
          twitter: formData.twitter,
          facebook: formData.facebook,
        },
      });
      setMessage(
        'Settings saved! Your header, footer, and contact details are updated live.'
      );
      setTimeout(() => setMessage(''), 3500);
    } catch (err: any) {
      alert(err.message || 'Error updating settings');
    } finally {
      setSaving(false);
    }
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-6 max-w-4xl">
      {message && (
        <div className="p-3.5 bg-emerald-500/10 border border-emerald-500/20 text-emerald-600 dark:text-emerald-400 text-sm rounded-xl font-semibold flex items-center gap-2">
          <Check size={16} /> {message}
        </div>
      )}

      <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl p-6 sm:p-8 space-y-4 shadow-sm">
        <h2 className="text-lg font-bold text-slate-900 dark:text-white pb-3 border-b border-slate-100 dark:border-slate-800">
          Brand Name &amp; Logo (Header &amp; Footer)
        </h2>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div>
            <label className="text-xs font-bold text-slate-700 dark:text-slate-300">
              Company Name
            </label>
            <input
              type="text"
              value={formData.companyName}
              onChange={(e) =>
                setFormData({ ...formData, companyName: e.target.value })
              }
              className="w-full mt-1.5 px-3 py-2 text-sm border rounded-lg bg-white dark:bg-slate-950 border-slate-300 dark:border-slate-700"
              required
            />
          </div>

          <div>
            <label className="text-xs font-bold text-slate-700 dark:text-slate-300">
              Header Tagline (under logo name)
            </label>
            <input
              type="text"
              value={formData.tagline}
              onChange={(e) =>
                setFormData({ ...formData, tagline: e.target.value })
              }
              className="w-full mt-1.5 px-3 py-2 text-sm border rounded-lg bg-white dark:bg-slate-950 border-slate-300 dark:border-slate-700"
            />
          </div>
        </div>

        <div>
          <label className="text-xs font-bold text-slate-700 dark:text-slate-300">
            Logo Image URL
          </label>
          <div className="flex items-center gap-3 mt-1.5">
            <input
              type="text"
              value={formData.logoUrl}
              onChange={(e) =>
                setFormData({ ...formData, logoUrl: e.target.value })
              }
              className="flex-1 px-3 py-2 text-sm border rounded-lg bg-white dark:bg-slate-950 border-slate-300 dark:border-slate-700"
            />
            {formData.logoUrl && (
              <img
                src={formData.logoUrl}
                alt="Logo preview"
                className="w-10 h-10 object-contain rounded-lg border border-slate-200 dark:border-slate-700 p-1 bg-slate-900"
              />
            )}
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div>
            <label className="text-xs font-bold text-slate-700 dark:text-slate-300">
              Official Contact Email
            </label>
            <input
              type="email"
              value={formData.email}
              onChange={(e) =>
                setFormData({ ...formData, email: e.target.value })
              }
              className="w-full mt-1.5 px-3 py-2 text-sm border rounded-lg bg-white dark:bg-slate-950 border-slate-300 dark:border-slate-700"
              required
            />
          </div>

          <div>
            <label className="text-xs font-bold text-slate-700 dark:text-slate-300">
              Official Phone Number
            </label>
            <input
              type="text"
              value={formData.phone}
              onChange={(e) =>
                setFormData({ ...formData, phone: e.target.value })
              }
              className="w-full mt-1.5 px-3 py-2 text-sm border rounded-lg bg-white dark:bg-slate-950 border-slate-300 dark:border-slate-700"
              required
            />
          </div>
        </div>

        <div>
          <label className="text-xs font-bold text-slate-700 dark:text-slate-300">
            Office Location / Address
          </label>
          <input
            type="text"
            value={formData.address}
            onChange={(e) =>
              setFormData({ ...formData, address: e.target.value })
            }
            className="w-full mt-1.5 px-3 py-2 text-sm border rounded-lg bg-white dark:bg-slate-950 border-slate-300 dark:border-slate-700"
            required
          />
        </div>

        <div>
          <label className="text-xs font-bold text-slate-700 dark:text-slate-300">
            Footer Copyright Notice
          </label>
          <input
            type="text"
            value={formData.copyrightText}
            onChange={(e) =>
              setFormData({ ...formData, copyrightText: e.target.value })
            }
            className="w-full mt-1.5 px-3 py-2 text-sm border rounded-lg bg-white dark:bg-slate-950 border-slate-300 dark:border-slate-700"
            required
          />
        </div>
      </div>

      <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl p-6 sm:p-8 space-y-4 shadow-sm">
        <h2 className="text-lg font-bold text-slate-900 dark:text-white pb-3 border-b border-slate-100 dark:border-slate-800">
          Social Media Links (Footer)
        </h2>
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
          <div>
            <label className="text-xs font-bold text-slate-700 dark:text-slate-300">
              LinkedIn URL
            </label>
            <input
              type="text"
              value={formData.linkedin}
              onChange={(e) =>
                setFormData({ ...formData, linkedin: e.target.value })
              }
              className="w-full mt-1.5 px-3 py-2 text-sm border rounded-lg bg-white dark:bg-slate-950 border-slate-300 dark:border-slate-700"
            />
          </div>
          <div>
            <label className="text-xs font-bold text-slate-700 dark:text-slate-300">
              Twitter / X URL
            </label>
            <input
              type="text"
              value={formData.twitter}
              onChange={(e) =>
                setFormData({ ...formData, twitter: e.target.value })
              }
              className="w-full mt-1.5 px-3 py-2 text-sm border rounded-lg bg-white dark:bg-slate-950 border-slate-300 dark:border-slate-700"
            />
          </div>
          <div>
            <label className="text-xs font-bold text-slate-700 dark:text-slate-300">
              Facebook URL
            </label>
            <input
              type="text"
              value={formData.facebook}
              onChange={(e) =>
                setFormData({ ...formData, facebook: e.target.value })
              }
              className="w-full mt-1.5 px-3 py-2 text-sm border rounded-lg bg-white dark:bg-slate-950 border-slate-300 dark:border-slate-700"
            />
          </div>
        </div>
      </div>

      <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl p-6 sm:p-8 space-y-4 shadow-sm">
        <h2 className="text-lg font-bold text-slate-900 dark:text-white pb-3 border-b border-slate-100 dark:border-slate-800">
          Google Search Title &amp; Description (SEO)
        </h2>

        <div>
          <label className="text-xs font-bold text-slate-700 dark:text-slate-300">
            Browser Tab / Google Title
          </label>
          <input
            type="text"
            value={formData.metaTitle}
            onChange={(e) =>
              setFormData({ ...formData, metaTitle: e.target.value })
            }
            className="w-full mt-1.5 px-3 py-2 text-sm border rounded-lg bg-white dark:bg-slate-950 border-slate-300 dark:border-slate-700"
            required
          />
        </div>

        <div>
          <label className="text-xs font-bold text-slate-700 dark:text-slate-300">
            Google Search Summary
          </label>
          <textarea
            rows={3}
            value={formData.metaDescription}
            onChange={(e) =>
              setFormData({ ...formData, metaDescription: e.target.value })
            }
            className="w-full mt-1.5 px-3 py-2 text-sm border rounded-lg bg-white dark:bg-slate-950 border-slate-300 dark:border-slate-700"
            required
          />
        </div>
      </div>

      <div className="flex justify-end">
        <button
          type="submit"
          disabled={saving}
          className="px-6 py-2.5 bg-blue-600 hover:bg-blue-500 text-white font-semibold text-sm rounded-xl shadow transition"
        >
          {saving ? 'Saving Settings...' : 'Save Site Settings'}
        </button>
      </div>
    </form>
  );
}
