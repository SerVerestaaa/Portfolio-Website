'use client';

import React from 'react';
import { ProjectStatus } from '@/types/portfolio';

interface StatusBadgeProps {
  status: ProjectStatus;
  size?: 'sm' | 'md' | 'lg';
}

export default function StatusBadge({ status, size = 'md' }: StatusBadgeProps) {
  let colorClasses = 'bg-sky-500/10 text-sky-600 dark:text-sky-400 border-sky-500/30';
  let dotColor = 'bg-sky-500';

  switch (status) {
    case 'Implemented':
      colorClasses = 'bg-emerald-500/10 text-emerald-600 dark:text-emerald-400 border-emerald-500/30';
      dotColor = 'bg-emerald-500';
      break;
    case 'Prototype':
      colorClasses = 'bg-sky-500/10 text-sky-600 dark:text-sky-400 border-sky-500/30';
      dotColor = 'bg-sky-500';
      break;
    case 'Research':
      colorClasses = 'bg-amber-500/10 text-amber-600 dark:text-amber-400 border-amber-500/30';
      dotColor = 'bg-amber-500';
      break;
    case 'Concept':
      colorClasses = 'bg-violet-500/10 text-violet-600 dark:text-violet-400 border-violet-500/30';
      dotColor = 'bg-violet-500';
      break;
    case 'In Progress':
      colorClasses = 'bg-rose-500/10 text-rose-600 dark:text-rose-400 border-rose-500/30';
      dotColor = 'bg-rose-500 animate-pulse';
      break;
    case 'Training Simulation':
      colorClasses = 'bg-cyan-500/10 text-cyan-700 dark:text-cyan-300 border-cyan-500/30';
      dotColor = 'bg-cyan-500';
      break;
  }

  const sizeClasses = {
    sm: 'px-2 py-0.5 text-[10px]',
    md: 'px-2.5 py-1 text-xs',
    lg: 'px-3 py-1.5 text-xs font-bold'
  }[size];

  return (
    <span
      className={`inline-flex items-center gap-1.5 font-mono border rounded-lg backdrop-blur-xs font-semibold ${colorClasses} ${sizeClasses}`}
    >
      <span className={`w-1.5 h-1.5 rounded-full ${dotColor}`} />
      {status}
    </span>
  );
}
