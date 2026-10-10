'use client';

import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import {
  Terminal,
  Menu,
  X,
  Code,
  Briefcase,
  Cpu,
  User,
  BookOpen,
  FileText,
  Send,
  Sun,
  Moon,
  GraduationCap
} from 'lucide-react';
import TerminalOverlay from './TerminalOverlay';
import { useTheme } from './ThemeProvider';

export default function Navbar() {
  const pathname = usePathname();
  const { theme, toggleTheme } = useTheme();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [terminalOpen, setTerminalOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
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

  // Primary desktop nav links (clean & curated)
  const primaryLinks = [
    { href: '/projects', label: 'Projects', icon: Code },
    { href: '/experience', label: 'Experience', icon: Briefcase },
    { href: '/skills', label: 'Skills', icon: Cpu },
    { href: '/about', label: 'About', icon: User },
    { href: '/notes', label: 'Notes', icon: BookOpen },
  ];

  // All links for mobile navigation drawer
  const allNavLinks = [
    { href: '/', label: 'Overview', icon: Cpu },
    { href: '/projects', label: 'Projects & Case Studies', icon: Code },
    { href: '/experience', label: 'Experience', icon: Briefcase },
    { href: '/skills', label: 'Technical Skills', icon: Cpu },
    { href: '/education', label: 'Education & Degree', icon: GraduationCap },
    { href: '/about', label: 'About JC', icon: User },
    { href: '/notes', label: 'Engineering Notes', icon: BookOpen },
    { href: '/resume', label: 'Resume', icon: FileText },
    { href: '/contact', label: 'Contact', icon: Send },
  ];

  return (
    <>
      <header
        className={`fixed top-0 left-0 right-0 z-40 transition-all duration-300 ${
          scrolled
            ? 'bg-[var(--bg-surface)]/90 backdrop-blur-md border-b border-[var(--border-main)] py-2.5 shadow-sm'
            : 'bg-transparent py-4'
        }`}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex items-center justify-between">
          {/* Studio Brand Monogram */}
          <Link
            href="/"
            className="flex items-center gap-3 group focus:outline-none"
            aria-label="JC Camacho Homepage"
          >
            <div className="w-9 h-9 rounded-xl bg-gradient-to-tr from-violet-600 via-indigo-600 to-rose-500 flex items-center justify-center font-bold text-white text-xs shadow-md group-hover:scale-105 transition-transform">
              JC
            </div>
            <div className="flex flex-col">
              <span className="text-sm font-extrabold tracking-tight text-[var(--text-heading)] group-hover:text-[var(--accent-violet)] transition-colors leading-snug">
                JC CAMACHO
              </span>
              <span className="text-[10px] text-[var(--accent-rose)] font-semibold tracking-wider uppercase leading-none">
                Computer Engineer · BSCpE
              </span>
            </div>
          </Link>

          {/* Desktop Floating Navigation Pills */}
          <nav className="hidden md:flex items-center gap-1 bg-[var(--badge-bg)] border border-[var(--border-main)] p-1 rounded-2xl backdrop-blur-sm" aria-label="Main Navigation">
            {primaryLinks.map((link) => {
              const isActive = pathname === link.href || (link.href !== '/' && pathname.startsWith(link.href));
              return (
                <Link
                  key={link.href}
                  href={link.href}
                  className={`px-3.5 py-1.5 text-xs font-semibold rounded-xl transition-all flex items-center gap-1.5 ${
                    isActive
                      ? 'bg-[var(--bg-surface)] text-[var(--accent-violet)] shadow-sm font-bold border border-[var(--border-main)]'
                      : 'text-[var(--text-body)] hover:text-[var(--text-heading)] hover:bg-[var(--badge-bg)]'
                  }`}
                >
                  <link.icon className="w-3.5 h-3.5 opacity-70" />
                  {link.label}
                </Link>
              );
            })}
          </nav>

          {/* Action Tools & CTAs */}
          <div className="hidden md:flex items-center gap-2.5">
            {/* Theme Switcher Toggle */}
            <button
              onClick={toggleTheme}
              className="p-2 bg-[var(--bg-surface)] hover:bg-[var(--bg-card-hover)] text-[var(--text-heading)] rounded-xl transition-all focus:outline-none flex items-center justify-center border border-[var(--border-main)] shadow-xs"
              title={`Switch to ${theme === 'dark' ? 'Light' : 'Dark'} Mode`}
              aria-label="Toggle Theme"
            >
              {theme === 'dark' ? (
                <Sun className="w-4 h-4 text-amber-400 hover:rotate-45 transition-transform" />
              ) : (
                <Moon className="w-4 h-4 text-violet-700 hover:-rotate-12 transition-transform" />
              )}
            </button>

            {/* CLI Modal Button */}
            <button
              onClick={() => setTerminalOpen(true)}
              className="px-2.5 py-1.5 bg-[var(--bg-surface)] hover:bg-[var(--bg-card-hover)] text-[var(--text-heading)] font-mono text-xs flex items-center gap-1.5 rounded-xl border border-[var(--border-main)] transition-all focus:outline-none shadow-xs"
              title="Open CLI Terminal (Shortcut: ~)"
            >
              <Terminal className="w-3.5 h-3.5 text-[var(--accent-cyan)]" />
              <kbd className="px-1.5 py-0.5 bg-[var(--badge-bg)] border border-[var(--border-main)] text-[10px] text-[var(--text-muted)] rounded font-mono">~</kbd>
            </button>

            {/* Resume Link */}
            <Link
              href="/resume"
              className="px-3 py-1.5 text-xs font-semibold text-[var(--text-body)] hover:text-[var(--text-heading)] rounded-xl transition-colors"
            >
              Resume
            </Link>

            {/* Contact CTA */}
            <Link
              href="/contact"
              className="px-3.5 py-1.5 bg-gradient-to-r from-violet-600 to-rose-500 hover:from-violet-500 hover:to-rose-400 text-white text-xs font-bold rounded-xl flex items-center gap-1.5 shadow-sm hover:shadow-md transition-all focus:outline-none hover:scale-102"
            >
              <Send className="w-3.5 h-3.5" />
              <span>Contact</span>
            </Link>
          </div>

          {/* Mobile Actions */}
          <div className="flex items-center gap-2 md:hidden">
            <button
              onClick={toggleTheme}
              className="p-2 bg-[var(--bg-surface)] text-[var(--text-heading)] border border-[var(--border-main)] rounded-xl flex items-center justify-center"
              aria-label="Toggle Theme"
            >
              {theme === 'dark' ? <Sun className="w-4 h-4 text-amber-400" /> : <Moon className="w-4 h-4 text-violet-700" />}
            </button>

            <button
              onClick={() => setTerminalOpen(true)}
              className="p-2 text-[var(--accent-cyan)] bg-[var(--bg-surface)] border border-[var(--border-main)] rounded-xl flex items-center justify-center"
              aria-label="Open CLI Terminal"
            >
              <Terminal className="w-4 h-4" />
            </button>

            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="p-2 text-[var(--text-heading)] bg-[var(--bg-surface)] border border-[var(--border-main)] rounded-xl focus:outline-none"
              aria-label="Toggle Menu"
            >
              {mobileMenuOpen ? <X className="w-5 h-5 text-rose-500" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </div>

        {/* Mobile Navigation Drawer */}
        {mobileMenuOpen && (
          <div className="md:hidden bg-[var(--bg-surface)] border-b border-[var(--border-main)] px-4 pt-3 pb-6 space-y-1.5 shadow-2xl animate-in slide-in-from-top-2 duration-200">
            {allNavLinks.map((link) => {
              const isActive = pathname === link.href || (link.href !== '/' && pathname.startsWith(link.href));
              return (
                <Link
                  key={link.href}
                  href={link.href}
                  onClick={() => setMobileMenuOpen(false)}
                  className={`px-3 py-2.5 text-xs rounded-xl flex items-center gap-2.5 font-semibold transition-all ${
                    isActive
                      ? 'bg-[var(--badge-bg)] text-[var(--accent-violet)] font-bold border border-[var(--border-hover)]'
                      : 'text-[var(--text-body)] hover:text-[var(--text-heading)] hover:bg-[var(--badge-bg)]'
                  }`}
                >
                  <link.icon className="w-4 h-4 opacity-75" />
                  {link.label}
                </Link>
              );
            })}
            <div className="pt-2 border-t border-[var(--border-main)]">
              <Link
                href="/contact"
                onClick={() => setMobileMenuOpen(false)}
                className="w-full py-2.5 bg-gradient-to-r from-violet-600 to-rose-500 text-white text-xs font-bold rounded-xl text-center flex items-center justify-center gap-2 shadow-sm"
              >
                <Send className="w-3.5 h-3.5" />
                Contact JC Camacho
              </Link>
            </div>
          </div>
        )}
      </header>

      <TerminalOverlay isOpen={terminalOpen} onClose={() => setTerminalOpen(false)} />
    </>
  );
}
