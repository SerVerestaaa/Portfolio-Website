'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { ArrowRight, FileText, Mail } from 'lucide-react';
import { personalInfo } from '@/data/personalData';

export default function AboutPage() {
  const [activeTab, setActiveTab] = useState<'hardware' | 'digital'>('hardware');

  return (
    <div className="relative z-10 border-b border-[var(--border-main)]">
      {/* Dramatic Split Editorial Profile Header */}
      <section className="border-b border-[var(--border-main)] bg-[var(--bg-main)]">
        <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-12">
          {/* Portrait Panel */}
          <div className="lg:col-span-5 p-8 sm:p-12 border-b lg:border-b-0 lg:border-r border-[var(--border-main)] bg-[var(--bg-surface)] flex items-center justify-center">
            <div className="relative w-full max-w-xs border border-[var(--accent-magenta)]/60 p-2 bg-[var(--bg-main)]">
              <div className="relative aspect-[3/4] w-full overflow-hidden border border-[var(--border-main)]">
                <Image
                  src="/images/jhosua-carl-camacho.jpg"
                  alt={personalInfo.name}
                  fill
                  priority
                  sizes="(max-width: 1024px) 80vw, 320px"
                  className="object-cover"
                />
                <div className="absolute top-2.5 left-2.5 px-2 py-0.5 bg-[#07060C]/85 border border-[#FF2E88] font-mono text-[9px] font-bold tracking-[0.14em] text-[#F3EFFA]">
                  ENG // 01
                </div>
              </div>
              <div className="pt-3 pb-1 px-1 flex items-center justify-between font-mono text-[10px] uppercase tracking-[0.12em]">
                <span className="text-[var(--accent-cyan)]">Guagua, Pampanga</span>
                <span className="text-[var(--accent-magenta)] font-bold">GMT+8</span>
              </div>
            </div>
          </div>

          {/* Bio Summary & Quick Metrics */}
          <div className="lg:col-span-7 p-8 sm:p-12 lg:p-16 flex flex-col justify-center space-y-6">
            <div className="font-mono text-[11px] font-bold uppercase tracking-[0.16em] text-[var(--accent-cyan)]">
              Profile // BSCpE Graduate
            </div>
            <h1 className="font-display text-4xl sm:text-5xl xl:text-6xl font-bold uppercase tracking-tight text-[var(--text-heading)] leading-[0.98]">
              Jhosua Carl <span className="text-[var(--accent-magenta)] neon-magenta">Camacho</span>
            </h1>
            <p className="font-serif-ed text-base sm:text-lg text-[var(--text-body)] leading-relaxed max-w-2xl">
              Before writing firmware or React components, I spent three years designing newspaper layouts. That editorial eye now shapes every circuit, UI, and system I build.
            </p>

            {/* Scannable 4-Metric Strip */}
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-5 py-6 border-y border-[var(--border-main)]">
              <div>
                <div className="font-display text-3xl font-bold text-[var(--accent-magenta)]">3 YR</div>
                <div className="font-mono text-[10px] uppercase tracking-[0.1em] text-[var(--text-muted)] mt-1">Layout Editor</div>
              </div>
              <div>
                <div className="font-display text-3xl font-bold text-[var(--accent-cyan)]">4×</div>
                <div className="font-mono text-[10px] uppercase tracking-[0.1em] text-[var(--text-muted)] mt-1">Director&apos;s List</div>
              </div>
              <div>
                <div className="font-display text-3xl font-bold text-[var(--text-heading)]">2ND</div>
                <div className="font-mono text-[10px] uppercase tracking-[0.1em] text-[var(--text-muted)] mt-1">CLHRF 2026</div>
              </div>
              <div>
                <div className="font-display text-3xl font-bold text-[var(--accent-amber)]">11</div>
                <div className="font-mono text-[10px] uppercase tracking-[0.1em] text-[var(--text-muted)] mt-1">Case Studies</div>
              </div>
            </div>

            <div className="flex flex-wrap items-center gap-3.5 pt-1">
              <Link
                href="/resume"
                className="px-5 py-3 bg-[var(--accent-magenta)] hover:bg-[var(--accent-magenta-deep)] text-[#F3EFFA] font-mono text-xs font-bold uppercase tracking-[0.12em] inline-flex items-center gap-2.5 transition-colors"
              >
                <FileText className="w-3.5 h-3.5" />
                <span>View Resume</span>
              </Link>
              <Link
                href="/contact"
                className="px-5 py-3 border border-[var(--accent-cyan)] text-[var(--accent-cyan)] hover:bg-[var(--accent-cyan)] hover:text-[#07060C] font-mono text-xs font-bold uppercase tracking-[0.12em] inline-flex items-center gap-2.5 transition-colors"
              >
                <Mail className="w-3.5 h-3.5" />
                <span>Contact JC</span>
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* 3-Chapter Origin Story (Replaces 4 Long Paragraphs) */}
      <section className="border-b border-[var(--border-main)] bg-[var(--bg-surface)]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14 grid grid-cols-1 md:grid-cols-3 gap-6">
          <div className="p-6 border border-[var(--border-main)] bg-[var(--bg-main)] space-y-3">
            <div className="font-mono text-[10px] font-bold tracking-[0.14em] uppercase text-[var(--accent-amber)]">
              01 // Print Roots (2017–2020)
            </div>
            <h2 className="font-serif-ed text-xl text-[var(--text-heading)]">Editorial Layout First</h2>
            <p className="text-xs text-[var(--text-body)] leading-relaxed">
              Served 3 years as school newspaper layout editor (Dyaryo · TAGSIBOL · RSPC Regional Qualifier), mastering typography, grids, and visual clarity.
            </p>
          </div>

          <div className="p-6 border border-[var(--border-main)] bg-[var(--bg-main)] space-y-3">
            <div className="font-mono text-[10px] font-bold tracking-[0.14em] uppercase text-[var(--accent-cyan)]">
              02 // Engineering Lab (2021–2025)
            </div>
            <h2 className="font-serif-ed text-xl text-[var(--text-heading)]">Hardware Meets AI</h2>
            <p className="text-xs text-[var(--text-body)] leading-relaxed">
              BSCpE at DHVSU. Built autonomous rovers, custom PCBs, and the award-winning aNAILytics medical pre-diagnostic kiosk (2nd Place, CLHRF 2026).
            </p>
          </div>

          <div className="p-6 border border-[var(--border-main)] bg-[var(--bg-main)] space-y-3">
            <div className="font-mono text-[10px] font-bold tracking-[0.14em] uppercase text-[var(--accent-magenta)]">
              03 // Modern Practice
            </div>
            <h2 className="font-serif-ed text-xl text-[var(--text-heading)]">Design + Code + AI</h2>
            <p className="text-xs text-[var(--text-body)] leading-relaxed">
              Combines Adobe Creative Suite, Next.js full-stack systems, and human-reviewed AI workflows (ChatGPT, Claude, Gemini) for intentional results.
            </p>
          </div>
        </div>
      </section>

      {/* Interactive Dual DNA Switcher */}
      <section className="border-b border-[var(--border-main)] py-14 sm:py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 border-b border-[var(--border-main)] pb-5">
            <div>
              <div className="font-mono text-[10px] font-bold uppercase tracking-[0.14em] text-[var(--accent-magenta)]">
                Dual Discipline
              </div>
              <h2 className="font-display text-3xl sm:text-4xl font-bold uppercase text-[var(--text-heading)]">
                How I Build
              </h2>
            </div>

            <div className="flex border border-[var(--border-main)] font-mono text-[11px] uppercase tracking-[0.1em]">
              <button
                onClick={() => setActiveTab('hardware')}
                className={`px-4 py-2 transition-colors cursor-pointer ${
                  activeTab === 'hardware'
                    ? 'bg-[var(--accent-cyan)] text-[#07060C] font-bold'
                    : 'text-[var(--text-body)] hover:text-[var(--text-heading)]'
                }`}
              >
                Hardware &amp; Embedded
              </button>
              <button
                onClick={() => setActiveTab('digital')}
                className={`px-4 py-2 transition-colors cursor-pointer ${
                  activeTab === 'digital'
                    ? 'bg-[var(--accent-magenta)] text-[#F3EFFA] font-bold'
                    : 'text-[var(--text-body)] hover:text-[var(--text-heading)]'
                }`}
              >
                Vision, Web &amp; Design
              </button>
            </div>
          </div>

          {activeTab === 'hardware' ? (
            <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
              <div className="p-6 border border-[var(--border-main)] bg-[var(--bg-surface)] space-y-2">
                <div className="font-mono text-[10px] font-bold text-[var(--accent-cyan)] uppercase">01 // Controllers</div>
                <h3 className="font-serif-ed text-lg text-[var(--text-heading)]">Raspberry Pi &amp; AVR</h3>
                <p className="text-xs text-[var(--text-body)] leading-relaxed">RPi 4/5, Arduino UNO/Nano/Mega, ATmega328P Timer1 32kHz PWM, UART/I2C/SPI.</p>
              </div>
              <div className="p-6 border border-[var(--border-main)] bg-[var(--bg-surface)] space-y-2">
                <div className="font-mono text-[10px] font-bold text-[var(--accent-cyan)] uppercase">02 // Sensing</div>
                <h3 className="font-serif-ed text-lg text-[var(--text-heading)]">Real-World Telemetry</h3>
                <p className="text-xs text-[var(--text-body)] leading-relaxed">Sony IMX708 macro optics, TF-Luna LiDAR, MQ-2 gas, ultrasonic, proximity sensors.</p>
              </div>
              <div className="p-6 border border-[var(--border-main)] bg-[var(--bg-surface)] space-y-2">
                <div className="font-mono text-[10px] font-bold text-[var(--accent-cyan)] uppercase">03 // Fabrication</div>
                <h3 className="font-serif-ed text-lg text-[var(--text-heading)]">PCBs &amp; Actuation</h3>
                <p className="text-xs text-[var(--text-body)] leading-relaxed">Custom etched double-sided PCBs, optocoupled MOSFETs, 12V solenoids, motor drivers.</p>
              </div>
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
              <div className="p-6 border border-[var(--border-main)] bg-[var(--bg-surface)] space-y-2">
                <div className="font-mono text-[10px] font-bold text-[var(--accent-magenta)] uppercase">01 // Computer Vision</div>
                <h3 className="font-serif-ed text-lg text-[var(--text-heading)]">Edge AI Models</h3>
                <p className="text-xs text-[var(--text-body)] leading-relaxed">EfficientNetB0, TensorFlow/Keras, OpenCV colorimetry, Kivy touchscreen GUIs.</p>
              </div>
              <div className="p-6 border border-[var(--border-main)] bg-[var(--bg-surface)] space-y-2">
                <div className="font-mono text-[10px] font-bold text-[var(--accent-magenta)] uppercase">02 // Full-Stack Web</div>
                <h3 className="font-serif-ed text-lg text-[var(--text-heading)]">Systems &amp; Portals</h3>
                <p className="text-xs text-[var(--text-body)] leading-relaxed">Next.js, TypeScript, Python Flask, PHP, MySQL/SQLite database design.</p>
              </div>
              <div className="p-6 border border-[var(--border-main)] bg-[var(--bg-surface)] space-y-2">
                <div className="font-mono text-[10px] font-bold text-[var(--accent-magenta)] uppercase">03 // Editorial &amp; VA</div>
                <h3 className="font-serif-ed text-lg text-[var(--text-heading)]">Visual Craft &amp; Ops</h3>
                <p className="text-xs text-[var(--text-body)] leading-relaxed">InDesign, Photoshop, Premiere Pro, Canva, ticket triage &amp; guest support.</p>
              </div>
            </div>
          )}
        </div>
      </section>

      {/* Core Principles Bar */}
      <section className="manifesto-panel">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center text-[#F3EFFA]">
          <div className="lg:col-span-4 space-y-2">
            <div className="font-mono text-[10px] uppercase tracking-[0.16em] opacity-85">Core Philosophy</div>
            <h2 className="font-serif-ed text-3xl sm:text-4xl leading-tight">Three rules I build by.</h2>
          </div>
          <div className="lg:col-span-8 space-y-4">
            {personalInfo.philosophyText?.map((rule, i) => (
              <div key={i} className="flex items-start gap-4 border-b border-white/20 pb-3.5 last:border-b-0 last:pb-0">
                <span className="font-mono text-xs font-bold opacity-85 mt-0.5">0{i + 1}</span>
                <p className="font-serif-ed text-base sm:text-lg leading-snug">{rule.replace(/^\d+\.\s*/, '')}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
