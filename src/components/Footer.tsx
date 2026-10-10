'use client';

import React from 'react';
import Link from 'next/link';
import { ArrowUp, Mail, Cpu, ShieldCheck } from 'lucide-react';
import { GithubIcon, LinkedinIcon } from './SocialIcons';
import { personalInfo } from '@/data/personalData';

export default function Footer() {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="bg-[var(--bg-surface)] border-t border-[var(--border-main)] pt-12 pb-8 text-[var(--text-body)] text-xs no-print relative z-10 transition-colors duration-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          {/* Brand */}
          <div className="md:col-span-2 space-y-3">
            <div className="flex items-center gap-3">
              <div className="w-9 h-9 rounded-xl bg-gradient-to-tr from-violet-600 via-indigo-600 to-rose-500 flex items-center justify-center font-extrabold text-white text-xs shadow-md">
                JC
              </div>
              <span className="text-sm font-bold text-[var(--text-heading)]">
                JC CAMACHO · BSCpE
              </span>
            </div>
            <p className="text-xs text-[var(--text-body)] leading-relaxed max-w-md">
              Computer Engineer specializing in embedded systems, robotics, hardware-software integration, AI/ML computer vision applications, and full-stack web platforms.
            </p>
            <div className="flex items-center gap-2 text-[var(--accent-violet)] text-[11px] pt-1 font-bold">
              <ShieldCheck className="w-3.5 h-3.5 text-emerald-500" />
              <span>Engineering, VA &amp; Design Work Samples</span>
            </div>
          </div>

          {/* Navigation */}
          <div className="space-y-2">
            <h4 className="text-[var(--text-heading)] font-bold uppercase tracking-wider text-[11px] flex items-center gap-1.5 font-mono">
              <Cpu className="w-3.5 h-3.5 text-[var(--accent-violet)]" />
              Navigation
            </h4>
            <ul className="space-y-1.5 text-xs">
              <li><Link href="/" className="hover:text-[var(--accent-violet)] transition-colors">Overview</Link></li>
              <li><Link href="/projects" className="hover:text-[var(--accent-violet)] transition-colors">Projects Library</Link></li>
              <li><Link href="/about" className="hover:text-[var(--accent-violet)] transition-colors">About JC</Link></li>
              <li><Link href="/skills" className="hover:text-[var(--accent-violet)] transition-colors">Skills Matrix</Link></li>
              <li><Link href="/experience" className="hover:text-[var(--accent-violet)] transition-colors">Work Experience</Link></li>
              <li><Link href="/education" className="hover:text-[var(--accent-violet)] transition-colors">Research &amp; Honors</Link></li>
              <li><Link href="/notes" className="hover:text-[var(--accent-violet)] transition-colors">Engineering Notes</Link></li>
              <li><Link href="/resume" className="hover:text-[var(--accent-violet)] transition-colors">Resume</Link></li>
            </ul>
          </div>

          {/* Social */}
          <div className="space-y-3">
            <h4 className="text-[var(--text-heading)] font-bold uppercase tracking-wider text-[11px] font-mono">
              Professional Channels
            </h4>
            <div className="flex flex-col gap-2">
              <a
                href={`mailto:${personalInfo.email}`}
                className="hover:text-[var(--accent-violet)] flex items-center gap-2 transition-colors font-semibold"
              >
                <Mail className="w-4 h-4 text-[var(--accent-rose)]" />
                {personalInfo.email}
              </a>
              <a
                href={personalInfo.github}
                target="_blank"
                rel="noopener noreferrer"
                className="hover:text-[var(--accent-violet)] flex items-center gap-2 transition-colors font-semibold"
              >
                <GithubIcon className="w-4 h-4 text-[var(--accent-violet)]" />
                GitHub Profile
              </a>
              <a
                href={personalInfo.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="hover:text-[var(--accent-rose)] flex items-center gap-2 transition-colors font-semibold"
              >
                <LinkedinIcon className="w-4 h-4 text-[var(--accent-rose)]" />
                LinkedIn Profile
              </a>
            </div>

            <div className="pt-2">
              <div className="inline-flex items-center gap-2 px-3 py-1 bg-[var(--badge-bg)] border border-[var(--border-main)] rounded-xl text-[10px] font-bold font-mono">
                <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
                <span className="text-[var(--text-heading)]">Available for Roles · 2025</span>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom */}
        <div className="pt-6 border-t border-[var(--border-main)] flex flex-col sm:flex-row items-center justify-between gap-4 text-[11px]">
          <p className="text-[var(--text-muted)]">
            © 2026 JC Camacho. Built with Next.js, TypeScript &amp; Studio Design System.
          </p>

          <button
            onClick={scrollToTop}
            className="px-3.5 py-1.5 bg-[var(--badge-bg)] border border-[var(--border-main)] hover:border-[var(--accent-violet)] text-[var(--accent-violet)] rounded-xl flex items-center gap-1.5 transition-colors focus:outline-none font-bold"
          >
            <span>Back to Top</span>
            <ArrowUp className="w-3.5 h-3.5" />
          </button>
        </div>
      </div>
    </footer>
  );
}
