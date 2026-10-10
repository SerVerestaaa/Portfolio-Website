import React from 'react';
import Link from 'next/link';
import {
  ArrowRight,
  Code,
  Cpu,
  Award,
  Send,
  FileText,
  ShieldCheck,
  Activity,
  Zap,
  Wrench,
  CheckCircle2,
  Terminal,
  ExternalLink,
  Flame,
  Layers,
  Sparkles
} from 'lucide-react';
import { GithubIcon, LinkedinIcon } from '@/components/SocialIcons';
import { personalInfo, experienceData, skillCategoriesData } from '@/data/personalData';
import { projectsData } from '@/data/projectsData';
import AnimatedBackground from '@/components/AnimatedBackground';
import AnimatedTypewriter from '@/components/AnimatedTypewriter';
import AnimatedProjectCard from '@/components/AnimatedProjectCard';
import PortraitHeroCard from '@/components/PortraitHeroCard';
import SystemsArchitectureBridge from '@/components/SystemsArchitectureBridge';
import HardwarePinoutExplorer from '@/components/HardwarePinoutExplorer';
import LiveSystemStatus from '@/components/LiveSystemStatus';
import SpotlightCard from '@/components/SpotlightCard';

export default function HomePage() {
  const featuredProjects = projectsData.filter((project) => project.featured && project.visibility === 'published');

  const heroPhrases = [
    "Designing editorial layouts and visual content—from Dyaryo to responsive web UI...",
    "Building 4WD rover control with ultrasonic scanning, obstacle avoidance, and sensor integration...",
    "Developing OpenCV and TensorFlow Lite computer-vision workflows for edge devices...",
    "Prototyping gas-leak detection with alarm logic, LCD telemetry, and solenoid shutoff...",
    "Creating full-stack web systems with responsive interfaces, APIs, and relational data...",
    "Supporting customers with clear email replies, ticket research, triage, and escalation...",
    "Handling guest inquiries with listing research, reservation support, and issue prioritization..."
  ];

  return (
    <div className="relative min-h-screen space-y-24 pb-24 overflow-hidden">
      {/* A. HERO SECTION */}
      <section className="relative min-h-[85vh] flex items-center justify-center pt-4 pb-12 px-4 sm:px-6 lg:px-8 overflow-hidden z-10">
        <div className="max-w-7xl w-full mx-auto space-y-8">
          {/* Live System Telemetry Status Bar */}
          <LiveSystemStatus />

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
            {/* Left Hero Column */}
            <div className="lg:col-span-7 space-y-6">
              <div className="inline-flex items-center gap-2 px-3.5 py-1.5 bg-[var(--badge-bg)] border border-[var(--border-main)] text-[var(--accent-violet)] text-xs rounded-full font-mono font-bold shadow-xs">
                <Sparkles className="w-3.5 h-3.5 text-[var(--accent-rose)]" />
                <span>COMPUTER SYSTEMS ENGINEER · BSCpE GRADUATE</span>
              </div>

              <div className="space-y-3">
                <h1 className="text-4xl sm:text-6xl lg:text-7xl font-extrabold text-[var(--text-heading)] tracking-tight leading-[1.08]">
                  JC <span className="text-transparent bg-clip-text bg-gradient-to-r from-violet-600 via-indigo-600 to-rose-500">CAMACHO</span>
                </h1>
                
                <div className="text-lg sm:text-2xl font-bold text-[var(--accent-violet)] min-h-[56px] leading-snug">
                  <AnimatedTypewriter phrases={heroPhrases} typingSpeed={55} deletingSpeed={30} />
                </div>
              </div>

              <p className="text-sm sm:text-base text-[var(--text-body)] leading-relaxed max-w-2xl font-normal">
                Computer Engineer with hands-on work in embedded systems, computer vision, robotics, and full-stack web development. Also Remote Ready VA-trained, with skills in graphic design and social media management and training in customer email support and property-management assistance. Practice includes research, guest messaging, ticket triage, and escalation.
              </p>

              {/* Hero Action Buttons */}
              <div className="pt-2 flex flex-wrap items-center gap-3.5 text-xs font-bold">
                <Link
                  href="/projects"
                  className="px-6 py-3.5 bg-gradient-to-r from-violet-600 via-indigo-600 to-rose-500 hover:from-violet-500 hover:to-rose-400 text-white rounded-xl flex items-center gap-2 transition-all shadow-md hover:shadow-violet-500/25 focus:outline-none hover:scale-102"
                >
                  <Code className="w-4 h-4" />
                  Explore Projects ({projectsData.length})
                  <ArrowRight className="w-4 h-4" />
                </Link>

                <Link
                  href="/resume"
                  className="px-5 py-3.5 bg-[var(--bg-surface)] hover:bg-[var(--bg-card-hover)] border border-[var(--border-main)] hover:border-[var(--border-hover)] text-[var(--text-heading)] rounded-xl flex items-center gap-2 transition-all focus:outline-none shadow-xs"
                >
                  <FileText className="w-4 h-4 text-[var(--accent-rose)]" />
                  View Resume
                </Link>

                <Link
                  href="/contact"
                  className="px-5 py-3.5 bg-[var(--bg-surface)] hover:bg-[var(--bg-card-hover)] border border-[var(--border-main)] hover:border-[var(--accent-rose)] text-[var(--text-heading)] hover:text-[var(--accent-rose)] rounded-xl flex items-center gap-2 transition-all focus:outline-none shadow-xs"
                >
                  <Send className="w-4 h-4" />
                  Contact JC
                </Link>
              </div>

              {/* Social Channels */}
              <div className="pt-2 flex items-center gap-5 text-xs text-[var(--text-body)] font-medium">
                <span className="text-[var(--text-muted)] font-mono text-[10px] tracking-wider uppercase font-bold">CONNECT:</span>
                <a
                  href={personalInfo.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-[var(--accent-violet)] flex items-center gap-1.5 transition-colors font-semibold"
                >
                  <GithubIcon className="w-4 h-4 text-[var(--accent-violet)]" />
                  GitHub
                </a>
                <span className="text-[var(--border-main)]">•</span>
                <a
                  href={personalInfo.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-[var(--accent-rose)] flex items-center gap-1.5 transition-colors font-semibold"
                >
                  <LinkedinIcon className="w-4 h-4 text-[var(--accent-rose)]" />
                  LinkedIn
                </a>
                <span className="text-[var(--border-main)]">•</span>
                <span className="text-[var(--text-muted)] font-mono text-[11px]">
                  jccamacho119@gmail.com
                </span>
              </div>
            </div>

            {/* Right Hero Column: Portrait */}
            <div className="lg:col-span-5">
              <PortraitHeroCard />
            </div>
          </div>
        </div>
      </section>

      {/* B. CORE VALUE PROPOSITION METRICS (Spotlight Cards with Cursor Glow) */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
          <SpotlightCard className="p-6 rounded-2xl space-y-3" spotlightColor="rgba(168, 85, 247, 0.15)">
            <div className="w-11 h-11 bg-violet-500/10 text-[var(--accent-violet)] flex items-center justify-center rounded-xl">
              <Cpu className="w-5 h-5" />
            </div>
            <h3 className="text-base font-bold text-[var(--text-heading)]">Embedded Systems</h3>
            <p className="text-xs text-[var(--text-body)] leading-relaxed">Raspberry Pi 4, Arduino, SPI/I2C/UART sensors, LiDAR, gas shutoff solenoids &amp; serial buses.</p>
          </SpotlightCard>

          <SpotlightCard className="p-6 rounded-2xl space-y-3" spotlightColor="rgba(251, 113, 133, 0.15)">
            <div className="w-11 h-11 bg-rose-500/10 text-[var(--accent-rose)] flex items-center justify-center rounded-xl">
              <Activity className="w-5 h-5" />
            </div>
            <h3 className="text-base font-bold text-[var(--text-heading)]">Vision AI &amp; ML</h3>
            <p className="text-xs text-[var(--text-body)] leading-relaxed">OpenCV image processing, color space ROI segmentation, TensorFlow Lite models &amp; CNN inference.</p>
          </SpotlightCard>

          <SpotlightCard className="p-6 rounded-2xl space-y-3" spotlightColor="rgba(251, 191, 36, 0.15)">
            <div className="w-11 h-11 bg-amber-500/10 text-amber-500 flex items-center justify-center rounded-xl">
              <Award className="w-5 h-5" />
            </div>
            <h3 className="text-base font-bold text-[var(--text-heading)]">Award Research</h3>
            <p className="text-xs text-[var(--text-body)] leading-relaxed">2nd Place at regional Central Luzon Health Research Forum 2024 for capstone research presentation.</p>
          </SpotlightCard>

          <SpotlightCard className="p-6 rounded-2xl space-y-3" spotlightColor="rgba(52, 211, 153, 0.15)">
            <div className="w-11 h-11 bg-emerald-500/10 text-emerald-500 flex items-center justify-center rounded-xl">
              <Code className="w-5 h-5" />
            </div>
            <h3 className="text-base font-bold text-[var(--text-heading)]">Full-Stack Solutions</h3>
            <p className="text-xs text-[var(--text-body)] leading-relaxed">Next.js platforms, relational SQL databases, IoT monitoring dashboards &amp; enterprise applications.</p>
          </SpotlightCard>
        </div>
      </section>

      {/* C. THE HARDWARE-TO-SOFTWARE ARCHITECTURE BRIDGE */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <SystemsArchitectureBridge />
      </section>

      {/* D. INTERACTIVE RASPBERRY PI 4 PINOUT EXPLORER */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <HardwarePinoutExplorer />
      </section>

      {/* E. FEATURED CASE STUDIES */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8 relative z-10">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 border-b border-[var(--border-main)] pb-5">
          <div className="space-y-1">
            <div className="flex items-center gap-2 text-[var(--accent-violet)] font-mono text-xs font-bold uppercase tracking-wider">
              <Zap className="w-4 h-4 text-[var(--accent-rose)]" />
              <span>SELECTED CASE STUDIES</span>
            </div>
            <h2 className="text-3xl sm:text-4xl font-extrabold text-[var(--text-heading)] tracking-tight">
              Featured Engineering Projects
            </h2>
          </div>
          <Link
            href="/projects"
            className="text-xs text-[var(--accent-violet)] hover:text-[var(--accent-rose)] font-bold flex items-center gap-1.5 transition-colors"
          >
            View All Projects ({projectsData.length})
            <ArrowRight className="w-4 h-4" />
          </Link>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {featuredProjects.map((project) => (
            <AnimatedProjectCard key={project.id} project={project} featured={true} />
          ))}
        </div>
      </section>

      {/* F. RESEARCH AWARD SHOWCASE */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <SpotlightCard className="border-2 border-[var(--accent-rose)]/40 p-8 sm:p-10 rounded-3xl shadow-xl" spotlightColor="rgba(244, 63, 94, 0.15)">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            <div className="lg:col-span-8 space-y-4">
              <div className="inline-flex items-center gap-2 px-3 py-1 bg-[var(--badge-bg)] border border-[var(--accent-rose)]/30 text-[var(--accent-rose)] font-mono text-xs font-bold rounded-lg">
                <Award className="w-4 h-4" />
                <span>REGIONAL RESEARCH EXCELLENCE AWARD</span>
              </div>

              <h2 className="text-2xl sm:text-4xl font-extrabold text-[var(--text-heading)] tracking-tight">
                2nd Place — Central Luzon Health Research Forum
              </h2>

              <p className="text-xs sm:text-sm text-[var(--text-body)] leading-relaxed font-normal">
                Awarded 2nd Place for capstone research project <strong className="text-[var(--text-heading)]">aNAILytics</strong>: Fingernail Analysis for Non-Invasive Pre-Diagnosis Research. Evaluated computer vision pallor extraction and machine learning models for non-invasive health screening support.
              </p>

              <div className="flex items-center gap-4 text-xs font-mono text-[var(--text-heading)]">
                <span className="text-[var(--accent-rose)] font-bold">Organizer: CLHRDC</span>
                <span>•</span>
                <span className="text-[var(--accent-violet)] font-bold">Category: Research Presentation</span>
                <span>•</span>
                <span className="text-emerald-500 font-bold">Status: Published Research</span>
              </div>
            </div>

            <div className="lg:col-span-4 flex justify-center">
              <Link
                href="/projects/anailytics"
                className="w-full py-4 px-6 bg-gradient-to-r from-violet-600 to-rose-500 hover:from-violet-500 hover:to-rose-400 text-white text-xs font-bold rounded-2xl text-center transition-all flex items-center justify-center gap-2 hover:scale-102 shadow-md"
              >
                Read aNAILytics Case Study
                <ArrowRight className="w-4 h-4" />
              </Link>
            </div>
          </div>
        </SpotlightCard>
      </section>

      {/* G. TECHNICAL EXPERTISE MATRIX */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8 relative z-10">
        <div className="border-b border-[var(--border-main)] pb-5 space-y-1">
          <div className="flex items-center gap-2 text-[var(--accent-rose)] font-mono text-xs font-bold uppercase tracking-wider">
            <Wrench className="w-4 h-4" />
            <span>TECHNICAL DOMAINS</span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-[var(--text-heading)] tracking-tight">
            Engineering Competencies
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {skillCategoriesData.map((group) => (
            <SpotlightCard
              key={group.category}
              className="p-6 rounded-2xl space-y-4"
              spotlightColor="rgba(168, 85, 247, 0.12)"
            >
              <h3 className="text-base font-bold text-[var(--accent-violet)] flex items-center gap-2 border-b border-[var(--border-main)] pb-3">
                <Cpu className="w-4 h-4 text-[var(--accent-rose)]" />
                {group.category}
              </h3>
              <p className="text-xs text-[var(--text-body)] leading-relaxed">{group.description}</p>
              <ul className="space-y-2 pt-1 text-xs">
                {group.skills.map((s) => (
                  <li key={s.name} className="flex items-start justify-between text-[var(--text-heading)] gap-2">
                    <span className="flex items-center gap-2 font-semibold">
                      <span className="w-1.5 h-1.5 rounded-full bg-[var(--accent-rose)]" />
                      {s.name}
                    </span>
                    {s.level && (
                      <span className="text-[10px] text-[var(--text-muted)] bg-[var(--badge-bg)] border border-[var(--border-main)] px-2 py-0.5 rounded-md font-mono">
                        {s.level}
                      </span>
                    )}
                  </li>
                ))}
              </ul>
            </SpotlightCard>
          ))}
        </div>
      </section>

      {/* H. EXPERIENCE HIGHLIGHT */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8 relative z-10">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 border-b border-[var(--border-main)] pb-5">
          <div className="space-y-1">
            <div className="flex items-center gap-2 text-[var(--accent-violet)] font-mono text-xs font-bold uppercase tracking-wider">
              <ShieldCheck className="w-4 h-4" />
              <span>CAREER BACKGROUND</span>
            </div>
            <h2 className="text-3xl sm:text-4xl font-extrabold text-[var(--text-heading)] tracking-tight">
              Work Experience
            </h2>
          </div>
          <Link
            href="/experience"
            className="text-xs text-[var(--accent-violet)] hover:text-[var(--accent-rose)] font-bold flex items-center gap-1.5 transition-colors"
          >
            Full Work History
            <ArrowRight className="w-4 h-4" />
          </Link>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {experienceData.map((exp) => (
            <SpotlightCard
              key={exp.id}
              className="p-6 sm:p-8 rounded-2xl space-y-4"
              spotlightColor="rgba(56, 189, 248, 0.12)"
            >
              <div className="flex items-start justify-between gap-2 border-b border-[var(--border-main)] pb-4">
                <div>
                  <h3 className="text-lg font-bold text-[var(--text-heading)]">{exp.role}</h3>
                  <p className="text-xs text-[var(--accent-violet)] font-semibold">{exp.organization}</p>
                </div>
                <span className="px-3 py-1 bg-[var(--badge-bg)] border border-[var(--border-main)] text-[var(--accent-rose)] font-mono text-[11px] rounded-lg font-bold">
                  {exp.timeframe}
                </span>
              </div>

              <p className="text-xs text-[var(--text-body)] leading-relaxed">{exp.summary}</p>

              <div className="space-y-2">
                <span className="text-[11px] text-[var(--accent-rose)] font-bold uppercase tracking-wider">Key Impact:</span>
                <ul className="space-y-1.5 text-xs text-[var(--text-heading)]">
                  {exp.responsibilities.slice(0, 3).map((r, i) => (
                    <li key={i} className="flex items-start gap-2">
                      <span className="text-[var(--accent-violet)] font-bold">•</span>
                      <span>{r}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="flex flex-wrap gap-1.5 pt-2">
                {exp.toolsAndTech.map((tool) => (
                  <span
                    key={tool}
                    className="px-2.5 py-1 bg-[var(--badge-bg)] border border-[var(--border-main)] text-[var(--text-body)] text-[11px] rounded-md font-medium"
                  >
                    {tool}
                  </span>
                ))}
              </div>
            </SpotlightCard>
          ))}
        </div>
      </section>

      {/* I. CONTACT CTA SECTION */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <SpotlightCard className="p-10 sm:p-14 rounded-3xl text-center space-y-6 shadow-2xl relative overflow-hidden border border-[var(--border-main)]" spotlightColor="rgba(168, 85, 247, 0.15)">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 bg-[var(--badge-bg)] border border-[var(--border-main)] text-[var(--accent-violet)] font-mono text-xs font-bold rounded-full">
            <Send className="w-3.5 h-3.5" />
            <span>LET'S CONNECT</span>
          </div>

          <h2 className="text-3xl sm:text-5xl font-extrabold text-[var(--text-heading)] max-w-3xl mx-auto tracking-tight">
            Have a technical engineering role or project in mind?
          </h2>

          <p className="text-sm sm:text-base text-[var(--text-body)] max-w-xl mx-auto leading-relaxed">
            Available for Computer Engineering positions, embedded robotics systems, computer vision research, and full-stack software development.
          </p>

          <div className="pt-2 flex flex-wrap items-center justify-center gap-4 text-xs font-bold">
            <Link
              href="/contact"
              className="px-6 py-3.5 bg-gradient-to-r from-violet-600 to-rose-500 hover:from-violet-500 hover:to-rose-400 text-white rounded-xl flex items-center gap-2 transition-all hover:scale-102 focus:outline-none shadow-md"
            >
              <Send className="w-4 h-4" />
              Send a Message
            </Link>

            <Link
              href="/projects"
              className="px-6 py-3.5 bg-[var(--bg-surface)] hover:bg-[var(--bg-card-hover)] border border-[var(--border-main)] hover:border-[var(--border-hover)] text-[var(--text-heading)] rounded-xl flex items-center gap-2 transition-all hover:scale-102 focus:outline-none shadow-xs"
            >
              <Code className="w-4 h-4 text-[var(--accent-violet)]" />
              Browse Projects
            </Link>

            <Link
              href="/resume"
              className="px-6 py-3.5 bg-[var(--bg-surface)] hover:bg-[var(--bg-card-hover)] border border-[var(--border-main)] hover:border-[var(--accent-rose)] text-[var(--accent-rose)] rounded-xl flex items-center gap-2 transition-all hover:scale-102 focus:outline-none shadow-xs"
            >
              <FileText className="w-4 h-4" />
              View Resume
            </Link>
          </div>
        </SpotlightCard>
      </section>
    </div>
  );
}
