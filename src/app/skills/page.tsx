'use client';

import React, { useState, useMemo } from 'react';
import Link from 'next/link';
import {
  Wrench,
  Cpu,
  Search,
  CheckCircle2,
  Filter,
  Sparkles,
  ArrowRight,
  CircuitBoard,
  Layers,
  Code
} from 'lucide-react';
import { skillCategoriesData } from '@/data/personalData';
import SpotlightCard from '@/components/SpotlightCard';

export default function SkillsPage() {
  const [selectedCategory, setSelectedCategory] = useState<string>('All');
  const [searchQuery, setSearchQuery] = useState<string>('');

  const categories = useMemo(() => {
    return ['All', ...skillCategoriesData.map((g) => g.category)];
  }, []);

  const filteredGroups = useMemo(() => {
    return skillCategoriesData
      .map((group) => {
        // If category filter is active and doesn't match this group, skip
        if (selectedCategory !== 'All' && group.category !== selectedCategory) {
          return null;
        }

        // Filter individual skills within the group by search query
        const matchingSkills = group.skills.filter((skill) => {
          if (!searchQuery.trim()) return true;
          const q = searchQuery.toLowerCase();
          return (
            skill.name.toLowerCase().includes(q) ||
            skill.description.toLowerCase().includes(q) ||
            skill.category.toLowerCase().includes(q) ||
            (skill.relatedProjects && skill.relatedProjects.some((p) => p.toLowerCase().includes(q)))
          );
        });

        if (matchingSkills.length === 0) return null;

        return {
          ...group,
          skills: matchingSkills,
        };
      })
      .filter(Boolean) as typeof skillCategoriesData;
  }, [selectedCategory, searchQuery]);

  const totalSkillsCount = useMemo(() => {
    return skillCategoriesData.reduce((acc, g) => acc + g.skills.length, 0);
  }, []);

  return (
    <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-10 space-y-10 relative z-10">
      {/* 1. Header */}
      <div className="space-y-4 border-b border-[var(--border-main)] pb-8">
        <div className="inline-flex items-center gap-2 px-3 py-1 bg-[var(--badge-bg)] border border-[var(--border-main)] text-[var(--accent-violet)] text-xs rounded-full font-mono font-bold tracking-wide">
          <Wrench className="w-3.5 h-3.5 text-[var(--accent-rose)]" />
          <span>SKILLS &amp; CREATIVE TOOLKIT</span>
        </div>
        <h1 className="text-3xl sm:text-5xl font-extrabold text-[var(--text-heading)] tracking-tight">
          Skills &amp; Tools Matrix
        </h1>
        <p className="text-sm sm:text-base text-[var(--text-body)] max-w-3xl leading-relaxed">
          A searchable inventory of {totalSkillsCount} engineering, design, and AI productivity skills with examples from projects and work samples.
        </p>

        {/* Quick Summary Pill Bar */}
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 pt-3">
          <div className="p-3 bg-[var(--bg-card)] border border-[var(--border-main)] rounded-xl text-center space-y-0.5">
            <span className="text-xl font-extrabold text-[var(--accent-violet)] font-mono">4</span>
            <p className="text-[11px] text-[var(--text-body)] font-medium">MCUs &amp; Single-Boards</p>
          </div>
          <div className="p-3 bg-[var(--bg-card)] border border-[var(--border-main)] rounded-xl text-center space-y-0.5">
            <span className="text-xl font-extrabold text-[var(--accent-rose)] font-mono">3</span>
            <p className="text-[11px] text-[var(--text-body)] font-medium">Vision &amp; ML Toolkits</p>
          </div>
          <div className="p-3 bg-[var(--bg-card)] border border-[var(--border-main)] rounded-xl text-center space-y-0.5">
            <span className="text-xl font-extrabold text-emerald-500 font-mono">5</span>
            <p className="text-[11px] text-[var(--text-body)] font-medium">Programming Languages</p>
          </div>
          <div className="p-3 bg-[var(--bg-card)] border border-[var(--border-main)] rounded-xl text-center space-y-0.5">
            <span className="text-xl font-extrabold text-amber-500 font-mono">100%</span>
            <p className="text-[11px] text-[var(--text-body)] font-medium">Verified Case Studies</p>
          </div>
        </div>
      </div>

      {/* 2. Interactive Search & Filter Controls */}
      <SpotlightCard className="p-6 rounded-2xl border border-[var(--border-main)] space-y-4 shadow-md">
        <div className="flex flex-col sm:flex-row items-center gap-3">
          {/* Search Box */}
          <div className="relative w-full sm:flex-1">
            <Search className="w-4 h-4 text-[var(--text-muted)] absolute left-3.5 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search skills or tools (e.g. Python, InDesign, Canva, ChatGPT)..."
              className="w-full pl-10 pr-4 py-2.5 bg-[var(--bg-card)] border border-[var(--border-main)] focus:border-[var(--accent-violet)] rounded-xl text-xs text-[var(--text-heading)] focus:outline-none transition-colors"
            />
            {searchQuery && (
              <button
                onClick={() => setSearchQuery('')}
                className="absolute right-3 top-1/2 -translate-y-1/2 text-xs text-[var(--text-muted)] hover:text-[var(--text-heading)] font-mono"
              >
                Clear
              </button>
            )}
          </div>

          {/* Quick Clear All */}
          {(selectedCategory !== 'All' || searchQuery) && (
            <button
              onClick={() => {
                setSelectedCategory('All');
                setSearchQuery('');
              }}
              className="px-3.5 py-2.5 bg-[var(--bg-card)] border border-[var(--border-main)] hover:border-[var(--accent-rose)] text-[var(--accent-rose)] text-xs font-mono font-bold rounded-xl transition-colors shrink-0"
            >
              Reset Filters
            </button>
          )}
        </div>

        {/* Category Pills */}
        <div className="flex flex-wrap items-center gap-2 pt-1">
          <span className="text-xs text-[var(--text-muted)] font-mono flex items-center gap-1 mr-1">
            <Filter className="w-3.5 h-3.5 text-[var(--accent-violet)]" />
            Domain:
          </span>
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => setSelectedCategory(cat)}
              className={`px-3 py-1.5 rounded-xl text-xs font-medium transition-all ${
                selectedCategory === cat
                  ? 'bg-gradient-to-r from-violet-600 to-rose-500 text-white font-bold shadow-xs'
                  : 'bg-[var(--bg-card)] border border-[var(--border-main)] text-[var(--text-body)] hover:text-[var(--text-heading)] hover:border-[var(--accent-violet)]/50'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>
      </SpotlightCard>

      {/* 3. Filtered Skill Groups */}
      <div className="space-y-8">
        {filteredGroups.length === 0 ? (
          <div className="p-12 text-center space-y-3 bg-[var(--bg-card)] border border-[var(--border-main)] rounded-3xl">
            <p className="text-base font-bold text-[var(--text-heading)]">No matching skills found</p>
            <p className="text-xs text-[var(--text-body)]">
              Try adjusting your search query or reset the domain filter.
            </p>
            <button
              onClick={() => {
                setSelectedCategory('All');
                setSearchQuery('');
              }}
              className="px-4 py-2 bg-gradient-to-r from-violet-600 to-rose-500 text-white text-xs font-bold rounded-xl"
            >
              Reset All Filters
            </button>
          </div>
        ) : (
          filteredGroups.map((group, idx) => (
            <SpotlightCard
              key={group.category}
              className="p-6 sm:p-8 rounded-3xl space-y-6 shadow-lg border border-[var(--border-main)]"
            >
              <div className="border-b border-[var(--border-main)] pb-4 space-y-1">
                <div className="flex items-center gap-2 text-[var(--accent-violet)] font-bold text-base sm:text-lg">
                  <CircuitBoard className="w-5 h-5 text-[var(--accent-rose)] shrink-0" />
                  <span className="font-mono">DOMAIN 0{idx + 1} :: {group.category.toUpperCase()}</span>
                </div>
                <p className="text-xs text-[var(--text-body)]">{group.description}</p>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {group.skills.map((skill) => (
                  <div
                    key={skill.name}
                    className="p-5 bg-[var(--bg-card)] border border-[var(--border-main)] rounded-2xl space-y-3 hover:border-[var(--accent-violet)]/50 transition-colors flex flex-col justify-between"
                  >
                    <div className="space-y-2">
                      <div className="flex items-center justify-between gap-2 border-b border-[var(--border-main)] pb-2.5">
                        <span className="font-bold text-[var(--text-heading)] text-sm flex items-center gap-2">
                          <span className="w-2 h-2 rounded-full bg-[var(--accent-violet)]" />
                          {skill.name}
                        </span>
                        {skill.level && (
                          <span
                            className={`px-2 py-0.5 border text-[10px] rounded-md font-mono font-bold ${
                              skill.level === 'Advanced'
                                ? 'bg-emerald-500/10 border-emerald-500/30 text-emerald-600 dark:text-emerald-400'
                                : 'bg-[var(--badge-bg)] border-[var(--border-main)] text-[var(--accent-violet)]'
                            }`}
                          >
                            {skill.level}
                          </span>
                        )}
                      </div>

                      <p className="text-xs text-[var(--text-body)] leading-relaxed">
                        {skill.description}
                      </p>
                    </div>

                    {skill.relatedProjects && skill.relatedProjects.length > 0 && (
                      <div className="pt-2 border-t border-[var(--border-main)] flex flex-wrap items-center gap-1.5">
                        <span className="text-[10px] text-[var(--text-muted)] font-mono font-bold">USED IN:</span>
                        {skill.relatedProjects.map((pSlug) => (
                          <Link
                            key={pSlug}
                            href={`/projects/${pSlug}`}
                            className="px-2.5 py-0.5 bg-[var(--badge-bg)] border border-[var(--border-main)] hover:border-[var(--accent-rose)] text-[var(--accent-rose)] hover:text-[var(--accent-violet)] text-[10px] rounded-md transition-colors font-mono font-bold flex items-center gap-1"
                          >
                            <span>{pSlug}</span>
                            <ArrowRight className="w-2.5 h-2.5" />
                          </Link>
                        ))}
                      </div>
                    )}
                  </div>
                ))}
              </div>
            </SpotlightCard>
          ))
        )}
      </div>

      {/* 4. Bottom Callout */}
      <div className="p-6 bg-[var(--bg-card)] border border-[var(--border-main)] rounded-2xl flex flex-col sm:flex-row items-center justify-between gap-4 text-xs">
        <div>
          <h3 className="font-bold text-[var(--text-heading)] text-sm">Need a customized engineering build or firmware solution?</h3>
          <p className="text-[var(--text-body)]">JC provides hardware-software consulting and custom system implementations.</p>
        </div>
        <Link
          href="/contact"
          className="px-4 py-2.5 bg-gradient-to-r from-violet-600 to-rose-500 text-white font-bold rounded-xl flex items-center gap-1.5 hover:opacity-95 transition-opacity shrink-0 shadow-sm"
        >
          Discuss a Project <ArrowRight className="w-3.5 h-3.5" />
        </Link>
      </div>
    </div>
  );
}
