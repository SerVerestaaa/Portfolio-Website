'use client';

import React, { useState, useEffect } from 'react';
import { MapPin, Zap } from 'lucide-react';

const timeZones = [
  { label: 'PH', timeZone: 'Asia/Manila' },
  { label: 'US ET', timeZone: 'America/New_York' },
  { label: 'US PT', timeZone: 'America/Los_Angeles' },
  { label: 'EU', timeZone: 'Europe/Berlin' },
] as const;

type TimeZoneLabel = (typeof timeZones)[number]['label'];

export default function LiveSystemStatus() {
  const [times, setTimes] = useState<Partial<Record<TimeZoneLabel, string>>>({});

  useEffect(() => {
    const updateTime = () => {
      const now = new Date();
      const nextTimes = Object.fromEntries(
        timeZones.map(({ label, timeZone }) => [
          label,
          new Intl.DateTimeFormat('en-US', {
            timeZone,
            hour: 'numeric',
            minute: '2-digit',
            hour12: true,
            timeZoneName: 'short',
          }).format(now),
        ]),
      ) as Record<TimeZoneLabel, string>;

      setTimes(nextTimes);
    };

    updateTime();
    const interval = setInterval(updateTime, 15_000);
    return () => clearInterval(interval);
  }, []);

  return (
    <div className="w-full bg-[var(--bg-surface)]/80 backdrop-blur-md border border-[var(--border-main)] rounded-2xl p-3 sm:px-4 shadow-sm flex flex-wrap items-center justify-between gap-3 text-xs font-mono">
      <div className="flex min-w-0 flex-1 flex-wrap items-center gap-x-5 gap-y-3">
        <div className="flex items-center gap-1.5 text-[var(--text-heading)]">
          <MapPin className="w-3.5 h-3.5 text-[var(--accent-rose)]" />
          <span className="font-semibold">Central Luzon, PH</span>
        </div>

        <ul aria-label="Current local times" className="grid w-full grid-cols-2 gap-x-4 gap-y-2 sm:w-auto sm:grid-cols-4 sm:gap-x-3">
          {timeZones.map(({ label }) => (
            <li key={label} className="flex items-center gap-1.5 whitespace-nowrap">
              <span className="text-[var(--accent-violet)]">{label}</span>
              <time className="font-semibold text-[var(--text-heading)]">
                {times[label] ?? '--:--'}
              </time>
            </li>
          ))}
        </ul>
      </div>

      <div className="flex items-center gap-3">
        <div className="flex items-center gap-1.5 text-emerald-500 font-semibold text-[11px]">
          <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
          <span>AVAILABLE FOR ROLES</span>
        </div>

        <span className="hidden md:inline text-[var(--border-main)]">•</span>

        <div className="hidden md:flex items-center gap-1.5 text-[var(--text-muted)] text-[11px]">
          <Zap className="w-3 h-3 text-[var(--accent-cyan)]" />
          <span>SYSTEM: ACTIVE</span>
        </div>
      </div>
    </div>
  );
}
