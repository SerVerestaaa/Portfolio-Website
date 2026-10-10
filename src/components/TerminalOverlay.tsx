'use client';

import React, { useState, useRef, useEffect } from 'react';
import { X, Terminal as TerminalIcon, CornerDownLeft, Trash2 } from 'lucide-react';
import { personalInfo, experienceData, educationData, awardData } from '@/data/personalData';
import { projectsData } from '@/data/projectsData';

interface TerminalOverlayProps {
  isOpen: boolean;
  onClose: () => void;
}

interface CommandLog {
  command: string;
  output: React.ReactNode;
}

export default function TerminalOverlay({ isOpen, onClose }: TerminalOverlayProps) {
  const [inputVal, setInputVal] = useState('');
  const [history, setHistory] = useState<CommandLog[]>([
    {
      command: 'sys.init',
      output: (
        <div className="text-xs space-y-1 text-[#94A3B8]">
          <p className="text-[var(--accent-violet)] font-bold font-mono">JC CAMACHO // ENGINEERING CLI CONSOLE</p>
          <p>Type <span className="text-[var(--accent-rose)] font-bold">help</span> to list available commands.</p>
        </div>
      )
    }
  ]);

  const bottomRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    if (isOpen) {
      setTimeout(() => inputRef.current?.focus(), 100);
    }
  }, [isOpen]);

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [history]);

  if (!isOpen) return null;

  const handleCommand = (e: React.FormEvent) => {
    e.preventDefault();
    const cmd = inputVal.trim().toLowerCase();
    if (!cmd) return;

    let outputNode: React.ReactNode = null;

    switch (cmd) {
      case 'help':
        outputNode = (
          <div className="text-xs space-y-1.5 text-[#F8FAFC]">
            <p className="text-[var(--accent-violet)] font-bold font-mono">Available Commands:</p>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-1.5 pl-2 font-mono">
              <div><span className="text-[var(--accent-rose)]">about</span> : Engineer introduction</div>
              <div><span className="text-[var(--accent-rose)]">projects</span> : List engineering case studies</div>
              <div><span className="text-[var(--accent-rose)]">skills</span> : Display technical skill domains</div>
              <div><span className="text-[var(--accent-rose)]">experience</span> : Work &amp; internship timeline</div>
              <div><span className="text-[var(--accent-rose)]">education</span> : Academic background &amp; research award</div>
              <div><span className="text-[var(--accent-rose)]">contact</span> : Professional contact info</div>
              <div><span className="text-[var(--accent-rose)]">resume</span> : Online resume link</div>
              <div><span className="text-[var(--accent-rose)]">clear</span> : Clear terminal screen</div>
              <div><span className="text-[var(--accent-rose)]">exit</span> : Close CLI overlay</div>
            </div>
          </div>
        );
        break;

      case 'about':
        outputNode = (
          <div className="text-xs space-y-1.5 text-[#F8FAFC]">
            <p className="text-[var(--accent-violet)] font-bold">{personalInfo.name} — {personalInfo.title}</p>
            <p className="text-[#94A3B8]">{personalInfo.degree}</p>
            <p className="pt-1">{personalInfo.shortBio}</p>
            <p className="text-[var(--accent-rose)] pt-1">Headline: "{personalInfo.headline}"</p>
          </div>
        );
        break;

      case 'projects':
        outputNode = (
          <div className="text-xs space-y-2 text-[#F8FAFC]">
            <p className="text-[var(--accent-violet)] font-bold font-mono">Engineering Case Studies ({projectsData.length}):</p>
            <ul className="space-y-1.5 pl-2 font-mono">
              {projectsData.map((p) => (
                <li key={p.id}>
                  <span className="text-[var(--accent-rose)] font-bold">[{p.status}]</span>{' '}
                  <span className="text-[#F8FAFC] font-semibold">{p.title}</span> —{' '}
                  <span className="text-[#94A3B8]">{p.subtitle}</span>
                </li>
              ))}
            </ul>
          </div>
        );
        break;

      case 'skills':
        outputNode = (
          <div className="text-xs space-y-1.5 text-[#F8FAFC]">
            <p className="text-[var(--accent-violet)] font-bold font-mono">Technical Expertise Domains:</p>
            <p>• <span className="text-[var(--accent-rose)]">Embedded &amp; Robotics:</span> 4WD NavguinoRover, Raspberry Pi 4, Arduino UNO, Sensor Interfacing (LiDAR, HC-SR04, MQ-2, HX711), PWM Motor &amp; Servo Drivers</p>
            <p>• <span className="text-[var(--accent-rose)]">AI &amp; Vision:</span> OpenCV, TensorFlow Lite, CNN Architectures, CIE-LAB ROI Segmentation</p>
            <p>• <span className="text-[var(--accent-rose)]">Software &amp; Web:</span> Next.js 16, TypeScript, Python, C/C++, Relational Databases, REST APIs</p>
          </div>
        );
        break;

      case 'experience':
        outputNode = (
          <div className="text-xs space-y-2 text-[#F8FAFC]">
            <p className="text-[var(--accent-violet)] font-bold font-mono">Professional Experience:</p>
            {experienceData.map((exp) => (
              <div key={exp.id} className="pl-2 border-l border-white/10 py-0.5">
                <p className="font-bold text-[#F8FAFC]">{exp.role} @ {exp.organization}</p>
                <p className="text-[#94A3B8] text-[11px]">{exp.timeframe} | {exp.location}</p>
                <p className="text-[#94A3B8]">{exp.summary}</p>
              </div>
            ))}
          </div>
        );
        break;

      case 'education':
        outputNode = (
          <div className="text-xs space-y-2 text-[#F8FAFC]">
            <p className="text-[var(--accent-violet)] font-bold font-mono">Education &amp; Honors:</p>
            <p>• <span className="text-[#F8FAFC]">{educationData[0].degree}</span> ({educationData[0].institution})</p>
            <p className="text-[var(--accent-rose)] font-bold pl-2 font-mono">★ Award: {awardData[0].title} ({awardData[0].event})</p>
          </div>
        );
        break;

      case 'contact':
        outputNode = (
          <div className="text-xs space-y-1 text-[#F8FAFC]">
            <p className="text-[var(--accent-violet)] font-bold font-mono">Contact Coordinates:</p>
            <p>Email: <span className="text-[var(--accent-rose)]">{personalInfo.email}</span></p>
            <p>GitHub: <span className="text-[var(--accent-rose)]">{personalInfo.github}</span></p>
            <p>LinkedIn: <span className="text-[var(--accent-rose)]">{personalInfo.linkedin}</span></p>
          </div>
        );
        break;

      case 'resume':
        outputNode = (
          <div className="text-xs space-y-1 text-[#F8FAFC]">
            <p className="text-[var(--accent-violet)] font-bold font-mono">Resume Document:</p>
            <p>Online Resume Route: <span className="text-[var(--accent-rose)]">/resume</span></p>
            <p className="text-[#94A3B8]">Downloadable File: {personalInfo.resumeFileName}</p>
          </div>
        );
        break;

      case 'clear':
        setHistory([]);
        setInputVal('');
        return;

      case 'exit':
        onClose();
        setInputVal('');
        return;

      default:
        outputNode = (
          <div className="text-xs text-[var(--accent-rose)]">
            Command not recognized: '<span className="font-mono">{cmd}</span>'. Type <span className="text-[var(--accent-violet)] font-bold">help</span> for valid commands.
          </div>
        );
        break;
    }

    setHistory((prev) => [...prev, { command: inputVal, output: outputNode }]);
    setInputVal('');
  };

  return (
    <div className="fixed inset-0 z-50 bg-black/70 backdrop-blur-md flex items-center justify-center p-4">
      <div className="w-full max-w-3xl bg-[#0F121C] border border-white/10 rounded-2xl shadow-2xl flex flex-col max-h-[85vh] overflow-hidden">
        <div className="bg-[#161B2B] border-b border-white/10 px-4 py-3 flex items-center justify-between">
          <div className="flex items-center gap-2 font-mono text-xs text-[var(--accent-violet)] font-bold">
            <TerminalIcon className="w-4 h-4 text-[var(--accent-rose)]" />
            <span>JC_CAMACHO_ENGINEERING_CLI</span>
          </div>
          <div className="flex items-center gap-3">
            <button
              onClick={() => setHistory([])}
              className="text-[#94A3B8] hover:text-[#F8FAFC] text-xs font-mono flex items-center gap-1"
              title="Clear Terminal"
            >
              <Trash2 className="w-3.5 h-3.5" />
              <span className="hidden sm:inline">Clear</span>
            </button>
            <button
              onClick={onClose}
              className="p-1 text-[#94A3B8] hover:text-[#F8FAFC] rounded focus:outline-none"
              aria-label="Close Terminal"
            >
              <X className="w-4.5 h-4.5" />
            </button>
          </div>
        </div>

        <div className="p-4 overflow-y-auto space-y-4 font-mono text-xs flex-1 bg-[#090B12]">
          {history.map((item, index) => (
            <div key={index} className="space-y-1.5">
              <div className="flex items-center gap-2 text-[var(--accent-violet)]">
                <span className="text-[var(--accent-rose)]">&gt;</span>
                <span className="font-bold">{item.command}</span>
              </div>
              <div className="pl-4 border-l border-white/10">{item.output}</div>
            </div>
          ))}
          <div ref={bottomRef} />
        </div>

        <form onSubmit={handleCommand} className="bg-[#161B2B] border-t border-white/10 p-3 flex items-center gap-2">
          <span className="text-[var(--accent-rose)] font-mono font-bold text-xs">&gt;</span>
          <input
            ref={inputRef}
            type="text"
            value={inputVal}
            onChange={(e) => setInputVal(e.target.value)}
            placeholder="Type 'help', 'projects', 'about', or 'exit'..."
            className="flex-1 bg-transparent text-[#F8FAFC] font-mono text-xs focus:outline-none placeholder-[#94A3B8]/50"
            autoCapitalize="none"
            autoComplete="off"
            spellCheck="false"
          />
          <button
            type="submit"
            className="px-3 py-1 bg-gradient-to-r from-violet-600 to-rose-500 text-white font-mono text-xs font-bold rounded-lg flex items-center gap-1 hover:opacity-90 transition-opacity"
          >
            <CornerDownLeft className="w-3 h-3" />
            Exec
          </button>
        </form>
      </div>
    </div>
  );
}
