'use client';

import React, { useState } from 'react';
import { Cpu, Zap, Activity, CheckCircle2, ChevronRight } from 'lucide-react';

interface PinMapping {
  pinNumber: number;
  gpioName: string;
  hardwareDevice: string;
  project: string;
  protocol: string;
  voltage: string;
  description: string;
}

export default function HardwarePinoutExplorer() {
  const [selectedPin, setSelectedPin] = useState<number>(3);

  const pinMappings: PinMapping[] = [
    {
      pinNumber: 3,
      gpioName: 'GPIO 2 (I2C1_SDA)',
      hardwareDevice: 'TF-Luna LiDAR & BH1750 Lux',
      project: 'Autonomous ToF Proximity Node',
      protocol: 'I2C Bus (100 kHz)',
      voltage: '3.3V Logic Level',
      description: 'Synchronous serial bus acquiring ToF proximity distances (up to 8m) and ambient lux measurements for adaptive lighting adjustments.'
    },
    {
      pinNumber: 8,
      gpioName: 'GPIO 14 (UART0_TXD)',
      hardwareDevice: 'High-Speed Serial Debug Port',
      project: 'Embedded Linux / RPi Debug',
      protocol: 'UART Serial (115200 Baud)',
      voltage: '3.3V TTL',
      description: 'Transmits real-time kernel logging, servo telemetry, and machine status packets to the local diagnostic console without network overhead.'
    },
    {
      pinNumber: 16,
      gpioName: 'GPIO 23 (Input / INT)',
      hardwareDevice: 'MQ-2 Electrochemical Sensor',
      project: 'Gas Leak Auto-Shutoff',
      protocol: 'Digital Edge Interrupt',
      voltage: '3.3V Protected Line',
      description: 'Triggers a sub-millisecond hardware ISR when gas concentration exceeds the calibrated potentiometer threshold, bypassing polling delays.'
    },
    {
      pinNumber: 18,
      gpioName: 'GPIO 24 (Output)',
      hardwareDevice: '12V DC Solenoid Flyback Relay',
      project: 'Gas Leak Auto-Shutoff',
      protocol: 'Active-Low GPIO Drive',
      voltage: 'Optocoupled Isolation (12V Rail)',
      description: 'Drives the optocoupled relay coil with inductive flyback diode protection to mechanically cut off the pressurized gas line in < 164ms.'
    },
  ];

  const current = pinMappings.find((p) => p.pinNumber === selectedPin) || pinMappings[0];

  return (
    <div className="studio-card rounded-3xl p-6 sm:p-10 shadow-xl space-y-8 border border-[var(--border-main)]">
      {/* Header */}
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 border-b border-[var(--border-main)] pb-6">
        <div className="space-y-2">
          <div className="inline-flex items-center gap-2 px-3 py-1 bg-[var(--badge-bg)] border border-[var(--border-main)] text-[var(--accent-cyan)] text-xs rounded-full font-mono font-bold">
            <Cpu className="w-3.5 h-3.5" />
            <span>HARDWARE BUS INTERFACING</span>
          </div>
          <h2 className="text-2xl sm:text-4xl font-extrabold text-[var(--text-heading)] tracking-tight">
            Embedded GPIO &amp; Sensor Pinout Explorer
          </h2>
          <p className="text-xs sm:text-sm text-[var(--text-body)] max-w-2xl leading-relaxed">
            Direct inspection of physical pin assignments, electrical protocols, and real-time firmware drivers implemented across JC Camacho's hardware builds.
          </p>
        </div>

        <span className="text-[11px] font-mono text-[var(--text-muted)] bg-[var(--badge-bg)] px-3 py-1.5 rounded-xl border border-[var(--border-main)]">
          CLICK A PIN TO INSPECT HARDWARE DRIVER
        </span>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        {/* Left Column: Interactive Pin Buttons */}
        <div className="lg:col-span-5 space-y-2.5">
          {pinMappings.map((item) => {
            const isSelected = item.pinNumber === selectedPin;
            return (
              <button
                key={item.pinNumber}
                onClick={() => setSelectedPin(item.pinNumber)}
                className={`w-full text-left p-3.5 rounded-2xl border transition-all flex items-center justify-between font-mono text-xs ${
                  isSelected
                    ? 'bg-[var(--bg-card)] border-[var(--accent-cyan)] shadow-md text-[var(--text-heading)]'
                    : 'bg-[var(--bg-surface)] hover:bg-[var(--bg-card)] border-[var(--border-main)] text-[var(--text-body)]'
                }`}
              >
                <div className="flex items-center gap-3">
                  <span className={`px-2 py-0.5 rounded-lg font-bold text-[11px] ${
                    isSelected ? 'bg-[var(--accent-cyan)] text-slate-950' : 'bg-[var(--badge-bg)] text-[var(--accent-cyan)]'
                  }`}>
                    PIN {item.pinNumber}
                  </span>
                  <div>
                    <span className="font-bold block text-[var(--text-heading)]">{item.gpioName}</span>
                    <span className="text-[10px] text-[var(--text-muted)]">{item.hardwareDevice}</span>
                  </div>
                </div>

                <ChevronRight className={`w-4 h-4 transition-transform ${isSelected ? 'translate-x-1 text-[var(--accent-cyan)]' : 'opacity-40'}`} />
              </button>
            );
          })}
        </div>

        {/* Right Column: Hardware Specification Inspector */}
        <div className="lg:col-span-7 bg-[var(--bg-card)] rounded-2xl sm:rounded-3xl p-6 sm:p-8 border border-[var(--border-main)] space-y-6">
          <div className="flex items-start justify-between border-b border-[var(--border-main)] pb-4">
            <div className="space-y-1">
              <span className="text-xs font-mono font-bold text-[var(--accent-cyan)] bg-[var(--accent-cyan)]/10 px-2.5 py-0.5 rounded-md inline-block">
                PHYSICAL PIN {current.pinNumber} // {current.gpioName}
              </span>
              <h3 className="text-xl font-bold text-[var(--text-heading)]">
                {current.hardwareDevice}
              </h3>
              <p className="text-xs text-[var(--accent-rose)] font-semibold">
                Associated Project: {current.project}
              </p>
            </div>
          </div>

          <div className="grid grid-cols-2 gap-4 text-xs font-mono">
            <div className="p-3 bg-[var(--bg-surface)] rounded-xl border border-[var(--border-main)]">
              <span className="text-[10px] text-[var(--text-muted)] block">ELECTRICAL PROTOCOL:</span>
              <span className="text-[var(--accent-cyan)] font-bold">{current.protocol}</span>
            </div>
            <div className="p-3 bg-[var(--bg-surface)] rounded-xl border border-[var(--border-main)]">
              <span className="text-[10px] text-[var(--text-muted)] block">VOLTAGE / LOGIC LEVEL:</span>
              <span className="text-emerald-500 font-bold">{current.voltage}</span>
            </div>
          </div>

          <div className="space-y-2 text-xs">
            <span className="text-[11px] font-mono text-[var(--text-muted)] uppercase tracking-wider font-bold">
              FIRMWARE DRIVER ARCHITECTURE:
            </span>
            <p className="text-[var(--text-body)] leading-relaxed">
              {current.description}
            </p>
          </div>

          <div className="pt-2 flex items-center gap-2 text-emerald-500 text-xs font-mono font-bold">
            <CheckCircle2 className="w-4 h-4" />
            <span>Oscilloscope &amp; Logic Analyzer Verified</span>
          </div>
        </div>
      </div>
    </div>
  );
}
