import { useState } from 'react';
import { PINOUT_ROWS } from '../data/projectData';

type Subsystem = 'All' | 'Motion' | 'Safety' | 'Sensors' | 'HMI';

interface PinNode {
  gpio: number;
  side: 'left' | 'right';
  slot: number;
  subsystem: Exclude<Subsystem, 'All'>;
  label: string;
}

const PIN_NODES: PinNode[] = [
  // Left header pins
  { gpio: 4, side: 'left', slot: 0, subsystem: 'Sensors', label: 'HX711 DOUT' },
  { gpio: 5, side: 'left', slot: 1, subsystem: 'Sensors', label: 'HX711 SCK' },
  { gpio: 6, side: 'left', slot: 2, subsystem: 'Safety', label: 'HOME SW' },
  { gpio: 7, side: 'left', slot: 3, subsystem: 'Safety', label: 'EOT SW' },
  { gpio: 16, side: 'left', slot: 4, subsystem: 'Motion', label: 'STEP' },
  { gpio: 17, side: 'left', slot: 5, subsystem: 'Motion', label: 'DIR' },
  { gpio: 18, side: 'left', slot: 6, subsystem: 'Motion', label: 'ENABLE' },
  // Right header pins
  { gpio: 1, side: 'right', slot: 0, subsystem: 'Sensors', label: 'I2C SDA' },
  { gpio: 2, side: 'right', slot: 1, subsystem: 'Sensors', label: 'I2C SCL' },
  { gpio: 9, side: 'right', slot: 2, subsystem: 'HMI', label: 'TFT DC' },
  { gpio: 10, side: 'right', slot: 3, subsystem: 'HMI', label: 'TFT CS' },
  { gpio: 11, side: 'right', slot: 4, subsystem: 'HMI', label: 'TFT MOSI' },
  { gpio: 12, side: 'right', slot: 5, subsystem: 'HMI', label: 'TFT SCK' },
  { gpio: 13, side: 'right', slot: 6, subsystem: 'HMI', label: 'TFT MISO' },
  { gpio: 48, side: 'right', slot: 7, subsystem: 'HMI', label: 'WS2812 RGB' },
];

const SUBSYSTEM_COLORS: Record<Exclude<Subsystem, 'All'>, { stroke: string; fill: string; badge: string }> = {
  Motion: { stroke: '#22d3ee', fill: '#06b6d4', badge: 'text-cyan-300 border-cyan-500/40 bg-cyan-500/10' },
  Safety: { stroke: '#fb7185', fill: '#f43f5e', badge: 'text-rose-300 border-rose-500/40 bg-rose-500/10' },
  Sensors: { stroke: '#34d399', fill: '#10b981', badge: 'text-emerald-300 border-emerald-500/40 bg-emerald-500/10' },
  HMI: { stroke: '#a78bfa', fill: '#8b5cf6', badge: 'text-violet-300 border-violet-500/40 bg-violet-500/10' },
};

