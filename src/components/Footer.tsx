'use client';

import React from 'react';
import Link from 'next/link';
import { ArrowUp, Mail } from 'lucide-react';
import { GithubIcon, LinkedinIcon } from './SocialIcons';
import { personalInfo } from '@/data/personalData';

export default function Footer() {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="bg-[var(--bg-main)] text-[var(--text-body)] border-t border-[var(--border-main)] no-print relative z-10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 space-y-8">
        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-6">
          {/* Brand */}
          <div className="flex items-center gap-3.5">
            <div className="w-8 h-8 rounded-full border border-[var(--accent-magenta)] flex items-center justify-center font-mono text-[11px] font-bold text-[var(--accent-magenta)]">
              JC
            </div>
            <div>
              <div className="font-mono text-xs font-bold tracking-[0.14em] uppercase text-[var(--text-heading)]">
                JC CAMACHO <span className="text-[var(--text-muted)] mx-1.5">·</span> <span className="text-[var(--accent-cyan)]">BSCpE</span>
              </div>
              <div className="font-mono text-[10px] tracking-[0.12em] text-[var(--text-muted)] uppercase mt-0.5 whitespace-nowrap">
                Guagua, Pampanga, PH — 未来を創る
              </div>
            </div>
          </div>

          {/* Primary Footer Links */}
          <nav className="flex flex-wrap items-center gap-x-5 gap-y-2 font-mono text-[11px] uppercase tracking-[0.12em] text-[var(--accent-cyan)] lg:flex-nowrap" aria-label="Footer Navigation">
            <Link href="/projects" className="hover:text-[var(--accent-magenta)] transition-colors">Projects</Link>
            <Link href="/experience" className="hover:text-[var(--accent-magenta)] transition-colors">Experience</Link>
            <Link href="/skills" className="hover:text-[var(--accent-magenta)] transition-colors">Skills</Link>
            <Link href="/education" className="hover:text-[var(--accent-magenta)] transition-colors">Research</Link>
            <Link href="/notes" className="hover:text-[var(--accent-magenta)] transition-colors">Notes</Link>
            <Link href="/resume" className="hover:text-[var(--accent-magenta)] transition-colors">Resume</Link>
            <Link href="/contact" className="hover:text-[var(--accent-magenta)] transition-colors">Contact</Link>
          </nav>

          {/* Top Button */}
          <button
            onClick={scrollToTop}
            className="self-start lg:self-auto px-3.5 py-2 border border-[var(--border-main)] hover:border-[var(--accent-magenta)] text-[var(--text-heading)] hover:text-[var(--accent-magenta)] font-mono text-[11px] uppercase tracking-[0.12em] flex items-center gap-2 transition-colors cursor-pointer"
          >
            <span>Top</span>
            <span className="w-5 h-5 rounded-full border border-current flex items-center justify-center">
              <ArrowUp className="w-3 h-3" />
            </span>
          </button>
        </div>

        <div className="pt-6 border-t border-[var(--border-main)] flex flex-col sm:flex-row sm:items-center justify-between gap-4 font-mono text-[10px] tracking-[0.1em] text-[var(--text-muted)] uppercase">
          <div className="flex flex-wrap items-center gap-5">
            <a href={`mailto:${personalInfo.email}`} className="hover:text-[var(--accent-magenta)] flex items-center gap-1.5 transition-colors">
              <Mail className="w-3.5 h-3.5" />
              {personalInfo.email}
            </a>
            <a href={personalInfo.github} target="_blank" rel="noopener noreferrer" className="hover:text-[var(--accent-cyan)] flex items-center gap-1.5 transition-colors">
              <GithubIcon className="w-3.5 h-3.5" />
              GitHub
            </a>
            <a href={personalInfo.linkedin} target="_blank" rel="noopener noreferrer" className="hover:text-[var(--accent-cyan)] flex items-center gap-1.5 transition-colors">
              <LinkedinIcon className="w-3.5 h-3.5" />
              LinkedIn
            </a>
          </div>
          <span>© 2026 JC Camacho · Neo Mirai × 90&apos;s Cyber Edition</span>
        </div>
      </div>
    </footer>
  );
}
