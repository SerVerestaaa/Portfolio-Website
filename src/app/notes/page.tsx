'use client';

import React, { useState, useMemo } from 'react';
import Link from 'next/link';
import {
  BookOpen,
  Clock,
  ArrowRight,
  Search,
  Filter,
  Calendar,
} from 'lucide-react';
import { notesData } from '@/data/notesData';
import SpotlightCard from '@/components/SpotlightCard';

export default function NotesPage() {
  const [selectedCategory, setSelectedCategory] = useState<string>('All');
  const [searchQuery, setSearchQuery] = useState<string>('');

  const publishedNotes = useMemo(() => {
    return notesData.filter((n) => n.published);
  }, []);

  const categories = useMemo(() => {
    const cats = new Set(publishedNotes.map((n) => n.category));
    return ['All', ...Array.from(cats)];
  }, [publishedNotes]);

  const filteredNotes = useMemo(() => {
    return publishedNotes.filter((note) => {
      if (selectedCategory !== 'All' && note.category !== selectedCategory) {
        return false;
      }
      if (!searchQuery.trim()) return true;
      const q = searchQuery.toLowerCase();
      return (
        note.title.toLowerCase().includes(q) ||
        note.summary.toLowerCase().includes(q) ||
        note.tags.some((t) => t.toLowerCase().includes(q))
      );
    });
  }, [publishedNotes, selectedCategory, searchQuery]);

  return (
    <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-10 space-y-12 relative z-10">
      {/* 1. Header */}
      <div className="space-y-4 border-b border-[var(--border-main)] pb-8">
        <div className="inline-flex items-center gap-2 px-3 py-1 bg-[var(--badge-bg)] border border-[var(--border-main)] text-[var(--accent-violet)] text-xs rounded-full font-mono font-bold tracking-wide">
          <BookOpen className="w-3.5 h-3.5 text-[var(--accent-rose)]" />
          <span>ENGINEERING LOGBOOK &amp; WRITE-UPS</span>
        </div>
        <h1 className="text-3xl sm:text-5xl font-extrabold text-[var(--text-heading)] tracking-tight">
          Technical Notes &amp; Systems Articles
        </h1>
        <p className="text-sm sm:text-base text-[var(--text-body)] max-w-3xl leading-relaxed">
          Practical project write-ups on embedded firmware, sensor behavior, serial communication, robotics, and hardware troubleshooting—with prototype limits called out where they matter.
        </p>
      </div>

      {/* 2. Interactive Search & Filter Controls */}
      <SpotlightCard className="p-6 rounded-2xl border border-[var(--border-main)] space-y-4 shadow-md">
        <div className="flex flex-col sm:flex-row items-center gap-3">
          <div className="relative w-full sm:flex-1">
            <Search className="w-4 h-4 text-[var(--text-muted)] absolute left-3.5 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search engineering articles (e.g. LiDAR, UART, MQ-2, Arduino, Calibration)..."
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

        {/* Categories */}
        <div className="flex flex-wrap items-center gap-2 pt-1">
          <span className="text-xs text-[var(--text-muted)] font-mono flex items-center gap-1 mr-1">
            <Filter className="w-3.5 h-3.5 text-[var(--accent-violet)]" />
            Category:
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

      {/* 3. Notes Articles List */}
      <div className="space-y-6">
        {filteredNotes.length === 0 ? (
          <div className="p-12 text-center space-y-3 bg-[var(--bg-card)] border border-[var(--border-main)] rounded-3xl">
            <p className="text-base font-bold text-[var(--text-heading)]">No articles match your query</p>
            <p className="text-xs text-[var(--text-body)]">
              Try adjusting your search terms or reset the filter.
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
          filteredNotes.map((note) => (
            <SpotlightCard
              key={note.slug}
              className="p-6 sm:p-8 rounded-3xl space-y-5 shadow-lg border border-[var(--border-main)]"
            >
              <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[var(--border-main)] pb-4 text-xs font-mono">
                <span className="px-3 py-1 bg-[var(--badge-bg)] border border-[var(--border-main)] text-[var(--accent-violet)] font-bold rounded-lg uppercase">
                  {note.category}
                </span>
                <div className="flex items-center gap-3 text-[var(--text-muted)]">
                  <span className="flex items-center gap-1">
                    <Calendar className="w-3.5 h-3.5 text-[var(--accent-rose)]" />
                    {note.date}
                  </span>
                  <span>•</span>
                  <span className="flex items-center gap-1">
                    <Clock className="w-3.5 h-3.5 text-[var(--accent-violet)]" />
                    {note.readTime}
                  </span>
                </div>
              </div>

              <div className="space-y-2">
                <h2 className="text-xl sm:text-2xl font-bold text-[var(--text-heading)]">
                  <Link
                    href={`/notes/${note.slug}`}
                    className="hover:text-[var(--accent-violet)] transition-colors inline-flex items-center gap-2"
                  >
                    {note.title}
                  </Link>
                </h2>
                <p className="text-xs sm:text-sm text-[var(--text-body)] leading-relaxed">
                  {note.summary}
                </p>
              </div>

              <div className="pt-3 border-t border-[var(--border-main)] flex flex-wrap items-center justify-between gap-3">
                <div className="flex flex-wrap gap-1.5">
                  {note.tags.map((tag) => (
                    <span
                      key={tag}
                      className="px-2.5 py-1 bg-[var(--badge-bg)] border border-[var(--border-main)] text-[var(--text-muted)] text-[10px] rounded-md font-mono"
                    >
                      #{tag}
                    </span>
                  ))}
                </div>

                <Link
                  href={`/notes/${note.slug}`}
                  className="px-4 py-2 bg-[var(--bg-card)] hover:bg-[var(--bg-card-hover)] border border-[var(--border-main)] hover:border-[var(--accent-violet)] text-[var(--accent-violet)] font-bold flex items-center gap-1.5 text-xs rounded-xl transition-colors shadow-xs"
                >
                  <span>Read Article</span>
                  <ArrowRight className="w-3.5 h-3.5 text-[var(--accent-rose)]" />
                </Link>
              </div>
            </SpotlightCard>
          ))
        )}
      </div>
    </div>
  );
}
