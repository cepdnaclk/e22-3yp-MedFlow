import { useEffect, useRef } from 'react';

export function AmbientBackground() {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const glowRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced) return;

    const handleMove = (e: MouseEvent) => {
      if (glowRef.current) {
        glowRef.current.style.transform = `translate3d(${e.clientX - 200}px, ${e.clientY - 200}px, 0)`;
      }
    };
    window.addEventListener('mousemove', handleMove, { passive: true });

    const canvas = canvasRef.current;
    if (!canvas) return () => window.removeEventListener('mousemove', handleMove);
    const ctx = canvas.getContext('2d');
    if (!ctx) return () => window.removeEventListener('mousemove', handleMove);

    let rafId = 0;
    let w = (canvas.width = window.innerWidth);
    let h = (canvas.height = window.innerHeight);

    const resize = () => {
      w = canvas.width = window.innerWidth;
      h = canvas.height = window.innerHeight;
    };
    window.addEventListener('resize', resize);

    const orbs = [
      { x: 0.15, y: 0.2, r: 380, col: '6,182,212', a: 0.07, speed: 0.00035, phase: 0 },
      { x: 0.85, y: 0.15, r: 340, col: '56,189,248', a: 0.055, speed: 0.00028, phase: 2.1 },
      { x: 0.5, y: 0.75, r: 420, col: '16,185,129', a: 0.045, speed: 0.00022, phase: 4.2 },
    ];

    let t = 0;
    const render = () => {
      t += 1;
      ctx.clearRect(0, 0, w, h);
      for (const o of orbs) {
        const cx = o.x * w + Math.sin(t * o.speed + o.phase) * 90;
        const cy = o.y * h + Math.cos(t * o.speed * 0.9 + o.phase) * 60;
        const grad = ctx.createRadialGradient(cx, cy, 0, cx, cy, o.r);
        grad.addColorStop(0, `rgba(${o.col},${o.a})`);
        grad.addColorStop(1, `rgba(${o.col},0)`);
        ctx.fillStyle = grad;
        ctx.beginPath();
        ctx.arc(cx, cy, o.r, 0, Math.PI * 2);
        ctx.fill();
      }
      rafId = requestAnimationFrame(render);
    };
    rafId = requestAnimationFrame(render);

    return () => {
      cancelAnimationFrame(rafId);
      window.removeEventListener('resize', resize);
      window.removeEventListener('mousemove', handleMove);
    };
  }, []);

  return (
    <>
      <canvas
        ref={canvasRef}
        className="pointer-events-none fixed inset-0 z-0 opacity-90"
        aria-hidden="true"
      />
      <div
        ref={glowRef}
        aria-hidden="true"
        className="pointer-events-none fixed top-0 left-0 z-0 h-[400px] w-[400px] rounded-full bg-cyan-500/[0.045] blur-3xl transition-transform duration-300 ease-out hidden md:block"
      />
    </>
  );
}
