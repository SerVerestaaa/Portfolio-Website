'use client';

import React, { useState } from 'react';
import { Copy, Check, Code } from 'lucide-react';

interface CodeBlockProps {
  title?: string;
  language?: string;
  code: string;
  explanation?: string;
}

export default function CodeBlock({ title, language = 'python', code, explanation }: CodeBlockProps) {
  const [copied, setCopied] = useState(false);

  const handleCopy = () => {
    navigator.clipboard.writeText(code);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div className="bg-[var(--bg-card)] border border-[var(--border-main)] rounded-2xl overflow-hidden font-mono text-xs my-4 shadow-sm">
      {/* Header */}
      <div className="bg-[var(--bg-surface)] border-b border-[var(--border-main)] px-4 py-2.5 flex items-center justify-between">
        <div className="flex items-center gap-2 text-[var(--accent-violet)] font-bold">
          <Code className="w-3.5 h-3.5 text-[var(--accent-rose)]" />
          <span>{title || `${language.toUpperCase()} SNIPPET`}</span>
        </div>
        <div className="flex items-center gap-3">
          <span className="text-[10px] text-[var(--text-muted)] uppercase tracking-wider">{language}</span>
          <button
            onClick={handleCopy}
            className="px-2 py-1 bg-[var(--badge-bg)] border border-[var(--border-main)] hover:border-[var(--accent-violet)] text-[var(--text-muted)] hover:text-[var(--accent-violet)] rounded-lg flex items-center gap-1 transition-colors"
          >
            {copied ? (
              <>
                <Check className="w-3 h-3 text-emerald-500" />
                <span className="text-emerald-500 font-semibold">Copied</span>
              </>
            ) : (
              <>
                <Copy className="w-3 h-3" />
                <span>Copy</span>
              </>
            )}
          </button>
        </div>
      </div>

      {/* Code Body */}
      <div className="p-4 overflow-x-auto bg-[#090D14] text-[#F8FAFC] leading-relaxed">
        <pre className="whitespace-pre">
          <code>{code}</code>
        </pre>
      </div>

      {/* Explanation */}
      {explanation && (
        <div className="bg-[var(--bg-surface)] border-t border-[var(--border-main)] px-4 py-2.5 text-[var(--text-muted)] text-[11px]">
          <span className="text-[var(--accent-violet)] font-bold">Engineering Note: </span>
          {explanation}
        </div>
      )}
    </div>
  );
}
