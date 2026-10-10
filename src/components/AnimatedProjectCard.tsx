'use client';

import React from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { motion } from 'framer-motion';
import { ExternalLink, ArrowRight, Layers } from 'lucide-react';
import { GithubIcon } from './SocialIcons';
import { CaseStudy } from '@/types/portfolio';
import StatusBadge from './StatusBadge';

interface AnimatedProjectCardProps {
  project: CaseStudy;
  featured?: boolean;
}

export default function AnimatedProjectCard({ project, featured = false }: AnimatedProjectCardProps) {
  const mainImage = project.images && project.images.length > 0 ? project.images[0].url : '/projects/anailytics-1.svg';

  return (
    <motion.div
      initial={{ opacity: 0, y: 16 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      whileHover={{ y: -5 }}
      transition={{ duration: 0.25 }}
      className={`group relative studio-card rounded-2xl flex flex-col justify-between overflow-hidden ${
        featured ? 'ring-1 ring-[var(--accent-violet)]/40 shadow-md' : ''
      }`}
    >
      <div>
        {/* Subtle Gradient Accent Header Strip */}
        <div className="h-1 w-full bg-gradient-to-r from-violet-600 via-indigo-600 to-rose-500 opacity-80 group-hover:opacity-100 transition-opacity" />

        {/* Technical Vector Preview Container */}
        <Link
          href={`/projects/${project.slug}`}
          aria-label={`View ${project.title} project details`}
          className="relative block w-full h-52 sm:h-56 bg-[var(--bg-card)] overflow-hidden border-b border-[var(--border-main)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--accent-violet)]"
        >
          <Image
            src={mainImage}
            alt={project.title}
            fill
            className="object-cover group-hover:scale-103 transition-transform duration-500 opacity-95 group-hover:opacity-100"
          />
          <div className="absolute top-3.5 left-3.5 z-10">
            <StatusBadge status={project.status} size="sm" />
          </div>
          <div className="absolute top-3.5 right-3.5 z-10 bg-[var(--bg-surface)]/90 backdrop-blur-md px-2.5 py-1 border border-[var(--border-main)] text-[var(--text-heading)] font-sans text-[11px] rounded-lg font-bold tracking-wide shadow-xs">
            {project.category}
          </div>
        </Link>

        {/* Content Body */}
        <div className="p-6 space-y-3">
          <div>
            <Link
              href={`/projects/${project.slug}`}
              className="text-[var(--text-heading)] group-hover:text-[var(--accent-violet)] text-lg sm:text-xl font-bold transition-colors inline-flex items-center gap-1.5 focus:outline-none"
            >
              {project.title}
              <ArrowRight className="w-4 h-4 text-[var(--accent-rose)] opacity-0 group-hover:opacity-100 -translate-x-1.5 group-hover:translate-x-0 transition-all" />
            </Link>
            <p className="text-xs text-[var(--accent-rose)] font-semibold mt-1">{project.subtitle}</p>
          </div>

          <p className="text-xs text-[var(--text-body)] leading-relaxed line-clamp-3">
            {project.summary}
          </p>

          {/* Technology Badges */}
          <div className="flex flex-wrap gap-1.5 pt-2">
            {project.tags.slice(0, 5).map((tag) => (
              <span
                key={tag}
                className="px-2.5 py-1 bg-[var(--badge-bg)] border border-[var(--border-main)] text-[var(--text-body)] text-[11px] rounded-lg font-medium"
              >
                {tag}
              </span>
            ))}
            {project.tags.length > 5 && (
              <span className="px-2 py-1 bg-[var(--badge-bg)] text-[var(--text-muted)] text-[11px] rounded-lg">
                +{project.tags.length - 5}
              </span>
            )}
          </div>
        </div>
      </div>

      {/* Footer Actions */}
      <div className="px-6 py-3.5 bg-[var(--bg-card)] border-t border-[var(--border-main)] flex items-center justify-between text-xs font-semibold">
        <Link
          href={`/projects/${project.slug}`}
          className="text-[var(--accent-violet)] hover:text-[var(--accent-rose)] flex items-center gap-1.5 transition-colors font-bold"
        >
          <Layers className="w-4 h-4 text-[var(--accent-rose)]" />
          View Case Study
        </Link>

        <div className="flex items-center gap-3">
          {project.sourceUrl && (
            <a
              href={project.sourceUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="text-[var(--text-muted)] hover:text-[var(--accent-violet)] transition-colors p-1"
              title="View Repository"
            >
              <GithubIcon className="w-4 h-4" />
            </a>
          )}
          {project.demoUrl && (
            <a
              href={project.demoUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="text-[var(--accent-rose)] hover:text-[var(--accent-violet)] transition-colors p-1"
              title="Live Demo"
            >
              <ExternalLink className="w-4 h-4" />
            </a>
          )}
        </div>
      </div>
    </motion.div>
  );
}