export function Esp32PinoutInteractive() {
  const [filter, setFilter] = useState<Subsystem>('All');
  const [hoveredRow, setHoveredRow] = useState<string | null>(null);

  const isRowHighlighted = (row: (typeof PINOUT_ROWS)[number]) => {
    if (hoveredRow) return hoveredRow === row.fn;
    if (filter === 'All') return true;
    return row.category === filter;
  };

  const isPinActive = (pin: PinNode) => {
    if (hoveredRow) {
      const row = PINOUT_ROWS.find((r) => r.fn === hoveredRow);
      if (!row) return false;
      const nums = row.gpio.split('/').map((s) => Number(s.trim()));
      return nums.includes(pin.gpio);
    }
    if (filter === 'All') return true;
    return pin.subsystem === filter;
  };

  return (
    <div className="animate-tab-in grid gap-6 lg:grid-cols-12">
      {/* Animated ESP32-S3 Board */}
      <div className="lg:col-span-5 rounded-2xl border border-slate-800 bg-slate-900/50 p-5 flex flex-col justify-between">
        <div>
          <div className="flex flex-wrap items-center justify-between gap-2 mb-4">
            <div>
              <div className="font-mono text-[11px] uppercase tracking-wider text-cyan-400">
                Interactive MCU View
              </div>
              <h3 className="text-base font-bold text-white">ESP32-S3-DevKitC-1</h3>
            </div>
            <span className="inline-flex items-center gap-1.5 rounded-full border border-emerald-500/30 bg-emerald-500/10 px-2.5 py-0.5 font-mono text-[10px] text-emerald-300">
              <span className="h-1.5 w-1.5 rounded-full bg-emerald-400 animate-pulse" />
              240 MHz Dual-Core
            </span>
          </div>

          {/* Subsystem Filter Pills */}
          <div className="mb-4 flex flex-wrap gap-1.5">
            {(['All', 'Motion', 'Safety', 'Sensors', 'HMI'] as Subsystem[]).map((sub) => (
              <button
                key={sub}
                onClick={() => setFilter(sub)}
                className={`rounded-lg px-2.5 py-1 font-mono text-[11px] transition ${
                  filter === sub
                    ? 'bg-cyan-500 text-slate-950 font-semibold'
                    : 'border border-slate-700 bg-slate-950 text-slate-400 hover:text-white'
                }`}
              >
                {sub}
              </button>
            ))}
          </div>
        </div>

        {/* SVG Board */}
        <div className="relative mx-auto w-full max-w-[360px]">
          <svg viewBox="0 0 360 390" className="w-full h-auto drop-shadow-[0_14px_30px_rgba(6,182,212,0.14)]">
            <defs>
              <linearGradient id="pcbGrad" x1="0" y1="0" x2="1" y2="1">
                <stop offset="0%" stopColor="#0f172a" />
                <stop offset="100%" stopColor="#020617" />
              </linearGradient>
              <linearGradient id="shieldGrad" x1="0" y1="0" x2="1" y2="1">
                <stop offset="0%" stopColor="#334155" />
                <stop offset="50%" stopColor="#1e293b" />
                <stop offset="100%" stopColor="#0f172a" />
              </linearGradient>
              <filter id="glow" x="-40%" y="-40%" width="180%" height="180%">
                <feGaussianBlur stdDeviation="3" result="blur" />
                <feMerge>
                  <feMergeNode in="blur" />
                  <feMergeNode in="SourceGraphic" />
                </feMerge>
              </filter>
            </defs>

            {/* PCB Outline */}
            <rect x="85" y="18" width="190" height="354" rx="14" fill="url(#pcbGrad)" stroke="#334155" strokeWidth="2" />

            {/* Mounting Holes */}
            {[
              [100, 34],
              [260, 34],
              [100, 356],
              [260, 356],
            ].map(([cx, cy], i) => (
              <circle key={i} cx={cx} cy={cy} r="5.5" fill="#020617" stroke="#eab308" strokeWidth="1.5" />
            ))}

            {/* ESP32-S3-WROOM-1 RF Shield */}
            <rect x="115" y="36" width="130" height="106" rx="6" fill="url(#shieldGrad)" stroke="#475569" strokeWidth="1.5" />
            {/* PCB Antenna trace */}
            <path d="M135 50 h90 v10 h-70 v10 h70" fill="none" stroke="#64748b" strokeWidth="1.5" strokeLinecap="round" />
            <text x="180" y="96" textAnchor="middle" fill="#cbd5e1" fontSize="11" fontFamily="monospace" fontWeight="700">
              ESP32-S3
            </text>
            <text x="180" y="112" textAnchor="middle" fill="#64748b" fontSize="8.5" fontFamily="monospace">
              WROOM-1 N16R8
            </text>

            {/* Animated Dual-Core Activity Bars */}
            <rect x="142" y="123" width="32" height="5" rx="2.5" fill="#0ea5e9" opacity="0.85">
              <animate attributeName="opacity" values="0.35;1;0.35" dur="1.4s" repeatCount="indefinite" />
            </rect>
            <rect x="186" y="123" width="32" height="5" rx="2.5" fill="#10b981" opacity="0.85">
              <animate attributeName="opacity" values="1;0.35;1" dur="1.4s" repeatCount="indefinite" />
            </rect>

            {/* USB-C Ports at Bottom */}
            <rect x="122" y="346" width="34" height="28" rx="4" fill="#475569" stroke="#94a3b8" strokeWidth="1" />
            <text x="139" y="363" textAnchor="middle" fill="#e2e8f0" fontSize="7" fontFamily="monospace">USB</text>
            <rect x="204" y="346" width="34" height="28" rx="4" fill="#475569" stroke="#94a3b8" strokeWidth="1" />
            <text x="221" y="363" textAnchor="middle" fill="#e2e8f0" fontSize="7" fontFamily="monospace">UART</text>

            {/* BOOT & RST Buttons */}
            <rect x="118" y="316" width="20" height="14" rx="3" fill="#1e293b" stroke="#64748b" />
            <text x="128" y="309" textAnchor="middle" fill="#64748b" fontSize="7" fontFamily="monospace">RST</text>
            <rect x="222" y="316" width="20" height="14" rx="3" fill="#1e293b" stroke="#64748b" />
            <text x="232" y="309" textAnchor="middle" fill="#64748b" fontSize="7" fontFamily="monospace">BOOT</text>

            {/* Animated WS2812 RGB LED (GPIO 48) */}
            <circle cx="180" cy="272" r="9" fill="#0f172a" stroke="#475569" strokeWidth="1.2" />
            <circle cx="180" cy="272" r="5" filter="url(#glow)">
              <animate
                attributeName="fill"
                values="#22d3ee;#10b981;#a78bfa;#22d3ee"
                dur="3.6s"
                repeatCount="indefinite"
              />
            </circle>
            <text x="180" y="293" textAnchor="middle" fill="#94a3b8" fontSize="7.5" fontFamily="monospace">
              RGB (IO48)
            </text>

            {/* Left & Right Header Pins + Animated Signal Traces */}
            {PIN_NODES.map((pin) => {
              const active = isPinActive(pin);
              const palette = SUBSYSTEM_COLORS[pin.subsystem];
              const y = 160 + pin.slot * 21;
              const isLeft = pin.side === 'left';
              const pinX = isLeft ? 95 : 265;
              const traceEndX = isLeft ? 18 : 342;
              const labelX = isLeft ? 14 : 346;

              return (
                <g key={`${pin.side}-${pin.gpio}`} className="transition-opacity duration-300" opacity={active ? 1 : 0.22}>
                  {/* Animated dashed trace */}
                  <line
                    x1={pinX}
                    y1={y}
                    x2={traceEndX}
                    y2={y}
                    stroke={palette.stroke}
                    strokeWidth={active ? '1.6' : '1'}
                    className={active ? 'animate-flow-line' : ''}
                  />
                  {/* Moving signal pulse dot */}
                  {active && (
                    <circle r="2.2" fill={palette.stroke} filter="url(#glow)">
                      <animate
                        attributeName="cx"
                        values={`${pinX};${traceEndX}`}
                        dur="1.6s"
                        repeatCount="indefinite"
                      />
                      <animate attributeName="cy" values={`${y};${y}`} dur="1.6s" repeatCount="indefinite" />
                    </circle>
                  )}
                  {/* Pin pad */}
                  <rect
                    x={pinX - 5}
                    y={y - 5}
                    width="10"
                    height="10"
                    rx="2.5"
                    fill={active ? palette.fill : '#1e293b'}
                    stroke={active ? '#fff' : '#475569'}
                    strokeWidth="1"
                  />
                  {/* External label */}
                  <text
                    x={labelX}
                    y={y - 4}
                    textAnchor={isLeft ? 'start' : 'end'}
                    fill={active ? '#e2e8f0' : '#64748b'}
                    fontSize="8"
                    fontFamily="monospace"
                    fontWeight="600"
                  >
                    {pin.label}
                  </text>
                  <text
                    x={labelX}
                    y={y + 6}
                    textAnchor={isLeft ? 'start' : 'end'}
                    fill={palette.stroke}
                    fontSize="7"
                    fontFamily="monospace"
                  >
                    IO{pin.gpio}
                  </text>
                </g>
              );
            })}
          </svg>
        </div>

        <p className="mt-2 text-center font-mono text-[11px] text-slate-500">
          Hover any row in the table or select a subsystem to trace pins
        </p>
      </div>

      {/* Pinout Table */}
      <div className="lg:col-span-7 overflow-hidden rounded-2xl border border-slate-800 bg-slate-900/40">
        <div className="overflow-x-auto">
          <table className="w-full text-left text-sm">
            <thead className="border-b border-slate-800 bg-slate-900/80 text-xs uppercase text-slate-400 font-mono">
              <tr>
                <th className="px-4 py-3.5">Function</th>
                <th className="px-4 py-3.5">ESP32-S3 GPIO</th>
                <th className="px-4 py-3.5">Subsystem</th>
                <th className="px-4 py-3.5">Notes</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-800/70">
              {PINOUT_ROWS.map((row) => {
                const highlighted = isRowHighlighted(row);
                const badgeClass =
                  SUBSYSTEM_COLORS[row.category as Exclude<Subsystem, 'All'>]?.badge ??
                  'border-slate-700 bg-slate-800 text-slate-300';
                return (
                  <tr
                    key={row.fn}
                    onMouseEnter={() => setHoveredRow(row.fn)}
                    onMouseLeave={() => setHoveredRow(null)}
                    className={`cursor-pointer transition-all duration-200 ${
                      highlighted ? 'bg-slate-900/70 opacity-100' : 'opacity-35'
                    } hover:bg-cyan-950/30`}
                  >
                    <td className="px-4 py-3 font-medium text-white">{row.fn}</td>
                    <td className="px-4 py-3 font-mono text-cyan-300 whitespace-nowrap">GPIO {row.gpio}</td>
                    <td className="px-4 py-3">
                      <span className={`rounded-md border px-2 py-0.5 font-mono text-xs ${badgeClass}`}>
                        {row.category}
                      </span>
                    </td>
                    <td className="px-4 py-3 text-slate-400 text-xs">{row.notes}</td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
