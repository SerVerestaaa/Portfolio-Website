import React from 'react';
import Link from 'next/link';
import { AlertTriangle, Home, Code, Send } from 'lucide-react';

export default function NotFound() {
  return (
    <div className="min-h-[70vh] flex items-center justify-center px-4 py-16 relative z-10">
      <div className="max-w-md w-full studio-card p-8 sm:p-10 rounded-3xl border border-[var(--border-main)] text-center space-y-6 shadow-2xl">
        <div className="w-16 h-16 bg-rose-500/10 border border-[var(--accent-rose)]/30 text-[var(--accent-rose)] flex items-center justify-center rounded-2xl mx-auto">
          <AlertTriangle className="w-8 h-8" />
        </div>

        <div className="space-y-2">
          <span className="px-2.5 py-1 bg-[var(--badge-bg)] border border-[var(--border-main)] text-[var(--accent-rose)] font-mono text-xs font-bold rounded-lg inline-block">
            ERROR 404 · NOT FOUND
          </span>
          <h1 className="text-2xl sm:text-3xl font-extrabold text-[var(--text-heading)]">Route Not Found</h1>
          <p className="text-xs text-[var(--text-body)] leading-relaxed">
            The requested path does not map to any active engineering project or portfolio route.
          </p>
        </div>

        <div className="pt-2 flex flex-col gap-2.5 text-xs font-semibold">
          <Link
            href="/"
            className="w-full py-3 bg-gradient-to-r from-violet-600 to-rose-500 text-white rounded-xl flex items-center justify-center gap-2 hover:opacity-95 transition-opacity shadow-sm font-bold"
          >
            <Home className="w-4 h-4" />
            Return to Homepage
          </Link>

          <Link
            href="/projects"
            className="w-full py-3 bg-[var(--bg-card)] border border-[var(--border-main)] hover:border-[var(--accent-violet)] text-[var(--text-heading)] rounded-xl flex items-center justify-center gap-2 transition-colors"
          >
            <Code className="w-4 h-4 text-[var(--accent-violet)]" />
            Browse Case Studies Library
          </Link>

          <Link
            href="/contact"
            className="w-full py-3 bg-[var(--bg-card)] border border-[var(--border-main)] hover:border-[var(--accent-rose)] text-[var(--accent-rose)] rounded-xl flex items-center justify-center gap-2 transition-colors"
          >
            <Send className="w-4 h-4" />
            Contact JC Camacho
          </Link>
        </div>
      </div>
    </div>
  );
}
