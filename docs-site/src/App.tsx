import { useEffect, useState } from 'react';
import {
  Activity,
  AlertTriangle,
  ArrowRight,
  ArrowUp,
  Calendar,
  CheckCircle2,
  Cpu,
  Database,
  ExternalLink,
  GitBranch,
  Layers,
  Mail,
  Menu,
  PlayCircle,
  Radio,
  ShieldCheck,
  Syringe,
  Wrench,
  X,
} from 'lucide-react';
import { AmbientBackground } from './components/AmbientBackground';
import { CountUp } from './components/CountUp';
import { KinematicSimulator } from './components/KinematicSimulator';
import { Preloader } from './components/Preloader';
import { Reveal } from './components/Reveal';
import {
  BUDGET_ITEMS,
  DATA_CONTROL_PIPELINES,
  DEMO_PLAN,
  DESIGN_RATIONALE,
  ESTIMATED_TOTAL_LKR,
  FAULT_MATRIX,
  INFRASTRUCTURE_ROWS,
  PINOUT_ROWS,
  PROBLEM_SOLUTION,
  SUPERVISOR,
  TEAM_MEMBERS,
  TIMELINE_PHASES,
} from './data/projectData';

type DesignTab = 'pinout' | 'infrastructure' | 'firmware' | 'platform';

const REPO_URL = 'https://github.com/cepdnaclk/e22-3yp-MedFlow';

const NAV_LINKS = [
  { id: 'motivation', label: 'Motivation' },
  { id: 'architecture', label: 'Architecture' },
  { id: 'designs', label: 'Design' },
  { id: 'timeline', label: 'Timeline' },
  { id: 'testing', label: 'Testing' },
  { id: 'budget', label: 'Budget' },
  { id: 'team', label: 'Team' },
];

