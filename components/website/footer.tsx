import React from 'react';
import Link from 'next/link';
import { getDynamicServices, getSiteSettingsData } from '@/lib/cms-data';
import { NewsletterForm } from './newsletter-form';

export async function Footer() {
  const [settings, services] = await Promise.all([
    getSiteSettingsData(),
    getDynamicServices(),
  ]);

  const quickLinks = [
    { label: 'About Gaharwar Global', href: '/about' },
    { label: 'Conformity Services', href: '/services' },
    { label: 'Industry Coverage', href: '/industries' },
    { label: 'Training Academy', href: '/training' },
    { label: 'Audit Council', href: '/team' },
    { label: 'Technical Inquiries', href: '/contact' },
  ];

  const social = settings.socialLinks;

  return (
    <footer id="main-footer">
      <div className="w">
        <div className="footer-grid">
          <div>
            <div
              className="brand-emblem"
              style={{ marginBottom: 16, justifyContent: 'flex-start' }}
            >
              <img
                src={settings.logoUrl}
                alt={`${settings.companyName} Logo`}
                width={56}
                height={56}
              />
            </div>
            <h4 style={{ marginBottom: 6 }}>
              {settings.companyName.toUpperCase()}
            </h4>
            <p style={{ lineHeight: 1.65, marginBottom: 20 }}>
              Your accredited international partner in ISO certification,
              technical inspection, and workforce excellence.
            </p>
            <div
              style={{
                display: 'flex',
                gap: 10,
                alignItems: 'center',
                flexWrap: 'wrap',
              }}
            >
              <a
                href={social.linkedin || 'https://linkedin.com'}
                target="_blank"
                rel="noopener noreferrer"
                style={{ display: 'inline-block', padding: 0 }}
              >
                LinkedIn
              </a>
              <span>·</span>
              <a
                href={social.twitter || 'https://twitter.com'}
                target="_blank"
                rel="noopener noreferrer"
                style={{ display: 'inline-block', padding: 0 }}
              >
                Twitter/X
              </a>
              <span>·</span>
              <a
                href={social.facebook || 'https://facebook.com'}
                target="_blank"
                rel="noopener noreferrer"
                style={{ display: 'inline-block', padding: 0 }}
              >
                Facebook
              </a>
            </div>
          </div>

          <div>
            <h4>Quick Navigation</h4>
            {quickLinks.map((l) => (
              <Link key={l.href} href={l.href}>
                {l.label}
              </Link>
            ))}
          </div>

          <div>
            <h4>Core Capabilities</h4>
            {services.map((s) => (
              <Link key={s.slug} href={`/services/${s.slug}`}>
                {s.title}
              </Link>
            ))}
          </div>

          <div>
            <h4>Regulatory &amp; Subscriptions</h4>
            <Link href="/privacy">Privacy &amp; Confidentiality</Link>
            <Link href="/terms">Terms of Engagement</Link>
            <Link href="/faqs">Frequently Asked Questions</Link>
            <Link href="/quote">Request Official Quotation</Link>
            <NewsletterForm />
          </div>
        </div>

        <div className="footer-bottom">
          <span>{settings.copyrightText}</span>
          <span>Committed to IAF MLA &amp; ISO Benchmarks</span>
        </div>
      </div>
    </footer>
  );
}
