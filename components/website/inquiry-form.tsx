'use client';

import React, { useState } from 'react';
import { CORE_SERVICES } from '@/lib/site-data';
import { submitContactInquiryAction } from '@/actions';

interface InquiryFormProps {
  isQuote?: boolean;
}

export function InquiryForm({ isQuote = false }: InquiryFormProps) {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [company, setCompany] = useState('');
  const [subject, setSubject] = useState(CORE_SERVICES[0].title);
  const [message, setMessage] = useState('');
  const [errors, setErrors] = useState<{
    name?: string;
    email?: string;
    message?: string;
    submit?: string;
  }>({});
  const [submitting, setSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    const nextErrors: typeof errors = {};

    if (!name.trim() || name.trim().length < 2) {
      nextErrors.name = 'Required';
    }
    if (!email.trim() || !/^\S+@\S+\.\S+$/.test(email.trim())) {
      nextErrors.email = 'Please enter a valid work email';
    }
    if (!isQuote && (!message.trim() || message.trim().length < 5)) {
      nextErrors.message = 'Required (at least 5 characters)';
    }

    if (Object.keys(nextErrors).length > 0) {
      setErrors(nextErrors);
      return;
    }

    setErrors({});
    setSubmitting(true);
    try {
      const fullMessage = company.trim()
        ? `Organization: ${company.trim()}\n\n${message.trim() || 'Quotation request submitted.'}`
        : message.trim() || 'Quotation request submitted.';

      await submitContactInquiryAction({
        name: name.trim(),
        email: email.trim(),
        phone: phone.trim() || undefined,
        subject: isQuote ? `Quotation: ${subject}` : subject,
        message: fullMessage,
      });

      setSubmitted(true);
      setName('');
      setEmail('');
      setPhone('');
      setCompany('');
      setMessage('');
    } catch {
      setErrors({
        submit:
          'Unable to submit right now. Please try again or email info@gaharwarglobal.com.',
      });
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <form className="gg-form" onSubmit={handleSubmit} noValidate>
      <div className="row2">
        <div>
          <label>Full Name *</label>
          <input
            name="n"
            value={name}
            onChange={(e) => setName(e.target.value)}
            placeholder="e.g. Elena Vance"
            required
          />
          <div className="err">{errors.name || ''}</div>
        </div>
        <div>
          <label>Work Email *</label>
          <input
            name="e"
            type="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="elena@company.com"
            required
          />
          <div className="err">{errors.email || ''}</div>
        </div>
      </div>

      <div className="row2">
        <div>
          <label>Phone Number</label>
          <input
            name="p"
            type="tel"
            value={phone}
            onChange={(e) => setPhone(e.target.value)}
            placeholder="+91 ..."
          />
        </div>
        <div>
          <label>Company / Organization</label>
          <input
            name="c"
            value={company}
            onChange={(e) => setCompany(e.target.value)}
            placeholder="Enterprise Name"
          />
        </div>
      </div>

      <div>
        <label>Service or Standard Required</label>
        <select value={subject} onChange={(e) => setSubject(e.target.value)}>
          {CORE_SERVICES.map((s) => (
            <option key={s.slug} value={s.title}>
              {s.title}
            </option>
          ))}
          <option value="Specific ISO Standard (e.g. ISO 9001 / 14001 / 27001)">
            Specific ISO Standard (e.g. ISO 9001 / 14001 / 27001)
          </option>
          <option value="Custom Inspection / Non-Destructive Testing">
            Custom Inspection / Non-Destructive Testing
          </option>
          <option value="Lead Auditor Training Cohort">
            Lead Auditor Training Cohort
          </option>
        </select>
      </div>

      <div>
        <label>Scope Description {isQuote ? '' : '*'}</label>
        <textarea
          name="m"
          rows={4}
          value={message}
          onChange={(e) => setMessage(e.target.value)}
          placeholder="Detail your certification scope, manufacturing facility locations, or audit deadlines..."
          required={!isQuote}
        />
        <div className="err">{errors.message || ''}</div>
      </div>

      <button
        type="submit"
        disabled={submitting}
        className="btn btn-primary"
        style={{ marginTop: 6, opacity: submitting ? 0.7 : 1 }}
      >
        {submitting
          ? 'Submitting...'
          : isQuote
          ? 'Submit Quotation Request'
          : 'Send Message to Lead Auditor'}
      </button>

      {errors.submit && <div className="err">{errors.submit}</div>}

      {submitted && (
        <div className="ok">
          ✓ Thank you! Your submission has been securely routed to Gaharwar
          Global&apos;s audit coordinators. A technical lead will respond within
          24 business hours.
        </div>
      )}
    </form>
  );
}