export default function App() {
  const [activeTab, setActiveTab] = useState<DesignTab>('pinout');
  const [activeSection, setActiveSection] = useState<string>('top');
  const [scrollPct, setScrollPct] = useState(0);
  const [showTop, setShowTop] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => {
      const doc = document.documentElement;
      const maxScroll = doc.scrollHeight - window.innerHeight;
      setScrollPct(maxScroll > 0 ? Math.min(100, (window.scrollY / maxScroll) * 100) : 0);
      setShowTop(window.scrollY > 400);

      let current = 'top';
      for (const link of NAV_LINKS) {
        const el = document.getElementById(link.id);
        if (el && window.scrollY >= el.offsetTop - 140) {
          current = link.id;
        }
      }
      setActiveSection(current);
    };

    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <div className="relative min-h-screen bg-slate-950 text-slate-100">
      <Preloader />
      <AmbientBackground />

      {/* Top Scroll Progress Bar */}
      <div className="fixed top-0 left-0 right-0 z-[60] h-0.5 bg-slate-900">
        <div
          className="h-full bg-gradient-to-r from-cyan-400 via-sky-400 to-emerald-400 transition-[width] duration-75"
          style={{ width: `${scrollPct}%` }}
        />
      </div>

      {/* Sticky Navbar */}
      <header className="sticky top-0 z-50 border-b border-slate-800/80 bg-slate-950/80 backdrop-blur-md">
        <div className="mx-auto flex max-w-6xl items-center justify-between px-4 py-3 sm:px-6">
          <a href="#top" className="flex items-center gap-2.5 group">
            <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-gradient-to-br from-cyan-500 to-sky-600 text-slate-950 shadow-lg shadow-cyan-500/20 transition-transform duration-300 group-hover:scale-105">
              <Syringe className="h-5 w-5" />
            </div>
            <div>
              <span className="text-base font-bold tracking-tight text-white">MedFlow</span>
              <span className="ml-2 hidden rounded-full border border-cyan-500/30 bg-cyan-500/10 px-2 py-0.5 font-mono text-[10px] text-cyan-300 sm:inline-block">
                GROUP 19 · CO3060
              </span>
            </div>
          </a>

          <nav className="hidden items-center gap-5 text-sm md:flex">
            {NAV_LINKS.map((n) => (
              <a
                key={n.id}
                href={`#${n.id}`}
                className={`relative py-1 transition-colors ${
                  activeSection === n.id
                    ? 'text-cyan-300 font-medium'
                    : 'text-slate-300 hover:text-cyan-300'
                }`}
              >
                {n.label}
                {activeSection === n.id && (
                  <span className="absolute bottom-0 left-0 right-0 h-0.5 rounded-full bg-cyan-400" />
                )}
              </a>
            ))}
          </nav>

          <div className="flex items-center gap-2">
            <a
              href={REPO_URL}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-1.5 rounded-lg border border-slate-700 bg-slate-900 px-3 py-1.5 text-xs font-medium text-slate-200 hover:border-cyan-500/50 hover:text-cyan-300 transition"
            >
              <GitBranch className="h-3.5 w-3.5" />
              GitHub
              <ExternalLink className="h-3 w-3 opacity-60" />
            </a>
            <button
              onClick={() => setMobileOpen((v) => !v)}
              aria-label="Toggle navigation menu"
              className="inline-flex items-center justify-center rounded-lg border border-slate-800 bg-slate-900 p-1.5 text-slate-300 hover:text-cyan-300 md:hidden"
            >
              {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
            </button>
          </div>
        </div>

        {/* Mobile Nav Drawer */}
        {mobileOpen && (
          <div className="border-t border-slate-800 bg-slate-950/95 px-4 py-3 md:hidden">
            <div className="grid grid-cols-2 gap-2">
              {NAV_LINKS.map((n) => (
                <a
                  key={n.id}
                  href={`#${n.id}`}
                  onClick={() => setMobileOpen(false)}
                  className={`rounded-lg px-3 py-2 text-sm transition ${
                    activeSection === n.id
                      ? 'bg-cyan-500/15 text-cyan-300 font-medium'
                      : 'text-slate-300 hover:bg-slate-900'
                  }`}
                >
                  {n.label}
                </a>
              ))}
            </div>
          </div>
        )}
      </header>

      {/* Hero Section */}
      <section id="top" className="relative z-10 overflow-hidden border-b border-slate-900 bg-grid-pattern">
        <div className="pointer-events-none absolute inset-0 bg-gradient-to-b from-cyan-500/10 via-transparent to-slate-950" />
        <div className="relative mx-auto max-w-6xl px-4 py-16 sm:px-6 lg:py-24">
          <div className="grid items-center gap-12 lg:grid-cols-12">
            <Reveal direction="left" className="lg:col-span-6 space-y-6">
              <div className="inline-flex items-center gap-2 rounded-full border border-cyan-500/30 bg-cyan-500/10 px-3.5 py-1 text-xs font-medium text-cyan-300">
                <span className="h-2 w-2 rounded-full bg-cyan-400 animate-pulse" />
                Group 19 · CO3060 Computer Systems Design Project
              </div>

              <h1 className="text-4xl font-extrabold tracking-tight text-white sm:text-5xl leading-[1.12]">
                Smart Syringe Infusion Pump with{' '}
                <span className="bg-gradient-to-r from-cyan-400 via-sky-300 to-emerald-400 bg-clip-text text-transparent">
                  Remote Monitoring
                </span>
              </h1>

              <p className="text-base leading-relaxed text-slate-300 sm:text-lg">
                <strong>MedFlow</strong> delivers low-cost, high-precision IoT-connected infusion
                control—combining dual-core ESP32-S3 deterministic actuation, automatic syringe
                detection, pressure-scaled occlusion protection, and live ward/mobile telemetry.
              </p>

              {/* Key Stats */}
              <div className="grid grid-cols-3 gap-3 pt-1">
                <div className="rounded-xl border border-slate-800 bg-slate-900/70 p-3 transition-all duration-300 hover:-translate-y-0.5 hover:border-cyan-500/40">
                  <div className="font-mono text-lg font-bold text-cyan-300">
                    <CountUp end={1600} />
                  </div>
                  <div className="text-xs text-slate-400">steps / mm resolution</div>
                </div>
                <div className="rounded-xl border border-slate-800 bg-slate-900/70 p-3 transition-all duration-300 hover:-translate-y-0.5 hover:border-cyan-500/40">
                  <div className="font-mono text-lg font-bold text-cyan-300">
                    5–<CountUp end={200} />
                  </div>
                  <div className="text-xs text-slate-400">mL/hr flow range</div>
                </div>
                <div className="rounded-xl border border-slate-800 bg-slate-900/70 p-3 transition-all duration-300 hover:-translate-y-0.5 hover:border-cyan-500/40">
                  <div className="font-mono text-lg font-bold text-cyan-300">
                    <CountUp end={22.5} decimals={1} suffix="k" />
                  </div>
                  <div className="text-xs text-slate-400">LKR est. prototype</div>
                </div>
              </div>

              <div className="flex flex-wrap items-center gap-3 pt-2">
                <a
                  href="#architecture"
                  className="animate-shimmer inline-flex items-center gap-2 rounded-xl bg-cyan-500 px-5 py-2.5 text-sm font-semibold text-slate-950 shadow-lg shadow-cyan-500/25 hover:bg-cyan-400 hover:-translate-y-0.5 transition-all"
                >
                  Explore Architecture
                </a>
                <a
                  href={REPO_URL}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-2 rounded-xl border border-slate-700 bg-slate-900 px-5 py-2.5 text-sm font-semibold text-slate-200 hover:border-cyan-500/50 hover:-translate-y-0.5 transition-all"
                >
                  View Source Code
                  <ExternalLink className="h-4 w-4" />
                </a>
              </div>
            </Reveal>

            <Reveal direction="right" delay={120} className="lg:col-span-6">
              <div className="animate-float">
                <KinematicSimulator />
              </div>
            </Reveal>
          </div>

          {/* Safety Disclaimer Banner */}
          <Reveal delay={200}>
            <div className="mt-12 flex items-start gap-3 rounded-2xl border border-rose-500/30 bg-rose-950/20 p-4 text-sm text-rose-200">
              <AlertTriangle className="mt-0.5 h-5 w-5 shrink-0 text-rose-400" />
              <div>
                <span className="font-semibold text-rose-300">Medical Safety Disclaimer:</span>{' '}
                MedFlow is an experimental student prototype tested <strong>exclusively with water</strong>.
                It is not a certified medical device and must never be connected to or used on a human or animal patient.
                Design concepts reference IEC 60601-2-24 for educational study only.
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      {/* Motivation & Background: Problem vs Solution */}
      <section id="motivation" className="relative z-10 mx-auto max-w-6xl px-4 py-16 sm:px-6">
        <Reveal>
          <div className="mb-10 max-w-2xl">
            <div className="font-mono text-xs uppercase tracking-widest text-cyan-400">01 · Motivation & Background</div>
            <h2 className="mt-2 text-3xl font-bold text-white">The Problem & Our Solution</h2>
            <p className="mt-2 text-slate-400">
              Bridging the affordability, usability, and remote-visibility gaps of conventional infusion systems.
            </p>
          </div>
        </Reveal>

        <div className="space-y-4">
          {PROBLEM_SOLUTION.map((row, idx) => (
            <Reveal key={row.problem} delay={idx * 80}>
              <div className="grid items-center gap-4 rounded-2xl border border-slate-800 bg-slate-900/50 p-5 md:grid-cols-12 transition-all duration-300 hover:border-cyan-500/35 hover:bg-slate-900/80">
                <div className="md:col-span-5 flex items-center gap-3">
                  <span className="h-2.5 w-2.5 shrink-0 rounded-full bg-rose-400" />
                  <span className="font-semibold text-rose-200">{row.problem}</span>
                </div>
                <div className="hidden md:flex md:col-span-1 justify-center text-cyan-400">
                  <ArrowRight className="h-5 w-5" />
                </div>
                <div className="md:col-span-6 flex flex-wrap gap-2">
                  {row.solutions.map((sol) => (
                    <span
                      key={sol}
                      className="inline-flex items-center gap-1.5 rounded-xl border border-cyan-500/30 bg-cyan-500/10 px-3 py-1.5 text-xs font-medium text-cyan-200"
                    >
                      <CheckCircle2 className="h-3.5 w-3.5 text-cyan-400" />
                      {sol}
                    </span>
                  ))}
                </div>
              </div>
            </Reveal>
          ))}
        </div>

        {/* 6 Engineering Highlights */}
        <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {[
            {
              icon: Activity,
              title: 'Deterministic Stepper Drive',
              desc: 'NEMA 17 + TMC2209 (1/16 µstep) driving a 2 mm-lead T8 screw at 1600 steps/mm via hardware timer ISRs.',
            },
            {
              icon: Syringe,
              title: 'VL53L0X Syringe Detection',
              desc: 'Overhead Time-of-Flight laser sensor measures syringe outer diameter in a V-cradle and suggests the inner-area profile.',
            },
            {
              icon: ShieldCheck,
              title: 'Pressure & dF/dt Occlusion',
              desc: '5 kg load cell + HX711 evaluates P = F / A and force derivative dF/dt for rapid occlusion detection across syringe sizes.',
            },
            {
              icon: Wrench,
              title: 'Independent Local Safety',
              desc: 'NC home & end-of-travel microswitch ISRs, local piezo buzzer, RGB LEDs, LittleFS audit logs, and task watchdogs.',
            },
            {
              icon: Radio,
              title: 'MQTT & TimescaleDB Stream',
              desc: 'Core 0 publishes ~1 Hz JSON telemetry to Mosquitto; FastAPI ingests into PostgreSQL 16 + TimescaleDB hypertables.',
            },
            {
              icon: Database,
              title: 'Nurse Station & Mobile UI',
              desc: 'Basic/Advanced telemetry modes, warning/critical Event Log, patient-linked Infusion Sessions, and Telegram push alerts.',
            },
          ].map((f, idx) => (
            <Reveal key={f.title} delay={idx * 60}>
              <div className="h-full rounded-2xl border border-slate-800 bg-slate-900/50 p-6 transition-all duration-300 hover:-translate-y-1 hover:border-cyan-500/40 hover:shadow-lg hover:shadow-cyan-500/10">
                <div className="mb-4 inline-flex h-10 w-10 items-center justify-center rounded-xl bg-cyan-500/10 text-cyan-400">
                  <f.icon className="h-5 w-5" />
                </div>
                <h3 className="text-base font-semibold text-white">{f.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-slate-400">{f.desc}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </section>

      {/* Solution Architecture */}
      <section id="architecture" className="relative z-10 border-y border-slate-900 bg-slate-900/30">
        <div className="mx-auto max-w-6xl px-4 py-16 sm:px-6">
          <Reveal>
            <div className="mb-10 max-w-2xl">
              <div className="font-mono text-xs uppercase tracking-widest text-cyan-400">02 · System Architecture</div>
              <h2 className="mt-2 text-3xl font-bold text-white">Multi-Tier Edge-to-Ward Architecture</h2>
              <p className="mt-2 text-slate-400">
                Scalable across multiple bedside pump nodes while keeping embedded safety and actuation deterministic.
              </p>
            </div>
          </Reveal>

          {/* 4-Tier Cards */}
          <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-4">
            {[
              {
                tier: 'TIER 1 · EDGE UNITS',
                title: 'Bedside Patient Nodes',
                border: 'border-sky-500/30',
                accent: 'text-sky-400',
                desc: 'Smart Pump Node 1, Node 2, and additional hospital beds connected over local Wi-Fi (MQTT / HTTP / WebSocket).',
              },
              {
                tier: 'TIER 2A · HARDWARE',
                title: 'Physical Subsystems',
                border: 'border-emerald-500/30',
                accent: 'text-emerald-400',
                desc: 'VL53L0X + HX711 + XPT2046 Touch inputs → Dual-core 240 MHz ESP32/ESP32-S3 → NEMA 17 + ILI9341 LCD.',
              },
              {
                tier: 'TIER 2B · FIRMWARE',
                title: 'Embedded Services',
                border: 'border-violet-500/30',
                accent: 'text-violet-400',
                desc: 'LittleFS audit logs & calibration, Pump State Machine, Predictive Occlusion (dF/dt), Auto-Syringe Profiling, Async Web Server.',
              },
              {
                tier: 'TIER 3 · MONITORING',
                title: 'User & Ward Access',
                border: 'border-amber-500/30',
                accent: 'text-amber-400',
                desc: 'Local Bedside Touch UI, Nurse Station Multicard Ward Overview (FastAPI + TimescaleDB), and Handheld Mobile Dashboard.',
              },
            ].map((t, idx) => (
              <Reveal key={t.tier} delay={idx * 70}>
                <div className={`h-full rounded-2xl border ${t.border} bg-slate-950 p-5 transition-all duration-300 hover:-translate-y-1 hover:shadow-lg hover:shadow-cyan-500/5`}>
                  <div className={`font-mono text-xs ${t.accent}`}>{t.tier}</div>
                  <h3 className="mt-1.5 text-base font-bold text-white">{t.title}</h3>
                  <p className="mt-2 text-xs leading-relaxed text-slate-400">{t.desc}</p>
                </div>
              </Reveal>
            ))}
          </div>

          {/* Data & Control Flow Pipelines */}
          <Reveal delay={120}>
            <div className="mt-10 rounded-2xl border border-slate-800 bg-slate-950 p-6">
              <div className="mb-5 flex flex-wrap items-center justify-between gap-2">
                <div>
                  <h3 className="text-lg font-bold text-white">Data & Control Flow Pipelines</h3>
                  <p className="text-xs text-slate-400">End-to-end sensing, processing, safety control loops, and telemetry</p>
                </div>
                <div className="flex items-center gap-4 text-xs font-mono">
                  <span className="text-cyan-300">──▶ Data / Metrics</span>
                  <span className="text-amber-300">╌╌▶ Control / Events</span>
                </div>
              </div>

              <div className="space-y-3">
                {DATA_CONTROL_PIPELINES.map((pipe, idx) => (
                  <div key={idx} className="grid grid-cols-1 gap-2 sm:grid-cols-4">
                    {pipe.steps.map((st) => (
                      <div
                        key={st.title}
                        className="flex items-center justify-between rounded-xl border border-slate-800 bg-slate-900/70 px-3.5 py-2.5 text-xs transition hover:border-cyan-500/40"
                      >
                        <span className="font-medium text-slate-200">{st.title}</span>
                        {st.link && (
                          <span className="ml-2 shrink-0 rounded bg-slate-800 px-1.5 py-0.5 font-mono text-[10px] text-cyan-300">
                            {st.link} →
                          </span>
                        )}
                      </div>
                    ))}
                  </div>
                ))}
              </div>
            </div>
          </Reveal>

          {/* Key Design Choices & Rationale */}
          <div className="mt-10 grid gap-5 md:grid-cols-3">
            {DESIGN_RATIONALE.map((d, idx) => (
              <Reveal key={d.pillar} delay={idx * 80}>
                <div className="h-full rounded-2xl border border-slate-800 bg-slate-950 p-6 transition-all duration-300 hover:-translate-y-1 hover:border-cyan-500/35">
                  <div className="font-mono text-xs uppercase tracking-wider text-cyan-400">{d.pillar}</div>
                  <ul className="mt-4 space-y-2.5 text-sm text-slate-300">
                    {d.points.map((pt) => (
                      <li key={pt} className="flex items-start gap-2">
                        <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-cyan-400" />
                        <span>{pt}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* Hardware & Software Designs */}
      <section id="designs" className="relative z-10 mx-auto max-w-6xl px-4 py-16 sm:px-6">
        <Reveal>
          <div className="mb-8 flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <div className="font-mono text-xs uppercase tracking-widest text-cyan-400">03 · Hardware & Software</div>
              <h2 className="mt-2 text-3xl font-bold text-white">Technical Design Details</h2>
            </div>

            <div className="inline-flex flex-wrap rounded-xl border border-slate-800 bg-slate-900 p-1">
              {(
                [
                  ['pinout', 'ESP32-S3 Pinout'],
                  ['infrastructure', 'Power & Infra'],
                  ['firmware', 'State Machine'],
                  ['platform', 'Software Stack'],
                ] as const
              ).map(([key, label]) => (
                <button
                  key={key}
                  onClick={() => setActiveTab(key)}
                  className={`rounded-lg px-3.5 py-1.5 text-xs font-medium transition-all ${
                    activeTab === key
                      ? 'bg-cyan-500 text-slate-950 font-semibold shadow-sm shadow-cyan-500/30'
                      : 'text-slate-400 hover:text-white'
                  }`}
                >
                  {label}
                </button>
              ))}
            </div>
          </div>
        </Reveal>

        {activeTab === 'pinout' && (
          <div key="pinout" className="animate-tab-in overflow-hidden rounded-2xl border border-slate-800 bg-slate-900/40">
            <div className="overflow-x-auto">
              <table className="w-full text-left text-sm">
                <thead className="border-b border-slate-800 bg-slate-900/80 text-xs uppercase text-slate-400 font-mono">
                  <tr>
                    <th className="px-5 py-3.5">Function</th>
                    <th className="px-5 py-3.5">ESP32-S3 GPIO</th>
                    <th className="px-5 py-3.5">Subsystem</th>
                    <th className="px-5 py-3.5">Notes</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-800/70">
                  {PINOUT_ROWS.map((row) => (
                    <tr key={row.fn} className="hover:bg-slate-900/60 transition-colors">
                      <td className="px-5 py-3 font-medium text-white">{row.fn}</td>
                      <td className="px-5 py-3 font-mono text-cyan-300">GPIO {row.gpio}</td>
                      <td className="px-5 py-3">
                        <span className="rounded-md border border-slate-700 bg-slate-800 px-2 py-0.5 font-mono text-xs text-slate-300">
                          {row.category}
                        </span>
                      </td>
                      <td className="px-5 py-3 text-slate-400">{row.notes}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        )}

        {activeTab === 'infrastructure' && (
          <div key="infrastructure" className="animate-tab-in space-y-4">
            <div className="overflow-hidden rounded-2xl border border-slate-800 bg-slate-900/40">
              <div className="overflow-x-auto">
                <table className="w-full text-left text-sm">
                  <thead className="border-b border-slate-800 bg-slate-900/80 text-xs uppercase text-slate-400 font-mono">
                    <tr>
                      <th className="px-5 py-3.5">Category</th>
                      <th className="px-5 py-3.5">Part</th>
                      <th className="px-5 py-3.5">Role / Notes</th>
                      <th className="px-5 py-3.5">Voltage / Current</th>
                      <th className="px-5 py-3.5">Powered From</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-800/70">
                    {INFRASTRUCTURE_ROWS.map((row) => (
                      <tr key={row.category} className="hover:bg-slate-900/60 transition-colors">
                        <td className="px-5 py-3 font-mono text-xs text-cyan-300">{row.category}</td>
                        <td className="px-5 py-3 font-medium text-white">{row.part}</td>
                        <td className="px-5 py-3 text-slate-400">{row.role}</td>
                        <td className="px-5 py-3 font-mono text-xs text-slate-300">{row.power}</td>
                        <td className="px-5 py-3 text-slate-400">{row.source}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
            <div className="rounded-xl border border-cyan-500/30 bg-cyan-950/20 px-4 py-3 font-mono text-xs text-cyan-200">
              Power Path: 12 V Bat (+) → Fuse 2 A → Switch → [Rail A: TMC2209 VM (+ 100 µF cap)] | [Rail B: LM2596 → 5.00 V → ESP32 → 3.3 V Sensors & TFT]
            </div>
          </div>
        )}

        {activeTab === 'firmware' && (
          <div key="firmware" className="animate-tab-in grid gap-6 md:grid-cols-2">
            <div className="rounded-2xl border border-slate-800 bg-slate-900/50 p-6">
              <h3 className="text-base font-semibold text-white">Operational States</h3>
              <div className="mt-4 flex flex-wrap gap-2 font-mono text-xs">
                {['IDLE', 'SETUP', 'RUNNING', 'PAUSED', 'BOLUS'].map((st) => (
                  <span key={st} className="rounded-lg border border-cyan-500/30 bg-cyan-500/10 px-3 py-1.5 text-cyan-300">
                    {st}
                  </span>
                ))}
              </div>
              <p className="mt-4 text-sm text-slate-400">
                On syringe detection via VL53L0X, the system transitions <code className="text-slate-200">IDLE → SETUP</code> for
                profile confirmation, then enters <code className="text-slate-200">RUNNING</code>. Operators can pause/resume or trigger a rapid <code className="text-slate-200">BOLUS</code> burst.
              </p>
            </div>

            <div className="rounded-2xl border border-slate-800 bg-slate-900/50 p-6">
              <h3 className="text-base font-semibold text-white">Fault & Alarm States</h3>
              <div className="mt-4 flex flex-wrap gap-2 font-mono text-xs">
                {['OCCLUSION', 'SYRINGE_EMPTY', 'END_OF_TRAVEL', 'LOW_BATTERY', 'SENSOR_FAULT'].map((st) => (
                  <span key={st} className="rounded-lg border border-rose-500/30 bg-rose-500/10 px-3 py-1.5 text-rose-300">
                    {st}
                  </span>
                ))}
              </div>
              <p className="mt-4 text-sm text-slate-400">
                Critical faults (<code className="text-slate-200">OCCLUSION</code>, <code className="text-slate-200">END_OF_TRAVEL</code>, <code className="text-slate-200">SENSOR_FAULT</code>)
                halt the stepper immediately, fire local buzzer/LED alarms, log to LittleFS, and require operator acknowledgment to return to <code className="text-slate-200">IDLE</code>.
              </p>
            </div>
          </div>
        )}

        {activeTab === 'platform' && (
          <div key="platform" className="animate-tab-in grid gap-6 md:grid-cols-3">
            <div className="rounded-2xl border border-slate-800 bg-slate-900/50 p-6">
              <Cpu className="h-6 w-6 text-cyan-400 mb-3" />
              <div className="font-mono text-xs text-cyan-400">FIRMWARE</div>
              <h3 className="mt-1 text-base font-semibold text-white">PlatformIO & FreeRTOS</h3>
              <p className="mt-2 text-sm text-slate-400">
                C++17 on ESP32-S3 with <code className="text-slate-200">FastAccelStepper</code>, <code className="text-slate-200">HX711</code>, <code className="text-slate-200">VL53L0X</code>, and <code className="text-slate-200">TFT_eSPI</code>.
              </p>
            </div>
            <div className="rounded-2xl border border-slate-800 bg-slate-900/50 p-6">
              <Database className="h-6 w-6 text-sky-400 mb-3" />
              <div className="font-mono text-xs text-sky-400">BACKEND</div>
              <h3 className="mt-1 text-base font-semibold text-white">FastAPI + TimescaleDB</h3>
              <p className="mt-2 text-sm text-slate-400">
                Mosquitto MQTT ingestion, REST endpoints for patients and infusion sessions, Alembic migrations, and WebSocket telemetry relay.
              </p>
            </div>
            <div className="rounded-2xl border border-slate-800 bg-slate-900/50 p-6">
              <Layers className="h-6 w-6 text-indigo-400 mb-3" />
              <div className="font-mono text-xs text-indigo-400">FRONTEND</div>
              <h3 className="mt-1 text-base font-semibold text-white">React + TypeScript</h3>
              <p className="mt-2 text-sm text-slate-400">
                Live MQTT-WebSocket fleet dashboard, Basic/Advanced views, Event Log filters, and confirmed Emergency Stop.
              </p>
            </div>
          </div>
        )}
      </section>

      {/* 18-Week Project Timeline */}
      <section id="timeline" className="relative z-10 border-t border-slate-900 bg-slate-900/30">
        <div className="mx-auto max-w-6xl px-4 py-16 sm:px-6">
          <Reveal>
            <div className="mb-10 max-w-2xl">
              <div className="font-mono text-xs uppercase tracking-widest text-cyan-400">04 · Project Timeline</div>
              <h2 className="mt-2 text-3xl font-bold text-white flex items-center gap-2.5">
                <Calendar className="h-7 w-7 text-cyan-400" />
                18-Week Development Plan
              </h2>
              <p className="mt-2 text-slate-400">
                Six structured phases from hardware bring-up and 3D-printed enclosure to gravimetric calibration and full-stack integration.
              </p>
            </div>
          </Reveal>

          <Reveal delay={100}>
            <div className="space-y-3 rounded-2xl border border-slate-800 bg-slate-950 p-6">
              {TIMELINE_PHASES.map((p) => {
                const leftPct = ((p.start - 1) / 18) * 100;
                const widthPct = (p.span / 18) * 100;
                return (
                  <div key={p.phase} className="grid items-center gap-3 md:grid-cols-12">
                    <div className="md:col-span-3">
                      <div className="text-sm font-semibold text-white">{p.phase}</div>
                      <div className="font-mono text-[11px] text-cyan-400">{p.weeks}</div>
                    </div>
                    <div className="md:col-span-9">
                      <div className="relative h-8 w-full rounded-lg bg-slate-900 border border-slate-800/80 overflow-hidden">
                        <div
                          className={`animate-shimmer absolute top-1 bottom-1 rounded-md ${p.color} opacity-85 hover:opacity-100 transition-all duration-300 hover:scale-[1.01] flex items-center px-2.5 text-[11px] font-medium text-white truncate`}
                          style={{ left: `${leftPct}%`, width: `${widthPct}%` }}
                          title={p.desc}
                        >
                          {p.desc}
                        </div>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          </Reveal>
        </div>
      </section>

      {/* Testing & Demonstration Plan */}
      <section id="testing" className="relative z-10 border-y border-slate-900 bg-slate-950">
        <div className="mx-auto max-w-6xl px-4 py-16 sm:px-6">
          <Reveal>
            <div className="mb-10 max-w-2xl">
              <div className="font-mono text-xs uppercase tracking-widest text-cyan-400">05 · Testing & Demonstration</div>
              <h2 className="mt-2 text-3xl font-bold text-white">Gravimetric, Fail-Safe & Demo Plan</h2>
              <p className="mt-2 text-slate-400">
                All physical tests use degassed water (1 mL ≈ 1 g) on a calibrated digital scale with a ±5% accuracy target across 10–100 mL/hr.
              </p>
            </div>
          </Reveal>

          {/* 6-Step Demo Plan */}
          <div className="mb-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {DEMO_PLAN.map((d, idx) => (
              <Reveal key={d.step} delay={idx * 60}>
                <div className="h-full rounded-2xl border border-slate-800 bg-slate-900/50 p-5 transition-all duration-300 hover:-translate-y-1 hover:border-cyan-500/40">
                  <div className="flex items-center gap-2.5">
                    <span className="flex h-7 w-7 items-center justify-center rounded-lg bg-cyan-500/15 font-mono text-xs font-bold text-cyan-300 border border-cyan-500/30">
                      {d.step}
                    </span>
                    <h3 className="text-sm font-semibold text-white flex items-center gap-1.5">
                      <PlayCircle className="h-4 w-4 text-cyan-400" />
                      {d.title}
                    </h3>
                  </div>
                  <p className="mt-2.5 text-xs leading-relaxed text-slate-400">{d.desc}</p>
                </div>
              </Reveal>
            ))}
          </div>

          <Reveal delay={120}>
            <div className="overflow-hidden rounded-2xl border border-slate-800 bg-slate-900/40">
              <div className="overflow-x-auto">
                <table className="w-full text-left text-sm">
                  <thead className="border-b border-slate-800 bg-slate-900/80 font-mono text-xs uppercase text-slate-400">
                    <tr>
                      <th className="px-5 py-3.5">Test Case</th>
                      <th className="px-5 py-3.5">Fault Action</th>
                      <th className="px-5 py-3.5">Expected Outcome</th>
                      <th className="px-5 py-3.5">Safety Class</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-800/70">
                    {FAULT_MATRIX.map((row) => (
                      <tr key={row.test} className="hover:bg-slate-900/50 transition-colors">
                        <td className="px-5 py-3.5 font-medium text-white">{row.test}</td>
                        <td className="px-5 py-3.5 text-slate-400">{row.action}</td>
                        <td className="px-5 py-3.5 text-slate-300">{row.expected}</td>
                        <td className="px-5 py-3.5">
                          <span className="rounded-md border border-emerald-500/30 bg-emerald-500/10 px-2.5 py-0.5 font-mono text-xs text-emerald-300">
                            {row.status}
                          </span>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      {/* Budget */}
      <section id="budget" className="relative z-10 mx-auto max-w-6xl px-4 py-16 sm:px-6">
        <Reveal>
          <div className="mb-8 flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <div className="font-mono text-xs uppercase tracking-widest text-cyan-400">06 · Detailed Budget</div>
              <h2 className="mt-2 text-3xl font-bold text-white">Bill of Materials</h2>
            </div>
            <div className="rounded-xl border border-cyan-500/30 bg-cyan-500/10 px-4 py-2 font-mono text-sm text-cyan-300">
              Estimated Total: <strong>{ESTIMATED_TOTAL_LKR.toLocaleString()} LKR</strong>
            </div>
          </div>
        </Reveal>

        <Reveal delay={100}>
          <div className="overflow-hidden rounded-2xl border border-slate-800 bg-slate-900/40">
            <div className="overflow-x-auto">
              <table className="w-full text-left text-sm">
                <thead className="border-b border-slate-800 bg-slate-900/80 font-mono text-xs uppercase text-slate-400">
                  <tr>
                    <th className="px-5 py-3.5">#</th>
                    <th className="px-5 py-3.5">Component</th>
                    <th className="px-5 py-3.5">Category</th>
                    <th className="px-5 py-3.5 text-center">Qty</th>
                    <th className="px-5 py-3.5 text-right">Unit / Est. Cost (LKR)</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-800/70">
                  {BUDGET_ITEMS.map((b) => (
                    <tr key={b.id} className="hover:bg-slate-900/60 transition-colors">
                      <td className="px-5 py-3 font-mono text-xs text-slate-500">{b.id}</td>
                      <td className="px-5 py-3 font-medium text-white">{b.item}</td>
                      <td className="px-5 py-3">
                        <span className="rounded-md border border-slate-700 bg-slate-800 px-2 py-0.5 font-mono text-xs text-slate-300">
                          {b.category}
                        </span>
                      </td>
                      <td className="px-5 py-3 text-center font-mono text-slate-300">{b.qty}</td>
                      <td className="px-5 py-3 text-right font-mono text-cyan-300">{b.cost.toLocaleString()}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </Reveal>
      </section>

      {/* Team */}
      <section id="team" className="relative z-10 border-t border-slate-900 bg-slate-900/30">
        <div className="mx-auto max-w-6xl px-4 py-16 sm:px-6">
          <Reveal>
            <div className="mb-10 max-w-2xl">
              <div className="font-mono text-xs uppercase tracking-widest text-cyan-400">07 · Team</div>
              <h2 className="mt-2 text-3xl font-bold text-white">Contributors & ePortfolios</h2>
            </div>
          </Reveal>

          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {TEAM_MEMBERS.map((m, idx) => (
              <Reveal key={m.eNumber} delay={idx * 70}>
                <div className="group h-full overflow-hidden rounded-2xl border border-slate-800 bg-slate-950 transition-all duration-300 hover:-translate-y-1 hover:border-cyan-500/40 hover:shadow-lg hover:shadow-cyan-500/10">
                  {m.photo ? (
                    <div className="h-60 w-full overflow-hidden border-b border-slate-800 bg-slate-900">
                      <img
                        src={`${import.meta.env.BASE_URL}${m.photo}`}
                        alt={m.name}
                        className="h-full w-full object-cover object-top transition-transform duration-500 group-hover:scale-105"
                      />
                    </div>
                  ) : (
                    <div className="flex h-60 w-full items-center justify-center border-b border-slate-800 bg-gradient-to-br from-cyan-500/15 via-slate-900 to-sky-500/15 font-mono text-4xl font-bold text-cyan-300/80">
                      {m.initials}
                    </div>
                  )}
                  <div className="p-5">
                    <h3 className="text-lg font-semibold text-white">{m.name}</h3>
                    <div className="mt-3 flex flex-col gap-1.5">
                      <a
                        href={`mailto:${m.email}`}
                        className="inline-flex items-center gap-1.5 text-xs text-slate-400 hover:text-cyan-300 transition"
                      >
                        <Mail className="h-3.5 w-3.5" />
                        {m.email}
                      </a>
                      <a
                        href={m.portfolio}
                        target="_blank"
                        rel="noreferrer"
                        className="inline-flex items-center gap-1.5 text-xs text-cyan-400 hover:text-cyan-300 transition"
                      >
                        <ExternalLink className="h-3.5 w-3.5" />
                        ePortfolio (TheCN)
                      </a>
                    </div>
                  </div>
                </div>
              </Reveal>
            ))}
          </div>

          <Reveal delay={140}>
            <div className="mt-6 rounded-2xl border border-slate-800 bg-slate-950 p-6 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-5">
              <div className="flex items-center gap-5">
                <div className="h-28 w-28 sm:h-32 sm:w-32 shrink-0 overflow-hidden rounded-2xl border border-cyan-500/40 bg-slate-900 shadow-lg shadow-cyan-950/50">
                  <img
                    src={`${import.meta.env.BASE_URL}${SUPERVISOR.photo}`}
                    alt={SUPERVISOR.name}
                    className="h-full w-full object-cover object-top"
                  />
                </div>
                <div>
                  <div className="font-mono text-xs uppercase tracking-wider text-cyan-400">{SUPERVISOR.role}</div>
                  <div className="mt-1 text-xl font-semibold text-white">{SUPERVISOR.name}</div>
                </div>
              </div>
              <a
                href={`mailto:${SUPERVISOR.email}`}
                className="inline-flex items-center gap-1.5 rounded-lg border border-slate-700 bg-slate-900 px-3.5 py-2 text-xs font-medium text-slate-300 hover:border-cyan-500/50 hover:text-cyan-300 transition"
              >
                <Mail className="h-3.5 w-3.5" />
                {SUPERVISOR.email}
              </a>
            </div>
          </Reveal>
        </div>
      </section>

      {/* Footer */}
      <footer className="relative z-10 border-t border-slate-900 bg-slate-950 py-10 text-xs text-slate-500">
        <div className="mx-auto flex max-w-6xl flex-col items-start justify-between gap-4 px-4 sm:flex-row sm:items-center sm:px-6">
          <div>
            <span className="font-semibold text-slate-300">MedFlow · Group 19 · CO3060 3YP (2026)</span> — Department of Computer Engineering, University of Peradeniya
          </div>
          <div className="flex flex-wrap items-center gap-5">
            <a href={REPO_URL} target="_blank" rel="noreferrer" className="hover:text-cyan-300 transition">
              GitHub Repository
            </a>
            <a href="http://www.ce.pdn.ac.lk/" target="_blank" rel="noreferrer" className="hover:text-cyan-300 transition">
              Dept. of Computer Engineering
            </a>
            <a href="https://eng.pdn.ac.lk/" target="_blank" rel="noreferrer" className="hover:text-cyan-300 transition">
              University of Peradeniya
            </a>
          </div>
        </div>
      </footer>

      {/* Floating Scroll-to-Top Button */}
      <button
        onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
        aria-label="Scroll to top"
        className={`fixed bottom-6 right-6 z-50 flex h-11 w-11 items-center justify-center rounded-xl border border-cyan-500/40 bg-slate-900/90 text-cyan-300 shadow-lg shadow-cyan-950/40 backdrop-blur transition-all duration-300 hover:bg-cyan-500 hover:text-slate-950 ${
          showTop ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4 pointer-events-none'
        }`}
      >
        <ArrowUp className="h-5 w-5" />
      </button>
    </div>
  );
}
