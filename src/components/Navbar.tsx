'use client';

import React, { useState, useEffect, useSyncExternalStore } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import {
  Terminal,
  Menu,
  X,
  ArrowRight,
  Sun,
  Moon
} from 'lucide-react';
import TerminalOverlay from './TerminalOverlay';
import { useTheme } from './ThemeProvider';

const subscribeToHydration = () => () => {};
const getHydratedSnapshot = () => true;
const getServerHydratedSnapshot = () => false;

export default function Navbar() {
  const pathname = usePathname();
  const { theme, toggleTheme } = useTheme();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [terminalOpen, setTerminalOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const mounted = useSyncExternalStore(
    subscribeToHydration,
    getHydratedSnapshot,
    getServerHydratedSnapshot,
  );
  const displayedTheme = mounted ? theme : 'dark';

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 18);
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === '`' || e.key === '~') {
        e.preventDefault();
        setTerminalOpen((prev) => !prev);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, []);

  const primaryLinks = [
    { href: '/', label: 'Home' },
    { href: '/projects', label: 'Projects' },
    { href: '/experience', label: 'Experience' },
    { href: '/skills', label: 'Skills' },
    { href: '/about', label: 'About' },
    { href: '/notes', label: 'Notes' },
  ];

  const allNavLinks = [
    { href: '/', label: 'Overview' },
    { href: '/projects', label: 'Projects & Case Studies' },
    { href: '/experience', label: 'Experience' },
    { href: '/skills', label: 'Technical Skills' },
    { href: '/education', label: 'Education & Research' },
    { href: '/about', label: 'About JC' },
    { href: '/notes', label: 'Engineering Notes' },
    { href: '/resume', label: 'Resume' },
    { href: '/contact', label: 'Contact' },
  ];

  return (
    <>
      <header
        className={`fixed top-0 left-0 right-0 z-40 h-16 transition-all duration-200 border-b ${
          scrolled
            ? 'bg-[var(--bg-main)]/95 backdrop-blur-md border-[var(--border-main)]'
            : 'bg-[var(--bg-main)]/75 backdrop-blur-sm border-[var(--border-subtle)]'
        }`}
      >
        <div className="max-w-7xl h-full mx-auto px-4 sm:px-6 lg:px-8 flex items-center justify-between gap-4">
          {/* Circular Neo Mirai × Cyberpunk Brand Mark */}
          <Link
            href="/"
            className="flex items-center gap-3 shrink-0 group focus:outline-none"
            aria-label="JC Camacho Homepage"
          >
            <svg width="32" height="32" viewBox="0 0 36 36" aria-hidden="true" className="shrink-0">
              <circle cx="18" cy="18" r="16" fill="var(--bg-surface)" stroke="var(--accent-magenta)" strokeWidth="1.5" />
              <path d="M18 2 A16 16 0 0 1 34 18 L18 18 Z" fill="var(--accent-magenta)" />
              <path d="M18 18 L34 18 A16 16 0 0 1 18 34 Z" fill="var(--accent-cyan)" opacity="0.88" />
              <circle cx="18" cy="18" r="3" fill="var(--bg-main)" />
            </svg>
            <div className="flex flex-col leading-none">
              <span className="font-mono text-xs font-bold tracking-[0.14em] text-[var(--text-heading)] uppercase">
                JC <span className="text-[var(--accent-magenta)]">CAMACHO</span>
              </span>
              <span className="font-mono text-[10px] tracking-[0.1em] text-[var(--text-muted)] uppercase mt-1">
                エンジニア // 01
              </span>
            </div>
          </Link>

          {/* Center Nav with Circular Active Dot (Neo Mirai Signature) */}
          <nav className="hidden lg:flex items-center gap-7" aria-label="Main Navigation">
            {primaryLinks.map((link) => {
              const isActive =
                link.href === '/'
                  ? pathname === '/'
                  : pathname === link.href || pathname.startsWith(link.href + '/');
              return (
                <Link
                  key={link.href}
                  href={link.href}
                  aria-current={isActive ? 'page' : undefined}
                  className={`relative pb-1.5 font-mono text-[11px] uppercase tracking-[0.12em] transition-colors ${
                    isActive
                      ? 'text-[var(--text-heading)] font-bold'
                      : 'text-[var(--text-body)] hover:text-[var(--text-heading)]'
                  }`}
                >
                  {link.label}
                  <span
                    className={`absolute left-1/2 -bottom-0.5 -translate-x-1/2 w-1.5 h-1.5 rounded-full bg-[var(--accent-magenta)] transition-transform duration-200 ${
                      isActive ? 'scale-100' : 'scale-0'
                    }`}
                    aria-hidden="true"
                  />
                </Link>
              );
            })}
          </nav>

          {/* Right Utility Controls & Sharp 0px Contact CTA */}
          <div className="hidden lg:flex items-center gap-2.5 shrink-0">
            <button
              onClick={toggleTheme}
              className="w-8 h-8 border border-[var(--border-main)] hover:border-[var(--accent-magenta)] bg-[var(--bg-surface)] text-[var(--text-heading)] flex items-center justify-center transition-colors cursor-pointer"
              title={`Switch to ${displayedTheme === 'dark' ? 'Neo Mirai Paper' : '90s Cyberpunk'} mode`}
              aria-label="Toggle Theme"
            >
              {displayedTheme === 'dark' ? (
                <Sun className="w-3.5 h-3.5 text-[var(--accent-amber)]" />
              ) : (
                <Moon className="w-3.5 h-3.5 text-[var(--text-heading)]" />
              )}
            </button>

            <button
              onClick={() => setTerminalOpen(true)}
              className="h-8 px-2.5 border border-[var(--border-main)] hover:border-[var(--accent-cyan)] bg-[var(--bg-surface)] text-[var(--accent-cyan)] font-mono text-[11px] flex items-center gap-1.5 transition-colors cursor-pointer"
              title="Open CLI Terminal (~)"
            >
              <Terminal className="w-3.5 h-3.5" />
              <span>~</span>
            </button>

            <Link
              href="/resume"
              className="h-8 px-3 border border-[var(--border-main)] hover:border-[var(--text-heading)] text-[var(--text-heading)] font-mono text-[11px] uppercase tracking-[0.1em] flex items-center transition-colors"
            >
              Resume
            </Link>

            <Link
              href="/contact"
              className="h-9 px-4 bg-[var(--accent-magenta)] hover:bg-[var(--accent-magenta-deep)] text-[#F3EFFA] font-mono text-[11px] font-bold uppercase tracking-[0.12em] flex items-center gap-2.5 transition-all"
            >
              <span>Contact</span>
              <span className="w-5 h-5 rounded-full border border-white/75 flex items-center justify-center">
                <ArrowRight className="w-3 h-3" />
              </span>
            </Link>
          </div>

          {/* Mobile Controls */}
          <div className="flex items-center gap-2 lg:hidden">
            <button
              onClick={toggleTheme}
              className="w-9 h-9 border border-[var(--border-main)] bg-[var(--bg-surface)] text-[var(--text-heading)] flex items-center justify-center"
              aria-label="Toggle Theme"
            >
              {displayedTheme === 'dark' ? <Sun className="w-4 h-4 text-[var(--accent-amber)]" /> : <Moon className="w-4 h-4" />}
            </button>

            <button
              onClick={() => setTerminalOpen(true)}
              className="w-9 h-9 border border-[var(--border-main)] bg-[var(--bg-surface)] text-[var(--accent-cyan)] flex items-center justify-center"
              aria-label="Open CLI Terminal"
            >
              <Terminal className="w-4 h-4" />
            </button>

            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="w-9 h-9 border border-[var(--border-main)] bg-[var(--bg-surface)] text-[var(--text-heading)] flex items-center justify-center"
              aria-label="Toggle Menu"
            >
              {mobileMenuOpen ? <X className="w-5 h-5 text-[var(--accent-magenta)]" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </div>

        {/* Mobile Drawer */}
        {mobileMenuOpen && (
          <div className="lg:hidden bg-[var(--bg-main)] border-b border-[var(--border-main)] px-4 pt-3 pb-6 space-y-1">
            {allNavLinks.map((link) => {
              const isActive =
                link.href === '/'
                  ? pathname === '/'
                  : pathname === link.href || pathname.startsWith(link.href + '/');
              return (
                <Link
                  key={link.href}
                  href={link.href}
                  onClick={() => setMobileMenuOpen(false)}
                  className={`px-3 py-2.5 font-mono text-xs uppercase tracking-[0.1em] flex items-center justify-between border ${
                    isActive
                      ? 'bg-[var(--bg-surface)] text-[var(--accent-magenta)] border-[var(--accent-magenta)] font-bold'
                      : 'text-[var(--text-body)] border-transparent hover:border-[var(--border-main)] hover:text-[var(--text-heading)]'
                  }`}
                >
                  <span>{link.label}</span>
                  {isActive && <span className="w-1.5 h-1.5 rounded-full bg-[var(--accent-magenta)]" />}
                </Link>
              );
            })}
            <div className="pt-3">
              <Link
                href="/contact"
                onClick={() => setMobileMenuOpen(false)}
                className="w-full py-3 bg-[var(--accent-magenta)] text-[#F3EFFA] font-mono text-xs font-bold uppercase tracking-[0.12em] flex items-center justify-center gap-2"
              >
                <span>Contact JC Camacho</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </Link>
            </div>
          </div>
        )}
      </header>

      <TerminalOverlay isOpen={terminalOpen} onClose={() => setTerminalOpen(false)} />
    </>
  );
}
