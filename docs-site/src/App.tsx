import { useEffect, useState } from 'react';
import {
  Activity,
  AlertTriangle,
  ArrowRight,
  ArrowUp,
  CheckCircle2,
  Cpu,
  Database,
  ExternalLink,
  GitBranch,
  Github,
  Globe,
  GraduationCap,
  Linkedin,
  Mail,
  Menu,
  Moon,
  PlayCircle,
  Radio,
  ShieldCheck,
  Sun,
  X,
} from 'lucide-react';
import { AmbientBackground } from './components/AmbientBackground';
import { CountUp } from './components/CountUp';
import { Esp32PinoutInteractive } from './components/Esp32PinoutInteractive';
import { KinematicSimulator } from './components/KinematicSimulator';
import { MedFlowWordmark } from './components/MedFlowLogo';
import { PowerInfraInteractive } from './components/PowerInfraInteractive';
import { Preloader } from './components/Preloader';
import { Pump3DViewer } from './components/Pump3DViewer';
import { Reveal } from './components/Reveal';
import { SoftwareStackInteractive } from './components/SoftwareStackInteractive';
import { StateMachineInteractive } from './components/StateMachineInteractive';
import {
  BUDGET_ITEMS,
  DATA_CONTROL_PIPELINES,
  DEMO_PLAN,
  DESIGN_RATIONALE,
  ESTIMATED_TOTAL_LKR,
  FAULT_MATRIX,
  PROBLEM_SOLUTION,
  SUPERVISOR,
  TEAM_MEMBERS,
  TIMELINE_PHASES,
} from './data/projectData';

type PrototypeTab = 'model3d' | 'pinout' | 'architecture' | 'infrastructure' | 'firmware' | 'platform' | 'testing' | 'roadmap';

const SUCCESS_CRITERIA = [
  '1. Flow Accuracy (±5% gravimetric)',
  '2. Occlusion Alarm (P = F/A & dF/dt)',
  '3. Alarm Outputs (TFT, Buzzer, LED, Remote)',
  '4. Fail-Safe Behaviour (Endstops & WDT)',
  '5. Syringe Detection (VL53L0X Auto-Profile)',
  '6. Remote Monitoring (Ward & Mobile ~1 Hz)',
];

const REPO_URL = 'https://github.com/cepdnaclk/e22-3yp-MedFlow';

const NAV_LINKS = [
  { id: 'top', label: 'Overview' },
  { id: 'platform', label: 'Platform' },
  { id: 'how-it-works', label: 'How it works' },
  { id: 'prototype', label: 'Prototype' },
  { id: 'team', label: 'Team' },
];

const WORKFLOW_STEPS = [
  {
    step: '01',
    title: 'Mount & Auto-Detect',
    desc: 'Place any 5–50 mL syringe in the V-cradle. The VL53L0X ToF laser measures outer diameter and suggests the calibrated profile.',
  },
  {
    step: '02',
    title: 'Configure & Infuse',
    desc: 'Confirm the syringe profile and flow rate (5–200 mL/hr). Core 1 drives the NEMA 17 + TMC2209 at 1600 steps/mm via hardware timer ISRs.',
  },
  {
    step: '03',
    title: 'Continuous Safety Guard',
    desc: 'The 5 kg load cell + HX711 monitors pressure (P = F/A) and dF/dt while NC endstops and task watchdogs protect offline.',
  },
  {
    step: '04',
    title: 'Live Ward Telemetry',
    desc: 'Core 0 streams ~1 Hz JSON over MQTT to FastAPI + TimescaleDB, powering the nurse station and mobile dashboards.',
  },
];

