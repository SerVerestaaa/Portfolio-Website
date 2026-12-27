'use client';

import React, { useState, useMemo } from 'react';
import Link from 'next/link';
import { Search, X, ArrowRight, Clock } from 'lucide-react';
import { notesData } from '@/data/notesData';

export default function NotesPage() {
  const [selectedCategory, setSelectedCategory] = useState<string>('ALL');
  const [searchQuery, setSearchQuery] = useState<string>('');

  const publishedNotes = useMemo(() => notesData.filter((n) => n.published), []);
  const categories = useMemo(
    () => ['ALL', ...Array.from(new Set(publishedNotes.map((n) => n.category)))],
    [publishedNotes]
  );

  const filteredNotes = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return publishedNotes.filter((note) => {
      if (selectedCategory !== 'ALL' && note.category !== selectedCategory) return false;
      if (!q) return true;
      return (
        note.title.toLowerCase().includes(q) ||
        note.summary.toLowerCase().includes(q) ||
        note.tags.some((t) => t.toLowerCase().includes(q))
      );
    });
  }, [publishedNotes, selectedCategory, searchQuery]);

  return (
    <div className="relative z-10 border-b border-[var(--border-main)]">
      {/* Header */}
      <section className="border-b border-[var(--border-main)] bg-[var(--bg-main)]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 sm:py-16 space-y-8">
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
            <div className="space-y-3">
              <div className="font-mono text-[11px] font-bold uppercase tracking-[0.16em] text-[var(--accent-cyan)]">
                Field Log // {publishedNotes.length} Articles
              </div>
              <h1 className="font-display text-4xl sm:text-6xl font-bold uppercase tracking-tight text-[var(--text-heading)] leading-[0.98]">
                Engineering <span className="text-[var(--accent-magenta)] neon-magenta">Notes</span>
              </h1>
              <p className="font-serif-ed text-sm sm:text-base text-[var(--text-body)] max-w-2xl">
                Concise write-ups on firmware, sensors, camera pipelines, and system architecture.
              </p>
            </div>

            <div className="relative w-full lg:w-80 shrink-0">
              <Search className="w-4 h-4 text-[var(--accent-magenta)] absolute left-3.5 top-1/2 -translate-y-1/2" />
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search notes..."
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

          <div className="flex flex-wrap gap-2 pt-2">
            {categories.map((cat) => (
              <button
                key={cat}
                onClick={() => setSelectedCategory(cat)}
                className={`px-3 py-1.5 font-mono text-[10px] uppercase tracking-[0.1em] border transition-colors cursor-pointer ${
                  selectedCategory === cat
                    ? 'bg-[var(--accent-magenta)] text-[#F3EFFA] border-[var(--accent-magenta)] font-bold'
                    : 'bg-transparent text-[var(--text-body)] border-[var(--border-main)] hover:border-[var(--text-heading)] hover:text-[var(--text-heading)]'
                }`}
              >
                {cat === 'ALL' ? 'All Topics' : cat}
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* Editorial Index List (Newspaper-clean, ultra scannable!) */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 divide-y divide-[var(--border-main)]">
        {filteredNotes.length === 0 ? (
          <div className="py-20 text-center space-y-4">
            <div className="font-display text-2xl font-bold uppercase text-[var(--text-heading)]">No Articles Found</div>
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
          filteredNotes.map((note, idx) => (
            <Link
              key={note.slug}
              href={`/notes/${note.slug}`}
              className="group py-8 sm:py-10 grid grid-cols-1 lg:grid-cols-12 gap-4 lg:gap-8 items-center hover:bg-[var(--bg-surface)]/60 -mx-4 px-4 sm:-mx-6 sm:px-6 transition-colors"
            >
              <div className="lg:col-span-2 font-mono text-xs flex lg:flex-col gap-3 lg:gap-1">
                <span className="text-[var(--accent-magenta)] font-bold">
                  NO. {String(idx + 1).padStart(2, '0')}
                </span>
                <span className="text-[var(--text-muted)] text-[10px] uppercase tracking-[0.1em]">
                  {note.date}
                </span>
              </div>

              <div className="lg:col-span-7 space-y-2">
                <div className="font-mono text-[10px] font-bold uppercase tracking-[0.14em] text-[var(--accent-cyan)]">
                  {note.category}
                </div>
                <h2 className="font-serif-ed text-xl sm:text-2xl text-[var(--text-heading)] group-hover:text-[var(--accent-magenta)] transition-colors leading-snug">
                  {note.title}
                </h2>
                <p className="text-xs sm:text-sm text-[var(--text-body)] line-clamp-2 leading-relaxed">
                  {note.summary}
                </p>
              </div>

              <div className="lg:col-span-3 flex lg:flex-col lg:items-end justify-between gap-3">
                <span className="inline-flex items-center gap-1.5 font-mono text-[10px] uppercase tracking-[0.1em] text-[var(--text-muted)]">
                  <Clock className="w-3.5 h-3.5 text-[var(--accent-magenta)]" />
                  {note.readTime}
                </span>
                <span className="inline-flex items-center gap-2 font-mono text-[11px] font-bold uppercase tracking-[0.1em] text-[var(--text-heading)] group-hover:text-[var(--accent-magenta)] transition-colors">
                  <span>Read</span>
                  <span className="w-7 h-7 rounded-full border border-current flex items-center justify-center">
                    <ArrowRight className="w-3.5 h-3.5" />
                  </span>
                </span>
              </div>
            </Link>
          ))
        )}
      </section>
    </div>
  );
}
