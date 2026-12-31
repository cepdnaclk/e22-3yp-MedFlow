import { useEffect, useRef } from 'react';

export function AmbientBackground() {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const glowRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced) return;

    let mouseX = -9999;
    let mouseY = -9999;

    const handleMove = (e: MouseEvent) => {
      mouseX = e.clientX;
      mouseY = e.clientY;
      if (glowRef.current) {
        glowRef.current.style.transform = `translate3d(${e.clientX - 220}px, ${e.clientY - 220}px, 0)`;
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
      { x: 0.15, y: 0.2, r: 400, col: '6,182,212', a: 0.075, speed: 0.00035, phase: 0 },
      { x: 0.85, y: 0.15, r: 360, col: '56,189,248', a: 0.06, speed: 0.00028, phase: 2.1 },
      { x: 0.5, y: 0.75, r: 440, col: '16,185,129', a: 0.05, speed: 0.00022, phase: 4.2 },
    ];

    const particleCount = Math.min(48, Math.max(20, Math.floor(w / 32)));
    const particles = Array.from({ length: particleCount }, () => ({
      x: Math.random() * w,
      y: Math.random() * h,
      vx: (Math.random() - 0.5) * 0.35,
      vy: (Math.random() - 0.5) * 0.35,
      r: Math.random() * 1.6 + 0.8,
    }));

    let t = 0;
    const render = () => {
      t += 1;
      ctx.clearRect(0, 0, w, h);

      // Ambient gradient orbs
      for (const o of orbs) {
        const cx = o.x * w + Math.sin(t * o.speed + o.phase) * 95;
        const cy = o.y * h + Math.cos(t * o.speed * 0.9 + o.phase) * 65;
        const grad = ctx.createRadialGradient(cx, cy, 0, cx, cy, o.r);
        grad.addColorStop(0, `rgba(${o.col},${o.a})`);
        grad.addColorStop(1, `rgba(${o.col},0)`);
        ctx.fillStyle = grad;
        ctx.beginPath();
        ctx.arc(cx, cy, o.r, 0, Math.PI * 2);
        ctx.fill();
      }

      // Drifting telemetry particles + constellation links
      for (let i = 0; i < particles.length; i++) {
        const p = particles[i];
        p.x += p.vx;
        p.y += p.vy;
        if (p.x < 0 || p.x > w) p.vx *= -1;
        if (p.y < 0 || p.y > h) p.vy *= -1;

        ctx.fillStyle = 'rgba(34, 211, 238, 0.32)';
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
        ctx.fill();

        for (let j = i + 1; j < particles.length; j++) {
          const q = particles[j];
          const dx = p.x - q.x;
          const dy = p.y - q.y;
          const dist = Math.hypot(dx, dy);
          if (dist < 130) {
            ctx.strokeStyle = `rgba(34, 211, 238, ${(1 - dist / 130) * 0.12})`;
            ctx.lineWidth = 0.7;
            ctx.beginPath();
            ctx.moveTo(p.x, p.y);
            ctx.lineTo(q.x, q.y);
            ctx.stroke();
          }
        }

        // Subtle cursor attraction line
        const mdx = p.x - mouseX;
        const mdy = p.y - mouseY;
        const mdist = Math.hypot(mdx, mdy);
        if (mdist < 160) {
          ctx.strokeStyle = `rgba(56, 189, 248, ${(1 - mdist / 160) * 0.22})`;
          ctx.lineWidth = 0.9;
          ctx.beginPath();
          ctx.moveTo(p.x, p.y);
          ctx.lineTo(mouseX, mouseY);
          ctx.stroke();
        }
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
        className="pointer-events-none fixed inset-0 z-0 opacity-95"
        aria-hidden="true"
      />
      <div
        ref={glowRef}
        aria-hidden="true"
        className="pointer-events-none fixed top-0 left-0 z-0 h-[440px] w-[440px] rounded-full bg-cyan-500/[0.055] blur-3xl transition-transform duration-300 ease-out hidden md:block"
      />
    </>
  );
}
