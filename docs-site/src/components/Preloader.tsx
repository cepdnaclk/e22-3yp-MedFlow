import { useEffect, useState } from 'react';
import { MedFlowLogo } from './MedFlowLogo';

const BOOT_STEPS = [
  'CALIBRATING VL53L0X & HX711...',
  'SYNCING DUAL-CORE ESP32-S3...',
  'MEDFLOW TELEMETRY READY',
];

export function Preloader() {
  const [progress, setProgress] = useState(0);
  const [stepIdx, setStepIdx] = useState(0);
  const [hidden, setHidden] = useState(false);
  const [removed, setRemoved] = useState(false);

  useEffect(() => {
    const start = performance.now();
    const duration = 2800;
    let raf = 0;

    const tick = (now: number) => {
      const p = Math.min(1, (now - start) / duration);
      const eased = 1 - Math.pow(1 - p, 2.2);
      const pct = Math.round(eased * 100);
      setProgress(pct);
      if (pct < 38) setStepIdx(0);
      else if (pct < 82) setStepIdx(1);
      else setStepIdx(2);

      if (p < 1) {
        raf = requestAnimationFrame(tick);
      }
    };
    raf = requestAnimationFrame(tick);

    const t1 = setTimeout(() => setHidden(true), 3050);
    const t2 = setTimeout(() => setRemoved(true), 3850);

    return () => {
      cancelAnimationFrame(raf);
      clearTimeout(t1);
      clearTimeout(t2);
    };
  }, []);

  if (removed) return null;

  return (
    <div
      className={`fixed inset-0 z-[100] flex flex-col items-center justify-center bg-slate-950 bg-grid-pattern overflow-hidden transition-all duration-700 ease-out ${
        hidden ? 'opacity-0 scale-105 pointer-events-none' : 'opacity-100 scale-100'
      }`}
    >
      {/* Breathing radial glow */}
      <div className="pointer-events-none absolute h-[420px] w-[420px] rounded-full bg-cyan-500/15 blur-3xl animate-pulse" />
      <div className="pointer-events-none absolute h-[260px] w-[260px] rounded-full bg-emerald-500/10 blur-2xl" />

      {/* Triple Orbital Rings + Sonar Ripple + MedFlow Emblem */}
      <div className="relative flex h-44 w-44 items-center justify-center">
        {/* Expanding sonar pulse */}
        <div className="absolute inset-4 rounded-full border border-cyan-400/40 animate-sonar" />
        <div
          className="absolute inset-4 rounded-full border border-emerald-400/30 animate-sonar"
          style={{ animationDelay: '0.6s' }}
        />

        {/* Outer dashed ring */}
        <div className="absolute inset-0 rounded-full border border-dashed border-sky-400/30 animate-spin-reverse" />

        {/* Middle orbital arc + glowing satellite dot */}
        <div className="absolute inset-3 rounded-full border-2 border-transparent border-t-cyan-400 border-r-emerald-400/60 animate-spin-slow">
          <span className="absolute -top-1 left-1/2 h-2.5 w-2.5 -translate-x-1/2 rounded-full bg-cyan-300 shadow-[0_0_12px_rgba(34,211,238,1)]" />
        </div>

        {/* Inner halo ring */}
        <div className="absolute inset-7 rounded-full border border-cyan-500/25 bg-slate-950/60 backdrop-blur-sm" />

        {/* Center MedFlow Logo */}
        <MedFlowLogo className="relative z-10 h-20 w-20 rounded-2xl shadow-[0_0_45px_rgba(34,211,238,0.5)] animate-float" />
      </div>

      {/* Live Drawing ECG / Flow Pulse Wave */}
      <svg viewBox="0 0 260 36" fill="none" className="mt-5 h-9 w-64">
        <defs>
          <linearGradient id="preEcg" x1="0" y1="0" x2="260" y2="0" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="#06b6d4" stopOpacity="0.2" />
            <stop offset="50%" stopColor="#22d3ee" />
            <stop offset="100%" stopColor="#10b981" />
          </linearGradient>
        </defs>
        <path
          d="M4 20 H68 L80 20 L88 6 L98 32 L108 14 L116 20 H156 L166 20 L174 8 L184 30 L194 15 L202 20 H256"
          stroke="url(#preEcg)"
          strokeWidth="2.4"
          strokeLinecap="round"
          strokeLinejoin="round"
          className="animate-ecg-draw drop-shadow-[0_0_8px_rgba(34,211,238,0.75)]"
        />
      </svg>

      {/* Brand Title & Dynamic Boot Sequence */}
      <div className="mt-3 flex flex-col items-center">
        <div className="text-xl font-extrabold tracking-tight text-white">
          Med<span className="text-cyan-400">Flow</span>
        </div>
        <div className="mt-1.5 font-mono text-[11px] tracking-[0.22em] text-cyan-300/90">
          {BOOT_STEPS[stepIdx]}
        </div>

        {/* Sleek Progress Bar */}
        <div className="mt-4 flex w-56 items-center gap-3">
          <div className="h-1.5 flex-1 overflow-hidden rounded-full bg-slate-800/90">
            <div
              className="h-full rounded-full bg-gradient-to-r from-cyan-400 via-sky-400 to-emerald-400 shadow-[0_0_12px_rgba(34,211,238,0.8)] transition-[width] duration-75"
              style={{ width: `${progress}%` }}
            />
          </div>
          <span className="w-9 text-right font-mono text-[11px] font-semibold text-cyan-300">
            {progress}%
          </span>
        </div>
      </div>
    </div>
  );
}
