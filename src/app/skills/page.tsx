'use client';

import React, { useState, useMemo } from 'react';
import Link from 'next/link';
import { Search, X, ArrowRight } from 'lucide-react';
import { skillCategoriesData } from '@/data/personalData';

export default function SkillsPage() {
  const [selectedCategory, setSelectedCategory] = useState<string>('ALL');
  const [searchQuery, setSearchQuery] = useState<string>('');

  const categories = useMemo(
    () => ['ALL', ...skillCategoriesData.map((g) => g.category)],
    []
  );

  const totalSkillsCount = useMemo(
    () => skillCategoriesData.reduce((acc, g) => acc + g.skills.length, 0),
    []
  );

  const advancedCount = useMemo(
    () =>
      skillCategoriesData.reduce(
        (acc, g) => acc + g.skills.filter((s) => s.level === 'Advanced').length,
        0
      ),
    []
  );

  const filteredGroups = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return skillCategoriesData
      .map((group) => {
        if (selectedCategory !== 'ALL' && group.category !== selectedCategory) return null;
        const matchingSkills = group.skills.filter((skill) => {
          if (!q) return true;
          return (
            skill.name.toLowerCase().includes(q) ||
            skill.description.toLowerCase().includes(q) ||
            skill.category.toLowerCase().includes(q)
          );
        });
        if (matchingSkills.length === 0) return null;
        return { ...group, skills: matchingSkills };
      })
      .filter(Boolean) as typeof skillCategoriesData;
  }, [selectedCategory, searchQuery]);

  return (
    <div className="relative z-10 border-b border-[var(--border-main)]">
      {/* Header */}
      <section className="border-b border-[var(--border-main)] bg-[var(--bg-main)]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 sm:py-16 space-y-8">
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
            <div className="space-y-3">
              <div className="font-mono text-[11px] font-bold uppercase tracking-[0.16em] text-[var(--accent-cyan)]">
                Technical Inventory // {totalSkillsCount} Skills
              </div>
              <h1 className="font-display text-4xl sm:text-6xl font-bold uppercase tracking-tight text-[var(--text-heading)] leading-[0.98]">
                Skills &amp; <span className="text-[var(--accent-magenta)] neon-magenta">Stack</span>
              </h1>
              <p className="font-serif-ed text-sm sm:text-base text-[var(--text-body)] max-w-2xl">
                Scannable index of embedded hardware, AI vision, software, editorial design, and AI productivity tools.
              </p>
            </div>

            <div className="relative w-full lg:w-80 shrink-0">
              <Search className="w-4 h-4 text-[var(--accent-magenta)] absolute left-3.5 top-1/2 -translate-y-1/2" />
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search tool or language..."
                className="w-full pl-10 pr-9 py-3 bg-[var(--bg-surface)] border border-[var(--border-main)] focus:border-[var(--accent-magenta)] text-xs font-mono text-[var(--text-heading)] placeholder:text-[var(--text-muted)] focus:outline-none"
              />
              {searchQuery && (
                <button
                  onClick={() => setSearchQuery('')}
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-[var(--text-muted)] hover:text-[var(--accent-magenta)] cursor-pointer"
                  aria-label="Clear search"
                >
                  <X className="w-4 h-4" />
                </button>
              )}
            </div>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-4 border-t border-[var(--border-main)] pt-6 gap-6">
            <div>
              <div className="font-display text-3xl font-bold text-[var(--accent-magenta)]">{totalSkillsCount}</div>
              <div className="font-mono text-[10px] uppercase tracking-[0.12em] text-[var(--text-muted)] mt-1">Total Skills</div>
            </div>
            <div>
              <div className="font-display text-3xl font-bold text-[var(--accent-cyan)]">{advancedCount}</div>
              <div className="font-mono text-[10px] uppercase tracking-[0.12em] text-[var(--text-muted)] mt-1">Advanced Tier</div>
            </div>
            <div>
              <div className="font-display text-3xl font-bold text-[var(--text-heading)]">{skillCategoriesData.length}</div>
              <div className="font-mono text-[10px] uppercase tracking-[0.12em] text-[var(--text-muted)] mt-1">Core Domains</div>
            </div>
            <div>
              <div className="font-display text-3xl font-bold text-[var(--accent-amber)]">100%</div>
              <div className="font-mono text-[10px] uppercase tracking-[0.12em] text-[var(--text-muted)] mt-1">Project-Backed</div>
            </div>
          </div>
        </div>
      </section>

      {/* Domain Filter Strip */}
      <div className="border-b border-[var(--border-main)] bg-[var(--bg-surface)]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4 flex flex-wrap gap-2">
          {categories.map((cat) => {
            const isActive = selectedCategory === cat;
            return (
              <button
                key={cat}
                onClick={() => setSelectedCategory(cat)}
                className={`px-3 py-1.5 font-mono text-[10px] uppercase tracking-[0.09em] border transition-colors cursor-pointer ${
                  isActive
                    ? 'bg-[var(--accent-magenta)] text-[#F3EFFA] border-[var(--accent-magenta)] font-bold'
                    : 'bg-transparent text-[var(--text-body)] border-[var(--border-main)] hover:border-[var(--text-heading)] hover:text-[var(--text-heading)]'
                }`}
              >
                {cat === 'ALL' ? 'All Domains' : cat}
              </button>
            );
          })}
        </div>
      </div>

      {/* Compact Scannable Skill Matrix */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 space-y-14">
        {filteredGroups.length === 0 ? (
          <div className="border border-[var(--border-main)] bg-[var(--bg-surface)] p-16 text-center space-y-4">
            <div className="font-display text-2xl font-bold uppercase text-[var(--text-heading)]">No Skills Found</div>
            <button
              onClick={() => {
                setSelectedCategory('ALL');
                setSearchQuery('');
              }}
              className="px-5 py-2.5 bg-[var(--accent-magenta)] text-[#F3EFFA] font-mono text-xs font-bold uppercase tracking-[0.12em] cursor-pointer"
            >
              Reset Filters
            </button>
          </div>
        ) : (
          filteredGroups.map((group, idx) => (
            <div key={group.category} className="space-y-5">
              <div className="flex flex-col sm:flex-row sm:items-baseline justify-between gap-2 border-b border-[var(--border-main)] pb-3">
                <h2 className="font-display text-2xl sm:text-3xl font-bold uppercase tracking-tight text-[var(--text-heading)]">
                  <span className="text-[var(--accent-magenta)] mr-2 font-mono text-sm">
                    0{idx + 1} //
                  </span>
                  {group.category}
                </h2>
                <span className="font-mono text-[10px] uppercase tracking-[0.12em] text-[var(--text-muted)]">
                  {group.skills.length} entries
                </span>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                {group.skills.map((skill) => {
                  const isAdv = skill.level === 'Advanced';
                  return (
                    <div
                      key={skill.name}
                      className="p-5 border border-[var(--border-main)] bg-[var(--bg-surface)] hover:border-[var(--accent-cyan)] transition-colors flex flex-col justify-between gap-4"
                    >
                      <div className="space-y-2">
                        <div className="flex items-start justify-between gap-2">
                          <h3 className="font-serif-ed text-base font-medium text-[var(--text-heading)] leading-snug">
                            {skill.name}
                          </h3>
                          {skill.level && (
                            <span
                              className={`shrink-0 px-2 py-0.5 font-mono text-[9px] font-bold uppercase tracking-[0.1em] border ${
                                isAdv
                                  ? 'border-[var(--accent-magenta)] text-[var(--accent-magenta)]'
                                  : 'border-[var(--accent-cyan)] text-[var(--accent-cyan)]'
                              }`}
                            >
                              {skill.level}
                            </span>
                          )}
                        </div>
                        <p className="text-xs text-[var(--text-body)] line-clamp-2 leading-relaxed">
                          {skill.description}
                        </p>
                      </div>

                      {skill.relatedProjects && skill.relatedProjects.length > 0 && (
                        <div className="pt-3 border-t border-[var(--border-subtle)] flex items-center justify-between font-mono text-[10px] uppercase tracking-[0.1em]">
                          <span className="text-[var(--text-muted)]">Proof</span>
                          <Link
                            href={`/projects/${skill.relatedProjects[0]}`}
                            className="text-[var(--accent-cyan)] hover:text-[var(--accent-magenta)] inline-flex items-center gap-1 transition-colors"
                          >
                            <span>{skill.relatedProjects[0]}</span>
                            <ArrowRight className="w-3 h-3" />
                          </Link>
                        </div>
                      )}
                    </div>
                  );
                })}
              </div>
            </div>
          ))
        )}
      </section>
    </div>
  );
}
