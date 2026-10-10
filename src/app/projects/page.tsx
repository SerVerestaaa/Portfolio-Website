'use client';

import React, { useState, useMemo } from 'react';
import { Search, Layers, X, RefreshCw, Cpu, Award, CheckCircle2, Sparkles, Filter } from 'lucide-react';
import { projectsData } from '@/data/projectsData';
import AnimatedProjectCard from '@/components/AnimatedProjectCard';
import SpotlightCard from '@/components/SpotlightCard';

export default function ProjectsPage() {
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedCategory, setSelectedCategory] = useState<string>('ALL');
  const [selectedStatus, setSelectedStatus] = useState<string>('ALL');

  const availableCategories = useMemo(() => {
    const cats = Array.from(new Set(projectsData.map((p) => p.category)));
    return ['ALL', ...cats];
  }, []);

  const availableStatuses = useMemo(() => {
    const stats = Array.from(new Set(projectsData.map((p) => p.status)));
    return ['ALL', ...stats];
  }, []);

  const filteredProjects = useMemo(() => {
    return projectsData.filter((p) => {
      const matchesSearch =
        searchTerm === '' ||
        p.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
        p.subtitle.toLowerCase().includes(searchTerm.toLowerCase()) ||
        p.summary.toLowerCase().includes(searchTerm.toLowerCase()) ||
        p.tags.some((t) => t.toLowerCase().includes(searchTerm.toLowerCase()));

      const matchesCat = selectedCategory === 'ALL' || p.category === selectedCategory;
      const matchesStatus = selectedStatus === 'ALL' || p.status === selectedStatus;

      return matchesSearch && matchesCat && matchesStatus;
    });
  }, [searchTerm, selectedCategory, selectedStatus]);

  const handleReset = () => {
    setSearchTerm('');
    setSelectedCategory('ALL');
    setSelectedStatus('ALL');
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 space-y-10 relative z-10">
      {/* Portfolio Highlights */}
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 text-xs font-mono">
        <div className="p-3 bg-[var(--bg-surface)]/80 backdrop-blur-md rounded-2xl border border-[var(--border-main)] flex items-center gap-2.5">
          <Layers className="w-4 h-4 text-[var(--accent-violet)]" />
          <div>
            <span className="text-[10px] text-[var(--text-muted)] block">PORTFOLIO PROJECTS</span>
            <span className="font-bold text-[var(--text-heading)]">{projectsData.length} Case Studies</span>
          </div>
        </div>

        <div className="p-3 bg-[var(--bg-surface)]/80 backdrop-blur-md rounded-2xl border border-[var(--border-main)] flex items-center gap-2.5">
          <Award className="w-4 h-4 text-amber-500" />
          <div>
            <span className="text-[10px] text-[var(--text-muted)] block">RESEARCH AWARD</span>
            <span className="font-bold text-[var(--text-heading)]">2nd Place CLHRF</span>
          </div>
        </div>

        <div className="p-3 bg-[var(--bg-surface)]/80 backdrop-blur-md rounded-2xl border border-[var(--border-main)] flex items-center gap-2.5">
          <Cpu className="w-4 h-4 text-[var(--accent-cyan)]" />
          <div>
            <span className="text-[10px] text-[var(--text-muted)] block">PORTFOLIO FOCUS</span>
            <span className="font-bold text-[var(--text-heading)]">Engineering · VA · Design</span>
          </div>
        </div>

        <div className="p-3 bg-[var(--bg-surface)]/80 backdrop-blur-md rounded-2xl border border-[var(--border-main)] flex items-center gap-2.5">
          <CheckCircle2 className="w-4 h-4 text-emerald-500" />
          <div>
            <span className="text-[10px] text-[var(--text-muted)] block">WORK SAMPLES</span>
            <span className="font-bold text-emerald-500">Builds · Simulations · Concepts</span>
          </div>
        </div>
      </div>

      {/* Header */}
      <div className="space-y-3 border-b border-[var(--border-main)] pb-6">
        <div className="inline-flex items-center gap-2 px-3 py-1 bg-[var(--badge-bg)] border border-[var(--border-main)] text-[var(--accent-violet)] text-xs rounded-full font-mono font-bold">
          <Sparkles className="w-3.5 h-3.5 text-[var(--accent-rose)]" />
          <span>PROJECTS &amp; WORK SAMPLES</span>
        </div>
        <h1 className="text-3xl sm:text-5xl font-extrabold text-[var(--text-heading)] tracking-tight">
          Projects &amp; Case Studies
        </h1>
        <p className="text-sm text-[var(--text-body)] max-w-3xl leading-relaxed">
          Engineering builds, Ember Academy virtual-assistant training simulations, and original graphic-design concepts.
        </p>
      </div>

      {/* Search & Filter Controls (Spotlight Card with Cursor Tracking) */}
      <SpotlightCard className="p-6 rounded-3xl space-y-4 text-xs shadow-lg border border-[var(--border-main)]" spotlightColor="rgba(168, 85, 247, 0.12)">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-4">
          {/* Search Input */}
          <div className="md:col-span-6 relative">
            <Search className="w-4 h-4 text-[var(--accent-violet)] absolute left-3.5 top-3.5" />
            <input
              type="text"
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              placeholder="Search by keyword, sensor, OpenCV, Python, C++, etc..."
              className="w-full pl-10 pr-9 py-2.5 bg-[var(--bg-card)] border border-[var(--border-main)] focus:border-[var(--accent-violet)] rounded-xl text-[var(--text-heading)] focus:outline-none placeholder:text-[var(--text-muted)] font-sans"
            />
            {searchTerm && (
              <button
                onClick={() => setSearchTerm('')}
                className="absolute right-3.5 top-3.5 text-[var(--text-muted)] hover:text-[var(--accent-rose)]"
              >
                <X className="w-4 h-4" />
              </button>
            )}
          </div>

          {/* Category Dropdown */}
          <div className="md:col-span-3">
            <select
              value={selectedCategory}
              onChange={(e) => setSelectedCategory(e.target.value)}
              className="w-full px-3.5 py-2.5 bg-[var(--bg-card)] border border-[var(--border-main)] focus:border-[var(--accent-violet)] rounded-xl text-[var(--text-heading)] focus:outline-none font-medium font-sans"
            >
              {availableCategories.map((cat) => (
                <option key={cat} value={cat}>
                  Category: {cat}
                </option>
              ))}
            </select>
          </div>

          {/* Status Dropdown */}
          <div className="md:col-span-3">
            <select
              value={selectedStatus}
              onChange={(e) => setSelectedStatus(e.target.value)}
              className="w-full px-3.5 py-2.5 bg-[var(--bg-card)] border border-[var(--border-main)] focus:border-[var(--accent-violet)] rounded-xl text-[var(--text-heading)] focus:outline-none font-medium font-sans"
            >
              {availableStatuses.map((stat) => (
                <option key={stat} value={stat}>
                  Status: {stat}
                </option>
              ))}
            </select>
          </div>
        </div>

        {/* Quick Filter Pill Buttons with Counts */}
        <div className="flex flex-wrap items-center justify-between gap-3 pt-3 border-t border-[var(--border-main)]">
          <div className="flex flex-wrap items-center gap-2">
            <span className="text-[var(--text-muted)] text-[11px] font-mono font-bold tracking-wider uppercase">CATEGORIES:</span>
            {availableCategories.map((cat) => {
              const count = cat === 'ALL' ? projectsData.length : projectsData.filter((p) => p.category === cat).length;
              return (
                <button
                  key={cat}
                  onClick={() => setSelectedCategory(cat)}
                  className={`px-3 py-1 text-[11px] rounded-lg font-semibold transition-all flex items-center gap-1.5 ${
                    selectedCategory === cat
                      ? 'bg-gradient-to-r from-violet-600 to-rose-500 text-white shadow-xs'
                      : 'bg-[var(--badge-bg)] text-[var(--text-body)] hover:text-[var(--text-heading)] border border-[var(--border-main)]'
                  }`}
                >
                  <span>{cat}</span>
                  <span className={`px-1.5 py-0.2 rounded-full text-[9px] font-mono ${
                    selectedCategory === cat ? 'bg-white/20 text-white' : 'bg-black/5 dark:bg-white/10'
                  }`}>
                    {count}
                  </span>
                </button>
              );
            })}
          </div>

          <div className="flex items-center gap-3 text-xs">
            <span className="text-[var(--text-muted)] font-mono text-[11px]">
              Showing <strong className="text-[var(--text-heading)]">{filteredProjects.length}</strong> of {projectsData.length}
            </span>

            {(searchTerm || selectedCategory !== 'ALL' || selectedStatus !== 'ALL') && (
              <button
                onClick={handleReset}
                className="text-[var(--accent-rose)] hover:underline text-[11px] flex items-center gap-1 font-bold"
              >
                <RefreshCw className="w-3 h-3" />
                Reset
              </button>
            )}
          </div>
        </div>
      </SpotlightCard>

      {/* Projects Grid */}
      {filteredProjects.length > 0 ? (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredProjects.map((project) => (
            <AnimatedProjectCard key={project.id} project={project} />
          ))}
        </div>
      ) : (
        <div className="studio-card border-2 border-[var(--accent-rose)]/30 p-12 text-center rounded-3xl space-y-4">
          <div className="w-12 h-12 bg-rose-500/10 border border-rose-500/30 text-[var(--accent-rose)] flex items-center justify-center rounded-2xl mx-auto">
            <Search className="w-6 h-6" />
          </div>
          <h3 className="text-lg font-bold text-[var(--text-heading)]">No Projects Match Selected Filters</h3>
          <p className="text-xs text-[var(--text-body)] max-w-md mx-auto">
            Try resetting your search query or selecting a different project category/status filter.
          </p>
          <button
            onClick={handleReset}
            className="px-4 py-2 bg-gradient-to-r from-violet-600 to-rose-500 text-white text-xs font-bold rounded-xl inline-flex items-center gap-2 shadow-md"
          >
            <RefreshCw className="w-4 h-4" />
            Clear Filters &amp; View All
          </button>
        </div>
      )}
    </div>
  );
}
