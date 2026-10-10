import React, { Suspense } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { notFound } from 'next/navigation';
import {
  ArrowLeft,
  ExternalLink,
  Wrench,
  CheckCircle2,
  AlertTriangle,
  FileCode,
  ArrowRight,
  ShieldCheck,
  Layers,
  Sparkles,
  CircuitBoard,
  Cpu,
  Bookmark,
  FileText,
  Camera
} from 'lucide-react';
import { GithubIcon } from '@/components/SocialIcons';
import { projectsData } from '@/data/projectsData';
import StatusBadge from '@/components/StatusBadge';
import CodeBlock from '@/components/CodeBlock';
import AnimatedCircuitDiagram from '@/components/AnimatedCircuitDiagram';
import SpotlightCard from '@/components/SpotlightCard';

interface PageProps {
  params: Promise<{ slug: string }>;
}

export async function generateStaticParams() {
  return projectsData.map((project) => ({
    slug: project.slug,
  }));
}

async function CaseStudyContent({ paramsPromise }: { paramsPromise: Promise<{ slug: string }> }) {
  const { slug } = await paramsPromise;
  const projectIndex = projectsData.findIndex((p) => p.slug === slug);

  if (projectIndex === -1) {
    notFound();
  }

  const project = projectsData[projectIndex];
  const prevProject = projectIndex > 0 ? projectsData[projectIndex - 1] : null;
  const nextProject = projectIndex < projectsData.length - 1 ? projectsData[projectIndex + 1] : null;

  // Sensor and Actuator arrays for AnimatedCircuitDiagram
  const diagramSensors = project.components
    .filter((c) => c.category === 'Sensor' || c.category === 'Hardware')
    .slice(0, 3)
    .map((c) => ({ name: c.name, detail: c.purpose }));

  const diagramActuators = project.components
    .filter((c) => c.category === 'Actuator' || c.category === 'Interface' || c.category === 'Database')
    .slice(0, 3)
    .map((c) => ({ name: c.name, detail: c.purpose }));

  const mcuComponent = project.components.find((c) => c.category === 'Microcontroller' || c.category === 'Software');
  const isNonEngineeringWorkSample = [
    'Virtual Assistance & Customer Support',
    'Property Management & Guest Experience',
    'Graphic Design & Editorial',
  ].includes(project.category);

  return (
    <article className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-10 space-y-10 relative z-10">
      {/* Top Back Link & Quick Breadcrumb */}
      <div className="flex items-center justify-between gap-4 text-xs">
        <Link
          href="/projects"
          className="text-[var(--accent-violet)] hover:text-[var(--accent-rose)] font-bold inline-flex items-center gap-2 transition-colors"
        >
          <ArrowLeft className="w-4 h-4" />
          Back to Projects Library
        </Link>

        <span className="text-[var(--text-muted)] font-mono hidden sm:inline">
          CASE STUDY 0{projectIndex + 1} OF 0{projectsData.length}
        </span>
      </div>

      {/* A. OVERVIEW HEADER */}
      <SpotlightCard className="p-6 sm:p-10 rounded-3xl space-y-6 shadow-xl border border-[var(--border-main)]">
        <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[var(--border-main)] pb-5">
          <div className="flex items-center gap-2">
            <StatusBadge status={project.status} size="lg" />
            <span className="px-3 py-1 bg-[var(--badge-bg)] border border-[var(--border-main)] text-[var(--accent-violet)] text-xs rounded-full font-bold font-mono">
              {project.category}
            </span>
          </div>

          <div className="flex flex-wrap items-center gap-2.5 text-xs font-semibold">
            {project.docUrl && (
              <a
                href={project.docUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="px-4 py-2 bg-[var(--bg-card)] border border-amber-500/40 hover:border-amber-500 text-amber-500 font-bold rounded-xl flex items-center gap-1.5 transition-colors shadow-xs"
              >
                <FileText className="w-4 h-4 text-amber-500" />
                Supporting Document (PDF)
              </a>
            )}
            {project.sourceUrl && (
              <a
                href={project.sourceUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="px-4 py-2 bg-[var(--bg-card)] border border-[var(--border-main)] hover:border-[var(--accent-violet)] text-[var(--text-heading)] rounded-xl flex items-center gap-1.5 transition-colors shadow-xs"
              >
                <GithubIcon className="w-4 h-4" />
                Repository
              </a>
            )}
            {project.demoUrl && (
              <a
                href={project.demoUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="px-4 py-2 bg-gradient-to-r from-violet-600 to-rose-500 text-white font-bold rounded-xl flex items-center gap-1.5 hover:opacity-95 transition-opacity shadow-sm"
              >
                <ExternalLink className="w-4 h-4" />
                Live Demo
              </a>
            )}
          </div>
        </div>

        <div className="space-y-2">
          <h1 className="text-3xl sm:text-5xl font-extrabold text-[var(--text-heading)] tracking-tight">
            {project.title}
          </h1>
          <p className="text-lg font-bold text-[var(--accent-rose)]">{project.subtitle}</p>
        </div>

        <p className="text-sm sm:text-base text-[var(--text-body)] leading-relaxed">
          {project.fullDescription}
        </p>

        {/* Metadata Grid */}
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 pt-5 border-t border-[var(--border-main)] text-xs">
          <div>
            <span className="text-[var(--text-muted)] block text-[10px] font-mono uppercase font-bold tracking-wider">My Role</span>
            <span className="text-[var(--text-heading)] font-bold">{project.role}</span>
          </div>
          <div>
            <span className="text-[var(--text-muted)] block text-[10px] font-mono uppercase font-bold tracking-wider">Timeframe</span>
            <span className="text-emerald-500 font-bold">{project.timeframe}</span>
          </div>
          <div>
            <span className="text-[var(--text-muted)] block text-[10px] font-mono uppercase font-bold tracking-wider">Team Context</span>
            <span className="text-[var(--text-heading)] font-semibold">{project.teamDetails}</span>
          </div>
          <div>
            <span className="text-[var(--text-muted)] block text-[10px] font-mono uppercase font-bold tracking-wider">Key Focus</span>
            <span className="text-[var(--accent-violet)] font-bold">{project.tags.slice(0, 3).join(', ')}</span>
          </div>
        </div>
      </SpotlightCard>

      {/* Visual Image Documentation Gallery */}
      {project.images && project.images.length > 0 && (
        <SpotlightCard className="p-6 sm:p-8 rounded-3xl space-y-6 shadow-md border border-[var(--border-main)]">
          <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[var(--border-main)] pb-3">
            <h2 className="text-sm font-bold text-[var(--accent-violet)] uppercase font-mono tracking-wider flex items-center gap-2">
              <Camera className="w-4 h-4 text-[var(--accent-rose)]" />
              <span>Project Documentation &amp; Work Samples ({project.images.length})</span>
            </h2>
            {project.docUrl && (
              <a
                href={project.docUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="text-xs text-[var(--accent-rose)] hover:underline font-mono font-bold flex items-center gap-1"
              >
                <span>Open Supporting Document (PDF)</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </a>
            )}
          </div>

          <div className={`grid gap-4 ${project.images.length > 1 ? 'grid-cols-1 sm:grid-cols-2' : 'grid-cols-1'}`}>
            {project.images.map((img, i) => (
              <div key={i} className="space-y-2 bg-[var(--bg-card)] border border-[var(--border-main)] p-3 rounded-2xl flex flex-col justify-between">
                <div className="relative w-full h-64 sm:h-72 rounded-xl overflow-hidden bg-[var(--bg-surface)]">
                  {img.documentUrl ? (
                    <a
                      href={img.documentUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="block relative w-full h-full group/doc"
                      title="Open full PDF layout"
                    >
                      <Image
                        src={img.url}
                        alt={img.alt}
                        fill
                        className="object-contain p-2 group-hover/doc:scale-102 transition-transform duration-300"
                      />
                      <span className="absolute bottom-2 right-2 px-2 py-1 bg-[var(--bg-surface)]/95 border border-amber-500/40 text-amber-500 text-[10px] font-mono font-bold rounded-lg opacity-0 group-hover/doc:opacity-100 transition-opacity">
                        Open PDF
                      </span>
                    </a>
                  ) : (
                    <Image
                      src={img.url}
                      alt={img.alt}
                      fill
                      className="object-contain p-2 hover:scale-102 transition-transform duration-300"
                    />
                  )}
                </div>
                <p className="text-center text-xs text-[var(--text-body)] font-medium leading-relaxed pt-1">
                  <span className="font-mono text-[var(--accent-violet)] font-bold">Fig 0{i + 1}: </span>
                  {img.caption}
                  {img.documentUrl && (
                    <>
                      {' '}
                      <a
                        href={img.documentUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-amber-500 hover:underline font-bold"
                      >
                        (PDF)
                      </a>
                    </>
                  )}
                </p>
              </div>
            ))}
          </div>
        </SpotlightCard>
      )}

      {/* B. PROBLEM STATEMENT */}
      <SpotlightCard className="p-6 sm:p-8 rounded-3xl space-y-4 border border-[var(--border-main)] shadow-md">
        <h2 className="text-xl font-bold text-[var(--text-heading)] flex items-center gap-2 border-b border-[var(--border-main)] pb-3">
          <AlertTriangle className="w-5 h-5 text-amber-500" />
          Problem Statement
        </h2>
        <p className="text-xs sm:text-sm text-[var(--text-body)] leading-relaxed">{project.problemStatement}</p>
      </SpotlightCard>

      {/* C. OBJECTIVES */}
      <SpotlightCard className="p-6 sm:p-8 rounded-3xl space-y-4 border border-[var(--border-main)] shadow-md">
        <h2 className="text-xl font-bold text-[var(--text-heading)] flex items-center gap-2 border-b border-[var(--border-main)] pb-3">
          <CheckCircle2 className="w-5 h-5 text-emerald-500" />
          Objectives &amp; Requirements
        </h2>
        <ul className="space-y-2.5 text-xs sm:text-sm text-[var(--text-heading)] font-medium">
          {project.objectives.map((obj, i) => (
            <li key={i} className="flex items-start gap-3 p-3 bg-[var(--bg-card)] border border-[var(--border-main)] rounded-xl">
              <span className="font-mono text-emerald-500 font-bold mt-0.5">[{i + 1}]</span>
              <span className="leading-relaxed">{obj}</span>
            </li>
          ))}
        </ul>
      </SpotlightCard>

      {/* D. MY CONTRIBUTIONS */}
      <SpotlightCard className="border-2 border-[var(--accent-violet)]/40 p-6 sm:p-8 rounded-3xl space-y-4 shadow-xl">
        <h2 className="text-xl font-bold text-[var(--accent-violet)] flex items-center gap-2 border-b border-[var(--border-main)] pb-3 font-mono">
          <ShieldCheck className="w-5 h-5 text-[var(--accent-violet)]" />
          Individual Contributions
        </h2>
        <p className="text-xs text-[var(--text-muted)] font-mono">
          Explicit scope of work personally designed, programmed, and implemented by JC Camacho:
        </p>
        <ul className="space-y-2.5 text-xs sm:text-sm text-[var(--text-heading)] font-medium">
          {project.myContributions.map((contrib, i) => (
            <li key={i} className="flex items-start gap-3 p-3.5 bg-[var(--bg-card)] border border-[var(--border-main)] rounded-xl">
              <span className="text-[var(--accent-violet)] font-bold mt-0.5">&gt;</span>
              <span className="leading-relaxed">{contrib}</span>
            </li>
          ))}
        </ul>
      </SpotlightCard>

      {/* E. ANIMATED CIRCUIT DIAGRAM */}
      <section className="space-y-4">
        {isNonEngineeringWorkSample ? (
          <SpotlightCard className="p-6 sm:p-8 rounded-3xl space-y-5 border border-[var(--border-main)] shadow-md">
            <h2 className="text-xl font-bold text-[var(--text-heading)] flex items-center gap-2 border-b border-[var(--border-main)] pb-3 font-mono">
              <Layers className="w-5 h-5 text-[var(--accent-violet)]" />
              Workflow Overview
            </h2>
            <p className="text-xs sm:text-sm text-[var(--text-body)] leading-relaxed">
              {project.systemArchitectureDescription}
            </p>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              {project.objectives.slice(0, 4).map((objective, index) => (
                <div key={objective} className="p-4 bg-[var(--bg-card)] border border-[var(--border-main)] rounded-xl">
                  <span className="text-[10px] font-mono font-bold text-[var(--accent-rose)]">PHASE 0{index + 1}</span>
                  <p className="mt-2 text-xs text-[var(--text-heading)] leading-relaxed">{objective}</p>
                </div>
              ))}
            </div>
          </SpotlightCard>
        ) : (
          <AnimatedCircuitDiagram
            title={`WORKFLOW :: ${project.title}`}
            subtitle={project.subtitle}
            mcuName={mcuComponent ? mcuComponent.name : 'Core Processing Unit'}
            sensors={diagramSensors.length > 0 ? diagramSensors : [{ name: 'Telemetry Sensors', detail: 'Real-time inputs' }]}
            actuators={diagramActuators.length > 0 ? diagramActuators : [{ name: 'Output Drivers', detail: 'Actuator control' }]}
          />
        )}
      </section>

      {/* F. COMPONENTS TABLE */}
      <SpotlightCard className="p-6 sm:p-8 rounded-3xl space-y-4 border border-[var(--border-main)] shadow-md">
        <h2 className="text-xl font-bold text-[var(--text-heading)] flex items-center gap-2 border-b border-[var(--border-main)] pb-3 font-mono">
          <Wrench className="w-5 h-5 text-[var(--accent-violet)]" />
          Tools, Platforms &amp; Work Assets
        </h2>
        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs border-collapse">
            <thead>
              <tr className="border-b border-[var(--border-main)] text-[var(--accent-violet)] font-bold font-mono">
                <th className="py-3 px-4">Component Name</th>
                <th className="py-3 px-4">Category</th>
                <th className="py-3 px-4">Technical Purpose &amp; Specifications</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[var(--border-main)] text-[var(--text-heading)]">
              {project.components.map((comp, i) => (
                <tr key={i} className="hover:bg-[var(--bg-card)] transition-colors">
                  <td className="py-3.5 px-4 font-bold">{comp.name}</td>
                  <td className="py-3.5 px-4 text-[var(--accent-rose)] font-semibold">{comp.category}</td>
                  <td className="py-3.5 px-4 text-[var(--text-body)]">{comp.purpose}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </SpotlightCard>

      {/* G. CODE IMPLEMENTATION */}
      <SpotlightCard className="p-6 sm:p-8 rounded-3xl space-y-6 border border-[var(--border-main)] shadow-md">
        <h2 className="text-xl font-bold text-[var(--text-heading)] flex items-center gap-2 border-b border-[var(--border-main)] pb-3 font-mono">
          <FileCode className="w-5 h-5 text-emerald-500" />
          Process &amp; Execution
        </h2>
        <p className="text-xs sm:text-sm text-[var(--text-body)] leading-relaxed">
          {project.technicalImplementation}
        </p>

        {project.codeSnippets && project.codeSnippets.length > 0 && (
          <div className="space-y-4 pt-2">
            {project.codeSnippets.map((snippet, i) => (
              <CodeBlock
                key={i}
                title={snippet.title}
                language={snippet.language}
                code={snippet.code}
                explanation={snippet.explanation}
              />
            ))}
          </div>
        )}
      </SpotlightCard>

      {/* H. CHALLENGES & DECISIONS */}
      <SpotlightCard className="p-6 sm:p-8 rounded-3xl space-y-6 border border-[var(--border-main)] shadow-md">
        <h2 className="text-xl font-bold text-[var(--text-heading)] flex items-center gap-2 border-b border-[var(--border-main)] pb-3 font-mono">
          <Layers className="w-5 h-5 text-amber-500" />
          Challenges &amp; Decisions
        </h2>
        <div className="space-y-4">
          {project.challengesAndDecisions.map((item, i) => (
            <div key={i} className="p-5 bg-[var(--bg-card)] border border-[var(--border-main)] rounded-2xl space-y-2 text-xs">
              <p className="text-amber-500 font-bold flex items-start gap-2">
                <span className="font-mono">[CHALLENGE]:</span>
                <span className="text-[var(--text-heading)] font-medium leading-relaxed">{item.challenge}</span>
              </p>
              <p className="text-[var(--accent-violet)] font-bold flex items-start gap-2">
                <span className="font-mono">[DECISION]:</span>
                <span className="text-[var(--text-body)] font-medium leading-relaxed">{item.decision}</span>
              </p>
              <p className="text-emerald-500 font-bold flex items-start gap-2">
                <span className="font-mono">[OUTCOME]:</span>
                <span className="text-[var(--text-heading)] font-medium leading-relaxed">{item.outcome}</span>
              </p>
            </div>
          ))}
        </div>
      </SpotlightCard>

      {/* I. TESTING & RESULTS */}
      <SpotlightCard className="p-6 sm:p-8 rounded-3xl space-y-6 border border-[var(--border-main)] shadow-md">
        <h2 className="text-xl font-bold text-[var(--text-heading)] flex items-center gap-2 border-b border-[var(--border-main)] pb-3 font-mono">
          <CheckCircle2 className="w-5 h-5 text-emerald-500" />
          Results &amp; Limitations
        </h2>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 text-xs">
          <div className="p-5 bg-[var(--bg-card)] border border-emerald-500/30 rounded-2xl space-y-3">
            <h3 className="text-emerald-500 font-bold border-b border-[var(--border-main)] pb-2 flex items-center gap-2 font-mono">
              <CheckCircle2 className="w-4 h-4" />
              DELIVERED WORK
            </h3>
            <ul className="space-y-2 text-[var(--text-heading)]">
              {project.resultsAndLimitations.implemented.map((item, i) => (
                <li key={i} className="flex items-start gap-2">
                  <span className="text-emerald-500 font-bold">&gt;</span>
                  <span className="leading-relaxed">{item}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="p-5 bg-[var(--bg-card)] border border-[var(--accent-rose)]/30 rounded-2xl space-y-3">
            <h3 className="text-[var(--accent-rose)] font-bold border-b border-[var(--border-main)] pb-2 flex items-center gap-2 font-mono">
              <AlertTriangle className="w-4 h-4" />
              KNOWN LIMITATIONS
            </h3>
            <ul className="space-y-2 text-[var(--text-body)]">
              {project.resultsAndLimitations.limitations.map((item, i) => (
                <li key={i} className="flex items-start gap-2">
                  <span className="text-[var(--accent-rose)] font-bold">•</span>
                  <span className="leading-relaxed">{item}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </SpotlightCard>

      {/* NAVIGATION FOOTER */}
      <div className="pt-8 border-t border-[var(--border-main)] flex flex-col sm:flex-row items-center justify-between gap-4 text-xs font-semibold">
        {prevProject ? (
          <Link
            href={`/projects/${prevProject.slug}`}
            className="px-4 py-2.5 bg-[var(--bg-card)] border border-[var(--border-main)] text-[var(--accent-violet)] rounded-xl flex items-center gap-2 transition-colors font-bold shadow-xs hover:border-[var(--accent-violet)]"
          >
            <ArrowLeft className="w-4 h-4" />
            Prev: {prevProject.title}
          </Link>
        ) : <div />}

        <Link
          href="/projects"
          className="px-4 py-2.5 bg-[var(--bg-card)] text-[var(--text-body)] hover:text-[var(--text-heading)] border border-[var(--border-main)] rounded-xl font-bold shadow-xs"
        >
          All Projects
        </Link>

        {nextProject ? (
          <Link
            href={`/projects/${nextProject.slug}`}
            className="px-4 py-2.5 bg-[var(--bg-card)] border border-[var(--border-main)] text-[var(--accent-violet)] rounded-xl flex items-center gap-2 transition-colors font-bold shadow-xs hover:border-[var(--accent-violet)]"
          >
            Next: {nextProject.title}
            <ArrowRight className="w-4 h-4" />
          </Link>
        ) : <div />}
      </div>
    </article>
  );
}

export default function CaseStudyPage({ params }: PageProps) {
  return (
    <Suspense fallback={<div className="max-w-5xl mx-auto py-12 px-4 text-[var(--accent-violet)] text-sm font-mono">Loading engineering case study...</div>}>
      <CaseStudyContent paramsPromise={params} />
    </Suspense>
  );
}
