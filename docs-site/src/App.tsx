import { useState } from 'react';
import {
  Activity,
  AlertTriangle,
  Cpu,
  Database,
  ExternalLink,
  GitBranch,
  Layers,
  Mail,
  Radio,
  ShieldCheck,
  Syringe,
  Wrench,
} from 'lucide-react';
import { KinematicSimulator } from './components/KinematicSimulator';
import {
  BUDGET_ITEMS,
  FAULT_MATRIX,
  PINOUT_ROWS,
  SUPERVISOR,
  TEAM_MEMBERS,
} from './data/projectData';

type DesignTab = 'pinout' | 'firmware' | 'platform';

const REPO_URL = 'https://github.com/cepdnaclk/e22-3yp-MedFlow';

export default function App() {
  const [activeTab, setActiveTab] = useState<DesignTab>('pinout');
  const totalBudget = BUDGET_ITEMS.reduce((sum, item) => sum + item.cost, 0);

  return (
    <div className="min-h-screen bg-slate-950 text-slate-100">
      {/* Sticky Navbar */}
      <header className="sticky top-0 z-50 border-b border-slate-800/80 bg-slate-950/80 backdrop-blur-md">
        <div className="mx-auto flex max-w-6xl items-center justify-between px-4 py-3 sm:px-6">
          <a href="#top" className="flex items-center gap-2.5">
            <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-gradient-to-br from-cyan-500 to-sky-600 text-slate-950 shadow-lg shadow-cyan-500/20">
              <Syringe className="h-5 w-5" />
            </div>
            <div>
              <span className="text-base font-bold tracking-tight text-white">MedFlow</span>
              <span className="ml-2 hidden rounded-full border border-cyan-500/30 bg-cyan-500/10 px-2 py-0.5 font-mono text-[10px] text-cyan-300 sm:inline-block">
                CO3060 · 3YP
              </span>
            </div>
          </a>

          <nav className="hidden items-center gap-6 text-sm text-slate-300 md:flex">
            <a href="#overview" className="hover:text-cyan-300 transition">Overview</a>
            <a href="#architecture" className="hover:text-cyan-300 transition">Architecture</a>
            <a href="#designs" className="hover:text-cyan-300 transition">Design</a>
            <a href="#testing" className="hover:text-cyan-300 transition">Testing</a>
            <a href="#budget" className="hover:text-cyan-300 transition">Budget</a>
            <a href="#team" className="hover:text-cyan-300 transition">Team</a>
          </nav>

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
        </div>
      </header>

      {/* Hero Section */}
      <section id="top" className="relative overflow-hidden border-b border-slate-900 bg-grid-pattern">
        <div className="pointer-events-none absolute inset-0 bg-gradient-to-b from-cyan-500/10 via-transparent to-slate-950" />
        <div className="relative mx-auto max-w-6xl px-4 py-16 sm:px-6 lg:py-24">
          <div className="grid items-center gap-12 lg:grid-cols-12">
            <div className="lg:col-span-6 space-y-6">
              <div className="inline-flex items-center gap-2 rounded-full border border-cyan-500/30 bg-cyan-500/10 px-3.5 py-1 text-xs font-medium text-cyan-300">
                <span className="h-2 w-2 rounded-full bg-cyan-400" />
                University of Peradeniya · Dept. of Computer Engineering
              </div>

              <h1 className="text-4xl font-extrabold tracking-tight text-white sm:text-5xl leading-[1.12]">
                Smart Syringe Infusion Pump with{' '}
                <span className="bg-gradient-to-r from-cyan-400 to-sky-400 bg-clip-text text-transparent">
                  Remote Telemetry
                </span>
              </h1>

              <p className="text-base leading-relaxed text-slate-300 sm:text-lg">
                <strong>MedFlow</strong> is an educational dual-core ESP32-S3 syringe infusion pump
                prototype featuring deterministic stepper actuation, ToF syringe diameter detection,
                pressure-scaled occlusion alarms, and real-time MQTT + TimescaleDB monitoring.
              </p>

              {/* Key Stats */}
              <div className="grid grid-cols-3 gap-3 pt-1">
                <div className="rounded-xl border border-slate-800 bg-slate-900/70 p-3">
                  <div className="font-mono text-lg font-bold text-cyan-300">1600</div>
                  <div className="text-xs text-slate-400">steps / mm resolution</div>
                </div>
                <div className="rounded-xl border border-slate-800 bg-slate-900/70 p-3">
                  <div className="font-mono text-lg font-bold text-cyan-300">5–200</div>
                  <div className="text-xs text-slate-400">mL/hr flow range</div>
                </div>
                <div className="rounded-xl border border-slate-800 bg-slate-900/70 p-3">
                  <div className="font-mono text-lg font-bold text-cyan-300">≤ 5%</div>
                  <div className="text-xs text-slate-400">gravimetric tolerance</div>
                </div>
              </div>

              <div className="flex flex-wrap items-center gap-3 pt-2">
                <a
                  href="#architecture"
                  className="inline-flex items-center gap-2 rounded-xl bg-cyan-500 px-5 py-2.5 text-sm font-semibold text-slate-950 shadow-lg shadow-cyan-500/25 hover:bg-cyan-400 transition"
                >
                  Explore Architecture
                </a>
                <a
                  href={REPO_URL}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-2 rounded-xl border border-slate-700 bg-slate-900 px-5 py-2.5 text-sm font-semibold text-slate-200 hover:border-cyan-500/50 transition"
                >
                  View Source Code
                  <ExternalLink className="h-4 w-4" />
                </a>
              </div>
            </div>

            <div className="lg:col-span-6">
              <KinematicSimulator />
            </div>
          </div>

          {/* Safety Disclaimer Banner */}
          <div className="mt-12 flex items-start gap-3 rounded-2xl border border-rose-500/30 bg-rose-950/20 p-4 text-sm text-rose-200">
            <AlertTriangle className="mt-0.5 h-5 w-5 shrink-0 text-rose-400" />
            <div>
              <span className="font-semibold text-rose-300">Medical Safety Disclaimer:</span>{' '}
              MedFlow is an experimental student prototype tested <strong>exclusively with water</strong>.
              It is not a certified medical device and must never be connected to or used on a human or animal patient.
              Design concepts reference IEC 60601-2-24 for educational study only.
            </div>
          </div>
        </div>
      </section>

      {/* Overview / Features */}
      <section id="overview" className="mx-auto max-w-6xl px-4 py-16 sm:px-6">
        <div className="mb-10 max-w-2xl">
          <div className="font-mono text-xs uppercase tracking-widest text-cyan-400">01 · Overview</div>
          <h2 className="mt-2 text-3xl font-bold text-white">Engineering Highlights</h2>
          <p className="mt-2 text-slate-400">
            Built to bridge precision mechatronics with modern IoT observability while keeping safety-critical motion control isolated on dedicated hardware.
          </p>
        </div>

        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {[
            {
              icon: Activity,
              title: 'Deterministic Stepper Drive',
              desc: 'NEMA 17 + TMC2209 (1/16 µstep) driving a 2 mm-lead T8 screw at 1600 steps/mm via Core 1 hardware timer ISRs.',
            },
            {
              icon: Syringe,
              title: 'VL53L0X Syringe Detection',
              desc: 'Overhead Time-of-Flight laser sensor measures syringe outer diameter in a V-cradle and suggests the inner-area profile.',
            },
            {
              icon: ShieldCheck,
              title: 'Pressure-Scaled Occlusion',
              desc: '5 kg load cell + HX711 evaluates P = F / A so occlusion thresholds scale accurately across 5 mL to 50/60 mL syringes.',
            },
            {
              icon: Wrench,
              title: 'Independent Local Safety',
              desc: 'NC home & end-of-travel microswitch ISRs, local piezo buzzer, WS2812/RGB LEDs, and task watchdogs operate offline.',
            },
            {
              icon: Radio,
              title: 'MQTT & TimescaleDB Stream',
              desc: 'Core 0 publishes ~1 Hz JSON telemetry to Mosquitto; FastAPI ingests into PostgreSQL 16 + TimescaleDB hypertables.',
            },
            {
              icon: Database,
              title: 'React Dashboard & Alerts',
              desc: 'Basic/Advanced telemetry modes, warning/critical Event Log, patient-linked Infusion Sessions, and Telegram push alerts.',
            },
          ].map((f) => (
            <div
              key={f.title}
              className="rounded-2xl border border-slate-800 bg-slate-900/50 p-6 hover:border-cyan-500/40 transition"
            >
              <div className="mb-4 inline-flex h-10 w-10 items-center justify-center rounded-xl bg-cyan-500/10 text-cyan-400">
                <f.icon className="h-5 w-5" />
              </div>
              <h3 className="text-base font-semibold text-white">{f.title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-slate-400">{f.desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Solution Architecture */}
      <section id="architecture" className="border-y border-slate-900 bg-slate-900/30">
        <div className="mx-auto max-w-6xl px-4 py-16 sm:px-6">
          <div className="mb-10 max-w-2xl">
            <div className="font-mono text-xs uppercase tracking-widest text-cyan-400">02 · Solution Architecture</div>
            <h2 className="mt-2 text-3xl font-bold text-white">Three-Tier Decoupled Architecture</h2>
            <p className="mt-2 text-slate-400">
              Real-time actuation and safety interlocks never wait on Wi-Fi, MQTT, or database I/O.
            </p>
          </div>

          <div className="grid gap-6 lg:grid-cols-3">
            {/* Layer 1 */}
            <div className="rounded-2xl border border-cyan-500/30 bg-slate-950 p-6">
              <div className="flex items-center justify-between">
                <span className="font-mono text-xs text-cyan-400">LAYER 1 · EDGE</span>
                <Cpu className="h-5 w-5 text-cyan-400" />
              </div>
              <h3 className="mt-2 text-lg font-bold text-white">ESP32-S3 Dual-Core</h3>
              <div className="mt-4 space-y-3 text-sm">
                <div className="rounded-xl border border-slate-800 bg-slate-900/70 p-3">
                  <div className="font-mono text-xs font-semibold text-emerald-300">Core 1 — Motion & Safety</div>
                  <p className="mt-1 text-xs text-slate-400">
                    HW timer step ISR, HX711 occlusion check, VL53L0X ToF read, limit switch ISRs, ILI9341 TFT.
                  </p>
                </div>
                <div className="rounded-xl border border-slate-800 bg-slate-900/70 p-3">
                  <div className="font-mono text-xs font-semibold text-sky-300">Core 0 — Telemetry</div>
                  <p className="mt-1 text-xs text-slate-400">
                    Non-blocking Wi-Fi & MQTT publishing to <code className="text-slate-300">medflow/&#123;id&#125;/telemetry</code> and status topics.
                  </p>
                </div>
              </div>
            </div>

            {/* Layer 2 */}
            <div className="rounded-2xl border border-sky-500/30 bg-slate-950 p-6">
              <div className="flex items-center justify-between">
                <span className="font-mono text-xs text-sky-400">LAYER 2 · BACKEND</span>
                <Database className="h-5 w-5 text-sky-400" />
              </div>
              <h3 className="mt-2 text-lg font-bold text-white">Dockerized Data Platform</h3>
              <ul className="mt-4 space-y-2.5 text-sm text-slate-300">
                <li className="rounded-xl border border-slate-800 bg-slate-900/70 p-3">
                  <span className="font-semibold text-white">Eclipse Mosquitto</span>
                  <p className="text-xs text-slate-400">MQTT broker on ports 1883 (TCP) & 9001 (WebSocket).</p>
                </li>
                <li className="rounded-xl border border-slate-800 bg-slate-900/70 p-3">
                  <span className="font-semibold text-white">FastAPI Gateway</span>
                  <p className="text-xs text-slate-400">MQTT ingestion, REST endpoints, and live WebSocket streaming.</p>
                </li>
                <li className="rounded-xl border border-slate-800 bg-slate-900/70 p-3">
                  <span className="font-semibold text-white">PostgreSQL 16 + TimescaleDB</span>
                  <p className="text-xs text-slate-400">Time-partitioned telemetry hypertable & Alembic migrations.</p>
                </li>
              </ul>
            </div>

            {/* Layer 3 */}
            <div className="rounded-2xl border border-indigo-500/30 bg-slate-950 p-6">
              <div className="flex items-center justify-between">
                <span className="font-mono text-xs text-indigo-400">LAYER 3 · CLIENT</span>
                <Layers className="h-5 w-5 text-indigo-400" />
              </div>
              <h3 className="mt-2 text-lg font-bold text-white">Dashboard & Notifications</h3>
              <ul className="mt-4 space-y-2.5 text-sm text-slate-300">
                <li className="rounded-xl border border-slate-800 bg-slate-900/70 p-3">
                  <span className="font-semibold text-white">React + TypeScript + Tailwind</span>
                  <p className="text-xs text-slate-400">Basic/Advanced live views, fleet status, and synthetic demo mode.</p>
                </li>
                <li className="rounded-xl border border-slate-800 bg-slate-900/70 p-3">
                  <span className="font-semibold text-white">Infusion Sessions & Event Log</span>
                  <p className="text-xs text-slate-400">Patient-linked session history and warning/critical alarm filtering.</p>
                </li>
                <li className="rounded-xl border border-slate-800 bg-slate-900/70 p-3">
                  <span className="font-semibold text-white">Telegram Bot Alerts</span>
                  <p className="text-xs text-slate-400">Instant push notifications on occlusion, empty, or sensor fault events.</p>
                </li>
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* Hardware & Software Designs */}
      <section id="designs" className="mx-auto max-w-6xl px-4 py-16 sm:px-6">
        <div className="mb-8 flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <div className="font-mono text-xs uppercase tracking-widest text-cyan-400">03 · Hardware & Software</div>
            <h2 className="mt-2 text-3xl font-bold text-white">Technical Design Details</h2>
          </div>

          <div className="inline-flex rounded-xl border border-slate-800 bg-slate-900 p-1">
            {(
              [
                ['pinout', 'ESP32-S3 Pinout'],
                ['firmware', 'State Machine'],
                ['platform', 'Software Stack'],
              ] as const
            ).map(([key, label]) => (
              <button
                key={key}
                onClick={() => setActiveTab(key)}
                className={`rounded-lg px-3.5 py-1.5 text-xs font-medium transition ${
                  activeTab === key
                    ? 'bg-cyan-500 text-slate-950 font-semibold'
                    : 'text-slate-400 hover:text-white'
                }`}
              >
                {label}
              </button>
            ))}
          </div>
        </div>

        {activeTab === 'pinout' && (
          <div className="overflow-hidden rounded-2xl border border-slate-800 bg-slate-900/40">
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
                    <tr key={row.fn} className="hover:bg-slate-900/60">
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

        {activeTab === 'firmware' && (
          <div className="grid gap-6 md:grid-cols-2">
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
                halt the stepper immediately, fire local buzzer/LED alarms, and require operator acknowledgment to return to <code className="text-slate-200">IDLE</code>.
              </p>
            </div>
          </div>
        )}

        {activeTab === 'platform' && (
          <div className="grid gap-6 md:grid-cols-3">
            <div className="rounded-2xl border border-slate-800 bg-slate-900/50 p-6">
              <div className="font-mono text-xs text-cyan-400">FIRMWARE</div>
              <h3 className="mt-1 text-base font-semibold text-white">PlatformIO & FreeRTOS</h3>
              <p className="mt-2 text-sm text-slate-400">
                C++17 on ESP32-S3 with <code className="text-slate-200">FastAccelStepper</code>, <code className="text-slate-200">HX711</code>, <code className="text-slate-200">VL53L0X</code>, and <code className="text-slate-200">TFT_eSPI</code>.
              </p>
            </div>
            <div className="rounded-2xl border border-slate-800 bg-slate-900/50 p-6">
              <div className="font-mono text-xs text-sky-400">BACKEND</div>
              <h3 className="mt-1 text-base font-semibold text-white">FastAPI + TimescaleDB</h3>
              <p className="mt-2 text-sm text-slate-400">
                REST endpoints for patients and infusion sessions, Alembic schema migrations, and WebSocket telemetry relay.
              </p>
            </div>
            <div className="rounded-2xl border border-slate-800 bg-slate-900/50 p-6">
              <div className="font-mono text-xs text-indigo-400">FRONTEND</div>
              <h3 className="mt-1 text-base font-semibold text-white">React + TypeScript</h3>
              <p className="mt-2 text-sm text-slate-400">
                Live MQTT-WebSocket fleet dashboard, Basic/Advanced views, Event Log filters, and confirmed Emergency Stop.
              </p>
            </div>
          </div>
        )}
      </section>

      {/* Testing & Validation */}
      <section id="testing" className="border-y border-slate-900 bg-slate-900/30">
        <div className="mx-auto max-w-6xl px-4 py-16 sm:px-6">
          <div className="mb-10 max-w-2xl">
            <div className="font-mono text-xs uppercase tracking-widest text-cyan-400">04 · Testing & Validation</div>
            <h2 className="mt-2 text-3xl font-bold text-white">Gravimetric & Fail-Safe Verification</h2>
            <p className="mt-2 text-slate-400">
              All physical tests use degassed water (1 mL ≈ 1 g) on a calibrated digital scale with a ±5% accuracy target across 10–100 mL/hr.
            </p>
          </div>

          <div className="overflow-hidden rounded-2xl border border-slate-800 bg-slate-950">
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
                    <tr key={row.test} className="hover:bg-slate-900/50">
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
        </div>
      </section>

      {/* Budget */}
      <section id="budget" className="mx-auto max-w-6xl px-4 py-16 sm:px-6">
        <div className="mb-8 flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <div className="font-mono text-xs uppercase tracking-widest text-cyan-400">05 · Detailed Budget</div>
            <h2 className="mt-2 text-3xl font-bold text-white">Bill of Materials</h2>
          </div>
          <div className="rounded-xl border border-cyan-500/30 bg-cyan-500/10 px-4 py-2 font-mono text-sm text-cyan-300">
            Estimated Total: <strong>~USD {totalBudget.toFixed(2)}</strong>
          </div>
        </div>

        <div className="overflow-hidden rounded-2xl border border-slate-800 bg-slate-900/40">
          <div className="overflow-x-auto">
            <table className="w-full text-left text-sm">
              <thead className="border-b border-slate-800 bg-slate-900/80 font-mono text-xs uppercase text-slate-400">
                <tr>
                  <th className="px-5 py-3.5">#</th>
                  <th className="px-5 py-3.5">Component</th>
                  <th className="px-5 py-3.5">Specification</th>
                  <th className="px-5 py-3.5 text-center">Qty</th>
                  <th className="px-5 py-3.5 text-right">Est. Cost (USD)</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-800/70">
                {BUDGET_ITEMS.map((b) => (
                  <tr key={b.id} className="hover:bg-slate-900/60">
                    <td className="px-5 py-3 font-mono text-xs text-slate-500">{b.id}</td>
                    <td className="px-5 py-3 font-medium text-white">{b.item}</td>
                    <td className="px-5 py-3 text-slate-400">{b.spec}</td>
                    <td className="px-5 py-3 text-center font-mono text-slate-300">{b.qty}</td>
                    <td className="px-5 py-3 text-right font-mono text-cyan-300">{b.cost.toFixed(2)}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </section>

      {/* Team */}
      <section id="team" className="border-t border-slate-900 bg-slate-900/30">
        <div className="mx-auto max-w-6xl px-4 py-16 sm:px-6">
          <div className="mb-10 max-w-2xl">
            <div className="font-mono text-xs uppercase tracking-widest text-cyan-400">06 · Team</div>
            <h2 className="mt-2 text-3xl font-bold text-white">Contributors & Supervision</h2>
          </div>

          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {TEAM_MEMBERS.map((m) => (
              <div
                key={m.eNumber}
                className="rounded-2xl border border-slate-800 bg-slate-950 p-5 hover:border-cyan-500/40 transition"
              >
                <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-gradient-to-br from-cyan-500/20 to-sky-500/20 border border-cyan-500/30 font-mono text-sm font-bold text-cyan-300">
                  {m.initials}
                </div>
                <div className="mt-4 font-mono text-xs text-cyan-400">{m.eNumber}</div>
                <h3 className="mt-0.5 text-base font-semibold text-white">{m.name}</h3>
                <a
                  href={`mailto:${m.email}`}
                  className="mt-3 inline-flex items-center gap-1.5 text-xs text-slate-400 hover:text-cyan-300 transition"
                >
                  <Mail className="h-3.5 w-3.5" />
                  {m.email}
                </a>
              </div>
            ))}
          </div>

          <div className="mt-6 rounded-2xl border border-slate-800 bg-slate-950 p-5 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3">
            <div>
              <div className="font-mono text-xs uppercase tracking-wider text-slate-400">{SUPERVISOR.role}</div>
              <div className="mt-1 text-base font-semibold text-white">{SUPERVISOR.name}</div>
            </div>
            <a
              href={`mailto:${SUPERVISOR.email}`}
              className="inline-flex items-center gap-1.5 rounded-lg border border-slate-700 bg-slate-900 px-3.5 py-2 text-xs font-medium text-slate-300 hover:border-cyan-500/50 hover:text-cyan-300 transition"
            >
              <Mail className="h-3.5 w-3.5" />
              {SUPERVISOR.email}
            </a>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-slate-900 bg-slate-950 py-10 text-xs text-slate-500">
        <div className="mx-auto flex max-w-6xl flex-col items-start justify-between gap-4 px-4 sm:flex-row sm:items-center sm:px-6">
          <div>
            <span className="font-semibold text-slate-300">MedFlow · CO3060 3YP (2026)</span> — Department of Computer Engineering, University of Peradeniya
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
    </div>
  );
}
