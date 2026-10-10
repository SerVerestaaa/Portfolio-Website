'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import {
  Briefcase,
  ShieldCheck,
  CheckCircle2,
  Calendar,
  MapPin,
  Wrench,
  Layers,
  ArrowRight,
  ExternalLink,
  Sparkles,
  Terminal
} from 'lucide-react';
import { experienceData } from '@/data/personalData';
import SpotlightCard from '@/components/SpotlightCard';

export default function ExperiencePage() {
  const [filterType, setFilterType] = useState<string>('All');

  const filteredExperience = experienceData.filter((exp) => {
    if (filterType === 'All') return true;
    if (filterType === 'Technical Work' && exp.type === 'Technical Work') return true;
    if (filterType === 'Internship' && exp.type === 'Internship') return true;
    return true;
  });

  return (
    <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-10 space-y-12 relative z-10">
      {/* 1. Header */}
      <div className="space-y-4 border-b border-[var(--border-main)] pb-8">
        <div className="inline-flex items-center gap-2 px-3 py-1 bg-[var(--badge-bg)] border border-[var(--border-main)] text-[var(--accent-violet)] text-xs rounded-full font-mono font-bold tracking-wide">
          <Briefcase className="w-3.5 h-3.5 text-[var(--accent-rose)]" />
          <span>CAREER &amp; TECHNICAL TIMELINE</span>
        </div>
        <h1 className="text-3xl sm:text-5xl font-extrabold text-[var(--text-heading)] tracking-tight">
          Professional Experience
        </h1>
        <p className="text-sm sm:text-base text-[var(--text-body)] max-w-3xl leading-relaxed">
          Documented history of practical engineering work, enterprise client platforms, computer hardware diagnostics, and component servicing.
        </p>

        {/* Filter Buttons */}
        <div className="flex items-center gap-2 pt-2">
          {['All', 'Technical Work', 'Internship'].map((tab) => (
            <button
              key={tab}
              onClick={() => setFilterType(tab)}
              className={`px-3.5 py-1.5 rounded-xl text-xs font-semibold font-mono transition-all ${
                filterType === tab
                  ? 'bg-gradient-to-r from-violet-600 to-rose-500 text-white font-bold shadow-xs'
                  : 'bg-[var(--bg-card)] border border-[var(--border-main)] text-[var(--text-body)] hover:text-[var(--text-heading)]'
              }`}
            >
              {tab === 'All' ? 'All Roles' : tab === 'Technical Work' ? 'Systems Dev (Ligaya Tech)' : 'Hardware Internship (Xaviery)'}
            </button>
          ))}
        </div>
      </div>

      {/* 2. Timeline Sequence */}
      <div className="relative space-y-10 before:absolute before:inset-0 before:left-4 sm:before:left-8 before:w-0.5 before:bg-gradient-to-b before:from-violet-600 before:via-rose-500 before:to-emerald-500 before:opacity-30">
        {filteredExperience.map((exp, idx) => (
          <div key={exp.id} className="relative pl-10 sm:pl-16 space-y-4">
            {/* Timeline Node Marker */}
            <div className="absolute left-2.5 sm:left-6.5 top-6 w-3.5 h-3.5 rounded-full bg-[var(--bg-surface)] border-2 border-[var(--accent-violet)] shadow-sm -translate-x-1/2 flex items-center justify-center">
              <span className="w-1.5 h-1.5 rounded-full bg-[var(--accent-rose)] animate-pulse" />
            </div>

            <SpotlightCard className="p-6 sm:p-8 rounded-3xl space-y-6 shadow-xl border border-[var(--border-main)]">
              {/* Header Info */}
              <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-4 border-b border-[var(--border-main)] pb-5">
                <div className="space-y-1">
                  <div className="flex items-center gap-2">
                    <span className="px-2.5 py-0.5 bg-[var(--badge-bg)] border border-[var(--border-main)] text-[var(--accent-violet)] text-[10px] rounded-md font-mono font-bold uppercase">
                      ROLE 0{idx + 1} // {exp.type}
                    </span>
                    {exp.verified && (
                      <span className="text-emerald-500 text-xs flex items-center gap-1 font-semibold">
                        <CheckCircle2 className="w-3.5 h-3.5" />
                        Verified
                      </span>
                    )}
                  </div>
                  <h2 className="text-xl sm:text-2xl font-bold text-[var(--text-heading)] tracking-tight">
                    {exp.role}
                  </h2>
                  <p className="text-sm font-bold text-[var(--accent-rose)]">
                    {exp.organization}
                  </p>
                </div>

                <div className="space-y-1 sm:text-right text-xs">
                  <span className="px-3 py-1 bg-[var(--badge-bg)] border border-[var(--border-main)] text-[var(--accent-violet)] font-bold rounded-xl inline-flex items-center gap-1.5 font-mono shadow-xs">
                    <Calendar className="w-3.5 h-3.5 text-[var(--accent-rose)]" />
                    {exp.timeframe}
                  </span>
                  <p className="text-[11px] text-[var(--text-muted)] flex items-center sm:justify-end gap-1 pt-0.5">
                    <MapPin className="w-3 h-3 text-[var(--accent-violet)]" />
                    {exp.location}
                  </p>
                </div>
              </div>

              {/* Role Summary */}
              <p className="text-xs sm:text-sm text-[var(--text-body)] leading-relaxed">
                {exp.summary}
              </p>

              {/* Responsibilities */}
              <div className="space-y-2.5">
                <h3 className="text-xs font-bold text-[var(--accent-violet)] uppercase tracking-wider flex items-center gap-1.5 font-mono">
                  <CheckCircle2 className="w-4 h-4 text-emerald-500" />
                  Key Responsibilities &amp; Operations:
                </h3>
                <div className="grid grid-cols-1 gap-2">
                  {exp.responsibilities.map((resp, i) => (
                    <div
                      key={i}
                      className="p-3 bg-[var(--bg-card)] border border-[var(--border-main)] rounded-xl flex items-start gap-2.5 text-xs text-[var(--text-heading)] font-medium leading-relaxed"
                    >
                      <span className="text-[var(--accent-violet)] font-bold mt-0.5">&gt;</span>
                      <span>{resp}</span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Key Accomplishments */}
              <div className="p-4 bg-[var(--bg-card)] border border-amber-500/20 rounded-2xl space-y-2">
                <h3 className="text-xs font-bold text-amber-500 uppercase tracking-wider flex items-center gap-1.5 font-mono">
                  <Sparkles className="w-3.5 h-3.5 text-amber-500" />
                  Demonstrated Accomplishments:
                </h3>
                <ul className="space-y-1.5 text-xs text-[var(--text-body)] pl-2">
                  {exp.keyAccomplishments.map((acc, i) => (
                    <li key={i} className="flex items-start gap-2">
                      <span className="text-amber-500">★</span>
                      <span className="leading-relaxed font-medium">{acc}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Tools & Tech Badges */}
              <div className="pt-3 border-t border-[var(--border-main)] flex flex-wrap items-center gap-2">
                <span className="text-[10px] text-[var(--text-muted)] font-mono font-bold flex items-center gap-1">
                  <Wrench className="w-3 h-3 text-[var(--accent-violet)]" />
                  TECHNOLOGIES:
                </span>
                {exp.toolsAndTech.map((tool) => (
                  <span
                    key={tool}
                    className="px-2.5 py-1 bg-[var(--badge-bg)] border border-[var(--border-main)] text-[var(--text-heading)] text-[11px] rounded-lg font-semibold"
                  >
                    {tool}
                  </span>
                ))}
              </div>

              {/* Related Projects Link if any */}
              {exp.relatedProjects && exp.relatedProjects.length > 0 && (
                <div className="pt-2 flex flex-wrap items-center gap-2 text-xs">
                  <span className="text-[10px] text-[var(--text-muted)] font-mono font-bold">ASSOCIATED BUILDS:</span>
                  {exp.relatedProjects.map((pSlug) => (
                    <Link
                      key={pSlug}
                      href={`/projects/${pSlug}`}
                      className="px-3 py-1 bg-[var(--badge-bg)] border border-[var(--border-main)] hover:border-[var(--accent-rose)] text-[var(--accent-rose)] hover:text-[var(--accent-violet)] rounded-lg text-xs font-mono font-bold inline-flex items-center gap-1 transition-colors"
                    >
                      <span>{pSlug}</span>
                      <ArrowRight className="w-3 h-3" />
                    </Link>
                  ))}
                </div>
              )}
            </SpotlightCard>
          </div>
        ))}
      </div>

      {/* 3. Bottom Philosophy Card */}
      <SpotlightCard className="p-6 sm:p-8 rounded-3xl border border-[var(--border-main)] space-y-3 shadow-md">
        <h3 className="text-base font-bold text-[var(--text-heading)] flex items-center gap-2">
          <Terminal className="w-4 h-4 text-[var(--accent-violet)]" />
          The Intersection of Software Architecture and Hardware Reality
        </h3>
        <p className="text-xs sm:text-sm text-[var(--text-body)] leading-relaxed">
          Through both client web development at Ligaya Technology Solutions and hands-on PC hardware repair at Xaviery Computer Center, JC maintains an uncommonly comprehensive perspective: writing software with an intrinsic understanding of the hardware, bus protocols, and thermal constraints it executes upon.
        </p>
      </SpotlightCard>
    </div>
  );
}
