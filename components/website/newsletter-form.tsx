'use client';

import React, { useState } from 'react';

export function NewsletterForm() {
  const [email, setEmail] = useState('');
  const [subscribed, setSubscribed] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!email.trim()) return;
    setSubscribed(true);
    setEmail('');
  };

  if (subscribed) {
    return (
      <div className="newsletter-form">
        <span style={{ color: 'var(--teal)', fontSize: '0.85rem' }}>
          ✓ Subscribed to Technical Bulletins.
        </span>
      </div>
    );
  }

  return (
    <form className="newsletter-form" onSubmit={handleSubmit}>
      <input
        type="email"
        required
        value={email}
        onChange={(e) => setEmail(e.target.value)}
        placeholder="Enter work email"
        aria-label="Newsletter Email"
      />
      <button
        type="submit"
        className="btn btn-primary btn-sm"
        style={{ flexShrink: 0 }}
      >
        Join
      </button>
    </form>
  );
}
