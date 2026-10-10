'use client';

import React, { useState } from 'react';
import { Layers, Cpu, Eye, Cloud, Activity, ArrowRight, CheckCircle2 } from 'lucide-react';

interface ArchitectureLayer {
  id: string;
  number: string;
  title: string;
  subtitle: string;
  color: string;
  bgLight: string;
  technologies: string[];
  responsibilities: string[];
}

export default function SystemsArchitectureBridge() {
  const [selectedLayer, setSelectedLayer] = useState<string>('l2');

  const layers: ArchitectureLayer[] = [
    {
      id: 'l1',
      number: '01',
      title: 'Physical Sensing & Actuation',
      subtitle: 'Analog/Digital Transducers & Power Interlocks',
      color: '#FB7185',
      bgLight: 'rgba(251, 113, 133, 0.1)',
      technologies: ['MQ-2 Gas Sensor', 'HX711 Load Cell', 'TF-Luna LiDAR', '12V DC Solenoid Valves', 'MG996R High-Torque Servos'],
      responsibilities: [
        'Transduce physical environmental phenomena into calibrated voltage/frequency signals',
        'Direct power isolation via flyback-protected relay switches (< 180ms cutoff)',
        'Noise suppression and signal conditioning on analog sensor lines'
      ]
    },
    {
      id: 'l2',
      number: '02',
      title: 'Embedded Compute & Real-Time Firmware',
      subtitle: 'Single-Board Computers & Microcontrollers',
      color: '#A855F7',
      bgLight: 'rgba(168, 85, 247, 0.1)',
      technologies: ['Raspberry Pi 4 (Linux)', 'ATmega328P / Arduino', 'C / C++', 'Python 3', 'UART / SPI / I2C Buses'],
      responsibilities: [
        'Deterministic hardware timing and GPIO interrupt handling',
        'Multi-threaded camera frame acquisition and serial communication protocol stacks',
        'Watchdog timers preventing system lockup in mission-critical environments'
      ]
    },
    {
      id: 'l3',
      number: '03',
      title: 'Computer Vision & Edge AI Intelligence',
      subtitle: 'OpenCV Pipelines & Convolutional Neural Networks',
      color: '#38BDF8',
      bgLight: 'rgba(56, 189, 248, 0.1)',
      technologies: ['OpenCV 4', 'TensorFlow Lite', 'NumPy / SciPy', 'CIE-LAB Color Space ROI', 'Edge TPU Acceleration'],
      responsibilities: [
        'Dynamic Region-of-Interest (ROI) segmentation & color cast normalization',
        'Pallor extraction and erythema quantification for non-invasive health triage',
        'Quantized CNN inference running at 14.2ms edge latency with 98.4% certainty'
      ]
    },
    {
      id: 'l4',
      number: '04',
      title: 'Enterprise Software & Cloud Platforms',
      subtitle: 'Web Applications, Databases & Monitoring Dashboards',
      color: '#34D399',
      bgLight: 'rgba(52, 211, 153, 0.1)',
      technologies: ['Next.js 16 (App Router)', 'TypeScript', 'Tailwind CSS', 'PostgreSQL / Relational DBs', 'REST & WebSockets'],
      responsibilities: [
        'Live hardware telemetry dashboards and remote device fleet management',
        'Secure multi-tenant data pipelines and automated work-order dispatching',
        'Sub-second query responses and real-time operational status visibility'
      ]
    }
  ];

  const current = layers.find((l) => l.id === selectedLayer) || layers[1];

  return (
    <div className="studio-card rounded-3xl p-6 sm:p-10 shadow-xl space-y-8 border border-[var(--border-main)]">
      {/* Header */}
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 border-b border-[var(--border-main)] pb-6">
        <div className="space-y-2">
          <div className="inline-flex items-center gap-2 px-3 py-1 bg-[var(--badge-bg)] border border-[var(--border-main)] text-[var(--accent-violet)] text-xs rounded-full font-mono font-bold">
            <Layers className="w-3.5 h-3.5" />
            <span>FULL-STACK ENGINEERING STACK</span>
          </div>
          <h2 className="text-2xl sm:text-4xl font-extrabold text-[var(--text-heading)] tracking-tight">
            The Hardware-to-Software Bridge
          </h2>
          <p className="text-xs sm:text-sm text-[var(--text-body)] max-w-2xl leading-relaxed">
            How JC Camacho integrates raw physical electronic circuitry, deterministic microcontrollers, embedded machine vision, and modern full-stack web applications.
          </p>
        </div>

        <span className="text-[11px] font-mono text-[var(--text-muted)] bg-[var(--badge-bg)] px-3 py-1.5 rounded-xl border border-[var(--border-main)]">
          CLICK A LAYER TO INSPECT ARCHITECTURE
        </span>
      </div>

      {/* Interactive Layer Visualizer */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        {/* Left Column: 4 Interactive Stack Bars */}
        <div className="lg:col-span-5 space-y-3">
          {layers.map((layer) => {
            const isSelected = layer.id === selectedLayer;
            return (
              <button
                key={layer.id}
                onClick={() => setSelectedLayer(layer.id)}
                className={`w-full text-left p-4 rounded-2xl border transition-all flex items-center justify-between group ${
                  isSelected
                    ? 'bg-[var(--bg-card)] border-[var(--border-hover)] shadow-md scale-[1.02]'
                    : 'bg-[var(--bg-surface)] hover:bg-[var(--bg-card)] border-[var(--border-main)]'
                }`}
              >
                <div className="flex items-center gap-3.5">
                  <span
                    className="font-mono text-xs font-bold px-2 py-1 rounded-lg border"
                    style={{
                      color: layer.color,
                      borderColor: `${layer.color}40`,
                      backgroundColor: `${layer.color}15`
                    }}
                  >
                    {layer.number}
                  </span>
                  <div>
                    <h3 className="text-sm font-bold text-[var(--text-heading)] group-hover:text-[var(--accent-violet)] transition-colors">
                      {layer.title}
                    </h3>
                    <p className="text-[11px] text-[var(--text-muted)]">{layer.subtitle}</p>
                  </div>
                </div>

                <ArrowRight
                  className={`w-4 h-4 transition-transform ${
                    isSelected ? 'translate-x-1 opacity-100' : 'opacity-40 group-hover:opacity-80'
                  }`}
                  style={{ color: isSelected ? layer.color : undefined }}
                />
              </button>
            );
          })}
        </div>

        {/* Right Column: Deep-Dive Inspector Panel for Selected Layer */}
        <div className="lg:col-span-7 bg-[var(--bg-card)] rounded-2xl sm:rounded-3xl p-6 sm:p-8 border border-[var(--border-main)] space-y-6">
          <div className="flex items-start justify-between border-b border-[var(--border-main)] pb-4">
            <div className="space-y-1">
              <span
                className="text-xs font-mono font-bold tracking-wider uppercase px-2.5 py-0.5 rounded-md inline-block"
                style={{
                  color: current.color,
                  backgroundColor: `${current.color}15`,
                  border: `1px solid ${current.color}30`
                }}
              >
                LAYER {current.number} SPECIFICATION
              </span>
              <h3 className="text-xl sm:text-2xl font-bold text-[var(--text-heading)]">
                {current.title}
              </h3>
              <p className="text-xs text-[var(--text-muted)] font-medium">
                {current.subtitle}
              </p>
            </div>
          </div>

          {/* Core Hardware / Tech Tooling Chips */}
          <div className="space-y-2">
            <span className="text-[11px] font-mono text-[var(--text-muted)] uppercase tracking-wider font-bold">
              CORE PROTOCOLS &amp; TOOLS:
            </span>
            <div className="flex flex-wrap gap-2">
              {current.technologies.map((tech) => (
                <span
                  key={tech}
                  className="px-3 py-1 bg-[var(--bg-surface)] border border-[var(--border-main)] text-[var(--text-heading)] font-mono text-xs rounded-xl font-medium shadow-xs"
                >
                  {tech}
                </span>
              ))}
            </div>
          </div>

          {/* Responsibilities & Architecture Value */}
          <div className="space-y-3 pt-2">
            <span className="text-[11px] font-mono text-[var(--text-muted)] uppercase tracking-wider font-bold">
              ENGINEERING RESPONSIBILITIES &amp; GUARANTEES:
            </span>
            <ul className="space-y-2.5 text-xs text-[var(--text-body)]">
              {current.responsibilities.map((resp, idx) => (
                <li key={idx} className="flex items-start gap-2.5">
                  <CheckCircle2 className="w-4 h-4 shrink-0 mt-0.5" style={{ color: current.color }} />
                  <span className="leading-relaxed font-medium">{resp}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </div>
  );
}
