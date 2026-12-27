'use client';

import React from 'react';
import { useTheme } from './ThemeProvider';

export default function AnimatedBackground() {
  const { theme } = useTheme();
  const isDark = theme === 'dark';

  return (
    <div className="fixed inset-0 pointer-events-none z-0 overflow-hidden no-print" aria-hidden="true">
      {/* Subtle architectural drafting grid (Neo Mirai foundation) */}
      <div className="absolute inset-0 drafting-grid" />

      {/* Atmospheric radial glow tuned to active theme */}
      {isDark ? (
        <>
          <div
            className="absolute -top-36 right-[-8%] w-[680px] h-[680px] rounded-full opacity-35"
            style={{
              background: 'radial-gradient(circle, rgba(124, 58, 237, 0.42) 0%, rgba(255, 46, 136, 0.14) 45%, transparent 70%)',
            }}
          />
          <div
            className="absolute bottom-[-18%] left-[-10%] w-[560px] h-[560px] rounded-full opacity-25"
            style={{
              background: 'radial-gradient(circle, rgba(0, 229, 255, 0.28) 0%, transparent 65%)',
            }}
          />
        </>
      ) : (
        <div
          className="absolute -top-28 right-[10%] w-[620px] h-[620px] rounded-full opacity-55"
          style={{
            background: 'radial-gradient(circle, rgba(224, 168, 70, 0.45) 0%, rgba(217, 91, 43, 0.12) 45%, transparent 70%)',
          }}
        />
      )}

      {/* Subtle 90s CRT scanlines (dark mode only) */}
      <div className="absolute inset-0 crt-scanlines" />
    </div>
  );
}
