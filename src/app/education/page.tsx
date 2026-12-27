'use client';

import React from 'react';
import Link from 'next/link';
import { ArrowRight, Calendar, MapPin } from 'lucide-react';
import { educationData, awardData } from '@/data/personalData';

export default function EducationPage() {
  const primaryEdu = educationData[0];
  const primaryAward = awardData[0];

  const keyCoursework = [
    { name: 'Embedded Systems Design', desc: 'Microcontroller architectures, interrupts, peripheral interfacing.' },
    { name: 'Computer Vision & AI', desc: 'Image segmentation, feature descriptors, CNN classification.' },
    { name: 'Microprocessor Systems', desc: 'Assembly language, memory maps, bus communication.' },
    { name: 'Digital Signal Processing', desc: 'Sampling, discrete filters, noise attenuation.' },
    { name: 'Networks & Security', desc: 'TCP/IP, routing protocols, socket programming.' },
    { name: 'Software & Databases', desc: 'Relational normalization, system design, SDLC.' },
  ];

  return (
    <div className="relative z-10 border-b border-[var(--border-main)]">
      {/* Header */}
      <section className="border-b border-[var(--border-main)] bg-[var(--bg-main)]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 sm:py-16 space-y-3">
          <div className="font-mono text-[11px] font-bold uppercase tracking-[0.16em] text-[var(--accent-cyan)]">
            Credentials // Academic &amp; Research
          </div>
          <h1 className="font-display text-4xl sm:text-6xl font-bold uppercase tracking-tight text-[var(--text-heading)] leading-[0.98]">
            Education &amp; <span className="text-[var(--accent-magenta)] neon-magenta">Honors</span>
          </h1>
          <p className="font-serif-ed text-sm sm:text-base text-[var(--text-body)] max-w-2xl">
            Computer Engineering foundation, thesis research, and regional award recognition.
          </p>
        </div>
      </section>

      {/* Split Degree + Award */}
      <section className="border-b border-[var(--border-main)]">
        <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-12">
          {/* Degree */}
          <div className="lg:col-span-7 p-8 sm:p-12 border-b lg:border-b-0 lg:border-r border-[var(--border-main)] bg-[var(--bg-surface)] space-y-6">
            <div className="space-y-2">
              <div className="font-mono text-[10px] font-bold uppercase tracking-[0.14em] text-[var(--accent-magenta)]">
                Undergraduate Degree
              </div>
              <h2 className="font-serif-ed text-2xl sm:text-3xl text-[var(--text-heading)] leading-snug">
                {primaryEdu.degree}
              </h2>
              <p className="font-mono text-xs uppercase tracking-[0.1em] text-[var(--accent-cyan)]">
                {primaryEdu.institution}
              </p>
            </div>

            <div className="flex flex-wrap gap-5 font-mono text-[11px] text-[var(--text-body)]">
              <span className="inline-flex items-center gap-2">
                <Calendar className="w-3.5 h-3.5 text-[var(--accent-magenta)]" />
                {primaryEdu.timeframe}
              </span>
              <span className="inline-flex items-center gap-2">
                <MapPin className="w-3.5 h-3.5 text-[var(--accent-cyan)]" />
                {primaryEdu.location}
              </span>
            </div>

            <ul className="space-y-3 border-t border-[var(--border-main)] pt-6">
              {primaryEdu.highlights.map((h, i) => (
                <li key={i} className="flex items-start gap-3 text-xs sm:text-sm text-[var(--text-body)] leading-relaxed">
                  <span className="font-mono text-[10px] font-bold text-[var(--accent-magenta)] mt-1">
                    0{i + 1}
                  </span>
                  <span>{h}</span>
                </li>
              ))}
            </ul>
          </div>

          {/* CLHRF Award Seal Panel */}
          <div className="lg:col-span-5 p-8 sm:p-12 bg-[var(--bg-main)] flex flex-col justify-between gap-6">
            <div className="flex items-start justify-between gap-4">
              <div className="space-y-1">
                <div className="font-mono text-[10px] font-bold uppercase tracking-[0.14em] text-[var(--accent-amber)]">
                  {primaryAward.year} Official Awardee
                </div>
                <h3 className="font-serif-ed text-2xl text-[var(--text-heading)] leading-snug">
                  {primaryAward.title}
                </h3>
                <p className="font-mono text-[11px] text-[var(--accent-cyan)] uppercase tracking-[0.08em] pt-1">
                  {primaryAward.event}
                </p>
              </div>

              <div className="shrink-0 w-16 h-16 rounded-full border-2 border-[var(--accent-amber)] flex flex-col items-center justify-center font-mono font-bold text-[var(--accent-amber)]">
                <span className="text-sm leading-none">2ND</span>
                <span className="text-[9px] tracking-[0.1em] mt-1">PLACE</span>
              </div>
            </div>

            <p className="text-xs sm:text-sm text-[var(--text-body)] leading-relaxed border-y border-[var(--border-main)] py-5">
              {primaryAward.description}
            </p>

            <Link
              href="/projects/anailytics"
              className="inline-flex items-center justify-center gap-2.5 px-5 py-3.5 bg-[var(--accent-magenta)] hover:bg-[var(--accent-magenta-deep)] text-[#F3EFFA] font-mono text-xs font-bold uppercase tracking-[0.12em] transition-colors"
            >
              <span>Read aNAILytics Case Study</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </Link>
          </div>
        </div>
      </section>

      {/* Coursework Matrix */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14 space-y-6">
        <div className="border-b border-[var(--border-main)] pb-4">
          <div className="font-mono text-[10px] font-bold uppercase tracking-[0.14em] text-[var(--accent-cyan)]">
            BSCpE Curriculum
          </div>
          <h2 className="font-display text-3xl font-bold uppercase text-[var(--text-heading)] mt-1">
            Core Coursework
          </h2>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {keyCoursework.map((course, i) => (
            <div
              key={i}
              className="p-5 border border-[var(--border-main)] bg-[var(--bg-surface)] space-y-2"
            >
              <div className="font-mono text-[10px] font-bold text-[var(--accent-magenta)]">
                MOD 0{i + 1}
              </div>
              <h3 className="font-serif-ed text-lg text-[var(--text-heading)]">{course.name}</h3>
              <p className="text-xs text-[var(--text-body)] leading-relaxed">{course.desc}</p>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}
