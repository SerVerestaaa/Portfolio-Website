'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import {
  User,
  Cpu,
  ShieldCheck,
  FileText,
  Send,
  Award,
  Layers,
  Sparkles,
  CircuitBoard,
  Code2,
  Terminal,
  Compass,
  ArrowRight,
  CheckCircle2,
  ExternalLink
} from 'lucide-react';
import { personalInfo } from '@/data/personalData';
import SpotlightCard from '@/components/SpotlightCard';

export default function AboutPage() {
  const [activeDnaTab, setActiveDnaTab] = useState<'embedded' | 'software'>('embedded');

  return (
    <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-10 space-y-12 relative z-10">
      {/* 1. Page Header */}
      <div className="space-y-4 border-b border-[var(--border-main)] pb-8">
        <div className="inline-flex items-center gap-2 px-3 py-1 bg-[var(--badge-bg)] border border-[var(--border-main)] text-[var(--accent-violet)] text-xs rounded-full font-mono font-bold tracking-wide">
          <User className="w-3.5 h-3.5 text-[var(--accent-rose)]" />
          <span>ENGINEER PROFILE &amp; PHILOSOPHY</span>
        </div>
        <h1 className="text-3xl sm:text-5xl font-extrabold text-[var(--text-heading)] tracking-tight">
          About {personalInfo.name}
        </h1>
        <p className="text-base sm:text-lg font-bold text-[var(--accent-rose)]">
          {personalInfo.degree} — Computer Engineer &amp; Systems Developer
        </p>
        <p className="text-sm text-[var(--text-body)] max-w-3xl leading-relaxed">
          Bridging the physical divide between microcontrollers, sensor telemetry, computer vision algorithms, and enterprise software systems.
        </p>
      </div>

      {/* 2. Quick Highlight Metrics Strip */}
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
        <SpotlightCard className="p-5 rounded-2xl border border-[var(--border-main)] space-y-1 text-center">
          <span className="text-2xl sm:text-3xl font-extrabold text-[var(--accent-violet)] font-mono">6+</span>
          <p className="text-xs text-[var(--text-body)] font-medium">Hardware &amp; AI Builds</p>
        </SpotlightCard>
        <SpotlightCard className="p-5 rounded-2xl border border-[var(--border-main)] space-y-1 text-center">
          <span className="text-2xl sm:text-3xl font-extrabold text-amber-500 font-mono">2nd</span>
          <p className="text-xs text-[var(--text-body)] font-medium">Regional Research Award</p>
        </SpotlightCard>
        <SpotlightCard className="p-5 rounded-2xl border border-[var(--border-main)] space-y-1 text-center">
          <span className="text-2xl sm:text-3xl font-extrabold text-emerald-500 font-mono">100%</span>
          <p className="text-xs text-[var(--text-body)] font-medium">Empirical Verification</p>
        </SpotlightCard>
        <SpotlightCard className="p-5 rounded-2xl border border-[var(--border-main)] space-y-1 text-center">
          <span className="text-2xl sm:text-3xl font-extrabold text-[var(--accent-rose)] font-mono">PHT</span>
          <p className="text-xs text-[var(--text-body)] font-medium">GMT+8 (Central Luzon)</p>
        </SpotlightCard>
      </div>

      {/* 3. Main Profile Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        {/* Left Column: Bio & Core Philosophy (8 cols) */}
        <div className="lg:col-span-8 space-y-8">
          {/* Bio & Intent */}
          <SpotlightCard className="p-6 sm:p-8 rounded-3xl space-y-5 border border-[var(--border-main)] shadow-xl">
            <h2 className="text-xl font-bold text-[var(--text-heading)] border-b border-[var(--border-main)] pb-3 flex items-center gap-2">
              <Cpu className="w-5 h-5 text-[var(--accent-violet)]" />
              Professional Background &amp; Intent
            </h2>

            <div className="space-y-4 text-sm text-[var(--text-body)] leading-relaxed">
              {personalInfo.aboutText.map((paragraph, i) => (
                <p key={i}>{paragraph}</p>
              ))}
            </div>

            <div className="pt-4 border-t border-[var(--border-main)] flex flex-wrap items-center gap-3 text-xs text-[var(--text-muted)] font-mono">
              <span className="text-[var(--accent-violet)] font-bold">FOCUS AREAS:</span>
              <span className="px-2.5 py-1 bg-[var(--badge-bg)] text-[var(--text-heading)] rounded-lg font-semibold border border-[var(--border-main)]">
                Embedded Robotics
              </span>
              <span className="px-2.5 py-1 bg-[var(--badge-bg)] text-[var(--text-heading)] rounded-lg font-semibold border border-[var(--border-main)]">
                Edge Computer Vision
              </span>
              <span className="px-2.5 py-1 bg-[var(--badge-bg)] text-[var(--text-heading)] rounded-lg font-semibold border border-[var(--border-main)]">
                Full-Stack Systems
              </span>
              <span className="px-2.5 py-1 bg-[var(--badge-bg)] text-[var(--text-heading)] rounded-lg font-semibold border border-[var(--border-main)]">
                Editorial &amp; UI Layout
              </span>
            </div>
          </SpotlightCard>

          {/* Interactive Dual Engineering DNA */}
          <SpotlightCard className="p-6 sm:p-8 rounded-3xl space-y-6 border border-[var(--border-main)] shadow-lg">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-b border-[var(--border-main)] pb-4">
              <div>
                <h2 className="text-xl font-bold text-[var(--text-heading)] flex items-center gap-2">
                  <CircuitBoard className="w-5 h-5 text-[var(--accent-rose)]" />
                  Dual Engineering Competency
                </h2>
                <p className="text-xs text-[var(--text-body)] mt-0.5">
                  How JC bridges physical hardware with digital computation
                </p>
              </div>

              {/* Selector Tabs */}
              <div className="flex items-center gap-1.5 p-1 bg-[var(--bg-card)] border border-[var(--border-main)] rounded-xl text-xs font-mono">
                <button
                  onClick={() => setActiveDnaTab('embedded')}
                  className={`px-3 py-1.5 rounded-lg transition-all font-bold ${
                    activeDnaTab === 'embedded'
                      ? 'bg-gradient-to-r from-violet-600 to-indigo-600 text-white shadow-xs'
                      : 'text-[var(--text-muted)] hover:text-[var(--text-heading)]'
                  }`}
                >
                  Hardware &amp; Embedded
                </button>
                <button
                  onClick={() => setActiveDnaTab('software')}
                  className={`px-3 py-1.5 rounded-lg transition-all font-bold ${
                    activeDnaTab === 'software'
                      ? 'bg-gradient-to-r from-rose-500 to-amber-500 text-white shadow-xs'
                      : 'text-[var(--text-muted)] hover:text-[var(--text-heading)]'
                  }`}
                >
                  Vision &amp; Web Systems
                </button>
              </div>
            </div>

            {activeDnaTab === 'embedded' ? (
              <div className="space-y-4">
                <div className="p-4 bg-[var(--bg-card)] border border-[var(--border-main)] rounded-2xl space-y-2">
                  <h3 className="text-sm font-bold text-[var(--accent-violet)] flex items-center gap-2">
                    <Terminal className="w-4 h-4" />
                    Embedded Computing &amp; Microcontroller Logic
                  </h3>
                  <p className="text-xs text-[var(--text-body)] leading-relaxed">
                    Direct programming on bare-metal microcontrollers and embedded Linux single-board computers (Arduino UNO/Nano/Mega, Raspberry Pi 4/5). Developing interrupt-driven routines, serial protocol communication (UART, I2C, SPI), and real-time state machines.
                  </p>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs">
                  <div className="p-3.5 bg-[var(--bg-card)] border border-[var(--border-main)] rounded-xl space-y-1">
                    <span className="font-mono text-[var(--accent-rose)] font-bold block">01 // Sensor Telemetry</span>
                    <p className="text-[var(--text-body)]">TF-Luna LiDAR, MQ-2 Gas Sensors, LDR photodiodes, Ultrasonic ranging, HC-SR04, HX711 Load cells.</p>
                  </div>
                  <div className="p-3.5 bg-[var(--bg-card)] border border-[var(--border-main)] rounded-xl space-y-1">
                    <span className="font-mono text-[var(--accent-violet)] font-bold block">02 // Actuation &amp; Power</span>
                    <p className="text-[var(--text-body)]">12V Solenoid shutoff valves, SG90 servo gates, PWM motor drivers (L298N/BTS7960), relay safety circuits.</p>
                  </div>
                </div>
              </div>
            ) : (
              <div className="space-y-4">
                <div className="p-4 bg-[var(--bg-card)] border border-[var(--border-main)] rounded-2xl space-y-2">
                  <h3 className="text-sm font-bold text-[var(--accent-rose)] flex items-center gap-2">
                    <Code2 className="w-4 h-4" />
                    Computer Vision, AI &amp; Enterprise Web
                  </h3>
                  <p className="text-xs text-[var(--text-body)] leading-relaxed">
                    Engineering end-to-end intelligent pipelines from camera frame acquisition to algorithmic segmentation and inference. Backed by full-stack web platforms delivering management portals and API integrations.
                  </p>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs">
                  <div className="p-3.5 bg-[var(--bg-card)] border border-[var(--border-main)] rounded-xl space-y-1">
                    <span className="font-mono text-[var(--accent-violet)] font-bold block">01 // Computer Vision &amp; ML</span>
                    <p className="text-[var(--text-body)]">OpenCV morphology, CIE-LAB nail bed colorimetry, Otsu thresholding, TensorFlow Lite quantization for edge boards.</p>
                  </div>
                  <div className="p-3.5 bg-[var(--bg-card)] border border-[var(--border-main)] rounded-xl space-y-1">
                    <span className="font-mono text-[var(--accent-rose)] font-bold block">02 // Web Solutions &amp; APIs</span>
                    <p className="text-[var(--text-body)]">Next.js 16, TypeScript, Python Flask microservices, MySQL/PostgreSQL schema modeling, responsive studio interfaces.</p>
                  </div>
                </div>
              </div>
            )}
          </SpotlightCard>

          {/* Engineering Philosophy */}
          <SpotlightCard className="p-6 sm:p-8 rounded-3xl space-y-4 border border-[var(--border-main)] shadow-lg">
            <h2 className="text-xl font-bold text-[var(--text-heading)] border-b border-[var(--border-main)] pb-3 flex items-center gap-2">
              <ShieldCheck className="w-5 h-5 text-[var(--accent-rose)]" />
              Core Engineering Philosophy
            </h2>

            <div className="grid grid-cols-1 gap-3 text-xs text-[var(--text-heading)]">
              {personalInfo.philosophyText.map((item, i) => (
                <div
                  key={i}
                  className="p-4 bg-[var(--bg-card)] border border-[var(--border-main)] rounded-2xl flex items-start gap-3 hover:border-[var(--accent-violet)]/40 transition-colors"
                >
                  <span className="px-2 py-0.5 bg-[var(--badge-bg)] text-[var(--accent-violet)] border border-[var(--border-main)] font-mono font-bold rounded-md shrink-0">
                    RULE 0{i + 1}
                  </span>
                  <span className="text-xs text-[var(--text-body)] font-medium leading-relaxed mt-0.5">{item}</span>
                </div>
              ))}
            </div>
          </SpotlightCard>
        </div>

        {/* Right Sidebar Details (4 cols) */}
        <div className="lg:col-span-4 space-y-6">
          {/* Quick Metrics & Info Card */}
          <SpotlightCard className="p-6 rounded-3xl space-y-5 text-xs shadow-xl border border-[var(--border-main)]">
            <h3 className="text-sm font-bold text-[var(--accent-violet)] border-b border-[var(--border-main)] pb-2 uppercase tracking-wider font-mono flex items-center justify-between">
              <span>QUICK METRICS</span>
              <Sparkles className="w-3.5 h-3.5 text-[var(--accent-rose)]" />
            </h3>

            <div className="space-y-4 text-[var(--text-body)]">
              <div>
                <span className="text-[var(--text-muted)] block text-[10px] font-mono uppercase font-bold tracking-wider">Degree Credential</span>
                <span className="text-[var(--text-heading)] font-bold text-xs">{personalInfo.degree}</span>
              </div>

              <div>
                <span className="text-[var(--text-muted)] block text-[10px] font-mono uppercase font-bold tracking-wider">Specializations</span>
                <span className="text-[var(--accent-violet)] font-semibold">Embedded Systems, Vision AI, Full-Stack Solutions</span>
              </div>

              <div>
                <span className="text-[var(--text-muted)] block text-[10px] font-mono uppercase font-bold tracking-wider">Industry &amp; Internship Experience</span>
                <span className="text-[var(--text-heading)] font-semibold">Ligaya Tech Solutions, Xaviery Computer Center</span>
              </div>

              <div>
                <span className="text-[var(--text-muted)] block text-[10px] font-mono uppercase font-bold tracking-wider">Research Recognition</span>
                <span className="text-amber-500 font-bold">2nd Place CLHRF (aNAILytics Research)</span>
              </div>

              <div>
                <span className="text-[var(--text-muted)] block text-[10px] font-mono uppercase font-bold tracking-wider">Base Location &amp; Timezone</span>
                <span className="text-[var(--text-heading)] font-semibold">{personalInfo.location} (PST / GMT+8)</span>
              </div>

              <div>
                <span className="text-[var(--text-muted)] block text-[10px] font-mono uppercase font-bold tracking-wider">Direct Email</span>
                <a
                  href={`mailto:${personalInfo.email}`}
                  className="text-[var(--accent-violet)] hover:text-[var(--accent-rose)] font-mono font-bold block transition-colors break-all"
                >
                  {personalInfo.email}
                </a>
              </div>
            </div>

            {/* CTAs */}
            <div className="pt-4 border-t border-[var(--border-main)] space-y-2.5">
              <Link
                href="/resume"
                className="w-full py-3 bg-gradient-to-r from-violet-600 to-rose-500 text-white font-bold rounded-xl text-center flex items-center justify-center gap-2 hover:opacity-95 transition-opacity shadow-sm"
              >
                <FileText className="w-4 h-4" />
                View Full Resume
              </Link>

              <Link
                href="/contact"
                className="w-full py-3 bg-[var(--bg-card)] hover:bg-[var(--bg-card-hover)] border border-[var(--border-main)] hover:border-[var(--accent-violet)] text-[var(--text-heading)] font-bold rounded-xl text-center flex items-center justify-center gap-2 transition-colors shadow-xs"
              >
                <Send className="w-4 h-4 text-[var(--accent-violet)]" />
                Get In Touch
              </Link>
            </div>
          </SpotlightCard>

          {/* Academic Honors & Distinctions Spotlight */}
          <SpotlightCard className="p-6 rounded-3xl space-y-3.5 text-xs border border-amber-500/30 shadow-lg">
            <div className="flex items-center gap-2 text-amber-500 font-mono text-xs font-bold uppercase tracking-wider">
              <Award className="w-4 h-4" />
              <span>ACADEMIC DISTINCTIONS</span>
            </div>
            <h4 className="text-sm font-bold text-[var(--text-heading)]">
              4-Time Director&apos;s Lister &amp; Regional Finalist
            </h4>
            <p className="text-[var(--text-body)] text-xs leading-relaxed">
              Maintained consistent academic excellence across multiple semesters in BS Computer Engineering at Pampanga State University (DHVSU), coupled with 2 years of competitive robotics team representation and editorial design leadership.
            </p>
            <div className="space-y-1 pt-1 font-mono text-[11px] text-[var(--text-muted)]">
              <div className="flex items-center gap-1.5 text-amber-500">
                <span>★</span>
                <span>4 Semesters on Director&apos;s List (2021–2024)</span>
              </div>
              <div className="flex items-center gap-1.5 text-[var(--accent-violet)]">
                <span>✦</span>
                <span>DHVSU Robotics Team (Regional Qualifiers)</span>
              </div>
              <div className="flex items-center gap-1.5 text-[var(--accent-rose)]">
                <span>✦</span>
                <span>School Newspaper Layout Editor (2017–2020)</span>
              </div>
            </div>
            <Link
              href="/projects/editorial-layout-portfolio"
              className="text-[var(--accent-violet)] hover:text-[var(--accent-rose)] font-bold inline-flex items-center gap-1.5 transition-colors pt-1"
            >
              View layout portfolio (PDFs) <ArrowRight className="w-3.5 h-3.5" />
            </Link>
          </SpotlightCard>

          {/* Regional Research Award Spotlight */}
          <SpotlightCard className="p-6 rounded-3xl space-y-3 text-xs border border-[var(--border-main)] shadow-lg">
            <div className="flex items-center gap-2 text-[var(--accent-rose)] font-mono text-xs font-bold uppercase tracking-wider">
              <Award className="w-4 h-4" />
              <span>CLHRF RESEARCH AWARD</span>
            </div>
            <h4 className="text-sm font-bold text-[var(--text-heading)]">
              2nd Place — Central Luzon Health Research Forum
            </h4>
            <p className="text-[var(--text-body)] text-xs leading-relaxed">
              Awarded for the presentation and defense of the <strong>aNAILytics</strong> fingernail computer vision pre-diagnosis screening system.
            </p>
            <div className="pt-2">
              <Link
                href="/projects/anailytics"
                className="text-[var(--accent-violet)] hover:text-[var(--accent-rose)] font-bold inline-flex items-center gap-1.5 transition-colors"
              >
                Read Research Case Study <ArrowRight className="w-3.5 h-3.5" />
              </Link>
            </div>
          </SpotlightCard>

          {/* Quick Navigation to other pages */}
          <div className="p-5 bg-[var(--bg-card)] border border-[var(--border-main)] rounded-2xl space-y-2 text-xs">
            <span className="text-[var(--text-muted)] font-mono text-[10px] uppercase font-bold tracking-wider block">
              EXPLORE MORE OF THE PORTFOLIO
            </span>
            <div className="flex flex-col gap-1.5">
              <Link
                href="/projects"
                className="text-[var(--text-heading)] hover:text-[var(--accent-violet)] font-medium flex items-center justify-between py-1 transition-colors"
              >
                <span>Engineering &amp; Design Projects</span>
                <ArrowRight className="w-3.5 h-3.5 text-[var(--text-muted)]" />
              </Link>
              <Link
                href="/skills"
                className="text-[var(--text-heading)] hover:text-[var(--accent-violet)] font-medium flex items-center justify-between py-1 transition-colors"
              >
                <span>Skills &amp; Competencies Matrix</span>
                <ArrowRight className="w-3.5 h-3.5 text-[var(--text-muted)]" />
              </Link>
              <Link
                href="/experience"
                className="text-[var(--text-heading)] hover:text-[var(--accent-violet)] font-medium flex items-center justify-between py-1 transition-colors"
              >
                <span>Career &amp; Internship Timeline</span>
                <ArrowRight className="w-3.5 h-3.5 text-[var(--text-muted)]" />
              </Link>
              <Link
                href="/notes"
                className="text-[var(--text-heading)] hover:text-[var(--accent-violet)] font-medium flex items-center justify-between py-1 transition-colors"
              >
                <span>Engineering Tech Notes</span>
                <ArrowRight className="w-3.5 h-3.5 text-[var(--text-muted)]" />
              </Link>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
