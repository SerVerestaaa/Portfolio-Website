'use client';

import React from 'react';
import Link from 'next/link';
import {
  GraduationCap,
  Award,
  ShieldCheck,
  BookOpen,
  ArrowRight,
  CheckCircle2,
  Calendar,
  MapPin,
  Sparkles,
  Layers,
  FileCheck2
} from 'lucide-react';
import { educationData, awardData } from '@/data/personalData';
import SpotlightCard from '@/components/SpotlightCard';

export default function EducationPage() {
  const primaryEdu = educationData[0];
  const primaryAward = awardData[0];

  const keyCoursework = [
    { name: "Embedded Systems Design", desc: "Microcontroller architectures, interrupt handling, peripheral interfacing." },
    { name: "Computer Vision & Pattern Recognition", desc: "Image segmentation, feature descriptors, morphological transformations." },
    { name: "Microprocessor Systems", desc: "Assembly language, memory management, bus communication architectures." },
    { name: "Digital Signal Processing", desc: "Signal sampling, discrete filtering, noise attenuation algorithms." },
    { name: "Computer Networks & Security", desc: "TCP/IP, routing protocols, socket programming, network diagnostics." },
    { name: "Software Engineering & Database Systems", desc: "System analysis, relational database normalization, SDLC workflows." }
  ];

  return (
    <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-10 space-y-12 relative z-10">
      {/* 1. Header */}
      <div className="space-y-4 border-b border-[var(--border-main)] pb-8">
        <div className="inline-flex items-center gap-2 px-3 py-1 bg-[var(--badge-bg)] border border-[var(--border-main)] text-[var(--accent-violet)] text-xs rounded-full font-mono font-bold tracking-wide">
          <GraduationCap className="w-3.5 h-3.5 text-[var(--accent-rose)]" />
          <span>ACADEMIC CREDENTIALS &amp; RECOGNITIONS</span>
        </div>
        <h1 className="text-3xl sm:text-5xl font-extrabold text-[var(--text-heading)] tracking-tight">
          Education &amp; Research Achievements
        </h1>
        <p className="text-sm sm:text-base text-[var(--text-body)] max-w-3xl leading-relaxed">
          Academic foundation in Computer Engineering, thesis research presentation, regional research forum award, and practical engineering disciplines.
        </p>
      </div>

      {/* 2. Primary Academic Degree Card */}
      <SpotlightCard className="p-6 sm:p-10 rounded-3xl space-y-8 shadow-xl border border-[var(--border-main)]">
        <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-4 border-b border-[var(--border-main)] pb-6">
          <div className="space-y-1.5">
            <span className="px-3 py-1 bg-[var(--badge-bg)] border border-[var(--border-main)] text-[var(--accent-violet)] font-bold text-xs rounded-full font-mono uppercase tracking-wider inline-block">
              UNDERGRADUATE DEGREE
            </span>
            <h2 className="text-2xl sm:text-3xl font-extrabold text-[var(--text-heading)] tracking-tight">
              {primaryEdu.degree}
            </h2>
            <p className="text-base font-bold text-[var(--accent-rose)]">
              {primaryEdu.institution}
            </p>
          </div>

          <div className="sm:text-right space-y-1 text-xs">
            <span className="px-3 py-1 bg-[var(--badge-bg)] border border-[var(--border-main)] text-[var(--accent-violet)] font-bold rounded-xl inline-flex items-center gap-1.5 font-mono shadow-xs">
              <Calendar className="w-3.5 h-3.5 text-[var(--accent-rose)]" />
              {primaryEdu.timeframe}
            </span>
            <p className="text-[11px] text-[var(--text-muted)] flex items-center sm:justify-end gap-1 pt-0.5">
              <MapPin className="w-3 h-3 text-[var(--accent-violet)]" />
              {primaryEdu.location}
            </p>
          </div>
        </div>

        {/* Academic Highlights */}
        <div className="space-y-3">
          <h3 className="text-xs font-bold text-[var(--accent-violet)] uppercase tracking-wider font-mono flex items-center gap-1.5">
            <CheckCircle2 className="w-4 h-4 text-emerald-500" />
            Key Academic Highlights:
          </h3>
          <div className="grid grid-cols-1 gap-2.5">
            {primaryEdu.highlights.map((h, i) => (
              <div
                key={i}
                className="p-3.5 bg-[var(--bg-card)] border border-[var(--border-main)] rounded-xl flex items-start gap-3 text-xs sm:text-sm text-[var(--text-heading)] font-medium leading-relaxed"
              >
                <span className="text-[var(--accent-violet)] font-bold mt-0.5">•</span>
                <span>{h}</span>
              </div>
            ))}
          </div>
        </div>

        {/* Thesis Research Box */}
        {primaryEdu.thesisTitle && (
          <div className="p-6 bg-[var(--bg-card)] border border-[var(--accent-violet)]/30 rounded-2xl space-y-3">
            <div className="flex items-center justify-between gap-2">
              <span className="text-amber-500 font-bold flex items-center gap-2 font-mono text-xs uppercase tracking-wider">
                <BookOpen className="w-4 h-4" />
                OFFICIAL THESIS RESEARCH PROJECT
              </span>
              <span className="px-2 py-0.5 bg-amber-500/10 border border-amber-500/30 text-amber-600 dark:text-amber-400 font-mono text-[10px] font-bold rounded-md">
                CLHRF 2nd Place
              </span>
            </div>

            <h4 className="text-lg font-bold text-[var(--text-heading)]">
              {primaryEdu.thesisTitle}
            </h4>
            <p className="text-xs sm:text-sm text-[var(--text-body)] leading-relaxed">
              {primaryEdu.thesisDescription}
            </p>

            <div className="pt-2">
              <Link
                href="/projects/anailytics"
                className="px-4 py-2 bg-gradient-to-r from-violet-600 to-rose-500 text-white font-bold rounded-xl text-xs inline-flex items-center gap-1.5 hover:opacity-95 transition-opacity shadow-sm"
              >
                <span>Read Full Thesis Engineering Case Study</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </Link>
            </div>
          </div>
        )}
      </SpotlightCard>

      {/* 3. Research Award Spotlight */}
      <SpotlightCard className="p-6 sm:p-10 rounded-3xl space-y-6 border-2 border-amber-500/40 shadow-2xl">
        <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[var(--border-main)] pb-5">
          <div className="flex items-center gap-2 text-amber-500 font-mono text-xs font-bold uppercase tracking-wider">
            <Award className="w-5 h-5 text-amber-500" />
            <span>REGIONAL HEALTH RESEARCH RECOGNITION</span>
          </div>
          <span className="px-3 py-1 bg-amber-500/15 border border-amber-500/40 text-amber-600 dark:text-amber-400 font-bold font-mono text-xs rounded-full">
            {primaryAward.year} Official Awardee
          </span>
        </div>

        <div className="space-y-2">
          <div className="inline-block px-3 py-1 bg-[var(--badge-bg)] border border-[var(--border-main)] text-[var(--accent-rose)] font-mono font-bold text-xs rounded-lg">
            {primaryAward.position} Presentation Category
          </div>
          <h3 className="text-2xl sm:text-3xl font-extrabold text-[var(--text-heading)]">
            {primaryAward.title}
          </h3>
          <p className="text-sm font-bold text-[var(--accent-violet)]">
            {primaryAward.event} — {primaryAward.organizer}
          </p>
        </div>

        <p className="text-xs sm:text-sm text-[var(--text-body)] leading-relaxed">
          {primaryAward.description}
        </p>

        <div className="p-4 bg-[var(--bg-card)] border border-[var(--border-main)] rounded-2xl flex flex-wrap items-center justify-between gap-3 text-xs">
          <div className="flex items-center gap-2 text-emerald-500 font-semibold">
            <FileCheck2 className="w-4 h-4" />
            <span>Verified Presentation Entry &amp; Evaluation Panel</span>
          </div>
          <Link
            href="/projects/anailytics"
            className="text-[var(--accent-violet)] hover:text-[var(--accent-rose)] font-bold inline-flex items-center gap-1 transition-colors font-mono"
          >
            Inspect Computer Vision System <ArrowRight className="w-3.5 h-3.5" />
          </Link>
        </div>
      </SpotlightCard>

      {/* 4. Core Coursework Matrix */}
      <SpotlightCard className="p-6 sm:p-8 rounded-3xl space-y-6 border border-[var(--border-main)] shadow-lg">
        <div className="border-b border-[var(--border-main)] pb-4 space-y-1">
          <h3 className="text-lg font-bold text-[var(--text-heading)] flex items-center gap-2">
            <Layers className="w-5 h-5 text-[var(--accent-violet)]" />
            Core Academic Coursework &amp; Disciplines
          </h3>
          <p className="text-xs text-[var(--text-body)]">
            Key theoretical and laboratory subjects undertaken in the BSCpE curriculum.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {keyCoursework.map((course, i) => (
            <div
              key={i}
              className="p-4 bg-[var(--bg-card)] border border-[var(--border-main)] rounded-2xl space-y-1.5 hover:border-[var(--accent-violet)]/40 transition-colors"
            >
              <span className="font-mono text-[10px] text-[var(--accent-rose)] font-bold block">
                MODULE 0{i + 1}
              </span>
              <h4 className="text-xs font-bold text-[var(--text-heading)]">{course.name}</h4>
              <p className="text-[11px] text-[var(--text-body)] leading-relaxed">{course.desc}</p>
            </div>
          ))}
        </div>
      </SpotlightCard>
    </div>
  );
}
