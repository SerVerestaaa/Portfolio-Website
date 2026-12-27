'use client';

import React, { useState, useMemo } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { ArrowRight } from 'lucide-react';
import { CaseStudy } from '@/types/portfolio';

interface CyberStageProjectsProps {
  projects: CaseStudy[];
}

const FILTER_TABS = [
  { key: 'all', label: 'All' },
  { key: 'ai', label: 'AI & Vision' },
  { key: 'robotics', label: 'Robotics' },
  { key: 'web', label: 'Web Systems' },
  { key: 'editorial', label: 'Editorial' },
] as const;

type FilterKey = (typeof FILTER_TABS)[number]['key'];

function classifyProject(project: CaseStudy): FilterKey {
  const cat = project.category.toLowerCase();
  if (cat.includes('ai') || cat.includes('vision')) return 'ai';
  if (cat.includes('robot') || cat.includes('automation') || cat.includes('embedded')) return 'robotics';
  if (cat.includes('editorial') || cat.includes('graphic') || cat.includes('design') || cat.includes('social')) return 'editorial';
  return 'web';
}

function getAccent(key: FilterKey): string {
  switch (key) {
    case 'ai':
      return 'var(--accent-magenta)';
    case 'robotics':
      return 'var(--accent-cyan)';
    case 'editorial':
      return 'var(--accent-amber)';
    default:
      return 'var(--accent-indigo)';
  }
}

export default function CyberStageProjects({ projects }: CyberStageProjectsProps) {
  const [activeFilter, setActiveFilter] = useState<FilterKey>('all');

  const filtered = useMemo(() => {
    if (activeFilter === 'all') return projects.slice(0, 6);
    return projects.filter((p) => classifyProject(p) === activeFilter).slice(0, 6);
  }, [projects, activeFilter]);

  return (
    <div className="space-y-10">
      {/* Header + Filter Controls */}
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 border-b border-[var(--border-main)] pb-6">
        <div className="space-y-1.5">
          <div className="font-mono text-[11px] font-bold uppercase tracking-[0.14em] text-[var(--accent-cyan)]">
            Selected Case Studies // {projects.length} Published
          </div>
          <h2 className="font-display text-4xl sm:text-5xl font-bold uppercase tracking-tight text-[var(--text-heading)] leading-none">
            Pick Your Stage
          </h2>
          <p className="text-sm text-[var(--text-body)] pt-1">
            Systems engineered beyond the screen — hardware, edge AI, full-stack, and print.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2 font-mono text-[11px] uppercase tracking-[0.1em]">
          {FILTER_TABS.map((tab) => {
            const isActive = activeFilter === tab.key;
            return (
              <button
                key={tab.key}
                onClick={() => setActiveFilter(tab.key)}
                className={`px-3.5 py-2 border transition-colors cursor-pointer ${
                  isActive
                    ? 'bg-[var(--accent-magenta)] text-[#F3EFFA] border-[var(--accent-magenta)] font-bold'
                    : 'bg-transparent text-[var(--text-body)] border-[var(--border-main)] hover:border-[var(--text-heading)] hover:text-[var(--text-heading)]'
                }`}
              >
                {tab.label}
              </button>
            );
          })}
        </div>
      </div>

      {/* Sharp 0px Project Cards Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {filtered.map((project, idx) => {
          const kind = classifyProject(project);
          const accent = getAccent(kind);
          const thumb = project.images?.[0]?.url;
          const stageNum = String(idx + 1).padStart(2, '0');

          return (
            <Link
              key={project.id}
              href={`/projects/${project.slug}`}
              className="group flex flex-col border border-[var(--border-main)] bg-[var(--bg-surface)] hover:border-[var(--accent-magenta)] transition-all duration-300 hover:-translate-y-1.5 hover:shadow-[var(--shadow-glow)] focus:outline-none"
            >
              {/* Visual Frame */}
              <div className="relative h-52 w-full overflow-hidden border-b border-[var(--border-main)] bg-[#0A0814]">
                {thumb ? (
                  <Image
                    src={thumb}
                    alt={project.images?.[0]?.alt || project.title}
                    fill
                    sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                    className="object-cover transition-transform duration-500 group-hover:scale-105 opacity-90 group-hover:opacity-100"
                  />
                ) : (
                  <div className="w-full h-full flex items-center justify-center bg-[var(--bg-card)]">
                    <span className="font-display text-5xl font-bold text-white/10">{stageNum}</span>
                  </div>
                )}

                {/* Subtle bottom gradient for clean label contrast */}
                <div
                  className="absolute inset-0 pointer-events-none"
                  style={{
                    background: 'linear-gradient(to top, rgba(7,6,12,0.88) 0%, rgba(7,6,12,0.18) 55%, rgba(7,6,12,0.12) 100%)',
                  }}
                />

                {/* Neo Mirai 3-dot vertical hover accent trail */}
                <div className="absolute top-3.5 left-3.5 flex flex-col gap-1.5 opacity-0 -translate-y-1 group-hover:opacity-100 group-hover:translate-y-0 transition-all duration-200">
                  <span className="w-1.5 h-1.5 rounded-full bg-[#FF2E88]" />
                  <span className="w-1.5 h-1.5 rounded-full bg-[#00E5FF]" />
                  <span className="w-1.5 h-1.5 rounded-full bg-[#F3EFFA]" />
                </div>

                {/* Stage index */}
                <div className="absolute top-3 right-3 px-2 py-0.5 bg-[#07060C]/85 border border-white/20 font-mono text-[10px] font-bold tracking-[0.12em] text-[#F3EFFA]">
                  STAGE {stageNum}
                </div>

                {/* Category label */}
                <div
                  className="absolute bottom-3 left-4 right-4 truncate font-mono text-[10px] font-bold uppercase tracking-[0.14em]"
                  style={{ color: accent }}
                >
                  {project.category}
                </div>
              </div>

              {/* Content */}
              <div className="p-5 flex-1 flex flex-col justify-between gap-4">
                <div>
                  <h3 className="font-serif-ed text-xl font-medium text-[var(--text-heading)] group-hover:text-[var(--accent-magenta)] transition-colors leading-snug">
                    {project.title}
                  </h3>
                  <p className="text-xs text-[var(--text-body)] mt-2 line-clamp-3 leading-relaxed">
                    {project.summary}
                  </p>
                </div>

                <div className="pt-3.5 border-t border-[var(--border-subtle)] flex items-center justify-between gap-2 font-mono text-[10px] uppercase tracking-[0.1em] text-[var(--text-muted)]">
                  <span>{project.timeframe}</span>
                  <span className="w-6 h-6 rounded-full border border-[var(--border-main)] group-hover:border-[var(--accent-magenta)] group-hover:text-[var(--accent-magenta)] text-[var(--text-heading)] flex items-center justify-center transition-colors">
                    <ArrowRight className="w-3 h-3" />
                  </span>
                </div>
              </div>
            </Link>
          );
        })}
      </div>

      {/* View Full Archive CTA */}
      <div className="flex justify-end">
        <Link
          href="/projects"
          className="inline-flex items-center gap-3 px-5 py-3 border border-[var(--border-main)] hover:border-[var(--accent-cyan)] text-[var(--text-heading)] hover:text-[var(--accent-cyan)] font-mono text-xs uppercase tracking-[0.12em] transition-colors"
        >
          <span>View All {projects.length} Case Studies</span>
          <span className="w-5 h-5 rounded-full border border-current flex items-center justify-center">
            <ArrowRight className="w-3 h-3" />
          </span>
        </Link>
      </div>
    </div>
  );
}
