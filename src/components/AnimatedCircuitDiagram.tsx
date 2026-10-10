'use client';

import React from 'react';

interface AnimatedCircuitDiagramProps {
  title: string;
  subtitle: string;
  mcuName: string;
  sensors: { name: string; detail: string }[];
  actuators: { name: string; detail: string }[];
}

function wrapSvgText(value: string, maxChars: number): string[] {
  const words = value.trim().split(/\s+/).filter(Boolean);
  const lines: string[] = [];
  let line = '';

  for (const word of words) {
    const chunks = word.match(new RegExp(`.{1,${maxChars}}`, 'g')) ?? [word];
    for (const chunk of chunks) {
      if (line && line.length + chunk.length + 1 > maxChars) {
        lines.push(line);
        line = '';
      }
      line = line ? `${line} ${chunk}` : chunk;
    }
  }

  if (line) lines.push(line);
  return lines.length > 0 ? lines : [''];
}

export default function AnimatedCircuitDiagram({
  title,
  subtitle,
  mcuName,
  sensors,
  actuators,
}: AnimatedCircuitDiagramProps) {
  const sensorRows = sensors.map((sensor) => {
    const nameLines = wrapSvgText(sensor.name, 22);
    const detailLines = wrapSvgText(sensor.detail, 30);
    const height = Math.max(62, 26 + nameLines.length * 13 + detailLines.length * 11);
    return { ...sensor, nameLines, detailLines, height };
  });
  const actuatorRows = actuators.map((act) => {
    const nameLines = wrapSvgText(act.name, 22);
    const detailLines = wrapSvgText(act.detail, 30);
    const height = Math.max(62, 26 + nameLines.length * 13 + detailLines.length * 11);
    return { ...act, nameLines, detailLines, height };
  });
  const verticalInset = 32;
  const rowGap = 18;
  const sensorHeight = sensorRows.reduce((total, row) => total + row.height, 0) + Math.max(0, sensorRows.length - 1) * rowGap;
  const actuatorHeight = actuatorRows.reduce((total, row) => total + row.height, 0) + Math.max(0, actuatorRows.length - 1) * rowGap;
  const mcuNameLines = wrapSvgText(mcuName, 22);
  const coreHeight = Math.max(150, 108 + mcuNameLines.length * 14);
  const canvasHeight = Math.max(320, sensorHeight + verticalInset * 2, actuatorHeight + verticalInset * 2, coreHeight + 80);
  const coreY = (canvasHeight - coreHeight) / 2;
  const coreCenterY = coreY + coreHeight / 2;

  return (
    <div className="w-full studio-card rounded-2xl sm:rounded-3xl p-6 sm:p-8 space-y-5 border border-[var(--border-main)] shadow-xl relative overflow-hidden">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3 border-b border-[var(--border-main)] pb-4">
        <div className="min-w-0">
          <span className="text-[var(--accent-rose)] font-mono font-bold text-[10px] block uppercase tracking-wider">
            INTERACTIVE SYSTEM BUS
          </span>
          <h3 className="text-base sm:text-lg font-bold text-[var(--text-heading)] [overflow-wrap:anywhere]">{title}</h3>
          <p className="text-xs text-[var(--text-muted)] [overflow-wrap:anywhere]">{subtitle}</p>
        </div>
        <div className="flex items-center gap-2 px-3 py-1 bg-[var(--badge-bg)] border border-[var(--border-main)] rounded-xl text-emerald-500 font-mono text-xs font-bold shrink-0 self-start sm:self-auto">
          <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
          <span>LIVE SIGNAL BUS</span>
        </div>
      </div>

      {/* SVG Canvas */}
      <div className="relative w-full overflow-x-auto rounded-2xl border border-[var(--border-main)] bg-[var(--bg-card)]">
        <svg viewBox={`0 0 750 ${canvasHeight}`} className="w-full h-auto min-w-[650px]">
          <defs>
            <filter id="glowEffect">
              <feGaussianBlur stdDeviation="4" result="blur" />
              <feMerge>
                <feMergeNode in="blur" />
                <feMergeNode in="SourceGraphic" />
              </feMerge>
            </filter>
            <linearGradient id="busGrad" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#A855F7" />
              <stop offset="100%" stopColor="#6366F1" />
            </linearGradient>
          </defs>

          {/* Central MCU Core Box */}
          <rect x="275" y={coreY} width="200" height={coreHeight} rx="16" fill="rgba(168,85,247,0.1)" stroke="#A855F7" strokeWidth="2" filter="url(#glowEffect)" />
          <text x="300" y={coreY + 25} fill="#F8FAFC" fontSize="13" fontWeight="bold" fontFamily="sans-serif">
            {mcuNameLines.map((line, idx) => (
              <tspan key={idx} x="300" dy={idx === 0 ? 0 : 15}>{line}</tspan>
            ))}
          </text>
          <text x="300" y={coreY + 35 + mcuNameLines.length * 14} fill="#A855F7" fontSize="11" fontWeight="600" fontFamily="sans-serif">Processing Core Controller</text>

          {/* Animated Internal Pulse Bar inside MCU */}
          <rect x="300" y={coreY + coreHeight - 50} width="150" height="10" rx="5" fill="rgba(0,0,0,0.4)" stroke="rgba(255,255,255,0.1)" strokeWidth="1" />
          <rect x="302" y={coreY + coreHeight - 48} width="50" height="6" rx="3" fill="#FB7185">
            <animate attributeName="x" values="302;395;302" dur="2.2s" repeatCount="indefinite" />
          </rect>
          <text x="300" y={coreY + coreHeight - 25} fill="#94A3B8" fontSize="9" fontFamily="monospace">• Real-Time Deterministic Control</text>

          {/* Left Column: Sensors */}
          {sensorRows.map((sensor, idx) => {
            const yPos = verticalInset + sensorRows.slice(0, idx).reduce((total, row) => total + row.height + rowGap, 0);
            const centerY = yPos + sensor.height / 2;
            return (
              <g key={sensor.name}>
                <rect x="40" y={yPos} width="175" height={sensor.height} rx="12" fill="rgba(56,189,248,0.08)" stroke="#38BDF8" strokeWidth="1.5" />
                <text x="54" y={yPos + 19} fill="#F8FAFC" fontSize="11" fontWeight="bold" fontFamily="sans-serif">
                  {sensor.nameLines.map((line, lineIdx) => (
                    <tspan key={lineIdx} x="54" dy={lineIdx === 0 ? 0 : 13}>{line}</tspan>
                  ))}
                </text>
                <text x="54" y={yPos + 23 + sensor.nameLines.length * 13} fill="#94A3B8" fontSize="9" fontFamily="sans-serif">
                  {sensor.detailLines.map((line, lineIdx) => (
                    <tspan key={lineIdx} x="54" dy={lineIdx === 0 ? 0 : 11}>{line}</tspan>
                  ))}
                </text>

                <path d={`M 215 ${centerY} L 275 ${coreCenterY}`} stroke="#38BDF8" strokeWidth="1.5" strokeDasharray="5,5">
                  <animate attributeName="stroke-dashoffset" values="20;0" dur="1.2s" repeatCount="indefinite" />
                </path>
                <circle r="4" fill="#34D399">
                  <animateMotion path={`M 215 ${centerY} L 275 ${coreCenterY}`} dur={`${1.6 + idx * 0.4}s`} repeatCount="indefinite" />
                </circle>
              </g>
            );
          })}

          {/* Right Column: Actuators */}
          {actuatorRows.map((act, idx) => {
            const yPos = verticalInset + actuatorRows.slice(0, idx).reduce((total, row) => total + row.height + rowGap, 0);
            const centerY = yPos + act.height / 2;
            return (
              <g key={act.name}>
                <rect x="535" y={yPos} width="175" height={act.height} rx="12" fill="rgba(251,113,133,0.08)" stroke="#FB7185" strokeWidth="1.5" />
                <text x="549" y={yPos + 19} fill="#F8FAFC" fontSize="11" fontWeight="bold" fontFamily="sans-serif">
                  {act.nameLines.map((line, lineIdx) => (
                    <tspan key={lineIdx} x="549" dy={lineIdx === 0 ? 0 : 13}>{line}</tspan>
                  ))}
                </text>
                <text x="549" y={yPos + 23 + act.nameLines.length * 13} fill="#94A3B8" fontSize="9" fontFamily="sans-serif">
                  {act.detailLines.map((line, lineIdx) => (
                    <tspan key={lineIdx} x="549" dy={lineIdx === 0 ? 0 : 11}>{line}</tspan>
                  ))}
                </text>

                <path d={`M 475 ${coreCenterY} L 535 ${centerY}`} stroke="#FB7185" strokeWidth="1.5" strokeDasharray="5,5">
                  <animate attributeName="stroke-dashoffset" values="0;20" dur="1.2s" repeatCount="indefinite" />
                </path>
                <circle r="4" fill="#38BDF8">
                  <animateMotion path={`M 475 ${coreCenterY} L 535 ${centerY}`} dur={`${1.4 + idx * 0.5}s`} repeatCount="indefinite" />
                </circle>
              </g>
            );
          })}
        </svg>
      </div>
    </div>
  );
}
