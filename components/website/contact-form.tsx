'use client';

import React, { useState } from 'react';
import { submitContactInquiryAction } from '@/actions';
import { CheckCircle2, Send } from 'lucide-react';

export function ContactForm() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    subject: 'ISO Certification Inquiry',
    message: '',
  });

  const [loading, setLoading] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [error, setError] = useState('');

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError('');

    try {
      await submitContactInquiryAction(formData);
      setSubmitted(true);
      setFormData({
        name: '',
        email: '',
        phone: '',
        subject: 'ISO Certification Inquiry',
        message: '',
      });
    } catch (err: any) {
      setError(err.message || 'Something went wrong. Please check your inputs.');
    } finally {
      setLoading(false);
    }
  };

  if (submitted) {
    return (
      <div className="bg-emerald-950/60 border border-emerald-500/40 rounded-2xl p-8 text-center space-y-4">
        <div className="w-12 h-12 rounded-full bg-emerald-500 text-slate-900 flex items-center justify-center mx-auto">
          <CheckCircle2 size={24} />
        </div>
        <h3 className="text-xl font-bold text-white">
          Inquiry Successfully Submitted!
        </h3>
        <p className="text-slate-300 text-sm max-w-md mx-auto">
          Thank you! Your inquiry has been securely stored in our Neon database. An accredited lead auditor will review your scope and respond within 24 business hours.
        </p>
        <button
          onClick={() => setSubmitted(false)}
          className="text-xs text-teal-400 font-bold hover:underline"
        >
          Submit another message
        </button>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      {error && (
        <div className="p-3 bg-red-950/60 border border-red-500/40 text-red-300 text-xs rounded-lg">
          {error}
        </div>
      )}

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <div>
          <label className="text-xs font-bold text-slate-300 uppercase tracking-wider block mb-1">
            Full Name *
          </label>
          <input
            type="text"
            required
            value={formData.name}
            onChange={(e) => setFormData({ ...formData, name: e.target.value })}
            placeholder="e.g. Elena Vance"
            className="w-full bg-[#0b1d2d] border border-white/10 rounded-lg px-4 py-2.5 text-sm text-white focus:outline-none focus:border-teal-400"
          />
        </div>
        <div>
          <label className="text-xs font-bold text-slate-300 uppercase tracking-wider block mb-1">
            Work Email *
          </label>
          <input
            type="email"
            required
            value={formData.email}
            onChange={(e) => setFormData({ ...formData, email: e.target.value })}
            placeholder="elena@company.com"
            className="w-full bg-[#0b1d2d] border border-white/10 rounded-lg px-4 py-2.5 text-sm text-white focus:outline-none focus:border-teal-400"
          />
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <div>
          <label className="text-xs font-bold text-slate-300 uppercase tracking-wider block mb-1">
            Phone Number
          </label>
          <input
            type="tel"
            value={formData.phone}
            onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
            placeholder="+91 (0) ..."
            className="w-full bg-[#0b1d2d] border border-white/10 rounded-lg px-4 py-2.5 text-sm text-white focus:outline-none focus:border-teal-400"
          />
        </div>
        <div>
          <label className="text-xs font-bold text-slate-300 uppercase tracking-wider block mb-1">
            Scope / Service Type
          </label>
          <select
            value={formData.subject}
            onChange={(e) => setFormData({ ...formData, subject: e.target.value })}
            className="w-full bg-[#0b1d2d] border border-white/10 rounded-lg px-4 py-2.5 text-sm text-white focus:outline-none focus:border-teal-400"
          >
            <option>ISO Certification (e.g. 9001 / 14001 / 45001 / 27001)</option>
            <option>Technical Inspection & NDT Testing</option>
            <option>Lead Auditor Training Cohort</option>
            <option>ESG & Sustainability Verification</option>
            <option>Other Conformity Inquiries</option>
          </select>
        </div>
      </div>

      <div>
        <label className="text-xs font-bold text-slate-300 uppercase tracking-wider block mb-1">
          Scope Description & Audit Deadlines *
        </label>
        <textarea
          required
          rows={4}
          value={formData.message}
          onChange={(e) => setFormData({ ...formData, message: e.target.value })}
          placeholder="Please describe your facility locations, number of employees, or certification targets..."
          className="w-full bg-[#0b1d2d] border border-white/10 rounded-lg px-4 py-2.5 text-sm text-white focus:outline-none focus:border-teal-400"
        />
      </div>

      <button
        type="submit"
        disabled={loading}
        className="w-full py-3.5 bg-emerald-600 hover:bg-emerald-500 text-white font-bold text-sm rounded-lg shadow-lg shadow-emerald-600/25 transition flex items-center justify-center gap-2"
      >
        <Send size={16} />
        {loading ? 'Submitting to Lead Auditor...' : 'Submit Inquiry / Request Quote'}
      </button>
    </form>
  );
}