export default function App() {
  const [activeTab, setActiveTab] = useState<PrototypeTab>('model3d');
  const [activeSection, setActiveSection] = useState<string>('top');
  const [scrollPct, setScrollPct] = useState(0);
  const [showTop, setShowTop] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [theme, setTheme] = useState<'dark' | 'light'>('dark');

  useEffect(() => {
    if ('scrollRestoration' in window.history) {
      window.history.scrollRestoration = 'manual';
    }
    if (window.location.hash) {
      window.history.replaceState(null, '', window.location.pathname + window.location.search);
    }
    window.scrollTo(0, 0);
  }, []);

  useEffect(() => {
    const root = document.documentElement;
    if (theme === 'dark') {
      root.classList.add('dark');
    } else {
      root.classList.remove('dark');
    }
  }, [theme]);

  useEffect(() => {
    const onScroll = () => {
      const doc = document.documentElement;
      const maxScroll = doc.scrollHeight - window.innerHeight;
      setScrollPct(maxScroll > 0 ? Math.min(100, (window.scrollY / maxScroll) * 100) : 0);
      setShowTop(window.scrollY > 400);

      let current = 'top';
      for (const link of NAV_LINKS) {
        const el = document.getElementById(link.id);
        if (el && window.scrollY >= el.offsetTop - 160) {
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
    <div className="relative min-h-screen overflow-x-clip bg-slate-50 text-slate-900 dark:bg-slate-950 dark:text-slate-100 transition-colors duration-300">
      <Preloader />
      {theme === 'dark' && <AmbientBackground />}

      {/* Top Scroll Progress Bar */}
      <div className="fixed top-0 left-0 right-0 z-[60] h-0.5 bg-slate-200 dark:bg-slate-900">
        <div
          className="h-full bg-gradient-to-r from-cyan-500 via-sky-400 to-emerald-400 transition-[width] duration-75"
          style={{ width: `${scrollPct}%` }}
        />
      </div>

      {/* Clean Sticky Navbar */}
      <header className="sticky top-0 z-50 border-b border-slate-200/80 bg-white/85 dark:border-slate-800/80 dark:bg-slate-950/80 backdrop-blur-md">
        <div className="mx-auto flex max-w-[1360px] items-center justify-between px-4 py-3.5 sm:px-6">
          <a href="#top" className="group">
            <MedFlowWordmark />
          </a>

          <nav className="hidden items-center gap-7 text-sm md:flex">
            {NAV_LINKS.map((n) => (
              <a
                key={n.id}
                href={`#${n.id}`}
                className={`relative py-1 transition-colors ${activeSection === n.id
                    ? 'text-cyan-600 dark:text-cyan-300 font-semibold'
                    : 'text-slate-600 dark:text-slate-300 hover:text-cyan-600 dark:hover:text-cyan-300'
                  }`}
              >
                {n.label}
                {activeSection === n.id && (
                  <span className="absolute bottom-0 left-0 right-0 h-0.5 rounded-full bg-cyan-500 dark:bg-cyan-400" />
                )}
              </a>
            ))}
          </nav>

          <div className="flex items-center gap-2">
            <button
              onClick={() => setTheme((t) => (t === 'dark' ? 'light' : 'dark'))}
              aria-label="Toggle theme"
              title={theme === 'dark' ? 'Switch to light theme' : 'Switch to dark theme'}
              className="inline-flex items-center gap-1.5 rounded-lg border border-slate-300 bg-slate-100 px-2.5 py-1.5 text-xs font-medium text-slate-700 hover:border-cyan-500/50 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-300 dark:hover:text-cyan-300 transition"
            >
              {theme === 'dark' ? <Sun className="h-3.5 w-3.5" /> : <Moon className="h-3.5 w-3.5" />}
              <span className="hidden sm:inline">{theme === 'dark' ? 'Light' : 'Dark'}</span>
            </button>

            <a
              href={REPO_URL}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-1.5 rounded-lg bg-slate-900 px-3 py-1.5 text-xs font-semibold text-white hover:bg-cyan-600 dark:bg-cyan-500 dark:text-slate-950 dark:hover:bg-cyan-400 transition"
            >
              <GitBranch className="h-3.5 w-3.5" />
              GitHub
            </a>

            <button
              onClick={() => setMobileOpen((v) => !v)}
              aria-label="Toggle navigation menu"
              className="inline-flex items-center justify-center rounded-lg border border-slate-300 bg-slate-100 p-1.5 text-slate-700 dark:border-slate-800 dark:bg-slate-900 dark:text-slate-300 md:hidden"
            >
              {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
            </button>
          </div>
        </div>

        {mobileOpen && (
          <div className="border-t border-slate-200 bg-white/95 px-4 py-3 dark:border-slate-800 dark:bg-slate-950/95 md:hidden">
            <div className="grid grid-cols-2 gap-2">
              {NAV_LINKS.map((n) => (
                <a
                  key={n.id}
                  href={`#${n.id}`}
                  onClick={() => setMobileOpen(false)}
                  className={`rounded-lg px-3 py-2 text-sm transition ${activeSection === n.id
                      ? 'bg-cyan-500/15 text-cyan-600 dark:text-cyan-300 font-medium'
                      : 'text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-900'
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
      <section id="top" className="relative z-10 overflow-hidden border-b border-slate-200 dark:border-slate-900 bg-grid-pattern">
        <div className="relative mx-auto max-w-[1360px] px-4 py-16 sm:px-6 lg:py-24">
          <div className="grid items-center gap-10 lg:grid-cols-12">
            <Reveal direction="left" className="lg:col-span-5 space-y-6">
              <div className="inline-flex items-center gap-2 rounded-full border border-cyan-500/30 bg-cyan-500/10 px-3.5 py-1 font-mono text-xs font-medium text-cyan-700 dark:text-cyan-300">
                <span className="h-2 w-2 rounded-full bg-cyan-500 animate-pulse" />
                SMART SYRINGE INFUSION SYSTEM · CO3060
              </div>

              <h1 className="text-4xl font-extrabold tracking-tight text-slate-900 dark:text-white sm:text-5xl lg:text-6xl leading-[1.08]">
                Precision infusion.
                <br />
                <span className="bg-gradient-to-r from-cyan-500 via-sky-500 to-emerald-500 bg-clip-text text-transparent">
                  Connected care.
                </span>
              </h1>

              <p className="text-base leading-relaxed text-slate-600 dark:text-slate-300 sm:text-lg max-w-xl">
                A low-cost, dual-core ESP32-S3 syringe infusion pump prototype combining deterministic
                flow control, pressure-scaled occlusion protection, and live ward telemetry.
              </p>

              <div className="flex flex-wrap items-center gap-4 pt-1">
                <a
                  href="#prototype"
                  className="animate-shimmer inline-flex items-center gap-2 rounded-xl bg-cyan-600 dark:bg-cyan-500 px-5 py-3 text-sm font-semibold text-white dark:text-slate-950 shadow-lg shadow-cyan-500/20 hover:bg-cyan-500 dark:hover:bg-cyan-400 hover:-translate-y-0.5 transition-all"
                >
                  Explore the prototype
                  <ArrowRight className="h-4 w-4" />
                </a>
                <a
                  href="#how-it-works"
                  className="inline-flex items-center gap-2 text-sm font-semibold text-slate-700 dark:text-slate-200 hover:text-cyan-600 dark:hover:text-cyan-300 transition"
                >
                  <PlayCircle className="h-5 w-5 text-cyan-500" />
                  See how it works
                </a>
              </div>

              {/* Clean 3-spec row */}
              <div className="grid grid-cols-3 gap-4 border-t border-slate-200 dark:border-slate-800/80 pt-6">
                <div>
                  <div className="font-mono text-xl font-bold text-slate-900 dark:text-cyan-300">
                    <CountUp end={1600} />
                  </div>
                  <div className="text-xs text-slate-500 dark:text-slate-400">steps/mm drive</div>
                </div>
                <div>
                  <div className="font-mono text-xl font-bold text-slate-900 dark:text-cyan-300">
                    5–<CountUp end={200} />
                  </div>
                  <div className="text-xs text-slate-500 dark:text-slate-400">mL/hr flow range</div>
                </div>
                <div>
                  <div className="font-mono text-xl font-bold text-slate-900 dark:text-cyan-300">
                    <CountUp end={22.5} decimals={1} suffix="k" />
                  </div>
                  <div className="text-xs text-slate-500 dark:text-slate-400">LKR est. BOM</div>
                </div>
              </div>
            </Reveal>

            <Reveal direction="right" delay={120} className="lg:col-span-7">
              <div className="animate-float group relative overflow-hidden rounded-3xl border border-cyan-400/35 bg-slate-900 shadow-[0_20px_70px_-15px_rgba(6,182,212,0.35)]">
                <img
                  src={`${import.meta.env.BASE_URL}images/medflow-hero.jpg`}
                  alt="MedFlow Smart Syringe Infusion Pump with Remote Monitoring"
                  className="w-full h-auto object-cover transition-transform duration-700 group-hover:scale-[1.03]"
                />
                <div className="pointer-events-none absolute inset-0 rounded-3xl ring-1 ring-inset ring-white/20" />
              </div>
            </Reveal>
          </div>

          {/* Concise Safety Notice */}
          <Reveal delay={180}>
            <div className="mt-12 flex items-start gap-3 rounded-2xl border border-rose-500/30 bg-rose-500/5 dark:bg-rose-950/20 px-4 py-3.5 text-xs sm:text-sm text-rose-700 dark:text-rose-200">
              <AlertTriangle className="mt-0.5 h-4 w-4 shrink-0 text-rose-500 dark:text-rose-400" />
              <span>
                <strong>Educational Water-Only Prototype:</strong> Built for CO3060 at the University of Peradeniya and tested exclusively with water. Not a certified medical device.
              </span>
            </div>
          </Reveal>

          {/* Interactive Kinematic Model moved under the safety banner */}
          <Reveal delay={220}>
            <div className="mt-8">
              <KinematicSimulator />
            </div>
          </Reveal>
        </div>
      </section>

      {/* Section 1: Platform */}
      <section id="platform" className="relative z-10 mx-auto max-w-[1360px] px-4 py-20 sm:px-6">
        <Reveal>
          <div className="mb-12 max-w-2xl">
            <div className="font-mono text-xs uppercase tracking-widest text-cyan-600 dark:text-cyan-400">Platform</div>
            <h2 className="mt-2 text-3xl font-bold tracking-tight text-slate-900 dark:text-white sm:text-4xl">
              One bedside unit. Full ward visibility.
            </h2>
            <p className="mt-3 text-slate-600 dark:text-slate-400">
              MedFlow replaces opaque, expensive syringe pumps with an open, safety-isolated hardware unit connected to a real-time monitoring platform.
            </p>
          </div>
        </Reveal>

        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {[
            {
              icon: Activity,
              title: 'Deterministic Actuation',
              desc: 'NEMA 17 + TMC2209 (1/16 µstep) on a 2 mm-lead T8 screw driven by hardware timer ISRs.',
            },
            {
              icon: ShieldCheck,
              title: 'Dual-Path Safety',
              desc: 'Pressure-scaled occlusion (P = F/A & dF/dt), NC hardware endstops, local buzzer/LED, and WDT.',
            },
            {
              icon: Radio,
              title: 'Edge-to-Cloud IoT',
              desc: 'Non-blocking Core 0 streams MQTT telemetry to FastAPI + PostgreSQL 16 / TimescaleDB.',
            },
            {
              icon: Database,
              title: 'Nurse & Mobile UI',
              desc: 'Basic/Advanced telemetry views, warning/critical Event Log, patient infusion history, and live ward alerts.',
            },
          ].map((item, idx) => (
            <Reveal key={item.title} delay={idx * 70}>
              <div className="h-full rounded-2xl border border-slate-200 bg-white p-6 dark:border-slate-800 dark:bg-slate-900/50 transition-all duration-300 hover:-translate-y-1 hover:border-cyan-500/40 hover:shadow-lg hover:shadow-cyan-500/10">
                <div className="mb-4 inline-flex h-10 w-10 items-center justify-center rounded-xl bg-cyan-500/10 text-cyan-600 dark:text-cyan-400">
                  <item.icon className="h-5 w-5" />
                </div>
                <h3 className="text-base font-semibold text-slate-900 dark:text-white">{item.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-slate-600 dark:text-slate-400">{item.desc}</p>
              </div>
            </Reveal>
          ))}
        </div>

        {/* Compact Problem -> Solution strip */}
        <Reveal delay={140}>
          <div className="mt-8 grid gap-4 md:grid-cols-3">
            {PROBLEM_SOLUTION.map((row) => (
              <div
                key={row.problem}
                className="rounded-2xl border border-slate-200 bg-white/70 p-5 dark:border-slate-800 dark:bg-slate-900/40"
              >
                <div className="text-xs font-mono uppercase tracking-wider text-rose-500 dark:text-rose-400">Challenge</div>
                <div className="mt-1 text-sm font-semibold text-slate-900 dark:text-white">{row.problem}</div>
                <div className="mt-3 space-y-1.5">
                  {row.solutions.map((s) => (
                    <div key={s} className="flex items-start gap-2 text-xs text-slate-600 dark:text-slate-300">
                      <CheckCircle2 className="mt-0.5 h-3.5 w-3.5 shrink-0 text-cyan-500" />
                      <span>{s}</span>
                    </div>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </Reveal>
      </section>

      {/* Section 2: How It Works */}
      <section id="how-it-works" className="relative z-10 border-y border-slate-200 bg-slate-100/70 dark:border-slate-900 dark:bg-slate-900/30">
        <div className="mx-auto max-w-[1360px] px-4 py-20 sm:px-6">
          <Reveal>
            <div className="mb-12 max-w-2xl">
              <div className="font-mono text-xs uppercase tracking-widest text-cyan-600 dark:text-cyan-400">How It Works</div>
              <h2 className="mt-2 text-3xl font-bold tracking-tight text-slate-900 dark:text-white sm:text-4xl">
                Four steps from syringe mount to live telemetry.
              </h2>
            </div>
          </Reveal>

          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {WORKFLOW_STEPS.map((w, idx) => (
              <Reveal key={w.step} delay={idx * 80}>
                <div className="h-full rounded-2xl border border-slate-200 bg-white p-6 dark:border-slate-800 dark:bg-slate-950 transition-all duration-300 hover:-translate-y-1 hover:border-cyan-500/40">
                  <div className="font-mono text-xs font-bold text-cyan-600 dark:text-cyan-400">{w.step}</div>
                  <h3 className="mt-2 text-base font-bold text-slate-900 dark:text-white">{w.title}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-slate-600 dark:text-slate-400">{w.desc}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* Section 3: Interactive Prototype Hub */}
      <section id="prototype" className="relative z-10 mx-auto max-w-[1360px] px-4 py-20 sm:px-6">
        <Reveal>
          <div className="mb-8 flex flex-col gap-5 lg:flex-row lg:items-end lg:justify-between">
            <div className="max-w-xl">
              <div className="font-mono text-xs uppercase tracking-widest text-cyan-600 dark:text-cyan-400">Prototype</div>
              <h2 className="mt-2 text-3xl font-bold tracking-tight text-slate-900 dark:text-white sm:text-4xl">
                Interactive Engineering Explorer
              </h2>
              <p className="mt-2 text-sm text-slate-600 dark:text-slate-400">
                Inspect hardware pinouts, isolated power rails, firmware state transitions, software architecture, validation tests, and budget in one place.
              </p>
            </div>

            <div className="inline-flex flex-wrap gap-1 rounded-xl border border-slate-200 bg-slate-100 p-1 dark:border-slate-800 dark:bg-slate-900">
              {(
                [
                  ['model3d', '3D Prototype'],
                  ['pinout', 'ESP32-S3 Pinout'],
                  ['architecture', 'Architecture & Flow'],
                  ['infrastructure', 'Power & Infra'],
                  ['firmware', 'State Machine'],
                  ['platform', 'Software Stack'],
                  ['testing', 'Testing & Demo'],
                  ['roadmap', 'Timeline & Budget'],
                ] as const
              ).map(([key, label]) => (
                <button
                  key={key}
                  onClick={() => setActiveTab(key)}
                  className={`rounded-lg px-3 py-1.5 text-xs font-medium transition-all ${activeTab === key
                      ? 'bg-cyan-600 dark:bg-cyan-500 text-white dark:text-slate-950 font-semibold shadow-sm'
                      : 'text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white'
                    }`}
                >
                  {label}
                </button>
              ))}
            </div>
          </div>
        </Reveal>

        {/* Interactive engineering frame (Light-aware for 3D Prototype; dark slate for technical SVG schematics) */}
        <div
          className={`rounded-3xl border p-4 sm:p-6 shadow-xl transition-colors ${
            activeTab === 'model3d'
              ? 'border-slate-200 bg-white text-slate-900 dark:border-slate-800 dark:bg-slate-950 dark:text-slate-100'
              : 'border-slate-800 bg-slate-950 text-slate-100'
          }`}
        >
          {activeTab === 'model3d' && <Pump3DViewer theme={theme} />}

          {activeTab === 'architecture' && (
            <div key="architecture" className="animate-tab-in space-y-6">
              {/* 4-Tier System Architecture (Slides 3–7) */}
              <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
                {[
                  {
                    tier: 'TIER 1 · EDGE UNITS',
                    title: 'Bedside Patient Units',
                    border: 'border-sky-500/30',
                    accent: 'text-sky-400',
                    desc: 'Smart Pump Node 1, Node 2, and scalable hospital beds with ESP32 + Dual Sensor Suite over local Wi-Fi.',
                  },
                  {
                    tier: 'TIER 2A · HARDWARE',
                    title: 'Physical Subsystems',
                    border: 'border-emerald-500/30',
                    accent: 'text-emerald-400',
                    desc: 'VL53L0X + HX711 + XPT2046 Touch → 240 MHz Dual-Core ESP32 → NEMA 17 Stepper + ILI9341 LCD.',
                  },
                  {
                    tier: 'TIER 2B · FIRMWARE',
                    title: 'Embedded Services',
                    border: 'border-violet-500/30',
                    accent: 'text-violet-400',
                    desc: 'LittleFS audit logs & calibration, Pump State Machine, Predictive Occlusion (dF/dt), Auto-Syringe Profiling, Async Web Server.',
                  },
                  {
                    tier: 'TIER 3 · USER ACCESS',
                    title: 'Remote Monitoring',
                    border: 'border-amber-500/30',
                    accent: 'text-amber-400',
                    desc: 'Local Bedside Touch UI (XPT2046), Nurse Station Multicard Ward Overview, and Handheld Mobile Dashboard.',
                  },
                ].map((t) => (
                  <div key={t.tier} className={`rounded-xl border ${t.border} bg-slate-900/60 p-4`}>
                    <div className={`font-mono text-[11px] ${t.accent}`}>{t.tier}</div>
                    <h3 className="mt-1 text-sm font-bold text-white">{t.title}</h3>
                    <p className="mt-1.5 text-xs leading-relaxed text-slate-400">{t.desc}</p>
                  </div>
                ))}
              </div>

              {/* Data & Control Flow Pipelines (Slide 8) */}
              <div className="rounded-xl border border-slate-800 bg-slate-900/40 p-4">
                <div className="mb-3 flex flex-wrap items-center justify-between gap-2">
                  <h3 className="text-sm font-bold text-white">Data & Control Flow Pipelines</h3>
                  <div className="flex items-center gap-3 font-mono text-[11px]">
                    <span className="text-cyan-300">──▶ Data Stream</span>
                    <span className="text-amber-300">╌╌▶ Control Signals</span>
                  </div>
                </div>
                <div className="space-y-2.5">
                  {DATA_CONTROL_PIPELINES.map((pipe, idx) => (
                    <div key={idx} className="grid grid-cols-1 gap-2 sm:grid-cols-4">
                      {pipe.steps.map((st) => (
                        <div
                          key={st.title}
                          className="flex items-center justify-between rounded-lg border border-slate-800 bg-slate-950/70 px-3 py-2 text-xs"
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

              {/* Key Design Choices & Rationale (Slide 10) */}
              <div className="grid gap-4 md:grid-cols-3">
                {DESIGN_RATIONALE.map((d) => (
                  <div key={d.pillar} className="rounded-xl border border-slate-800 bg-slate-900/50 p-4">
                    <div className="font-mono text-xs uppercase tracking-wider text-cyan-400">{d.pillar}</div>
                    <ul className="mt-3 space-y-2 text-xs text-slate-300">
                      {d.points.map((pt) => (
                        <li key={pt} className="flex items-start gap-2">
                          <CheckCircle2 className="mt-0.5 h-3.5 w-3.5 shrink-0 text-cyan-400" />
                          <span>{pt}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                ))}
              </div>
            </div>
          )}

          {activeTab === 'pinout' && <Esp32PinoutInteractive />}
          {activeTab === 'infrastructure' && <PowerInfraInteractive />}
          {activeTab === 'firmware' && <StateMachineInteractive />}
          {activeTab === 'platform' && <SoftwareStackInteractive />}

          {activeTab === 'testing' && (
            <div key="testing" className="animate-tab-in space-y-6">
              {/* 6 Testing & Success Criteria (Slide 14) */}
              <div className="rounded-xl border border-slate-800 bg-slate-900/40 p-4">
                <div className="mb-2.5 font-mono text-[11px] uppercase tracking-wider text-cyan-400">
                  Testing & Success Criteria
                </div>
                <div className="flex flex-wrap gap-2">
                  {SUCCESS_CRITERIA.map((c) => (
                    <span
                      key={c}
                      className="inline-flex items-center gap-1.5 rounded-lg border border-cyan-500/30 bg-cyan-500/10 px-2.5 py-1 text-xs font-medium text-cyan-200"
                    >
                      <CheckCircle2 className="h-3.5 w-3.5 text-cyan-400" />
                      {c}
                    </span>
                  ))}
                </div>
              </div>

              <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
                {DEMO_PLAN.map((d) => (
                  <div key={d.step} className="rounded-xl border border-slate-800 bg-slate-900/60 p-4">
                    <div className="flex items-center gap-2">
                      <span className="flex h-6 w-6 items-center justify-center rounded-md bg-cyan-500/15 font-mono text-xs font-bold text-cyan-300">
                        {d.step}
                      </span>
                      <h3 className="text-sm font-semibold text-white">{d.title}</h3>
                    </div>
                    <p className="mt-2 text-xs text-slate-400">{d.desc}</p>
                  </div>
                ))}
              </div>

              <div className="overflow-hidden rounded-xl border border-slate-800 bg-slate-900/40">
                <div className="overflow-x-auto">
                  <table className="w-full text-left text-xs sm:text-sm">
                    <thead className="border-b border-slate-800 bg-slate-900/80 font-mono text-xs uppercase text-slate-400">
                      <tr>
                        <th className="px-4 py-3">Fault Test</th>
                        <th className="px-4 py-3">Action</th>
                        <th className="px-4 py-3">Expected Outcome</th>
                        <th className="px-4 py-3">Class</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-slate-800/70">
                      {FAULT_MATRIX.map((row) => (
                        <tr key={row.test} className="hover:bg-slate-900/60">
                          <td className="px-4 py-3 font-medium text-white">{row.test}</td>
                          <td className="px-4 py-3 text-slate-400">{row.action}</td>
                          <td className="px-4 py-3 text-slate-300">{row.expected}</td>
                          <td className="px-4 py-3">
                            <span className="rounded-md border border-emerald-500/30 bg-emerald-500/10 px-2 py-0.5 font-mono text-xs text-emerald-300">
                              {row.status}
                            </span>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>
            </div>
          )}

          {activeTab === 'roadmap' && (
            <div key="roadmap" className="animate-tab-in grid gap-6 lg:grid-cols-12">
              <div className="lg:col-span-7 space-y-3 rounded-xl border border-slate-800 bg-slate-900/50 p-5">
                <div className="flex items-center justify-between mb-2">
                  <h3 className="text-sm font-bold text-white">18-Week Development Plan</h3>
                  <span className="font-mono text-[11px] text-cyan-400">6 Phases</span>
                </div>
                {TIMELINE_PHASES.map((p) => {
                  const leftPct = ((p.start - 1) / 18) * 100;
                  const widthPct = (p.span / 18) * 100;
                  return (
                    <div key={p.phase} className="space-y-1">
                      <div className="flex justify-between text-xs">
                        <span className="font-medium text-slate-200">{p.phase}</span>
                        <span className="font-mono text-[11px] text-cyan-400">{p.weeks}</span>
                      </div>
                      <div className="relative h-6 w-full rounded-md bg-slate-950 border border-slate-800 overflow-hidden">
                        <div
                          className={`animate-shimmer absolute top-0.5 bottom-0.5 rounded ${p.color} opacity-85 flex items-center px-2 text-[10px] font-medium text-white truncate`}
                          style={{ left: `${leftPct}%`, width: `${widthPct}%` }}
                          title={p.desc}
                        >
                          {p.desc}
                        </div>
                      </div>
                    </div>
                  );
                })}
              </div>

              <div className="lg:col-span-5 flex flex-col justify-between rounded-xl border border-slate-800 bg-slate-900/50 p-5">
                <div>
                  <div className="flex items-center justify-between mb-3">
                    <h3 className="text-sm font-bold text-white">Bill of Materials</h3>
                    <span className="rounded-lg border border-cyan-500/30 bg-cyan-500/10 px-2.5 py-1 font-mono text-xs text-cyan-300">
                      Est. {ESTIMATED_TOTAL_LKR.toLocaleString()} LKR
                    </span>
                  </div>
                  <div className="max-h-72 overflow-y-auto divide-y divide-slate-800/70 pr-1 text-xs">
                    {BUDGET_ITEMS.map((b) => (
                      <div key={b.id} className="flex items-center justify-between py-2">
                        <span className="text-slate-300">{b.item}</span>
                        <span className="font-mono text-cyan-300">{b.cost.toLocaleString()} LKR</span>
                      </div>
                    ))}
                  </div>
                </div>
                <div className="mt-3 pt-3 border-t border-slate-800 flex items-center justify-between text-xs font-mono">
                  <span className="text-slate-400">TOTAL ESTIMATE (ALL PARTS)</span>
                  <span className="text-cyan-300 font-bold">{ESTIMATED_TOTAL_LKR.toLocaleString()} LKR</span>
                </div>
              </div>
            </div>
          )}
        </div>
      </section>

      {/* Section 4: Team */}
      <section id="team" className="relative z-10 border-t border-slate-200 bg-slate-100/70 dark:border-slate-900 dark:bg-slate-900/30">
        <div className="mx-auto max-w-[1360px] px-4 py-20 sm:px-6">
          <Reveal>
            <div className="mb-10 max-w-2xl">
              <div className="font-mono text-xs uppercase tracking-widest text-cyan-600 dark:text-cyan-400">Team</div>
              <h2 className="mt-2 text-3xl font-bold tracking-tight text-slate-900 dark:text-white sm:text-4xl">
                Contributors & Supervision
              </h2>
            </div>
          </Reveal>

          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {TEAM_MEMBERS.map((m, idx) => (
              <Reveal key={m.eNumber} delay={idx * 70}>
                <div className="group h-full overflow-hidden rounded-2xl border border-slate-200 bg-white dark:border-slate-800 dark:bg-slate-950 transition-all duration-300 hover:-translate-y-1 hover:border-cyan-500/40 hover:shadow-lg hover:shadow-cyan-500/10">
                  <div className="aspect-square w-full overflow-hidden border-b border-slate-200 dark:border-slate-800 bg-slate-100 dark:bg-slate-900">
                    <img
                      src={`${import.meta.env.BASE_URL}${m.photo}`}
                      alt={m.name}
                      className={`h-full w-full object-cover ${m.photoPos} transition-transform duration-500 group-hover:scale-105`}
                    />
                  </div>
                  <div className="p-5">
                    <h3 className="text-lg font-semibold text-slate-900 dark:text-white">{m.name}</h3>
                    <div className="mt-4 flex items-center gap-2.5">
                      <a
                        href={`mailto:${m.email}`}
                        title={m.email}
                        aria-label={`Email ${m.name}`}
                        className="inline-flex h-9 w-9 items-center justify-center rounded-xl border border-slate-200 bg-slate-50 text-slate-600 hover:border-cyan-500/50 hover:bg-cyan-500/10 hover:text-cyan-600 dark:border-slate-800 dark:bg-slate-900 dark:text-slate-300 dark:hover:text-cyan-300 transition-all hover:-translate-y-0.5"
                      >
                        <Mail className="h-4 w-4" />
                      </a>
                      <a
                        href={m.portfolio}
                        target="_blank"
                        rel="noreferrer"
                        title="CN ePortfolio"
                        aria-label={`${m.name} CN ePortfolio`}
                        className="inline-flex h-9 w-9 items-center justify-center rounded-xl border border-slate-200 bg-slate-50 text-slate-600 hover:border-cyan-500/50 hover:bg-cyan-500/10 hover:text-cyan-600 dark:border-slate-800 dark:bg-slate-900 dark:text-slate-300 dark:hover:text-cyan-300 transition-all hover:-translate-y-0.5"
                      >
                        <GraduationCap className="h-4 w-4" />
                      </a>
                      <a
                        href={m.github}
                        target="_blank"
                        rel="noreferrer"
                        title="GitHub Profile"
                        aria-label={`${m.name} GitHub Profile`}
                        className="inline-flex h-9 w-9 items-center justify-center rounded-xl border border-slate-200 bg-slate-50 text-slate-600 hover:border-cyan-500/50 hover:bg-cyan-500/10 hover:text-cyan-600 dark:border-slate-800 dark:bg-slate-900 dark:text-slate-300 dark:hover:text-cyan-300 transition-all hover:-translate-y-0.5"
                      >
                        <Github className="h-4 w-4" />
                      </a>
                      <a
                        href={m.linkedin}
                        target="_blank"
                        rel="noreferrer"
                        title="LinkedIn Profile"
                        aria-label={`${m.name} LinkedIn Profile`}
                        className="inline-flex h-9 w-9 items-center justify-center rounded-xl border border-slate-200 bg-slate-50 text-slate-600 hover:border-cyan-500/50 hover:bg-cyan-500/10 hover:text-cyan-600 dark:border-slate-800 dark:bg-slate-900 dark:text-slate-300 dark:hover:text-cyan-300 transition-all hover:-translate-y-0.5"
                      >
                        <Linkedin className="h-4 w-4" />
                      </a>
                    </div>
                  </div>
                </div>
              </Reveal>
            ))}
          </div>

          <Reveal delay={140}>
            <div className="group mt-6 overflow-hidden rounded-2xl border border-slate-200 bg-white dark:border-slate-800 dark:bg-slate-950 transition-all duration-300 hover:border-cyan-500/40 hover:shadow-lg hover:shadow-cyan-500/10 flex flex-col sm:flex-row sm:items-center">
              <div className="aspect-square w-full sm:h-52 sm:w-52 shrink-0 overflow-hidden border-b sm:border-b-0 sm:border-r border-slate-200 dark:border-slate-800 bg-slate-100 dark:bg-slate-900">
                <img
                  src={`${import.meta.env.BASE_URL}${SUPERVISOR.photo}`}
                  alt={SUPERVISOR.name}
                  className="h-full w-full object-cover object-top transition-transform duration-500 group-hover:scale-105"
                />
              </div>
              <div className="p-6">
                <div className="font-mono text-xs uppercase tracking-wider text-cyan-600 dark:text-cyan-400">{SUPERVISOR.role}</div>
                <div className="mt-1 text-2xl font-semibold text-slate-900 dark:text-white">{SUPERVISOR.name}</div>
                <div className="mt-4 flex items-center gap-2.5">
                  <a
                    href={`mailto:${SUPERVISOR.email}`}
                    title={SUPERVISOR.email}
                    aria-label={`Email ${SUPERVISOR.name}`}
                    className="inline-flex h-10 w-10 items-center justify-center rounded-xl border border-slate-200 bg-slate-50 text-slate-600 hover:border-cyan-500/50 hover:bg-cyan-500/10 hover:text-cyan-600 dark:border-slate-800 dark:bg-slate-900 dark:text-slate-300 dark:hover:text-cyan-300 transition-all hover:-translate-y-0.5"
                  >
                    <Mail className="h-4 w-4" />
                  </a>
                  <a
                    href={SUPERVISOR.portfolio}
                    target="_blank"
                    rel="noreferrer"
                    title="CN ePortfolio"
                    aria-label={`${SUPERVISOR.name} CN ePortfolio`}
                    className="inline-flex h-10 w-10 items-center justify-center rounded-xl border border-slate-200 bg-slate-50 text-slate-600 hover:border-cyan-500/50 hover:bg-cyan-500/10 hover:text-cyan-600 dark:border-slate-800 dark:bg-slate-900 dark:text-slate-300 dark:hover:text-cyan-300 transition-all hover:-translate-y-0.5"
                  >
                    <GraduationCap className="h-4 w-4" />
                  </a>
                  <a
                    href={SUPERVISOR.profile}
                    target="_blank"
                    rel="noreferrer"
                    title="Department Staff Profile"
                    aria-label={`${SUPERVISOR.name} Department Staff Profile`}
                    className="inline-flex h-10 w-10 items-center justify-center rounded-xl border border-slate-200 bg-slate-50 text-slate-600 hover:border-cyan-500/50 hover:bg-cyan-500/10 hover:text-cyan-600 dark:border-slate-800 dark:bg-slate-900 dark:text-slate-300 dark:hover:text-cyan-300 transition-all hover:-translate-y-0.5"
                  >
                    <Globe className="h-4 w-4" />
                  </a>
                  <a
                    href={SUPERVISOR.linkedin}
                    target="_blank"
                    rel="noreferrer"
                    title="LinkedIn Profile"
                    aria-label={`${SUPERVISOR.name} LinkedIn Profile`}
                    className="inline-flex h-10 w-10 items-center justify-center rounded-xl border border-slate-200 bg-slate-50 text-slate-600 hover:border-cyan-500/50 hover:bg-cyan-500/10 hover:text-cyan-600 dark:border-slate-800 dark:bg-slate-900 dark:text-slate-300 dark:hover:text-cyan-300 transition-all hover:-translate-y-0.5"
                  >
                    <Linkedin className="h-4 w-4" />
                  </a>
                </div>
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      {/* Footer / Follow the Project */}
      <footer id="contact" className="relative z-10 border-t border-slate-200 bg-white dark:border-slate-900 dark:bg-slate-950 py-12 text-xs text-slate-500">
        <div className="mx-auto max-w-[1360px] px-4 sm:px-6">
          <div className="flex flex-col items-start justify-between gap-6 sm:flex-row sm:items-center">
            <div>
              <div className="text-sm font-bold text-slate-900 dark:text-slate-200">
                MedFlow · CO3060 (2026)
              </div>
              <p className="mt-1 text-slate-500 dark:text-slate-400">
                Department of Computer Engineering, University of Peradeniya, Sri Lanka
              </p>
            </div>
            <div className="flex flex-wrap items-center gap-5">
              <a href={REPO_URL} target="_blank" rel="noreferrer" className="inline-flex items-center gap-1 hover:text-cyan-600 dark:hover:text-cyan-300 transition">
                <Cpu className="h-3.5 w-3.5" /> GitHub Repository <ExternalLink className="h-3 w-3 opacity-60" />
              </a>
              <a href="http://www.ce.pdn.ac.lk/" target="_blank" rel="noreferrer" className="hover:text-cyan-600 dark:hover:text-cyan-300 transition">
                Dept. of Computer Engineering
              </a>
              <a href="https://eng.pdn.ac.lk/" target="_blank" rel="noreferrer" className="hover:text-cyan-600 dark:hover:text-cyan-300 transition">
                University of Peradeniya
              </a>
            </div>
          </div>
        </div>
      </footer>

      {/* Floating Scroll-to-Top Button */}
      <button
        onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
        aria-label="Scroll to top"
        className={`fixed bottom-6 right-6 z-50 flex h-11 w-11 items-center justify-center rounded-xl border border-cyan-500/40 bg-white/90 dark:bg-slate-900/90 text-cyan-600 dark:text-cyan-300 shadow-lg backdrop-blur transition-all duration-300 hover:bg-cyan-500 hover:text-white dark:hover:text-slate-950 ${showTop ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4 pointer-events-none'
          }`}
      >
        <ArrowUp className="h-5 w-5" />
      </button>
    </div>
  );
}
