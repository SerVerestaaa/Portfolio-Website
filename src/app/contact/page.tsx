'use client';

import React, { useState, useEffect } from 'react';
import {
  Send,
  Mail,
  MapPin,
  ShieldCheck,
  Clock,
  Check,
  Copy,
  ExternalLink,
  MessageSquare,
  Sparkles
} from 'lucide-react';
import { GithubIcon, LinkedinIcon } from '@/components/SocialIcons';
import { personalInfo } from '@/data/personalData';
import ContactForm from '@/components/ContactForm';
import SpotlightCard from '@/components/SpotlightCard';

export default function ContactPage() {
  const [copiedEmail, setCopiedEmail] = useState(false);
  const [currentTime, setCurrentTime] = useState<string>('');

  useEffect(() => {
    const updateTime = () => {
      const now = new Date();
      setCurrentTime(
        now.toLocaleTimeString('en-US', {
          timeZone: 'Asia/Manila',
          hour: '2-digit',
          minute: '2-digit',
          second: '2-digit',
          hour12: true,
        })
      );
    };

    updateTime();
    const interval = setInterval(updateTime, 1000);
    return () => clearInterval(interval);
  }, []);

  const handleCopyEmail = () => {
    if (typeof window !== 'undefined') {
      navigator.clipboard.writeText(personalInfo.email);
      setCopiedEmail(true);
      setTimeout(() => setCopiedEmail(false), 2000);
    }
  };

  return (
    <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-10 space-y-12 relative z-10">
      {/* 1. Page Header */}
      <div className="space-y-4 border-b border-[var(--border-main)] pb-8">
        <div className="inline-flex items-center gap-2 px-3 py-1 bg-[var(--badge-bg)] border border-[var(--border-main)] text-[var(--accent-violet)] text-xs rounded-full font-mono font-bold tracking-wide">
          <Send className="w-3.5 h-3.5 text-[var(--accent-rose)]" />
          <span>DIRECT INQUIRIES &amp; ENGAGEMENT</span>
        </div>
        <h1 className="text-3xl sm:text-5xl font-extrabold text-[var(--text-heading)] tracking-tight">
          Contact &amp; Inquiries
        </h1>
        <p className="text-sm sm:text-base text-[var(--text-body)] max-w-3xl leading-relaxed">
          Open for Computer Engineering roles, embedded systems research, custom full-stack software architectures, and hardware consultations.
        </p>

        {/* Live Timezone & Status Bar */}
        <div className="flex flex-wrap items-center gap-3 pt-2 text-xs font-mono">
          <div className="px-3 py-1.5 bg-[var(--bg-card)] border border-[var(--border-main)] rounded-xl flex items-center gap-2 text-[var(--text-heading)] shadow-xs">
            <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
            <span className="text-[var(--text-muted)]">Local Time (PHT):</span>
            <span className="font-bold text-[var(--accent-violet)]">{currentTime || '08:00 AM PHT'}</span>
          </div>
          <div className="px-3 py-1.5 bg-emerald-500/10 border border-emerald-500/30 text-emerald-600 dark:text-emerald-400 font-bold rounded-xl flex items-center gap-1.5">
            <Sparkles className="w-3.5 h-3.5" />
            <span>Open for Immediate Opportunities</span>
          </div>
        </div>
      </div>

      {/* 2. Main Grid: Direct Coordinates + Form */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        {/* Left Column: Direct Coordinates (5 cols) */}
        <div className="lg:col-span-5 space-y-6">
          <SpotlightCard className="p-6 sm:p-8 rounded-3xl space-y-6 shadow-xl border border-[var(--border-main)]">
            <h2 className="text-sm font-bold text-[var(--accent-violet)] border-b border-[var(--border-main)] pb-3 flex items-center gap-2 font-mono uppercase tracking-wider">
              <Mail className="w-4 h-4 text-[var(--accent-rose)]" />
              DIRECT COMMUNICATIONS
            </h2>

            <div className="space-y-4 text-xs">
              {/* Email with 1-click copy */}
              <div className="p-4 bg-[var(--bg-card)] border border-[var(--border-main)] rounded-2xl space-y-2">
                <span className="text-[var(--text-muted)] text-[10px] uppercase font-bold tracking-wider font-mono block">
                  Official Email Address
                </span>
                <div className="flex items-center justify-between gap-2">
                  <a
                    href={`mailto:${personalInfo.email}`}
                    className="text-[var(--text-heading)] hover:text-[var(--accent-violet)] font-bold text-sm transition-colors break-all font-mono"
                  >
                    {personalInfo.email}
                  </a>
                  <button
                    onClick={handleCopyEmail}
                    className="p-2 bg-[var(--badge-bg)] hover:bg-[var(--bg-card-hover)] border border-[var(--border-main)] rounded-lg text-[var(--text-heading)] transition-colors shrink-0"
                    title="Copy Email Address"
                  >
                    {copiedEmail ? (
                      <Check className="w-3.5 h-3.5 text-emerald-500" />
                    ) : (
                      <Copy className="w-3.5 h-3.5 text-[var(--accent-violet)]" />
                    )}
                  </button>
                </div>
                {copiedEmail && (
                  <p className="text-emerald-500 text-[10px] font-mono font-bold animate-fadeIn">
                    ✓ Email copied to clipboard!
                  </p>
                )}
              </div>

              {/* Phone Coordinate */}
              <div className="p-4 bg-[var(--bg-card)] border border-[var(--border-main)] rounded-2xl space-y-2">
                <span className="text-[var(--text-muted)] text-[10px] uppercase font-bold tracking-wider font-mono block">
                  Direct Mobile / Telephone
                </span>
                <div className="flex items-center justify-between gap-2">
                  <a
                    href="tel:+639218178016"
                    className="text-[var(--text-heading)] hover:text-[var(--accent-violet)] font-bold text-sm transition-colors font-mono"
                  >
                    +63 921 817 8016
                  </a>
                  <a
                    href="tel:+639218178016"
                    className="p-2 bg-[var(--badge-bg)] hover:bg-[var(--bg-card-hover)] border border-[var(--border-main)] rounded-lg text-[var(--text-heading)] transition-colors"
                  >
                    <ExternalLink className="w-3.5 h-3.5 text-[var(--accent-violet)]" />
                  </a>
                </div>
              </div>

              {/* GitHub */}
              <div className="p-4 bg-[var(--bg-card)] border border-[var(--border-main)] rounded-2xl flex items-center justify-between gap-2">
                <div className="space-y-0.5">
                  <span className="text-[var(--text-muted)] text-[10px] uppercase font-bold tracking-wider font-mono block">
                    GitHub Codebase
                  </span>
                  <a
                    href={personalInfo.github}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-[var(--text-heading)] hover:text-[var(--accent-violet)] font-bold font-mono transition-colors"
                  >
                    github.com/SerVerestaaa
                  </a>
                </div>
                <a
                  href={personalInfo.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="p-2 bg-[var(--badge-bg)] hover:bg-[var(--bg-card-hover)] border border-[var(--border-main)] rounded-lg text-[var(--text-heading)] transition-colors"
                >
                  <ExternalLink className="w-3.5 h-3.5" />
                </a>
              </div>

              {/* LinkedIn */}
              <div className="p-4 bg-[var(--bg-card)] border border-[var(--border-main)] rounded-2xl flex items-center justify-between gap-2">
                <div className="space-y-0.5">
                  <span className="text-[var(--text-muted)] text-[10px] uppercase font-bold tracking-wider font-mono block">
                    LinkedIn Network
                  </span>
                  <a
                    href={personalInfo.linkedin}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-[var(--text-heading)] hover:text-[var(--accent-violet)] font-bold font-mono transition-colors truncate max-w-[220px] block"
                  >
                    linkedin.com/in/jhosua-carl-camacho-b624741a2
                  </a>
                </div>
                <a
                  href={personalInfo.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="p-2 bg-[var(--badge-bg)] hover:bg-[var(--bg-card-hover)] border border-[var(--border-main)] rounded-lg text-[var(--text-heading)] transition-colors"
                >
                  <ExternalLink className="w-3.5 h-3.5" />
                </a>
              </div>

              {/* Regional Location */}
              <div className="p-4 bg-[var(--bg-card)] border border-[var(--border-main)] rounded-2xl space-y-1">
                <span className="text-[var(--text-muted)] text-[10px] uppercase font-bold tracking-wider font-mono block">
                  Regional Location &amp; Mobility
                </span>
                <p className="text-[var(--text-heading)] flex items-center gap-1.5 font-bold text-xs">
                  <MapPin className="w-3.5 h-3.5 text-[var(--accent-rose)] shrink-0" />
                  <span>{personalInfo.location} (Open to Remote &amp; On-Site Hybrid)</span>
                </p>
              </div>
            </div>

            {/* Availability Note */}
            <div className="pt-4 border-t border-[var(--border-main)] space-y-2 text-xs">
              <div className="flex items-center gap-2 text-[var(--accent-violet)] font-bold font-mono">
                <Clock className="w-4 h-4 text-[var(--accent-rose)]" />
                <span>Typical Response Time</span>
              </div>
              <p className="text-xs text-[var(--text-body)] leading-relaxed">
                JC typically responds to serious inquiries within 24 to 48 business hours.
              </p>
            </div>
          </SpotlightCard>

          {/* Privacy Guarantee Card */}
          <div className="p-6 bg-[var(--bg-card)] border border-[var(--border-main)] rounded-3xl space-y-2 text-xs shadow-md">
            <div className="flex items-center gap-2 text-[var(--accent-rose)] font-mono text-xs font-bold">
              <ShieldCheck className="w-4 h-4 text-emerald-500" />
              <span>Confidentiality Guarantee</span>
            </div>
            <p className="text-[var(--text-body)] leading-relaxed text-[11px]">
              Information transmitted via this channel is treated with strict professional confidentiality. Your coordinates will never be shared or used for spam.
            </p>
          </div>
        </div>

        {/* Right Column: Interactive Form (7 cols) */}
        <div className="lg:col-span-7">
          <ContactForm />
        </div>
      </div>
    </div>
  );
}
