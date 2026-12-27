'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { ArrowRight, MapPin, Calendar } from 'lucide-react';
import { experienceData } from '@/data/personalData';

export default function ExperiencePage() {
  const [filterType, setFilterType] = useState<string>('ALL');

  const types = ['ALL', ...Array.from(new Set(experienceData.map((e) => e.type)))];

  const filtered = experienceData.filter((exp) =>
    filterType === 'ALL' ? true : exp.type === filterType
  );

  return (
    <div className="relative z-10 border-b border-[var(--border-main)]">
      {/* Editorial Header */}
      <section className="border-b border-[var(--border-main)] bg-[var(--bg-main)]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 sm:py-16 space-y-8">
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
            <div className="space-y-3">
              <div className="font-mono text-[11px] font-bold uppercase tracking-[0.16em] text-[var(--accent-cyan)]">
                Career Log // 2017 – Present
              </div>
              <h1 className="font-display text-4xl sm:text-6xl font-bold uppercase tracking-tight text-[var(--text-heading)] leading-[0.98]">
                Field <span className="text-[var(--accent-magenta)] neon-magenta">Experience</span>
              </h1>
              <p className="font-serif-ed text-sm sm:text-base text-[var(--text-body)] max-w-2xl">
                Three chapters connecting print layout discipline, hardware diagnostics, and full-stack software delivery.
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-2 font-mono text-[10px] uppercase tracking-[0.1em]">
              {types.map((t) => (
                <button
                  key={t}
                  onClick={() => setFilterType(t)}
                  className={`px-3.5 py-2 border transition-colors cursor-pointer ${
                    filterType === t
                      ? 'bg-[var(--accent-magenta)] text-[#F3EFFA] border-[var(--accent-magenta)] font-bold'
                      : 'bg-transparent text-[var(--text-body)] border-[var(--border-main)] hover:border-[var(--text-heading)] hover:text-[var(--text-heading)]'
                  }`}
                >
                  {t}
                </button>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Split Editorial Experience Rows (Scannable, zero walls of text) */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 divide-y divide-[var(--border-main)]">
        {filtered.map((exp, idx) => (
          <article key={exp.id} className="py-12 sm:py-16 grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12">
            {/* Left Phase Index Column */}
            <div className="lg:col-span-4 space-y-4">
              <div className="flex items-center gap-3">
                <span className="w-3.5 h-3.5 rounded-full border-2 border-[var(--accent-cyan)] bg-[var(--bg-main)]" />
                <span className="font-mono text-[11px] font-bold uppercase tracking-[0.16em] text-[var(--accent-magenta)]">
                  Phase 0{idx + 1} // {exp.type}
                </span>
              </div>

              <div>
                <h2 className="font-serif-ed text-2xl sm:text-3xl text-[var(--text-heading)] leading-snug">
                  {exp.role}
                </h2>
                <p className="font-mono text-xs uppercase tracking-[0.1em] text-[var(--accent-cyan)] mt-2">
                  {exp.organization}
                </p>
              </div>

              <div className="space-y-1.5 pt-2 font-mono text-[11px] text-[var(--text-body)]">
                <div className="flex items-center gap-2">
                  <Calendar className="w-3.5 h-3.5 text-[var(--accent-magenta)]" />
                  <span>{exp.timeframe}</span>
                </div>
                <div className="flex items-center gap-2">
                  <MapPin className="w-3.5 h-3.5 text-[var(--accent-cyan)]" />
                  <span>{exp.location}</span>
                </div>
              </div>
            </div>

            {/* Right Scannable Details Column */}
            <div className="lg:col-span-8 space-y-6">
              <p className="font-serif-ed text-base text-[var(--text-heading)] leading-relaxed">
                {exp.summary}
              </p>

              {/* Key Highlights in Clean 2-Column Grid */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 border-t border-[var(--border-main)] pt-6">
                {exp.keyAccomplishments.map((acc, i) => (
                  <div
                    key={i}
                    className="p-4 border border-[var(--border-main)] bg-[var(--bg-surface)] space-y-1.5"
                  >
                    <span className="font-mono text-[10px] font-bold text-[var(--accent-magenta)] uppercase tracking-[0.12em]">
                      Impact 0{i + 1}
                    </span>
                    <p className="text-xs text-[var(--text-body)] leading-relaxed">{acc}</p>
                  </div>
                ))}
              </div>

              {/* Stack Tags + Related Builds */}
              <div className="pt-4 border-t border-[var(--border-subtle)] flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                <div className="flex flex-wrap gap-1.5">
                  {exp.toolsAndTech.slice(0, 6).map((tool) => (
                    <span
                      key={tool}
                      className="px-2.5 py-1 border border-[var(--border-main)] bg-[var(--badge-bg)] font-mono text-[10px] uppercase tracking-[0.08em] text-[var(--text-body)]"
                    >
                      {tool}
                    </span>
                  ))}
                </div>

                {exp.relatedProjects && exp.relatedProjects.length > 0 && (
                  <div className="flex flex-wrap items-center gap-2 shrink-0">
                    {exp.relatedProjects.map((slug) => (
                      <Link
                        key={slug}
                        href={`/projects/${slug}`}
                        className="inline-flex items-center gap-2 px-3.5 py-2 border border-[var(--accent-cyan)] text-[var(--accent-cyan)] hover:bg-[var(--accent-cyan)] hover:text-[#07060C] font-mono text-[10px] font-bold uppercase tracking-[0.1em] transition-colors"
                      >
                        <span>View Build</span>
                        <ArrowRight className="w-3 h-3" />
                      </Link>
                    ))}
                  </div>
                )}
              </div>
            </div>
          </article>
        ))}
      </section>

      {/* Bottom Manifesto Bar */}
      <section className="manifesto-panel border-t border-[var(--border-main)]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 flex flex-col sm:flex-row sm:items-center justify-between gap-6 text-[#F3EFFA]">
          <div className="space-y-1 max-w-2xl">
            <div className="font-mono text-[10px] uppercase tracking-[0.16em] opacity-85">
              Open For Roles // 2026
            </div>
            <p className="font-serif-ed text-xl sm:text-2xl">
              Available for Computer Engineering, embedded systems, full-stack dev, and remote VA support.
            </p>
          </div>
          <Link
            href="/contact"
            className="shrink-0 px-6 py-3.5 bg-[#07060C] text-[#F3EFFA] font-mono text-xs font-bold uppercase tracking-[0.12em] inline-flex items-center gap-3 hover:opacity-90 transition-opacity"
          >
            <span>Start A Conversation</span>
            <ArrowRight className="w-3.5 h-3.5" />
          </Link>
        </div>
      </section>
    </div>
  );
}
