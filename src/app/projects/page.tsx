'use client';

import React, { useState, useMemo } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { Search, X, ArrowRight, RefreshCw } from 'lucide-react';
import { projectsData } from '@/data/projectsData';

export default function ProjectsPage() {
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedCategory, setSelectedCategory] = useState<string>('ALL');

  const availableCategories = useMemo(() => {
    const cats = Array.from(new Set(projectsData.map((p) => p.category)));
    return ['ALL', ...cats];
  }, []);

  const filteredProjects = useMemo(() => {
    const q = searchTerm.trim().toLowerCase();
    return projectsData.filter((p) => {
      const matchesCat = selectedCategory === 'ALL' || p.category === selectedCategory;
      const matchesSearch =
        !q ||
        p.title.toLowerCase().includes(q) ||
        p.subtitle.toLowerCase().includes(q) ||
        p.summary.toLowerCase().includes(q) ||
        p.tags.some((t) => t.toLowerCase().includes(q));
      return matchesCat && matchesSearch;
    });
  }, [searchTerm, selectedCategory]);

  const getAccent = (category: string) => {
    const c = category.toLowerCase();
    if (c.includes('ai') || c.includes('vision')) return 'var(--accent-magenta)';
    if (c.includes('robot') || c.includes('embedded')) return 'var(--accent-cyan)';
    if (c.includes('editorial') || c.includes('graphic') || c.includes('design')) return 'var(--accent-amber)';
    return 'var(--accent-indigo)';
  };

  const resetFilters = () => {
    setSearchTerm('');
    setSelectedCategory('ALL');
  };

  return (
    <div className="relative z-10 border-b border-[var(--border-main)]">
      {/* Header Band */}
      <section className="border-b border-[var(--border-main)] bg-[var(--bg-main)]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 sm:py-16 space-y-8">
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
            <div className="space-y-3">
              <div className="font-mono text-[11px] font-bold uppercase tracking-[0.16em] text-[var(--accent-cyan)]">
                Archive // {projectsData.length} Case Studies
              </div>
              <h1 className="font-display text-4xl sm:text-6xl font-bold uppercase tracking-tight text-[var(--text-heading)] leading-[0.98]">
                Projects &amp; <span className="text-[var(--accent-magenta)] neon-magenta">Builds</span>
              </h1>
              <p className="font-serif-ed text-sm sm:text-base text-[var(--text-body)] max-w-2xl">
                Hardware prototypes, edge AI research, full-stack client systems, and editorial design archives.
              </p>
            </div>

            {/* Compact Search Bar */}
            <div className="relative w-full lg:w-80 shrink-0">
              <Search className="w-4 h-4 text-[var(--accent-magenta)] absolute left-3.5 top-1/2 -translate-y-1/2" />
              <input
                type="text"
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                placeholder="Filter by tech or title..."
                className="w-full pl-10 pr-9 py-3 bg-[var(--bg-surface)] border border-[var(--border-main)] focus:border-[var(--accent-magenta)] text-xs font-mono text-[var(--text-heading)] placeholder:text-[var(--text-muted)] focus:outline-none"
              />
              {searchTerm && (
                <button
                  onClick={() => setSearchTerm('')}
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-[var(--text-muted)] hover:text-[var(--accent-magenta)] cursor-pointer"
                  aria-label="Clear search"
                >
                  <X className="w-4 h-4" />
                </button>
              )}
            </div>
          </div>

          {/* Sharp 4-Stat Strip */}
          <div className="grid grid-cols-2 sm:grid-cols-4 border-t border-[var(--border-main)] pt-6 gap-6">
            <div>
              <div className="font-display text-3xl font-bold text-[var(--accent-magenta)]">{projectsData.length}</div>
              <div className="font-mono text-[10px] uppercase tracking-[0.12em] text-[var(--text-muted)] mt-1">Total Case Studies</div>
            </div>
            <div>
              <div className="font-display text-3xl font-bold text-[var(--accent-cyan)]">2ND</div>
              <div className="font-mono text-[10px] uppercase tracking-[0.12em] text-[var(--text-muted)] mt-1">CLHRF Research Award</div>
            </div>
            <div>
              <div className="font-display text-3xl font-bold text-[var(--text-heading)]">{availableCategories.length - 1}</div>
              <div className="font-mono text-[10px] uppercase tracking-[0.12em] text-[var(--text-muted)] mt-1">Active Domains</div>
            </div>
            <div>
              <div className="font-display text-3xl font-bold text-[var(--accent-amber)]">98%</div>
              <div className="font-mono text-[10px] uppercase tracking-[0.12em] text-[var(--text-muted)] mt-1">Flagship AI Accuracy</div>
            </div>
          </div>
        </div>
      </section>

      {/* Category Filter Strip */}
      <div className="border-b border-[var(--border-main)] bg-[var(--bg-surface)]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4 flex flex-wrap items-center justify-between gap-3">
          <div className="flex flex-wrap items-center gap-2">
            {availableCategories.map((cat) => {
              const isActive = selectedCategory === cat;
              const count = cat === 'ALL' ? projectsData.length : projectsData.filter((p) => p.category === cat).length;
              return (
                <button
                  key={cat}
                  onClick={() => setSelectedCategory(cat)}
                  className={`px-3 py-1.5 font-mono text-[10px] uppercase tracking-[0.1em] border transition-colors cursor-pointer ${
                    isActive
                      ? 'bg-[var(--accent-magenta)] text-[#F3EFFA] border-[var(--accent-magenta)] font-bold'
                      : 'bg-transparent text-[var(--text-body)] border-[var(--border-main)] hover:border-[var(--text-heading)] hover:text-[var(--text-heading)]'
                  }`}
                >
                  {cat} <span className="opacity-70">({count})</span>
                </button>
              );
            })}
          </div>

          <div className="flex items-center gap-3 font-mono text-[10px] uppercase tracking-[0.1em] text-[var(--text-muted)]">
            <span>{filteredProjects.length} shown</span>
            {(searchTerm || selectedCategory !== 'ALL') && (
              <button
                onClick={resetFilters}
                className="text-[var(--accent-cyan)] hover:text-[var(--accent-magenta)] inline-flex items-center gap-1 cursor-pointer"
              >
                <RefreshCw className="w-3 h-3" /> Reset
              </button>
            )}
          </div>
        </div>
      </div>

      {/* Sharp Project Stage Grid */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 sm:py-16">
        {filteredProjects.length > 0 ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredProjects.map((project, idx) => {
              const thumb = project.images?.[0]?.url;
              const accent = getAccent(project.category);
              const stageNum = String(idx + 1).padStart(2, '0');

              return (
                <Link
                  key={project.id}
                  href={`/projects/${project.slug}`}
                  className="group flex flex-col border border-[var(--border-main)] bg-[var(--bg-surface)] hover:border-[var(--accent-magenta)] transition-all duration-300 hover:-translate-y-1.5 hover:shadow-[var(--shadow-glow)]"
                >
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
                    <div
                      className="absolute inset-0 pointer-events-none"
                      style={{
                        background:
                          'linear-gradient(to top, rgba(7,6,12,0.9) 0%, rgba(7,6,12,0.18) 55%, rgba(7,6,12,0.12) 100%)',
                      }}
                    />

                    {/* Neo Mirai 3-dot hover trail */}
                    <div className="absolute top-3.5 left-3.5 flex flex-col gap-1.5 opacity-0 -translate-y-1 group-hover:opacity-100 group-hover:translate-y-0 transition-all duration-200">
                      <span className="w-1.5 h-1.5 rounded-full bg-[#FF2E88]" />
                      <span className="w-1.5 h-1.5 rounded-full bg-[#00E5FF]" />
                      <span className="w-1.5 h-1.5 rounded-full bg-[#F3EFFA]" />
                    </div>

                    <div className="absolute top-3 right-3 px-2 py-0.5 bg-[#07060C]/85 border border-white/20 font-mono text-[10px] font-bold tracking-[0.12em] text-[#F3EFFA]">
                      {stageNum} // {project.status}
                    </div>

                    <div
                      className="absolute bottom-3 left-4 right-4 truncate font-mono text-[10px] font-bold uppercase tracking-[0.14em]"
                      style={{ color: accent }}
                    >
                      {project.category}
                    </div>
                  </div>

                  <div className="p-5 flex-1 flex flex-col justify-between gap-4">
                    <div className="space-y-2">
                      <h2 className="font-serif-ed text-xl text-[var(--text-heading)] group-hover:text-[var(--accent-magenta)] transition-colors leading-snug">
                        {project.title}
                      </h2>
                      <p className="text-xs text-[var(--text-body)] line-clamp-2 leading-relaxed">
                        {project.summary}
                      </p>
                      <div className="flex flex-wrap gap-1.5 pt-1">
                        {project.tags.slice(0, 3).map((tag) => (
                          <span
                            key={tag}
                            className="px-2 py-0.5 border border-[var(--border-subtle)] bg-[var(--badge-bg)] font-mono text-[9px] uppercase tracking-[0.08em] text-[var(--text-body)]"
                          >
                            {tag}
                          </span>
                        ))}
                      </div>
                    </div>

                    <div className="pt-3.5 border-t border-[var(--border-subtle)] flex items-center justify-between font-mono text-[10px] uppercase tracking-[0.1em] text-[var(--text-muted)]">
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
        ) : (
          <div className="border border-[var(--border-main)] bg-[var(--bg-surface)] p-16 text-center space-y-4">
            <div className="font-display text-2xl font-bold uppercase text-[var(--text-heading)]">
              No Matching Stages
            </div>
            <p className="text-xs text-[var(--text-body)] font-mono">
              Adjust your search keyword or reset the active category filter.
            </p>
            <button
              onClick={resetFilters}
              className="px-5 py-2.5 bg-[var(--accent-magenta)] text-[#F3EFFA] font-mono text-xs font-bold uppercase tracking-[0.12em] cursor-pointer"
            >
              Reset Filters
            </button>
          </div>
        )}
      </section>
    </div>
  );
}
