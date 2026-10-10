'use client';

import React, { useState } from 'react';
import { Share2, Check } from 'lucide-react';

export default function ShareNoteButton() {
  const [copied, setCopied] = useState(false);

  const handleCopyLink = () => {
    if (typeof window !== 'undefined') {
      navigator.clipboard.writeText(window.location.href);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    }
  };

  return (
    <button
      onClick={handleCopyLink}
      className="px-3 py-1.5 bg-[var(--bg-card)] border border-[var(--border-main)] hover:border-[var(--accent-violet)] text-[var(--text-heading)] rounded-xl flex items-center gap-1.5 transition-colors font-mono font-medium shadow-xs"
    >
      {copied ? (
        <>
          <Check className="w-3.5 h-3.5 text-emerald-500" />
          <span className="text-emerald-500 font-bold">Link Copied!</span>
        </>
      ) : (
        <>
          <Share2 className="w-3.5 h-3.5 text-[var(--accent-violet)]" />
          <span>Share Note</span>
        </>
      )}
    </button>
  );
}
