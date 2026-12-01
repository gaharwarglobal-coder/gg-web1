import React from 'react';
import Link from 'next/link';
import {
  ACCRED_BADGES,
  CORE_SERVICES,
  INDUSTRIES,
  INSIGHTS_POSTS,
  INSPECTIONS,
  ISO_STANDARDS,
  PARTNER_BRANDS,
  SITE_IMAGES,
  TRAINING_COURSES,
  WHY_PILLARS,
  type CoreServiceItem,
  type InsightPostItem,
  type IsoStandardItem,
  type TrainingCourseItem,
} from '@/lib/site-data';
import { IsoSeal } from './iso-seal';
import { TrainingSectionClient } from './training-section-client';
import { InquiryForm } from './inquiry-form';
import { AboutPhoto } from './about-photo';

function SectionHeader({
  eyebrow,
  title,
  desc,
}: {
  eyebrow: string;
  title: string;
  desc?: string;
}) {
  return (
    <div className="sec-head reveal-up">
      <div className="eyebrow">{eyebrow}</div>
      <h2>{title}</h2>
      {desc && <p>{desc}</p>}
    </div>
  );
}

function ServiceIconSvg({ iconKey }: { iconKey: string }) {
  switch (iconKey) {
    case 'search':
      return (
        <svg viewBox="0 0 24 24">
          <circle cx="11" cy="11" r="7" />
          <path d="M21 21l-5-5" />
        </svg>
      );
    case 'flask':
      return (
        <svg viewBox="0 0 24 24">
          <path d="M9 3h6M10 3v6L4 19a2 2 0 002 3h12a2 2 0 002-3l-6-10V3" />
        </svg>
      );
    case 'clip':
      return (
        <svg viewBox="0 0 24 24">
          <rect x="6" y="4" width="12" height="17" rx="2" />
          <path d="M9 4V3h6v1M9 11h6M9 15h4" />
        </svg>
      );
    case 'cap':
      return (
        <svg viewBox="0 0 24 24">
          <path d="M2 9l10-5 10 5-10 5z" />
          <path d="M6 11v5c3 3 9 3 12 0v-5" />
        </svg>
      );
    case 'leaf':
      return (
        <svg viewBox="0 0 24 24">
          <path d="M5 19C5 9 11 4 20 4c0 9-5 15-15 15zM5 19l8-8" />
        </svg>
      );
    default:
      return (
        <svg viewBox="0 0 24 24">
          <path d="M12 3l8 3v6c0 5-3.5 8-8 9-4.5-1-8-4-8-9V6z" />
          <path d="M9 12l2 2 4-4" />
        </svg>
      );
  }
}

