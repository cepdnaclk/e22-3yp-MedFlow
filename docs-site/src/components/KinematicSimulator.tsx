import { useState, useEffect } from 'react';
import { SYRINGE_PROFILES } from '../data/projectData';
import { Activity, Gauge, Play, Pause, AlertTriangle } from 'lucide-react';

export function KinematicSimulator() {
  const [selectedId, setSelectedId] = useState('bd-50');
  const [flowRate, setFlowRate] = useState(25);
  const [isRunning, setIsRunning] = useState(true);
  const [progress, setProgress] = useState(28);

  const profile = SYRINGE_PROFILES.find((s) => s.id === selectedId) ?? SYRINGE_PROFILES[3];

  // Exact kinematic formulas from README
  const velocityMmS = (flowRate * 1000) / (3600 * profile.innerAreaMm2);
  const stepFreqHz = velocityMmS * 1600;
  const stepPeriodMs = stepFreqHz > 0 ? 1000 / stepFreqHz : 0;
  const runTimeHours = profile.volumeMl / flowRate;
  const infusedMl = (progress / 100) * profile.volumeMl;

  useEffect(() => {
    if (!isRunning) return;
    const timer = setInterval(() => {
      setProgress((prev) => (prev >= 96 ? 10 : prev + (flowRate / 200) * 0.8 + 0.15));
    }, 120);
    return () => clearInterval(timer);
  }, [isRunning, flowRate]);

  return (
    <div className="rounded-2xl border border-slate-800 bg-slate-900/90 p-5 shadow-2xl shadow-cyan-950/30 backdrop-blur">
      <div className="flex items-center justify-between border-b border-slate-800 pb-3">
        <div className="flex items-center gap-2">
          <span className="inline-flex h-2.5 w-2.5 rounded-full bg-emerald-400 animate-pulse" />
          <span className="font-mono text-xs font-medium uppercase tracking-wider text-cyan-300">
            Interactive Kinematic Model
          </span>
        </div>
        <button
          onClick={() => setIsRunning((r) => !r)}
          className="inline-flex items-center gap-1.5 rounded-lg border border-slate-700 bg-slate-800 px-2.5 py-1 text-xs font-medium text-slate-200 hover:border-cyan-500/50 hover:text-cyan-300 transition"
        >
          {isRunning ? <Pause className="h-3.5 w-3.5" /> : <Play className="h-3.5 w-3.5" />}
          {isRunning ? 'Pause' : 'Simulate'}
        </button>
      </div>

      {/* Syringe visual */}
      <div className="my-5 rounded-xl border border-slate-800/80 bg-slate-950/70 p-4">
        <div className="mb-2 flex items-center justify-between text-xs text-slate-400 font-mono">
          <span>SYRINGE: {profile.label}</span>
          <span>INFUSED: {infusedMl.toFixed(1)} / {profile.volumeMl} mL</span>
        </div>
        <div className="relative h-10 w-full overflow-hidden rounded-lg border border-slate-700 bg-slate-900">
          {/* Fluid */}
          <div
            className="h-full bg-gradient-to-r from-cyan-500/30 to-sky-400/40 transition-all duration-150"
            style={{ width: `${100 - progress}%` }}
          />
          {/* Plunger head */}
          <div
            className="absolute top-0 bottom-0 w-2 bg-cyan-400 shadow-[0_0_12px_rgba(34,211,238,0.8)] transition-all duration-150"
            style={{ left: `calc(${100 - progress}% - 4px)` }}
          />
          {/* Graduation ticks */}
          <div className="pointer-events-none absolute inset-0 flex justify-between px-3 items-end pb-1">
            {[0, 25, 50, 75, 100].map((t) => (
              <div key={t} className="h-2 w-px bg-slate-600/80" />
            ))}
          </div>
        </div>
        <div className="mt-2 flex items-center justify-between text-[11px] text-slate-500 font-mono">
          <span>HOME (0 mm)</span>
          <span>1600 steps/mm · 1/16 µstep</span>
          <span>EOT (~110 mm)</span>
        </div>
      </div>

      {/* Controls */}
      <div className="space-y-4">
        <div>
          <label className="mb-1.5 block text-xs font-medium text-slate-400">
            Syringe Profile (VL53L0X + Calliper Table)
          </label>
          <select
            value={selectedId}
            onChange={(e) => setSelectedId(e.target.value)}
            className="w-full rounded-lg border border-slate-700 bg-slate-950 px-3 py-2 text-sm text-slate-100 focus:border-cyan-500 focus:outline-none"
          >
            {SYRINGE_PROFILES.map((s) => (
              <option key={s.id} value={s.id}>
                {s.label} — Ø {s.innerDiameterMm} mm (A = {s.innerAreaMm2} mm²)
              </option>
            ))}
          </select>
        </div>

        <div>
          <div className="mb-1.5 flex items-center justify-between text-xs">
            <span className="font-medium text-slate-400">Target Flow Rate (Q)</span>
            <span className="font-mono font-semibold text-cyan-300">{flowRate} mL/hr</span>
          </div>
          <input
            type="range"
            min={5}
            max={200}
            step={5}
            value={flowRate}
            onChange={(e) => setFlowRate(Number(e.target.value))}
            className="w-full accent-cyan-400 cursor-pointer"
          />
          <div className="flex justify-between text-[11px] font-mono text-slate-500">
            <span>5 mL/hr</span>
            <span>100 mL/hr</span>
            <span>200 mL/hr</span>
          </div>
        </div>
      </div>

      {/* Computed Metrics */}
      <div className="mt-5 grid grid-cols-2 gap-2.5 sm:grid-cols-4">
        <div className="rounded-lg border border-slate-800 bg-slate-950/60 p-2.5">
          <div className="flex items-center gap-1 text-[11px] text-slate-400">
            <Activity className="h-3 w-3 text-cyan-400" /> Velocity
          </div>
          <div className="mt-1 font-mono text-sm font-semibold text-slate-100">
            {velocityMmS.toFixed(4)} <span className="text-[10px] text-slate-500">mm/s</span>
          </div>
        </div>
        <div className="rounded-lg border border-slate-800 bg-slate-950/60 p-2.5">
          <div className="flex items-center gap-1 text-[11px] text-slate-400">
            <Gauge className="h-3 w-3 text-sky-400" /> Step Freq
          </div>
          <div className="mt-1 font-mono text-sm font-semibold text-slate-100">
            {stepFreqHz.toFixed(1)} <span className="text-[10px] text-slate-500">Hz</span>
          </div>
        </div>
        <div className="rounded-lg border border-slate-800 bg-slate-950/60 p-2.5">
          <div className="text-[11px] text-slate-400">Step Period</div>
          <div className="mt-1 font-mono text-sm font-semibold text-slate-100">
            {stepPeriodMs.toFixed(1)} <span className="text-[10px] text-slate-500">ms</span>
          </div>
        </div>
        <div className="rounded-lg border border-slate-800 bg-slate-950/60 p-2.5">
          <div className="text-[11px] text-slate-400">Full Run</div>
          <div className="mt-1 font-mono text-sm font-semibold text-slate-100">
            {runTimeHours.toFixed(2)} <span className="text-[10px] text-slate-500">hrs</span>
          </div>
        </div>
      </div>

      <div className="mt-3 flex items-center gap-2 rounded-lg border border-amber-500/20 bg-amber-500/5 px-3 py-2 text-[11px] text-amber-200/90">
        <AlertTriangle className="h-3.5 w-3.5 shrink-0 text-amber-400" />
        <span>Educational water-only simulation — not for clinical use.</span>
      </div>
    </div>
  );
}
