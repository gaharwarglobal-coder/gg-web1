'use client';

import React, { useEffect, useRef, useState } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import type { NavMenuItem, SearchEntry } from '@/lib/site-data';
import { useTheme } from '@/components/website/theme-provider';

interface NavbarClientProps {
  companyName: string;
  tagline: string;
  logoUrl: string;
  email: string;
  phone: string;
  navMenus: NavMenuItem[];
  searchIndex: SearchEntry[];
}

export function NavbarClient({
  companyName,
  tagline,
  logoUrl,
  email,
  phone,
  navMenus,
  searchIndex,
}: NavbarClientProps) {
  const pathname = usePathname();
  const { theme, toggleTheme } = useTheme();
  const [scrolled, setScrolled] = useState(false);
  const [showBackToTop, setShowBackToTop] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const [query, setQuery] = useState('');
  const searchInputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    setMobileOpen(false);
    setSearchOpen(false);
  }, [pathname]);

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 20);
      setShowBackToTop(window.scrollY > 500);
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setSearchOpen(false);
        setMobileOpen(false);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, []);

  useEffect(() => {
    if (searchOpen) {
      setTimeout(() => searchInputRef.current?.focus(), 20);
    }
  }, [searchOpen]);

  const trimmed = query.trim().toLowerCase();
  const results = trimmed
    ? searchIndex
        .filter((item) => item.title.toLowerCase().includes(trimmed))
        .slice(0, 8)
    : [];

  return (
    <>
      <div className="top-bar">
        <div className="w">
          <div className="top-bar-left">
            <span>✉ {email}</span>
            <span>☎ {phone}</span>
          </div>
          <div className="top-bar-right">
            <span>IAF MLA Standards Alignment · ISO/IEC 17021 Body</span>
            <span>·</span>
            <Link href="/contact">Global Operations</Link>
            <span>·</span>
            <Link href="/admin/dashboard">Admin Portal</Link>
          </div>
        </div>
      </div>

      <header id="main-header" className={scrolled ? 'scrolled' : undefined}>
        <div className="w nav-wrap">
          <Link
            className="brand-logo"
            href="/"
            aria-label={`${companyName} Home`}
          >
            <div className="brand-emblem">
              <img
                src={logoUrl}
                alt={`${companyName} Logo`}
                width={56}
                height={56}
              />
            </div>
            <div className="brand-meta">
              <b>{companyName.toUpperCase()}</b>
              <small>{tagline}</small>
            </div>
          </Link>

          <nav
            id="main-nav"
            aria-label="Primary Navigation"
            className={mobileOpen ? 'active' : undefined}
          >
            <ul id="nav-list">
              {navMenus.map((item) => (
                <li key={item.label}>
                  <Link href={item.href}>
                    {item.label}
                    {item.children && item.children.length > 0 && (
                      <>
                        {' '}
                        <span className="nav-arrow">▾</span>
                      </>
                    )}
                  </Link>
                  {item.children && item.children.length > 0 && (
                    <div
                      className={`mega-menu${item.twoColumn ? ' c2' : ''}`}
                    >
                      {item.children.map((sub) => (
                        <Link key={`${sub.href}-${sub.label}`} href={sub.href}>
                          {sub.label}
                        </Link>
                      ))}
                    </div>
                  )}
                </li>
              ))}
            </ul>
          </nav>

          <div className="header-controls">
            <button
              type="button"
              className="btn-icon"
              id="search-open-btn"
              aria-label="Search"
              title="Search standards & services"
              onClick={() => setSearchOpen(true)}
            >
              ⌕
            </button>
            <button
              type="button"
              className="btn-icon"
              id="theme-toggle-btn"
              aria-label={`Switch to ${theme === 'dark' ? 'light' : 'dark'} mode`}
              title={`Toggle dark/light mode (currently ${theme})`}
              onClick={toggleTheme}
            >
              {theme === 'dark' ? '◐' : '◑'}
            </button>
            <Link className="btn btn-primary btn-sm nv-btn" href="/quote">
              Get a Quote
            </Link>
            <button
              type="button"
              className="btn-icon"
              id="mobile-menu-btn"
              aria-label="Toggle Menu"
              onClick={() => setMobileOpen((prev) => !prev)}
            >
              {mobileOpen ? '✕' : '☰'}
            </button>
          </div>
        </div>
      </header>

      {searchOpen && (
        <div
          id="search-modal"
          style={{ display: 'block' }}
          onClick={(e) => {
            if (e.target === e.currentTarget) setSearchOpen(false);
          }}
        >
          <div className="modal-box">
            <input
              ref={searchInputRef}
              id="search-input"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search ISO standards, inspection disciplines, courses..."
              aria-label="Search Site"
            />
            <div id="search-results-list" style={{ marginTop: 14 }}>
              {trimmed &&
                (results.length > 0 ? (
                  results.map((r) => (
                    <Link
                      key={`${r.href}-${r.title}`}
                      href={r.href}
                      onClick={() => setSearchOpen(false)}
                    >
                      {r.title}
                    </Link>
                  ))
                ) : (
                  <p style={{ color: 'var(--tx-muted)', padding: '10px 0' }}>
                    No matching standards or services located.
                  </p>
                ))}
            </div>
            <p style={{ marginTop: 20, textAlign: 'right' }}>
              <button
                type="button"
                className="btn btn-outline btn-sm"
                id="search-close-btn"
                onClick={() => setSearchOpen(false)}
              >
                Close (Esc)
              </button>
            </p>
          </div>
        </div>
      )}

      {showBackToTop && (
        <button
          type="button"
          id="back-to-top"
          aria-label="Back to Top"
          onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
        >
          ↑
        </button>
      )}
    </>
  );
}