export function HomeHeroSection({ config = {} }: { config?: Record<string, any> }) {
  const badge =
    config.badge || 'ACCREDITED QUALITY & STANDARDS PARTNER • ISO/IEC 17021-1';
  const heading = config.heading || 'Building Trust Through';
  const accentText = config.accentText || 'Quality, Standards';
  const headingSuffix = config.headingSuffix || '& Global Conformity.';
  const description =
    config.description ||
    'Empowering forward-thinking enterprises with globally recognized ISO certification, independent technical inspection, accredited auditor training, and sustainability ESG assurance.';
  const heroImageUrl = config.heroImageUrl || SITE_IMAGES.hero;
  const statBadgeValue = config.statBadgeValue || '99.8%';
  const statBadgeLabel = config.statBadgeLabel || 'First-Time Compliance';
  const cardTitle = config.cardTitle || 'Accredited Global Conformity';
  const cardSubtitle = config.cardSubtitle || 'ISO/IEC 17021-1 CERTIFIED REGISTRAR';
  const cardRating = config.cardRating || '4.95 / 5.0';
  const cardRatingLabel = config.cardRatingLabel || 'Global Client Satisfaction';
  const cardChecklist: string[] = Array.isArray(config.cardChecklist)
    ? config.cardChecklist
    : [
        '100% Impartial Third-Party Assessment',
        'IRCA & IAF Benchmark Aligned',
        'Specialized Industrial & NDT Technical Audits',
        'Rapid Turnaround & Transparent Process',
      ];
  const buttons: { label: string; href: string }[] = Array.isArray(config.buttons)
    ? config.buttons
    : [
        { label: 'Explore Services & Standards', href: '/services' },
        { label: 'Request Audit Proposal', href: '/quote' },
      ];
  const credibilityItems: { title: string; subtitle: string }[] =
    Array.isArray(config.items)
      ? config.items
      : [
          { title: '100% Impartial', subtitle: 'Third-Party Oversight' },
          { title: 'IRCA Aligned', subtitle: 'Lead Auditor Training' },
          { title: 'Global Recognition', subtitle: 'Accepted Worldwide' },
        ];

  return (
    <section className="hero-balanced">
      <div
        className="hero-balanced-bg"
        style={
          config.backgroundImageUrl
            ? ({
                ['--hero-bg-photo' as string]: `url('${config.backgroundImageUrl}')`,
              } as React.CSSProperties)
            : undefined
        }
      />
      <div className="hero-balanced-grid-lines" />
      <div className="w" style={{ position: 'relative', zIndex: 3 }}>
        <div className="hero-balanced-layout">
          <div>
            <div className="hero-kicker-pill">
              <span className="pulse-dot" />
              <span>{badge}</span>
            </div>

            <h1 className="hero-headline">
              {heading} <br />
              <span className="hero-accent-text">{accentText}</span> <br />
              {headingSuffix}
            </h1>

            <p className="hero-subheadline">{description}</p>

            <div className="hero-action-buttons">
              {buttons[0] && (
                <Link className="btn btn-primary" href={buttons[0].href || '/services'}>
                  <span>{buttons[0].label}</span>
                  <svg
                    width="18"
                    height="18"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2.2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  >
                    <path d="M5 12h14M12 5l7 7-7 7" />
                  </svg>
                </Link>
              )}
              {buttons[1] && (
                <Link className="btn btn-outline" href={buttons[1].href || '/quote'}>
                  {buttons[1].label}
                </Link>
              )}
            </div>

            <div className="hero-jumper-strip">
              <span className="jumper-title">Fast Standards Access:</span>
              <div className="jumper-chips">
                <Link className="hero-chip-link active" href="/standards/9001">
                  ISO 9001 Quality
                </Link>
                <Link className="hero-chip-link" href="/standards/14001">
                  ISO 14001 Environment
                </Link>
                <Link className="hero-chip-link" href="/standards/45001">
                  ISO 45001 Health &amp; Safety
                </Link>
                <Link className="hero-chip-link" href="/standards/27001">
                  ISO 27001 InfoSec
                </Link>
                <Link className="hero-chip-link" href="/standards/16949">
                  IATF 16949 Auto
                </Link>
                <Link
                  className="hero-chip-link"
                  href="/inspections/oil-gas-inspection"
                >
                  NDT Testing
                </Link>
              </div>
            </div>

            <div className="hero-credibility-dock">
              {credibilityItems.map((item, idx) => (
                <React.Fragment key={`${item.title}-${idx}`}>
                  {idx > 0 && <div className="cred-dock-divider" />}
                  <div className="cred-dock-item">
                    <div className="cred-dock-icon">
                      <svg
                        viewBox="0 0 24 24"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="2"
                      >
                        {idx === 0 ? (
                          <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" />
                        ) : idx === 1 ? (
                          <>
                            <path d="M22 11.08V12a10 10 0 1 1-5.93-9.14" />
                            <polyline points="22 4 12 14.01 9 11.01" />
                          </>
                        ) : (
                          <>
                            <circle cx="12" cy="12" r="10" />
                            <path d="M2 12h20M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z" />
                          </>
                        )}
                      </svg>
                    </div>
                    <div className="cred-dock-meta">
                      <strong>{item.title}</strong>
                      <span>{item.subtitle}</span>
                    </div>
                  </div>
                </React.Fragment>
              ))}
            </div>
          </div>

          <div className="hero-visual-frame">
            <div className="hero-photo-container">
              <img
                src={heroImageUrl}
                alt="Gaharwar Global Certified Inspection Engineers"
                loading="eager"
              />
              <div className="hero-photo-gradient" />
            </div>

            <div className="hero-stat-badge-float">
              <b>{statBadgeValue}</b>
              <span>{statBadgeLabel}</span>
            </div>

            <div className="hero-floating-card">
              <div className="hfc-header">
                <div className="hfc-title-group">
                  <h3>{cardTitle}</h3>
                  <span>{cardSubtitle}</span>
                </div>
                <div className="hfc-stamp">
                  <svg viewBox="0 0 40 40" fill="none">
                    <circle
                      cx="20"
                      cy="20"
                      r="18"
                      stroke="var(--teal)"
                      strokeWidth="1.5"
                      strokeDasharray="3 2"
                    />
                    <circle
                      cx="20"
                      cy="20"
                      r="14"
                      fill="var(--bg-card)"
                      stroke="var(--teal)"
                      strokeWidth="1.5"
                    />
                    <path
                      d="M14 20l4 4 8-9"
                      stroke="var(--teal)"
                      strokeWidth="2.2"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    />
                  </svg>
                </div>
              </div>

              <ul className="hfc-list">
                {cardChecklist.map((line) => (
                  <li key={line}>
                    <svg viewBox="0 0 20 20" fill="currentColor">
                      <path
                        fillRule="evenodd"
                        d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z"
                        clipRule="evenodd"
                      />
                    </svg>
                    {line}
                  </li>
                ))}
              </ul>

              <div className="hfc-footer">
                <div className="hfc-stars">★★★★★</div>
                <div className="hfc-rating">
                  <strong>{cardRating}</strong> {cardRatingLabel}
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export function MetricsStrip({ config = {} }: { config?: Record<string, any> }) {
  const items: { value: string; unit: string; label: string }[] =
    Array.isArray(config.items)
      ? config.items
      : [
          { value: '25', unit: '+', label: 'Years of Multidisciplinary Experience' },
          { value: '14', unit: '+', label: 'Accredited ISO Management Standards' },
          { value: '100', unit: '%', label: 'Impartial Third-Party Assessments' },
          { value: '10000', unit: '+', label: 'Certified Lead Auditors Worldwide' },
        ];

  return (
    <div className="metrics-strip">
      <div className="w">
        <div className="metrics-grid">
          {items.map((item, idx) => {
            const numericVal = parseInt(String(item.value).replace(/,/g, ''), 10);
            const displayVal = Number.isNaN(numericVal)
              ? item.value
              : numericVal >= 1000
              ? numericVal.toLocaleString()
              : String(numericVal);
            return (
              <div key={`${item.label}-${idx}`} className="metric-col">
                <div className="metric-num">
                  <span className="counter" data-target={numericVal || 0}>
                    {displayVal}
                  </span>
                  <span className="unit">{item.unit}</span>
                </div>
                <div className="metric-label">{item.label}</div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}

export function HomeAboutSection({ config = {} }: { config?: Record<string, any> }) {
  const badge = config.badge || 'ABOUT GAHARWAR GLOBAL';
  const heading =
    config.heading ||
    'Your Trusted Partner in Global Quality & Technical Assurance';
  const quote =
    config.subheading ||
    '"We safeguard organizational reputation by delivering independent, unimpeachable audits recognized across global markets."';
  const description =
    config.description ||
    'Gaharwar Global operates at the intersection of international regulatory compliance and industrial operational distinction. Our accredited auditors and Level III inspection engineers assess complex assets, supply chains, and management systems across energy, manufacturing, infrastructure, and technology.';
  const imageUrl = config.imageUrl || SITE_IMAGES.about;
  const buttonLabel = config.buttonLabel || 'Learn More About Our Governance';
  const buttonHref = config.buttonHref || '/about';
  const highlights: { title: string; description: string }[] = Array.isArray(
    config.items
  )
    ? config.items
    : [
        {
          title: '100% Impartiality',
          description: 'Governed by strict ISO/IEC 17021 codes of conduct',
        },
        {
          title: 'Global Portability',
          description:
            'Certificates aligned with international trade recognition',
        },
      ];

  return (
    <section className="sec" id="sec-about">
      <div className="w">
        <div className="about-editorial-grid">
          <div className="reveal-up">
            <div className="eyebrow">{badge}</div>
            <h2 className="section-title">{heading}</h2>
            <p className="about-quote">{quote}</p>
            <p
              style={{
                color: 'var(--tx-muted)',
                fontSize: '1.05rem',
                lineHeight: 1.75,
              }}
            >
              {description}
            </p>
            <div className="about-highlights">
              {highlights.map((hl) => (
                <div key={hl.title} className="about-hl-item">
                  <b>{hl.title}</b>
                  <span>{hl.description}</span>
                </div>
              ))}
            </div>
            <div style={{ marginTop: 32 }}>
              <Link className="btn btn-outline" href={buttonHref}>
                {buttonLabel} →
              </Link>
            </div>
          </div>

          <div className="about-photo-wrapper reveal-up">
            <AboutPhoto src={imageUrl} alt="Gaharwar Global Technical Laboratory" />
          </div>
        </div>
      </div>
    </section>
  );
}

export function IsoCertSection({
  config = {},
  standards,
}: {
  config?: Record<string, any>;
  standards?: IsoStandardItem[];
}) {
  const list: IsoStandardItem[] =
    standards || (Array.isArray(config.items) ? config.items : ISO_STANDARDS);

  return (
    <section className="sec" id="sec-iso">
      <div className="w">
        <SectionHeader
          eyebrow={config.badge || 'INTERNATIONAL CONFORMITY'}
          title={config.heading || 'Accredited ISO Management Certifications'}
          desc={
            config.description ||
            'Impartial third-party assessment conforming to international IAF MLA benchmarks and regulatory codes.'
          }
        />
        <div className="iso-grid reveal-up">
          {list.map((c, idx) => (
            <Link
              key={`${c.code}-${idx}`}
              className="iso-card"
              href={`/standards/${c.code}`}
              style={{ ['--iso-accent' as string]: c.color }}
            >
              <IsoSeal code={c.code} color={c.color} type={c.type} />
              <div className="iso-card-meta">
                <h3>{c.title}</h3>
                <p>{c.subtitle}</p>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}

export function CoreServicesSection({
  config = {},
  services = CORE_SERVICES,
}: {
  config?: Record<string, any>;
  services?: CoreServiceItem[];
}) {
  return (
    <section className="sec sec-alt" id="sec-services">
      <div className="w">
        <SectionHeader
          eyebrow={config.badge || 'SPECIALIZED CAPABILITIES'}
          title={config.heading || 'Comprehensive Technical Assurance'}
          desc={
            config.description ||
            'From statutory management system certifications to critical engineering NDT inspections.'
          }
        />
        <div className="services-editorial-grid reveal-up">
          {services.map((s) => (
            <Link
              key={s.slug}
              className="service-editorial-card"
              href={`/services/${s.slug}`}
            >
              <div className="sec-media">
                <img src={s.image} alt={s.title} loading="lazy" />
                <div className="sec-icon-pin">
                  <ServiceIconSvg iconKey={s.iconKey} />
                </div>
              </div>
              <div className="sec-content">
                <h3>{s.title}</h3>
                <p>{s.description}</p>
                <span className="sec-link">Explore Service Scope →</span>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}

export function IndustriesSection({
  config = {},
  industries,
}: {
  config?: Record<string, any>;
  industries?: typeof INDUSTRIES;
}) {
  const list =
    industries || (Array.isArray(config.items) ? config.items : INDUSTRIES);

  return (
    <section className="sec" id="sec-industries">
      <div className="w">
        <SectionHeader
          eyebrow={config.badge || 'CROSS-SECTORAL ASSURANCE'}
          title={config.heading || 'Engineered for Global Industries'}
          desc={
            config.description ||
            'Tailored conformity solutions aligned with high-consequence statutory and operational environments.'
          }
        />
        <div className="industry-grid reveal-up">
          {list.map((ind: any, idx: number) => (
            <Link
              key={`${ind.slug}-${idx}`}
              className="industry-tile"
              href={`/industries/${ind.slug}`}
              style={{ backgroundImage: `url('${ind.image}')` }}
            >
              <div className="tile-inner">
                <span className="tile-num">
                  {ind.sectorCode || `SECTOR 0${idx + 1}`}
                </span>
                <h3 className="tile-title">{ind.name}</h3>
                <span className="tile-arrow">View Solutions →</span>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}

export function InspectionSection({
  config = {},
  inspections,
}: {
  config?: Record<string, any>;
  inspections?: Array<{
    name: string;
    slug: string;
    image: string;
    tag?: string;
    description?: string;
  }>;
}) {
  const list =
    inspections || (Array.isArray(config.items) ? config.items : INSPECTIONS);

  return (
    <section className="sec sec-alt" id="sec-inspection">
      <div className="w">
        <SectionHeader
          eyebrow={config.badge || 'ASSET INTEGRITY & NDT'}
          title={config.heading || 'Independent Technical Inspection'}
          desc={
            config.description ||
            'On-site technical evaluation, structural integrity audits, and non-destructive testing.'
          }
        />
        <div className="inspection-grid reveal-up">
          {list.map((item: any, idx: number) => (
            <Link
              key={`${item.slug}-${idx}`}
              className="inspection-card"
              href={`/inspections/${item.slug}`}
            >
              <div className="inspection-media">
                <img src={item.image} alt={item.name} loading="lazy" />
                <span className="inspection-tag">
                  {item.tag || 'Third-Party Inspection'}
                </span>
              </div>
              <div className="inspection-body">
                <h3>{item.name}</h3>
                <p>
                  {item.description ||
                    'Comprehensive technical inspection, ultrasonic NDT, asset condition monitoring, and safety verification certificates.'}
                </p>
                <span className="sec-link">Learn More →</span>
              </div>
            </Link>
          ))}
        </div>
        <div style={{ marginTop: 42, textAlign: 'center' }}>
          <Link
            className="btn btn-primary"
            href={config.buttonHref || '/quote'}
          >
            {config.buttonLabel || 'Request On-Site Inspection'}
          </Link>
        </div>
      </div>
    </section>
  );
}

export function TrainingSection({
  config = {},
  courses,
}: {
  config?: Record<string, any>;
  courses?: TrainingCourseItem[];
}) {
  const list: TrainingCourseItem[] =
    courses || (Array.isArray(config.items) ? config.items : TRAINING_COURSES);

  return (
    <section className="sec" id="sec-training">
      <div className="w">
        <SectionHeader
          eyebrow={config.badge || 'EXECUTIVE ACADEMY'}
          title={config.heading || 'Accredited Lead Auditor Qualifications'}
          desc={
            config.description ||
            'Certified training programs benchmarked against international IRCA and Exemplar Global standards.'
          }
        />
        <TrainingSectionClient courses={list} />
        <div style={{ marginTop: 42, textAlign: 'center' }}>
          <Link
            className="btn btn-outline"
            href={config.buttonHref || '/calendar'}
          >
            {config.buttonLabel || 'Explore Training Calendar & Cohorts'} →
          </Link>
        </div>
      </div>
    </section>
  );
}

export function WhyChooseUsSection({
  config = {},
}: {
  config?: Record<string, any>;
}) {
  const items: { title: string; description: string }[] = Array.isArray(
    config.items
  )
    ? config.items
    : WHY_PILLARS.map((w) => ({ title: w[0], description: w[1] }));

  return (
    <section className="sec sec-alt" id="sec-why">
      <div className="w">
        <SectionHeader
          eyebrow={config.badge || 'THE GAHARWAR ASSURANCE'}
          title={config.heading || 'Why Leading Organizations Choose Us'}
          desc={
            config.description ||
            'Independent integrity, technical proficiency, and global regulatory credibility.'
          }
        />
        <div className="why-editorial-grid reveal-up">
          {items.map((w, i) => (
            <div key={`${w.title}-${i}`} className="why-card">
              <span className="why-num">PILLAR 0{i + 1}</span>
              <h3>{w.title}</h3>
              <p>{w.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export function AccreditationSection({
  config = {},
}: {
  config?: Record<string, any>;
}) {
  const badges = Array.isArray(config.items) ? config.items : ACCRED_BADGES;

  return (
    <section className="sec" id="sec-accred">
      <div className="w">
        <SectionHeader
          eyebrow={config.badge || 'GLOBAL RECOGNITION'}
          title={config.heading || 'Accreditation & Standards Alignment'}
          desc={
            config.description ||
            "Meeting the world's most demanding conformity frameworks."
          }
        />
        <div className="accred-row reveal-up">
          {badges.map((b: any, idx: number) => (
            <div key={`${b.title}-${idx}`} className="accred-box">
              <svg
                viewBox="0 0 24 24"
                fill="none"
                stroke={b.color || ACCRED_BADGES[idx % 4].color}
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
                dangerouslySetInnerHTML={{
                  __html: b.icon || ACCRED_BADGES[idx % 4].icon,
                }}
              />
              <h4>{b.title}</h4>
              <p>{b.sub}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export function PartnersMarquee({ config = {} }: { config?: Record<string, any> }) {
  const brands = Array.isArray(config.items) ? config.items : PARTNER_BRANDS;
  const doubled = [...brands, ...brands];

  return (
    <section className="marquee-container" aria-label="Partner Logos">
      <div className="marquee-track">
        {doubled.map((b: any, idx: number) => (
          <div key={`${b.name}-${idx}`} className="partner-logo-box">
            <svg viewBox="0 0 160 50" xmlns="http://www.w3.org/2000/svg">
              <text
                x="50%"
                y="54%"
                dominantBaseline="middle"
                textAnchor="middle"
                fontFamily="Manrope, sans-serif"
                fontWeight="800"
                fontSize="16"
                fill="var(--tx)"
                letterSpacing="1"
              >
                {b.name}
              </text>
              <text
                x="50%"
                y="82%"
                dominantBaseline="middle"
                textAnchor="middle"
                fontFamily="Plus Jakarta Sans, sans-serif"
                fontWeight="600"
                fontSize="8"
                fill="var(--tx-muted)"
                letterSpacing="0.5"
              >
                {b.sub}
              </text>
            </svg>
          </div>
        ))}
      </div>
    </section>
  );
}

export function InsightsSection({
  config = {},
  posts = INSIGHTS_POSTS,
}: {
  config?: Record<string, any>;
  posts?: InsightPostItem[];
}) {
  const list = posts.length > 0 ? posts : INSIGHTS_POSTS;
  const featured = list[0];
  const supporting = list.slice(1, 4);

  return (
    <section className="sec sec-alt" id="sec-insights">
      <div className="w">
        <SectionHeader
          eyebrow={config.badge || 'EDITORIAL & REGULATORY'}
          title={config.heading || 'Latest Technical Insights & Bulletins'}
          desc={
            config.description ||
            "Perspectives from Gaharwar Global's audit directorate."
          }
        />
        <div className="insights-magazine-grid reveal-up">
          <Link
            className="featured-article-card"
            href={`/blog/${featured.slug}`}
          >
            <div className="fac-media">
              <img src={featured.image} alt={featured.title} loading="lazy" />
            </div>
            <div className="fac-body">
              <div className="meta">
                <span className="course-pill blue">{featured.category}</span>
                <span className="course-pill green">{featured.readTime}</span>
              </div>
              <h3>{featured.title}</h3>
              <p>{featured.excerpt}</p>
              <span className="sec-link">Read Full Briefing →</span>
            </div>
          </Link>

          <div className="supporting-articles-stack">
            {supporting.map((p) => (
              <Link
                key={p.slug}
                className="supporting-article-item"
                href={`/blog/${p.slug}`}
              >
                <div className="sai-media">
                  <img src={p.image} alt={p.title} loading="lazy" />
                </div>
                <div className="sai-content">
                  <h4>{p.title}</h4>
                  <span>
                    {p.category} · {p.date}
                  </span>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

export function ExecutiveCtaSection({
  config = {},
}: {
  config?: Record<string, any>;
}) {
  const buttons: { label: string; href: string }[] = Array.isArray(config.buttons)
    ? config.buttons
    : [
        { label: 'Request Official Quotation', href: '/quote' },
        { label: 'Contact Technical Desk', href: '/contact' },
      ];

  return (
    <section className="executive-cta">
      <div className="w reveal-up">
        <h2>
          {config.heading ||
            'Ready to Strengthen Your Operational Excellence?'}
        </h2>
        <p>
          {config.description ||
            'Connect with our technical directorate to discuss accredited ISO certification, industrial plant inspections, or corporate auditor training programs.'}
        </p>
        <div className="cta-group">
          {buttons[0] && (
            <Link className="btn btn-primary" href={buttons[0].href || '/quote'}>
              {buttons[0].label}
            </Link>
          )}
          {buttons[1] && (
            <Link className="btn btn-outline" href={buttons[1].href || '/contact'}>
              {buttons[1].label}
            </Link>
          )}
        </div>
      </div>
    </section>
  );
}

export function TechnicalDeskContactSection({
  config = {},
  email = 'info@gaharwarglobal.com',
  phone = '+91 (0) 800-GAHARWAR',
  address = 'Central Operations & Regional Verification Hubs',
}: {
  config?: Record<string, any>;
  email?: string;
  phone?: string;
  address?: string;
}) {
  return (
    <section className="sec" id="sec-contact">
      <div className="w">
        <SectionHeader
          eyebrow={config.badge || 'TECHNICAL DESK'}
          title={config.heading || 'Initiate an Inspection or Audit Inquiry'}
          desc={
            config.description ||
            'Connect directly with our regional audit coordinators and lead engineers.'
          }
        />
        <div className="about-editorial-grid reveal-up">
          <InquiryForm />
          <div>
            <div className="why-card" style={{ padding: 32, marginBottom: 20 }}>
              <h3 style={{ marginBottom: 16 }}>
                {config.directorateTitle || 'Global Audit Directorate'}
              </h3>
              <p style={{ marginBottom: 12 }}>
                <strong>Direct Technical Desk:</strong> {phone}
                <br />
                <strong>Auditing Coordinator:</strong>{' '}
                {config.auditEmail || 'audits@gaharwarglobal.com'}
                <br />
                <strong>General Inquiries:</strong> {email}
                <br />
                <strong>Corporate Locations:</strong> {address}
              </p>
              <div
                style={{
                  marginTop: 18,
                  display: 'flex',
                  gap: 8,
                  flexWrap: 'wrap',
                }}
              >
                <span className="course-pill green">
                  ✓ IAF Standards Aligned
                </span>
                <span className="course-pill blue">
                  ✓ ISO/IEC 17021 Body
                </span>
              </div>
            </div>
            <div
              className="about-photo-wrapper"
              style={{ aspectRatio: '16/9', height: 200 }}
            >
              <img
                src={config.imageUrl || SITE_IMAGES.vision}
                alt="Corporate Office"
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export function PageHeaderTemplate({
  title,
  subtitle,
  breadcrumb,
  breadcrumbHref,
  children,
}: {
  title: string;
  subtitle?: string;
  breadcrumb?: string;
  breadcrumbHref?: string;
  children: React.ReactNode;
}) {
  return (
    <>
      <div className="page-header">
        <div className="w">
          <h1>{title}</h1>
          {subtitle && <p>{subtitle}</p>}
        </div>
      </div>
      <div className="breadcrumbs-bar">
        <div className="w">
          <Link href="/">Home</Link> ›{' '}
          {breadcrumb && (
            <>
              {breadcrumbHref ? (
                <Link href={breadcrumbHref}>{breadcrumb}</Link>
              ) : (
                <span>{breadcrumb}</span>
              )}{' '}
              ›{' '}
            </>
          )}
          <span>{title}</span>
        </div>
      </div>
      {children}
    </>
  );
}

export function DetailBodyTemplate({
  title,
  items,
  imageUrl,
  showCta = true,
}: {
  title: string;
  items?: string[];
  imageUrl?: string;
  showCta?: boolean;
}) {
  const milestones = items || [
    'Preliminary Scope Analysis & Gap Assessment',
    'Documentation Review & Stage-1 Audit',
    'On-Site Technical Verification & Stage-2 Evaluation',
    'Official Certification Issuance & Annual Surveillance',
  ];

  const stages = [
    [
      '01. Discovery',
      'Initial consultation, requirement definition, and gap review.',
    ],
    [
      '02. Proposal',
      'Transparent scope definition, timelines, and competitive audit costing.',
    ],
    [
      '03. Verification',
      'Rigorous on-site evaluation by certified IRCA lead auditors.',
    ],
    [
      '04. Certification',
      'Formal accredited certificate delivery and surveillance support.',
    ],
  ];

  return (
    <>
      <section className="sec">
        <div className="w">
          <div className="about-editorial-grid">
            <div>
              <p
                style={{
                  fontSize: '1.1rem',
                  lineHeight: 1.75,
                  marginBottom: 22,
                }}
              >
                Gaharwar Global delivers world-class accredited solutions
                designed to help organizations fulfill statutory requirements,
                achieve global market access, and enhance continuous operational
                quality.
              </p>
              <h3 style={{ marginTop: 24, marginBottom: 14 }}>
                Key Audit &amp; Delivery Milestones:
              </h3>
              <ul className="check-list">
                {milestones.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
              <div style={{ marginTop: 32 }}>
                <Link className="btn btn-primary" href="/quote">
                  Request Official Proposal
                </Link>
              </div>
            </div>

            <div className="about-photo-wrapper">
              <img
                src={imageUrl || SITE_IMAGES.services.certification}
                alt={title}
                loading="lazy"
              />
            </div>
          </div>

          <div className="why-editorial-grid" style={{ marginTop: 56 }}>
            {stages.map((x) => (
              <div key={x[0]} className="why-card">
                <span className="why-num">STAGE {x[0].slice(0, 2)}</span>
                <h3>{x[0].slice(4)}</h3>
                <p>{x[1]}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
      {showCta && <ExecutiveCtaSection />}
    </>
  );
}
