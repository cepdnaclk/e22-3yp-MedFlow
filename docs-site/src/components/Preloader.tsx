import { useEffect, useState } from 'react';
import { Syringe } from 'lucide-react';

export function Preloader() {
  const [hidden, setHidden] = useState(false);
  const [removed, setRemoved] = useState(false);

  useEffect(() => {
    const t1 = setTimeout(() => setHidden(true), 600);
    const t2 = setTimeout(() => setRemoved(true), 1200);
    return () => {
      clearTimeout(t1);
      clearTimeout(t2);
    };
  }, []);

  if (removed) return null;

  return (
    <div
      className={`fixed inset-0 z-[100] flex flex-col items-center justify-center bg-slate-950 transition-all duration-700 ${
        hidden ? 'opacity-0 pointer-events-none' : 'opacity-100'
      }`}
    >
      <div className="relative flex h-36 w-36 items-center justify-center">
        <div className="absolute inset-0 rounded-full border border-cyan-500/40 animate-spin-slow" />
        <div className="absolute -inset-3 rounded-full border border-dashed border-sky-400/25 animate-spin-reverse" />
        <div className="flex h-16 w-16 items-center justify-center rounded-2xl bg-gradient-to-br from-cyan-500 to-sky-600 text-slate-950 shadow-[0_0_35px_rgba(34,211,238,0.45)] animate-pulse">
          <Syringe className="h-8 w-8" />
        </div>
      </div>
      <div className="mt-6 flex items-center gap-2 font-mono text-xs uppercase tracking-[0.25em] text-cyan-300">
        <span>MedFlow</span>
        <span className="text-slate-600">·</span>
        <span className="text-slate-400">Initializing</span>
      </div>
    </div>
  );
}
