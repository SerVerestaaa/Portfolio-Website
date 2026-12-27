import React from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { ArrowRight, ArrowDown } from 'lucide-react';
import { personalInfo, experienceData, awardData } from '@/data/personalData';
import { projectsData } from '@/data/projectsData';
import CyberStageProjects from '@/components/CyberStageProjects';

export default function HomePage() {
  const publishedProjects = projectsData.filter((p) => p.visibility === 'published');
  const featuredAward = awardData[0];

  return (
    <div className="relative z-10 overflow-x-hidden">
      {/* ================================================================= */}
      {/* A. HERO — Neo Mirai Composition × 90's Anime Cyberpunk Skyline     */}
      {/* ================================================================= */}
      <section className="relative border-b border-[var(--border-main)] min-h-[620px] lg:min-h-[680px] flex items-stretch overflow-hidden">
        {/* Full-bleed generated 90's anime cyberpunk rooftop artwork */}
        <div className="absolute inset-0 z-0 pointer-events-none">
          <Image
            src="/images/cyberpunk-hero.jpg"
            alt="90s anime cyberpunk rooftop engineer overlooking neon skyline"
            fill
            priority
            sizes="100vw"
            className="home-hero-image object-cover object-right transition-opacity duration-300"
          />
          {/* Left-to-right scrim ensuring crisp typography contrast in both themes */}
          <div
            className="home-hero-scrim-dark absolute inset-0"
            style={{
              background:
                'linear-gradient(90deg, rgba(7,6,12,0.97) 0%, rgba(7,6,12,0.88) 38%, rgba(7,6,12,0.34) 72%, rgba(7,6,12,0.12) 100%), linear-gradient(0deg, rgba(7,6,12,0.95) 0%, rgba(7,6,12,0) 24%)',
            }}
          />
          <div
            className="home-hero-scrim-light absolute inset-0"
            style={{
              background:
                'linear-gradient(90deg, rgba(242,232,217,0.98) 0%, rgba(242,232,217,0.90) 48%, rgba(242,232,217,0.45) 100%)',
            }}
          />
        </div>

        <div className="max-w-7xl w-full mx-auto grid grid-cols-1 lg:grid-cols-12 relative z-10">
          {/* Left Vertical Editorial Motto Strip + Square Hanko Seal */}
          <div className="hidden lg:flex lg:col-span-1 flex-col items-center justify-between py-12 border-r border-[var(--border-main)]">
            <div className="vertical-motto font-mono text-[11px] tracking-[0.2em] text-[var(--accent-magenta)] neon-magenta">
              未来を創る // マニラ
            </div>
            <div
              className="w-px h-28"
              style={{
                background: 'linear-gradient(to bottom, var(--accent-magenta), var(--accent-cyan))',
              }}
            />
            <div className="w-9 h-9 border-2 border-[var(--accent-magenta)] flex items-center justify-center font-mono text-[11px] font-bold text-[var(--accent-magenta)] bg-[var(--bg-main)]/70">
              JC
            </div>
          </div>

          {/* Main Hero Typography & Stage Strip */}
          <div className="lg:col-span-7 px-5 sm:px-8 lg:px-12 py-16 lg:py-20 flex flex-col justify-center">
            <div className="font-mono text-[11px] uppercase tracking-[0.16em] flex flex-wrap items-center gap-x-4 gap-y-1.5 mb-6 text-[var(--accent-cyan)] neon-cyan">
              <span className="inline-flex items-center gap-2">
                <span className="w-2 h-2 rounded-full bg-[var(--accent-cyan)]" />
                SYS.01 // BSCpE
              </span>
              <span className="text-[var(--text-muted)]">PAMPANGA, PH</span>
              <span className="text-[var(--accent-magenta)] font-bold">CH.96</span>
            </div>

            <h1 className="font-display text-4xl sm:text-6xl xl:text-[64px] font-bold leading-[1.01] tracking-tight text-[var(--text-heading)]">
              From hardware
              <br />
              circuits to{' '}
              <span className="text-[var(--accent-magenta)] neon-magenta">
                real
                <br />
                intelligent
              </span>{' '}
              apps.
            </h1>

            <p className="mt-6 text-sm sm:text-base text-[var(--text-body)] max-w-xl leading-relaxed font-serif-ed">
              Jhosua Carl Camacho — Computer Engineer blending embedded systems, computer vision, editorial layout, and full-stack software into crisp, intentional builds.
            </p>

            {/* Sharp 0px Action Buttons */}
            <div className="mt-8 flex flex-wrap items-center gap-3.5">
              <Link
                href="/projects"
                className="px-6 py-3.5 bg-[var(--accent-magenta)] hover:bg-[var(--accent-magenta-deep)] text-[#F3EFFA] font-mono text-xs font-bold uppercase tracking-[0.12em] inline-flex items-center gap-3 transition-all hover:-translate-y-0.5"
              >
                <span>Explore Projects ({publishedProjects.length})</span>
                <span className="w-5 h-5 rounded-full border border-white/75 flex items-center justify-center">
                  <ArrowRight className="w-3 h-3" />
                </span>
              </Link>

              <Link
                href="/resume"
                className="px-6 py-3.5 border border-[var(--accent-cyan)] text-[var(--accent-cyan)] hover:bg-[var(--accent-cyan)] hover:text-[#07060C] font-mono text-xs font-bold uppercase tracking-[0.12em] inline-flex items-center gap-2.5 transition-colors bg-[var(--bg-main)]/55"
              >
                <span>View Resume</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </Link>
            </div>

            {/* Bottom 3-Column Stage Preview Strip (matching reference screenshot) */}
            <div className="mt-12 pt-5 border-t border-[var(--border-main)] grid grid-cols-1 sm:grid-cols-3 gap-5 max-w-2xl">
              <Link href="/projects/anailytics" className="group space-y-1">
                <div className="font-mono text-[10px] font-bold tracking-[0.14em] text-[var(--accent-magenta)] uppercase">
                  Stage 01
                </div>
                <div className="font-serif-ed text-sm text-[var(--text-heading)] group-hover:text-[var(--accent-magenta)] transition-colors">
                  aNAILytics · 98% AI
                </div>
              </Link>
              <Link href="/projects/navguino-rover" className="group space-y-1">
                <div className="font-mono text-[10px] font-bold tracking-[0.14em] text-[var(--accent-cyan)] uppercase">
                  Stage 02
                </div>
                <div className="font-serif-ed text-sm text-[var(--text-heading)] group-hover:text-[var(--accent-cyan)] transition-colors">
                  Robotics &amp; Embedded
                </div>
              </Link>
              <Link href="/projects/editorial-layout-portfolio" className="group space-y-1">
                <div className="font-mono text-[10px] font-bold tracking-[0.14em] text-[var(--accent-amber)] uppercase">
                  Stage 03
                </div>
                <div className="font-serif-ed text-sm text-[var(--text-heading)] group-hover:text-[var(--accent-amber)] transition-colors">
                  Web &amp; Editorial Craft
                </div>
              </Link>
            </div>
          </div>

          {/* Right Vertical Neon Plaque (Neo Mirai homage) */}
          <div className="hidden lg:flex lg:col-span-4 items-start justify-end p-8 pointer-events-none">
            <div className="flex flex-col items-center gap-3 px-3 py-4 border border-[var(--accent-magenta)]/70 bg-[var(--bg-main)]/75 backdrop-blur-sm">
              <div className="w-8 h-8 rounded-full border border-[var(--accent-cyan)]" />
              <div className="vertical-motto font-mono text-[10px] tracking-[0.18em] text-[var(--accent-magenta)] uppercase">
                ネオン · 工学
              </div>
            </div>
          </div>
        </div>

        {/* Centered Circular Anchor Node Straddling Bottom Border */}
        <a
          href="#projects"
          aria-label="Jump to projects"
          className="absolute left-1/2 bottom-4 -translate-x-1/2 z-20 w-8 h-8 rounded-full bg-[var(--text-heading)] text-[var(--bg-main)] flex items-center justify-center hover:scale-110 transition-transform"
        >
          <ArrowDown className="w-4 h-4 stroke-[2.5]" />
        </a>
      </section>

      {/* ================================================================= */}
      {/* B. JOURNEY TIMELINE SPLIT + AWARD HIGHLIGHT (Neo Mirai Agenda)     */}
      {/* ================================================================= */}
      <section id="journey" className="border-b border-[var(--border-main)]">
        <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-12">
          {/* Left Deep Panel with Overlapping Solar Halo */}
          <div className="lg:col-span-5 relative overflow-hidden p-8 sm:p-12 border-b lg:border-b-0 lg:border-r border-[var(--border-main)] bg-[var(--bg-main)]">
            <div
              className="absolute -right-24 -top-20 w-64 h-64 rounded-full pointer-events-none opacity-60"
              style={{
                background:
                  'radial-gradient(circle, rgba(255,46,136,0.34), rgba(124,58,237,0.14) 55%, transparent 72%)',
              }}
            />
            <div className="relative z-10">
              <div className="font-display text-4xl sm:text-5xl font-light uppercase tracking-wider text-[var(--accent-cyan)] neon-cyan">
                Journey
              </div>
              <p className="text-sm text-[var(--text-body)] mt-2 font-serif-ed">
                From newsprint grids to embedded AI systems
              </p>

              <ol className="mt-9 space-y-7 relative border-l border-[var(--accent-cyan)]/40 pl-6 ml-2">
                {experienceData.map((exp, i) => (
                  <li key={exp.id} className="relative">
                    <span
                      className={`absolute -left-[31px] top-1.5 w-3.5 h-3.5 rounded-full border-2 ${
                        i === experienceData.length - 1
                          ? 'bg-[var(--accent-magenta)] border-[var(--text-heading)]'
                          : 'bg-[var(--bg-main)] border-[var(--accent-cyan)]'
                      }`}
                    />
                    <div className="font-mono text-[10px] font-bold tracking-[0.14em] uppercase text-[var(--accent-magenta)]">
                      Phase {String(i + 1).padStart(2, '0')} · {exp.timeframe}
                    </div>
                    <div className="font-serif-ed text-lg text-[var(--text-heading)] mt-0.5 leading-snug">
                      {exp.organization}
                    </div>
                    <p className="text-xs text-[var(--text-body)] mt-1 leading-relaxed">
                      {exp.role}
                    </p>
                  </li>
                ))}
              </ol>

              <Link
                href="/experience"
                className="mt-9 inline-flex items-center gap-3 font-mono text-[11px] uppercase tracking-[0.12em] text-[var(--accent-cyan)] hover:text-[var(--accent-magenta)] transition-colors"
              >
                <span>View Full History</span>
                <span className="w-6 h-6 rounded-full border border-current flex items-center justify-center">
                  <ArrowRight className="w-3 h-3" />
                </span>
              </Link>
            </div>
          </div>

          {/* Right Award Recognition Panel */}
          <div className="lg:col-span-7 p-8 sm:p-12 bg-[var(--bg-surface)] flex flex-col justify-between gap-8">
            <div className="flex items-start justify-between gap-5">
              <div className="space-y-2">
                <div className="font-mono text-[11px] font-bold uppercase tracking-[0.14em] text-[var(--accent-magenta)]">
                  {featuredAward?.organizer || 'CLHRDC'} · {featuredAward?.year || '2026'}
                </div>
                <h2 className="font-serif-ed text-2xl sm:text-4xl text-[var(--text-heading)] leading-tight">
                  aNAILytics — {featuredAward?.position || '2nd Place'}, {featuredAward?.event || 'Central Luzon Health Research Forum'}
                </h2>
              </div>

              <div className="shrink-0 w-16 h-16 sm:w-20 sm:h-20 rounded-full border-2 border-[var(--accent-cyan)] flex flex-col items-center justify-center font-mono font-bold text-[var(--accent-cyan)]">
                <span className="text-sm sm:text-base leading-none">2ND</span>
                <span className="text-[9px] tracking-[0.12em] mt-1">PLACE</span>
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 py-6 border-y border-[var(--border-main)]">
              <div>
                <div className="font-display text-4xl font-bold text-[var(--accent-magenta)] neon-magenta">98%</div>
                <div className="font-mono text-[10px] uppercase tracking-[0.12em] text-[var(--text-muted)] mt-1">Model Accuracy</div>
              </div>
              <div>
                <div className="font-display text-4xl font-bold text-[var(--accent-cyan)] neon-cyan">10,665</div>
                <div className="font-mono text-[10px] uppercase tracking-[0.12em] text-[var(--text-muted)] mt-1">Clinical Images</div>
              </div>
              <div>
                <div className="font-display text-4xl font-bold text-[var(--text-heading)]">5.00/5</div>
                <div className="font-mono text-[10px] uppercase tracking-[0.12em] text-[var(--text-muted)] mt-1">ISO Design Score</div>
              </div>
            </div>

            <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-6">
              <p className="text-sm text-[var(--text-body)] max-w-xl leading-relaxed">
                Non-invasive desktop kiosk combining a Raspberry Pi 5, Sony IMX708 autofocus camera, ATmega328P 32kHz PWM LED arrays, and EfficientNetB0 CNN for Iron Deficiency Anemia, CKD, and Vitamin B12 pre-diagnosis.
              </p>
              <Link
                href="/projects/anailytics"
                className="shrink-0 inline-flex items-center gap-2.5 px-5 py-3 bg-[var(--accent-magenta)] hover:bg-[var(--accent-magenta-deep)] text-[#F3EFFA] font-mono text-[11px] font-bold uppercase tracking-[0.12em] transition-colors"
              >
                <span>Case Study</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* ================================================================= */}
      {/* C. PICK YOUR STAGE — Filterable Real Projects Grid                 */}
      {/* ================================================================= */}
      <section id="projects" className="border-b border-[var(--border-main)] py-16 sm:py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <CyberStageProjects projects={publishedProjects} />
        </div>
      </section>

      {/* ================================================================= */}
      {/* D. MANIFESTO SPLIT PANEL (Neo Mirai Signature Block)               */}
      {/* ================================================================= */}
      <section id="manifesto" className="border-b border-[var(--border-main)]">
        <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-2">
          <div className="manifesto-panel p-10 sm:p-16 flex flex-col justify-between min-h-[340px] text-[#F3EFFA]">
            <div className="font-mono text-[11px] font-bold uppercase tracking-[0.18em] opacity-90">
              Manifesto // 00
            </div>
            <blockquote className="font-serif-ed text-3xl sm:text-4xl lg:text-5xl leading-[1.12] my-8">
              Layout is engineering for the eye — from newsprint to firmware.
            </blockquote>
            <Link
              href="/about"
              className="inline-flex items-center gap-3 font-mono text-[11px] uppercase tracking-[0.14em] text-[#F3EFFA] hover:opacity-85 transition-opacity"
            >
              <span>Read Full Story</span>
              <span className="w-6 h-6 rounded-full border border-white/80 flex items-center justify-center">
                <ArrowRight className="w-3 h-3" />
              </span>
            </Link>
          </div>

          <div className="p-10 sm:p-16 bg-[var(--bg-surface)] flex flex-col justify-center space-y-6">
            {personalInfo.philosophyText?.map((line, idx) => (
              <div
                key={idx}
                className={`flex items-start gap-4 ${
                  idx < (personalInfo.philosophyText?.length || 0) - 1
                    ? 'border-b border-[var(--border-main)] pb-6'
                    : ''
                }`}
              >
                <span
                  className="font-mono text-xs font-bold mt-1 shrink-0"
                  style={{
                    color:
                      idx === 0
                        ? 'var(--accent-cyan)'
                        : idx === 1
                        ? 'var(--accent-magenta)'
                        : 'var(--accent-amber)',
                  }}
                >
                  0{idx + 1}
                </span>
                <p className="font-serif-ed text-base sm:text-lg text-[var(--text-heading)] leading-relaxed">
                  {line.replace(/^\d+\.\s*/, '')}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ================================================================= */}
      {/* E. CAPABILITIES + CONTACT CARD                                    */}
      {/* ================================================================= */}
      <section id="capabilities" className="border-b border-[var(--border-main)]">
        <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-12">
          <div className="lg:col-span-9 p-8 sm:p-12 bg-[var(--bg-main)]">
            <div className="flex flex-wrap items-baseline justify-between gap-2 mb-8">
              <h2 className="font-display text-3xl sm:text-4xl font-bold uppercase tracking-wide text-[var(--text-heading)]">
                Capabilities
              </h2>
              <Link
                href="/skills"
                className="font-mono text-[11px] uppercase tracking-[0.12em] text-[var(--accent-cyan)] hover:text-[var(--accent-magenta)] transition-colors"
              >
                Full Matrix →
              </Link>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 border-t border-[var(--border-main)] pt-6">
              <div className="pb-6 md:pb-0 md:pr-5 md:border-r border-[var(--border-main)] space-y-2">
                <div className="w-3 h-3 rounded-full border-2 border-[var(--accent-magenta)] mb-3" />
                <div className="font-mono text-[11px] font-bold tracking-[0.12em] uppercase text-[var(--text-heading)]">
                  Embedded
                </div>
                <div className="font-serif-ed text-lg text-[var(--accent-magenta)]">RPi 5 · AVR</div>
                <p className="text-xs text-[var(--text-body)] leading-relaxed">
                  Arduino, 32kHz PWM, LiDAR, Sensors, Custom PCB
                </p>
              </div>

              <div className="py-6 md:py-0 md:px-5 md:border-r border-[var(--border-main)] space-y-2">
                <div className="w-3 h-3 rounded-full border-2 border-[var(--accent-cyan)] mb-3" />
                <div className="font-mono text-[11px] font-bold tracking-[0.12em] uppercase text-[var(--text-heading)]">
                  Vision AI
                </div>
                <div className="font-serif-ed text-lg text-[var(--accent-cyan)]">Edge CNN</div>
                <p className="text-xs text-[var(--text-body)] leading-relaxed">
                  OpenCV, TensorFlow, EfficientNetB0, DSP
                </p>
              </div>

              <div className="py-6 md:py-0 md:px-5 md:border-r border-[var(--border-main)] space-y-2">
                <div className="w-3 h-3 rounded-full border-2 border-[var(--accent-indigo)] mb-3" />
                <div className="font-mono text-[11px] font-bold tracking-[0.12em] uppercase text-[var(--text-heading)]">
                  Full-Stack
                </div>
                <div className="font-serif-ed text-lg text-[var(--text-heading)]">Next · SQL</div>
                <p className="text-xs text-[var(--text-body)] leading-relaxed">
                  React, TypeScript, Python, PHP, MySQL
                </p>
              </div>

              <div className="pt-6 md:pt-0 md:pl-5 space-y-2">
                <div className="w-3 h-3 rounded-full border-2 border-[var(--accent-amber)] mb-3" />
                <div className="font-mono text-[11px] font-bold tracking-[0.12em] uppercase text-[var(--text-heading)]">
                  Editorial
                </div>
                <div className="font-serif-ed text-lg text-[var(--accent-amber)]">Print &amp; VA</div>
                <p className="text-xs text-[var(--text-body)] leading-relaxed">
                  InDesign, Photoshop, Premiere, Canva, Support
                </p>
              </div>
            </div>
          </div>

          {/* Right Circular Seal Contact CTA */}
          <Link
            href="/contact"
            className="group lg:col-span-3 p-6 sm:p-8 lg:p-7 border-t lg:border-t-0 lg:border-l border-[var(--border-main)] bg-[var(--bg-surface)] flex flex-col justify-between gap-7 transition-colors hover:bg-[var(--bg-card)]"
          >
            <div className="flex items-center justify-between gap-4">
              <span className="font-mono text-[11px] font-bold uppercase tracking-[0.14em] text-[var(--accent-magenta)]">
                Contact // 01
              </span>
              <span className="w-9 h-9 rounded-full border border-[var(--border-main)] text-[var(--accent-cyan)] flex items-center justify-center transition-colors group-hover:border-[var(--accent-cyan)]">
                <ArrowRight className="w-4 h-4" />
              </span>
            </div>
            <div>
              <h3 className="font-display text-2xl sm:text-3xl font-bold leading-tight text-[var(--text-heading)]">
                Let’s work together.
              </h3>
              <p className="mt-3 text-sm leading-relaxed text-[var(--text-body)]">
                Have a project, role, or question? Send me a message.
              </p>
            </div>
            <div className="pt-4 border-t border-[var(--border-main)] space-y-3">
              <p className="font-mono text-[10px] sm:text-[11px] break-all text-[var(--text-muted)]">
                {personalInfo.email}
              </p>
              <span className="inline-flex items-center gap-2 font-mono text-xs font-bold uppercase tracking-[0.12em] text-[var(--accent-cyan)]">
                Get in touch
                <ArrowRight className="w-3.5 h-3.5 transition-transform group-hover:translate-x-1" />
              </span>
            </div>
          </Link>
        </div>
      </section>
    </div>
  );
}
