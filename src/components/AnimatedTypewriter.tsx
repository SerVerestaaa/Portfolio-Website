'use client';

import React, { useState, useEffect } from 'react';

interface AnimatedTypewriterProps {
  phrases: string[];
  typingSpeed?: number;
  deletingSpeed?: number;
  pauseTime?: number;
  className?: string;
}

export default function AnimatedTypewriter({
  phrases,
  typingSpeed = 80,
  deletingSpeed = 40,
  pauseTime = 2000,
  className = '',
}: AnimatedTypewriterProps) {
  const [displayedText, setDisplayedText] = useState('');
  const [phraseIndex, setPhraseIndex] = useState(0);
  const [isDeleting, setIsDeleting] = useState(false);

  useEffect(() => {
    let timer: NodeJS.Timeout;
    const currentPhrase = phrases[phraseIndex % phrases.length];

    if (isDeleting) {
      timer = setTimeout(() => {
        setDisplayedText((prev) => currentPhrase.substring(0, prev.length - 1));
      }, deletingSpeed);
    } else {
      timer = setTimeout(() => {
        setDisplayedText((prev) => currentPhrase.substring(0, prev.length + 1));
      }, typingSpeed);
    }

    if (!isDeleting && displayedText === currentPhrase) {
      timer = setTimeout(() => setIsDeleting(true), pauseTime);
    } else if (isDeleting && displayedText === '') {
      setIsDeleting(false);
      setPhraseIndex((prev) => prev + 1);
    }

    return () => clearTimeout(timer);
  }, [displayedText, phraseIndex, isDeleting, phrases, typingSpeed, deletingSpeed, pauseTime]);

  return (
    <span className={`inline-flex items-center font-mono ${className}`}>
      <span>{displayedText}</span>
      <span className="w-2.5 h-6 bg-[#FF2E4C] ml-1 animate-pulse rounded-xs shadow-[0_0_10px_#FF2E4C]" />
    </span>
  );
}
