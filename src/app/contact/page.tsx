'use client';

import React, { useState, useEffect } from 'react';
import { Mail, MapPin, Copy, Check, ExternalLink } from 'lucide-react';
import { personalInfo } from '@/data/personalData';
import ContactForm from '@/components/ContactForm';

export default function ContactPage() {
  const [copiedEmail, setCopiedEmail] = useState(false);
  const [currentTime, setCurrentTime] = useState<string>('');

  useEffect(() => {
    const updateTime = () => {
      setCurrentTime(
        new Date().toLocaleTimeString('en-US', {
          timeZone: 'Asia/Manila',
          hour: '2-digit',
          minute: '2-digit',
          hour12: true,
        })
      );
    };
    updateTime();
    const interval = setInterval(updateTime, 30000);
    return () => clearInterval(interval);
  }, []);

  const handleCopyEmail = () => {
    navigator.clipboard.writeText(personalInfo.email);
    setCopiedEmail(true);
    setTimeout(() => setCopiedEmail(false), 2000);
  };

  return (
    <div className="relative z-10 border-b border-[var(--border-main)]">
      {/* Header */}
      <section className="border-b border-[var(--border-main)] bg-[var(--bg-main)]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 sm:py-16 flex flex-col lg:flex-row lg:items-end justify-between gap-6">
          <div className="space-y-3">
            <div className="font-mono text-[11px] font-bold uppercase tracking-[0.16em] text-[var(--accent-cyan)]">
              Direct Channel // Open For Roles
            </div>
            <h1 className="font-display text-4xl sm:text-6xl font-bold uppercase tracking-tight text-[var(--text-heading)] leading-[0.98]">
              Get In <span className="text-[var(--accent-magenta)] neon-magenta">Touch</span>
            </h1>
            <p className="font-serif-ed text-sm sm:text-base text-[var(--text-body)] max-w-2xl">
              Computer Engineering, embedded systems, full-stack dev, or remote VA inquiries. Typical reply within 24–48 hours.
            </p>
          </div>

          <div className="shrink-0 inline-flex items-center gap-3 px-4 py-2.5 border border-[var(--border-main)] bg-[var(--bg-surface)] font-mono text-xs">
            <span className="w-2 h-2 rounded-full bg-[var(--accent-cyan)]" />
            <span className="text-[var(--text-muted)] uppercase">PHT</span>
            <span className="text-[var(--text-heading)] font-bold">{currentTime || '--:--'}</span>
          </div>
        </div>
      </section>

      {/* Split Coordinates + Contact Form */}
      <section className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-12">
        <div className="lg:col-span-5 p-8 sm:p-12 border-b lg:border-b-0 lg:border-r border-[var(--border-main)] bg-[var(--bg-surface)] space-y-6">
          <div className="font-mono text-[10px] font-bold uppercase tracking-[0.16em] text-[var(--accent-magenta)]">
            Coordinates
          </div>

          <div className="divide-y divide-[var(--border-main)] border-y border-[var(--border-main)]">
            {/* Email */}
            <div className="py-5 flex items-center justify-between gap-3">
              <div className="min-w-0">
                <div className="font-mono text-[10px] uppercase tracking-[0.12em] text-[var(--text-muted)]">Email</div>
                <a
                  href={`mailto:${personalInfo.email}`}
                  className="font-mono text-sm font-bold text-[var(--text-heading)] hover:text-[var(--accent-magenta)] break-all transition-colors inline-flex items-center gap-2 mt-1"
                >
                  <Mail className="w-3.5 h-3.5 text-[var(--accent-magenta)] shrink-0" />
                  <span>{personalInfo.email}</span>
                </a>
              </div>
              <button
                onClick={handleCopyEmail}
                className="shrink-0 w-9 h-9 border border-[var(--border-main)] hover:border-[var(--accent-cyan)] flex items-center justify-center text-[var(--text-heading)] transition-colors cursor-pointer"
                title="Copy email"
                aria-label="Copy email"
              >
                {copiedEmail ? (
                  <Check className="w-4 h-4 text-[var(--accent-cyan)]" />
                ) : (
                  <Copy className="w-4 h-4" />
                )}
              </button>
            </div>

            {/* Phone */}
            {personalInfo.phone && (
              <div className="py-5">
                <div className="font-mono text-[10px] uppercase tracking-[0.12em] text-[var(--text-muted)]">Phone</div>
                <a
                  href={`tel:${personalInfo.phone.replace(/\s+/g, '')}`}
                  className="font-mono text-sm font-bold text-[var(--text-heading)] hover:text-[var(--accent-cyan)] transition-colors mt-1 inline-block"
                >
                  {personalInfo.phone}
                </a>
              </div>
            )}

            {/* GitHub */}
            <div className="py-5 flex items-center justify-between gap-3">
              <div>
                <div className="font-mono text-[10px] uppercase tracking-[0.12em] text-[var(--text-muted)]">GitHub</div>
                <a
                  href={personalInfo.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="font-mono text-sm font-bold text-[var(--accent-cyan)] hover:text-[var(--accent-magenta)] transition-colors mt-1 inline-block"
                >
                  github.com/SerVerestaaa
                </a>
              </div>
              <ExternalLink className="w-4 h-4 text-[var(--text-muted)] shrink-0" />
            </div>

            {/* Location */}
            <div className="py-5">
              <div className="font-mono text-[10px] uppercase tracking-[0.12em] text-[var(--text-muted)]">Base Location</div>
              <p className="font-serif-ed text-base text-[var(--text-heading)] mt-1 flex items-center gap-2">
                <MapPin className="w-4 h-4 text-[var(--accent-magenta)] shrink-0" />
                <span>{personalInfo.location}</span>
              </p>
            </div>
          </div>

          <p className="text-xs text-[var(--text-body)] leading-relaxed">
            Open to remote, hybrid, and on-site engagements across engineering, embedded hardware, software development, and virtual assistance.
          </p>
        </div>

        <div className="lg:col-span-7 p-8 sm:p-12 bg-[var(--bg-main)]">
          <ContactForm />
        </div>
      </section>
    </div>
  );
}
