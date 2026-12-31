import { useState } from 'react';
import { INFRASTRUCTURE_ROWS } from '../data/projectData';

type RailFilter = 'All' | '12V' | '5V' | '3.3V';

const CATEGORY_RAIL: Record<string, Exclude<RailFilter, 'All'>> = {
  Battery: '12V',
  'Motor Driver': '12V',
  'Stepper Motor': '12V',
  'Power Reg.': '5V',
  Controller: '5V',
  'Force Sensor': '3.3V',
  'ToF Sensor': '3.3V',
  Display: '3.3V',
  Endstops: '3.3V',
};

const RAIL_COLORS: Record<Exclude<RailFilter, 'All'>, { stroke: string; badge: string }> = {
  '12V': { stroke: '#f59e0b', badge: 'text-amber-300 border-amber-500/40 bg-amber-500/10' },
  '5V': { stroke: '#22d3ee', badge: 'text-cyan-300 border-cyan-500/40 bg-cyan-500/10' },
  '3.3V': { stroke: '#10b981', badge: 'text-emerald-300 border-emerald-500/40 bg-emerald-500/10' },
};

export function PowerInfraInteractive() {
  const [rail, setRail] = useState<RailFilter>('All');
  const [hoveredCat, setHoveredCat] = useState<string | null>(null);

  const isCatActive = (cat: string) => {
    if (hoveredCat) return hoveredCat === cat;
    if (rail === 'All') return true;
    return CATEGORY_RAIL[cat] === rail;
  };

  const isRailActive = (r: Exclude<RailFilter, 'All'>) => {
    if (hoveredCat) return CATEGORY_RAIL[hoveredCat] === r;
    if (rail === 'All') return true;
    return rail === r;
  };

  return (
    <div className="animate-tab-in grid gap-6 lg:grid-cols-12">
      {/* Animated Power Distribution Diagram */}
      <div className="lg:col-span-5 rounded-2xl border border-slate-800 bg-slate-900/50 p-5 flex flex-col justify-between">
        <div>
          <div className="flex flex-wrap items-center justify-between gap-2 mb-4">
            <div>
              <div className="font-mono text-[11px] uppercase tracking-wider text-amber-400">
                Live Power Topology
              </div>
              <h3 className="text-base font-bold text-white">Isolated Dual-Rail Path</h3>
            </div>
            <span className="inline-flex items-center gap-1.5 rounded-full border border-amber-500/30 bg-amber-500/10 px-2.5 py-0.5 font-mono text-[10px] text-amber-300">
              <span className="h-1.5 w-1.5 rounded-full bg-amber-400 animate-pulse" />
              2A Fused · Common GND
            </span>
          </div>

          <div className="mb-4 flex flex-wrap gap-1.5">
            {(['All', '12V', '5V', '3.3V'] as RailFilter[]).map((r) => (
              <button
                key={r}
                onClick={() => setRail(r)}
                className={`rounded-lg px-2.5 py-1 font-mono text-[11px] transition ${
                  rail === r
                    ? 'bg-cyan-500 text-slate-950 font-semibold'
                    : 'border border-slate-700 bg-slate-950 text-slate-400 hover:text-white'
                }`}
              >
                {r === 'All' ? 'All Rails' : `${r} Rail`}
              </button>
            ))}
          </div>
        </div>

        {/* SVG Power Flow */}
        <div className="relative mx-auto w-full max-w-[380px]">
          <svg viewBox="0 0 380 390" className="w-full h-auto">
            <defs>
              <filter id="pwGlow" x="-40%" y="-40%" width="180%" height="180%">
                <feGaussianBlur stdDeviation="2.5" result="blur" />
                <feMerge>
                  <feMergeNode in="blur" />
                  <feMergeNode in="SourceGraphic" />
                </feMerge>
              </filter>
            </defs>

            {/* 12V Battery + Fuse */}
            <g opacity={isCatActive('Battery') || rail === 'All' ? 1 : 0.3} className="transition-opacity duration-300">
              <rect x="115" y="12" width="150" height="44" rx="10" fill="#0f172a" stroke="#f59e0b" strokeWidth="1.6" />
              <text x="190" y="31" textAnchor="middle" fill="#fde68a" fontSize="10.5" fontFamily="monospace" fontWeight="700">
                12V Battery / Supply
              </text>
              <text x="190" y="46" textAnchor="middle" fill="#94a3b8" fontSize="8" fontFamily="monospace">
                2A Fuse + Main Switch
              </text>
            </g>

            {/* Split Paths from Battery */}
            {/* Rail A: 12V Motor Branch */}
            <g opacity={isRailActive('12V') ? 1 : 0.22} className="transition-opacity duration-300">
              <path
                d="M145 56 L145 86 L82 86 L82 112"
                fill="none"
                stroke="#f59e0b"
                strokeWidth="1.8"
                className="animate-flow-line"
              />
              <circle r="2.6" fill="#f59e0b" filter="url(#pwGlow)">
                <animateMotion dur="1.8s" repeatCount="indefinite" path="M145 56 L145 86 L82 86 L82 112" />
              </circle>
              <text x="95" y="79" fill="#fbbf24" fontSize="8" fontFamily="monospace">RAIL A: 12V</text>

              {/* TMC2209 */}
              <rect
                x="18"
                y="112"
                width="128"
                height="48"
                rx="10"
                fill="#0f172a"
                stroke={hoveredCat === 'Motor Driver' ? '#fff' : '#f59e0b'}
                strokeWidth={hoveredCat === 'Motor Driver' ? '2' : '1.4'}
              />
              <text x="82" y="133" textAnchor="middle" fill="#f8fafc" fontSize="10" fontFamily="monospace" fontWeight="700">
                TMC2209 Driver
              </text>
              <text x="82" y="148" textAnchor="middle" fill="#94a3b8" fontSize="7.5" fontFamily="monospace">
                VM 12V + 100µF Cap
              </text>

              {/* TMC2209 -> NEMA 17 */}
              <line x1="82" y1="160" x2="82" y2="196" stroke="#f59e0b" strokeWidth="1.8" className="animate-flow-line" />
              <circle r="2.5" fill="#fbbf24" filter="url(#pwGlow)">
                <animate attributeName="cy" values="160;196" dur="1.2s" repeatCount="indefinite" />
                <animate attributeName="cx" values="82;82" dur="1.2s" repeatCount="indefinite" />
              </circle>

              {/* NEMA 17 */}
              <rect
                x="18"
                y="196"
                width="128"
                height="48"
                rx="10"
                fill="#0f172a"
                stroke={hoveredCat === 'Stepper Motor' ? '#fff' : '#f59e0b'}
                strokeWidth={hoveredCat === 'Stepper Motor' ? '2' : '1.4'}
              />
              <text x="82" y="217" textAnchor="middle" fill="#f8fafc" fontSize="10" fontFamily="monospace" fontWeight="700">
                NEMA 17 Stepper
              </text>
              <text x="82" y="232" textAnchor="middle" fill="#94a3b8" fontSize="7.5" fontFamily="monospace">
                12V · 0.3–0.8A · T8
              </text>
            </g>

            {/* Rail B: LM2596 -> ESP32 */}
            <g opacity={isRailActive('5V') ? 1 : 0.22} className="transition-opacity duration-300">
              <path
                d="M235 56 L235 86 L296 86 L296 112"
                fill="none"
                stroke="#22d3ee"
                strokeWidth="1.8"
                className="animate-flow-line"
              />
              <circle r="2.6" fill="#22d3ee" filter="url(#pwGlow)">
                <animateMotion dur="1.8s" repeatCount="indefinite" path="M235 56 L235 86 L296 86 L296 112" />
              </circle>
              <text x="236" y="79" fill="#22d3ee" fontSize="8" fontFamily="monospace">RAIL B: 12V→5V</text>

              {/* LM2596 Buck */}
              <rect
                x="232"
                y="112"
                width="130"
                height="48"
                rx="10"
                fill="#0f172a"
                stroke={hoveredCat === 'Power Reg.' ? '#fff' : '#22d3ee'}
                strokeWidth={hoveredCat === 'Power Reg.' ? '2' : '1.4'}
              />
              <text x="297" y="133" textAnchor="middle" fill="#f8fafc" fontSize="10" fontFamily="monospace" fontWeight="700">
                LM2596 Buck
              </text>
              <text x="297" y="148" textAnchor="middle" fill="#94a3b8" fontSize="7.5" fontFamily="monospace">
                Regulated 5.00V Out
              </text>

              {/* LM2596 -> ESP32 */}
              <line x1="297" y1="160" x2="297" y2="196" stroke="#22d3ee" strokeWidth="1.8" className="animate-flow-line" />
              <circle r="2.5" fill="#22d3ee" filter="url(#pwGlow)">
                <animate attributeName="cy" values="160;196" dur="1.2s" repeatCount="indefinite" />
                <animate attributeName="cx" values="297;297" dur="1.2s" repeatCount="indefinite" />
              </circle>

              {/* ESP32 */}
              <rect
                x="232"
                y="196"
                width="130"
                height="48"
                rx="10"
                fill="#0f172a"
                stroke={hoveredCat === 'Controller' ? '#fff' : '#22d3ee'}
                strokeWidth={hoveredCat === 'Controller' ? '2' : '1.4'}
              />
              <text x="297" y="217" textAnchor="middle" fill="#f8fafc" fontSize="10" fontFamily="monospace" fontWeight="700">
                ESP32 / S3 MCU
              </text>
              <text x="297" y="232" textAnchor="middle" fill="#94a3b8" fontSize="7.5" fontFamily="monospace">
                5V In → 3.3V LDO
              </text>
            </g>

            {/* 3.3V Sensors & Display Bus */}
            <g opacity={isRailActive('3.3V') ? 1 : 0.22} className="transition-opacity duration-300">
              <path
                d="M297 244 L297 272 L190 272"
                fill="none"
                stroke="#10b981"
                strokeWidth="1.8"
                className="animate-flow-line"
              />
              <circle r="2.5" fill="#10b981" filter="url(#pwGlow)">
                <animateMotion dur="1.5s" repeatCount="indefinite" path="M297 244 L297 272 L190 272" />
              </circle>
              <text x="242" y="266" fill="#34d399" fontSize="8" fontFamily="monospace">3.3V BUS</text>

              {/* 4 Peripheral Nodes */}
              {[
                { cat: 'Force Sensor', label: 'HX711 + Load Cell', sub: '3.3V · ~2 mA', x: 18, y: 292 },
                { cat: 'ToF Sensor', label: 'VL53L0X ToF', sub: '3.3V · ~20 mA', x: 198, y: 292 },
                { cat: 'Display', label: '2.4" ILI9341 TFT', sub: '3.3V · 80–120 mA', x: 18, y: 340 },
                { cat: 'Endstops', label: '2× Limit Switches', sub: '3.3V GPIO Logic', x: 198, y: 340 },
              ].map((node) => (
                <g key={node.cat}>
                  <rect
                    x={node.x}
                    y={node.y}
                    width="164"
                    height="38"
                    rx="8"
                    fill="#0f172a"
                    stroke={hoveredCat === node.cat ? '#fff' : '#10b981'}
                    strokeWidth={hoveredCat === node.cat ? '2' : '1.2'}
                  />
                  <text
                    x={node.x + 82}
                    y={node.y + 16}
                    textAnchor="middle"
                    fill="#f8fafc"
                    fontSize="9"
                    fontFamily="monospace"
                    fontWeight="600"
                  >
                    {node.label}
                  </text>
                  <text x={node.x + 82} y={node.y + 29} textAnchor="middle" fill="#6ee7b7" fontSize="7.5" fontFamily="monospace">
                    {node.sub}
                  </text>
                </g>
              ))}
            </g>
          </svg>
        </div>

        <p className="mt-2 text-center font-mono text-[11px] text-slate-500">
          Hover any row or select a voltage rail to trace power flow
        </p>
      </div>

      {/* Infrastructure Table */}
      <div className="lg:col-span-7 space-y-4">
        <div className="overflow-hidden rounded-2xl border border-slate-800 bg-slate-900/40">
          <div className="overflow-x-auto">
            <table className="w-full text-left text-sm">
              <thead className="border-b border-slate-800 bg-slate-900/80 text-xs uppercase text-slate-400 font-mono">
                <tr>
                  <th className="px-4 py-3.5">Category</th>
                  <th className="px-4 py-3.5">Part</th>
                  <th className="px-4 py-3.5">Voltage / Current</th>
                  <th className="px-4 py-3.5">Powered From</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-800/70">
                {INFRASTRUCTURE_ROWS.map((row) => {
                  const active = isCatActive(row.category);
                  const r = CATEGORY_RAIL[row.category] ?? '5V';
                  return (
                    <tr
                      key={row.category}
                      onMouseEnter={() => setHoveredCat(row.category)}
                      onMouseLeave={() => setHoveredCat(null)}
                      className={`cursor-pointer transition-all duration-200 ${
                        active ? 'bg-slate-900/70 opacity-100' : 'opacity-35'
                      } hover:bg-cyan-950/30`}
                    >
                      <td className="px-4 py-3">
                        <span className={`rounded-md border px-2 py-0.5 font-mono text-xs ${RAIL_COLORS[r].badge}`}>
                          {row.category}
                        </span>
                      </td>
                      <td className="px-4 py-3">
                        <div className="font-medium text-white">{row.part}</div>
                        <div className="text-xs text-slate-400">{row.role}</div>
                      </td>
                      <td className="px-4 py-3 font-mono text-xs text-slate-300 whitespace-nowrap">{row.power}</td>
                      <td className="px-4 py-3 text-xs text-slate-400 whitespace-nowrap">{row.source}</td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        </div>

        <div className="rounded-xl border border-cyan-500/30 bg-cyan-950/20 px-4 py-3 font-mono text-xs text-cyan-200">
          Power Path: 12 V Bat (+) → Fuse 2 A → Switch → [Rail A: TMC2209 VM (+ 100 µF cap)] | [Rail B: LM2596 → 5.00 V → ESP32 → 3.3 V Sensors & TFT]
        </div>
      </div>
    </div>
  );
}
