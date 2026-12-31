import { useState } from 'react';
import { AlertOctagon, CheckCircle2, Play, RotateCcw } from 'lucide-react';

type PumpStateId =
  | 'IDLE'
  | 'SETUP'
  | 'RUNNING'
  | 'PAUSED'
  | 'BOLUS'
  | 'OCCLUSION'
  | 'SYRINGE_EMPTY'
  | 'END_OF_TRAVEL'
  | 'LOW_BATTERY'
  | 'SENSOR_FAULT';

interface StateMeta {
  id: PumpStateId;
  group: 'op' | 'fault';
  motor: string;
  alarm: string;
  desc: string;
  next: { label: string; target: PumpStateId }[];
}

const STATE_INFO: Record<PumpStateId, StateMeta> = {
  IDLE: {
    id: 'IDLE',
    group: 'op',
    motor: 'DISABLED',
    alarm: 'NONE (Green Ready)',
    desc: 'System booted and waiting for syringe insertion via VL53L0X ToF sensor.',
    next: [{ label: 'Syringe Detected (VL53L0X)', target: 'SETUP' }],
  },
  SETUP: {
    id: 'SETUP',
    group: 'op',
    motor: 'HOLDING',
    alarm: 'NONE',
    desc: 'Operator confirms detected syringe profile and sets target flow rate (mL/hr).',
    next: [
      { label: 'Press START', target: 'RUNNING' },
      { label: 'Unplug VL53L0X', target: 'SENSOR_FAULT' },
      { label: 'Cancel', target: 'IDLE' },
    ],
  },
  RUNNING: {
    id: 'RUNNING',
    group: 'op',
    motor: 'STEPPING (HW Timer ISR)',
    alarm: 'NONE (Green Active)',
    desc: 'Core 1 drives stepper at calculated f_step while monitoring HX711 force & battery ADC.',
    next: [
      { label: 'Press PAUSE', target: 'PAUSED' },
      { label: 'Press BOLUS', target: 'BOLUS' },
      { label: 'Clamp Line (P > P_alarm)', target: 'OCCLUSION' },
      { label: 'Steps >= Full Travel', target: 'SYRINGE_EMPTY' },
      { label: 'Trigger EOT Switch', target: 'END_OF_TRAVEL' },
      { label: 'V_bat < 9.5 V', target: 'LOW_BATTERY' },
    ],
  },
  PAUSED: {
    id: 'PAUSED',
    group: 'op',
    motor: 'STOPPED',
    alarm: 'HOLD (Yellow)',
    desc: 'Infusion temporarily paused by operator; occlusion and battery monitors stay active.',
    next: [
      { label: 'Press RESUME', target: 'RUNNING' },
      { label: 'Cancel to IDLE', target: 'IDLE' },
    ],
  },
  BOLUS: {
    id: 'BOLUS',
    group: 'op',
    motor: 'RAPID STEPPING',
    alarm: 'BOLUS ACTIVE',
    desc: 'Delivers a short rapid burst at elevated rate, then automatically returns to RUNNING.',
    next: [
      { label: 'Bolus Complete', target: 'RUNNING' },
      { label: 'Clamp Line', target: 'OCCLUSION' },
    ],
  },
  OCCLUSION: {
    id: 'OCCLUSION',
    group: 'fault',
    motor: 'EMERGENCY STOP',
    alarm: 'CRITICAL (Buzzer + Red LED + Web Alert)',
    desc: 'Force / Area exceeded P_alarm_threshold. Stepper halted immediately and logged to LittleFS.',
    next: [{ label: 'Acknowledge & Clear', target: 'IDLE' }],
  },
  SYRINGE_EMPTY: {
    id: 'SYRINGE_EMPTY',
    group: 'fault',
    motor: 'STOPPED',
    alarm: 'WARNING / COMPLETE',
    desc: 'Cumulative step count reached full-travel syringe volume.',
    next: [{ label: 'Acknowledge', target: 'IDLE' }],
  },
  END_OF_TRAVEL: {
    id: 'END_OF_TRAVEL',
    group: 'fault',
    motor: 'ISR HARD STOP (< 1 ms)',
    alarm: 'CRITICAL (Buzzer + Red LED)',
    desc: 'Hardware NC limit switch triggered; ISR halts motor independently of firmware state.',
    next: [{ label: 'Acknowledge', target: 'IDLE' }],
  },
  LOW_BATTERY: {
    id: 'LOW_BATTERY',
    group: 'fault',
    motor: 'SAFE_STOP',
    alarm: 'CRITICAL (< 9.5 V)',
    desc: 'Battery ADC dropped below safe operating threshold; motor halted cleanly.',
    next: [{ label: 'Recharge & Acknowledge', target: 'IDLE' }],
  },
  SENSOR_FAULT: {
    id: 'SENSOR_FAULT',
    group: 'fault',
    motor: 'SAFE_STOP',
    alarm: 'CRITICAL (Buzzer + Red LED)',
    desc: 'HX711 or VL53L0X failed to respond within timeout; infusion blocked.',
    next: [{ label: 'Restore Sensor & Reset', target: 'IDLE' }],
  },
};

const NODE_POS: Record<PumpStateId, { x: number; y: number; w: number }> = {
  IDLE: { x: 18, y: 24, w: 84 },
  SETUP: { x: 136, y: 24, w: 88 },
  RUNNING: { x: 258, y: 24, w: 102 },
  PAUSED: { x: 136, y: 106, w: 92 },
  BOLUS: { x: 266, y: 106, w: 90 },
  OCCLUSION: { x: 18, y: 204, w: 104 },
  SYRINGE_EMPTY: { x: 138, y: 204, w: 112 },
  END_OF_TRAVEL: { x: 264, y: 204, w: 112 },
  LOW_BATTERY: { x: 64, y: 278, w: 112 },
  SENSOR_FAULT: { x: 208, y: 278, w: 116 },
};

const EDGES: [PumpStateId, PumpStateId][] = [
  ['IDLE', 'SETUP'],
  ['SETUP', 'RUNNING'],
  ['RUNNING', 'PAUSED'],
  ['PAUSED', 'RUNNING'],
  ['RUNNING', 'BOLUS'],
  ['BOLUS', 'RUNNING'],
  ['RUNNING', 'OCCLUSION'],
  ['RUNNING', 'SYRINGE_EMPTY'],
  ['RUNNING', 'END_OF_TRAVEL'],
  ['RUNNING', 'LOW_BATTERY'],
  ['SETUP', 'SENSOR_FAULT'],
];

export function StateMachineInteractive() {
  const [current, setCurrent] = useState<PumpStateId>('RUNNING');
  const meta = STATE_INFO[current];

  return (
    <div className="animate-tab-in grid gap-6 lg:grid-cols-12">
      {/* Interactive SVG State Graph */}
      <div className="lg:col-span-7 rounded-2xl border border-slate-800 bg-slate-900/50 p-5">
        <div className="mb-3 flex flex-wrap items-center justify-between gap-2">
          <div>
            <div className="font-mono text-[11px] uppercase tracking-wider text-cyan-400">
              Interactive State Simulator
            </div>
            <h3 className="text-base font-bold text-white">Firmware State Transitions</h3>
          </div>
          <button
            onClick={() => setCurrent('IDLE')}
            className="inline-flex items-center gap-1.5 rounded-lg border border-slate-700 bg-slate-950 px-2.5 py-1 font-mono text-[11px] text-slate-300 hover:border-cyan-500/50 hover:text-cyan-300 transition"
          >
            <RotateCcw className="h-3 w-3" />
            Reset to IDLE
          </button>
        </div>

        <svg viewBox="0 0 390 335" className="w-full h-auto">
          <defs>
            <filter id="smGlow" x="-30%" y="-30%" width="160%" height="160%">
              <feGaussianBlur stdDeviation="2.5" result="blur" />
              <feMerge>
                <feMergeNode in="blur" />
                <feMergeNode in="SourceGraphic" />
              </feMerge>
            </filter>
          </defs>

          {/* Transition Edges */}
          {EDGES.map(([from, to], i) => {
            const a = NODE_POS[from];
            const b = NODE_POS[to];
            const x1 = a.x + a.w / 2;
            const y1 = a.y + 18;
            const x2 = b.x + b.w / 2;
            const y2 = b.y + 18;
            const active = current === from || current === to;
            const isFault = STATE_INFO[to].group === 'fault';
            const stroke = isFault ? '#fb7185' : '#22d3ee';
            return (
              <g key={i} opacity={active ? 0.9 : 0.18} className="transition-opacity duration-300">
                <line
                  x1={x1}
                  y1={y1}
                  x2={x2}
                  y2={y2}
                  stroke={stroke}
                  strokeWidth={active ? '1.6' : '1'}
                  className={active ? 'animate-flow-line' : ''}
                />
                {current === from && (
                  <circle r="2.5" fill={stroke} filter="url(#smGlow)">
                    <animate attributeName="cx" values={`${x1};${x2}`} dur="1.4s" repeatCount="indefinite" />
                    <animate attributeName="cy" values={`${y1};${y2}`} dur="1.4s" repeatCount="indefinite" />
                  </circle>
                )}
              </g>
            );
          })}

          {/* Fault Zone Label */}
          <rect x="8" y="178" width="374" height="148" rx="12" fill="rgba(244,63,94,0.03)" stroke="rgba(244,63,94,0.2)" strokeDasharray="4 4" />
          <text x="20" y="194" fill="#fb7185" fontSize="8" fontFamily="monospace" fontWeight="700">
            FAULT & ALARM STATES (SAFE HALT)
          </text>

          {/* State Nodes */}
          {(Object.keys(NODE_POS) as PumpStateId[]).map((id) => {
            const pos = NODE_POS[id];
            const info = STATE_INFO[id];
            const isSelected = current === id;
            const isFault = info.group === 'fault';
            const stroke = isSelected ? '#ffffff' : isFault ? '#f43f5e' : '#06b6d4';
            const fill = isSelected
              ? isFault
                ? '#4c0519'
                : '#083344'
              : '#0f172a';

            return (
              <g
                key={id}
                onClick={() => setCurrent(id)}
                className="cursor-pointer transition-transform duration-200"
              >
                <rect
                  x={pos.x}
                  y={pos.y}
                  width={pos.w}
                  height="36"
                  rx="9"
                  fill={fill}
                  stroke={stroke}
                  strokeWidth={isSelected ? '2' : '1.2'}
                  filter={isSelected ? 'url(#smGlow)' : undefined}
                />
                <text
                  x={pos.x + pos.w / 2}
                  y={pos.y + 21}
                  textAnchor="middle"
                  fill={isSelected ? '#ffffff' : isFault ? '#fda4af' : '#a5f3fc'}
                  fontSize="8.5"
                  fontFamily="monospace"
                  fontWeight="700"
                >
                  {id}
                </text>
              </g>
            );
          })}
        </svg>
      </div>

      {/* State Inspector & Event Triggers */}
      <div className="lg:col-span-5 rounded-2xl border border-slate-800 bg-slate-900/50 p-6 flex flex-col justify-between">
        <div>
          <div className="flex items-center justify-between">
            <span
              className={`inline-flex items-center gap-1.5 rounded-lg border px-2.5 py-1 font-mono text-xs font-bold ${
                meta.group === 'fault'
                  ? 'border-rose-500/40 bg-rose-500/15 text-rose-300'
                  : 'border-cyan-500/40 bg-cyan-500/15 text-cyan-300'
              }`}
            >
              {meta.group === 'fault' ? <AlertOctagon className="h-3.5 w-3.5" /> : <CheckCircle2 className="h-3.5 w-3.5" />}
              {meta.id}
            </span>
            <span className="font-mono text-[11px] text-slate-500">Click any node</span>
          </div>

          <p className="mt-4 text-sm leading-relaxed text-slate-300">{meta.desc}</p>

          <div className="mt-5 space-y-2.5 rounded-xl border border-slate-800 bg-slate-950/70 p-4 font-mono text-xs">
            <div className="flex justify-between gap-2">
              <span className="text-slate-500">MOTOR:</span>
              <span className={meta.group === 'fault' ? 'text-rose-300 font-semibold' : 'text-emerald-300 font-semibold'}>
                {meta.motor}
              </span>
            </div>
            <div className="flex justify-between gap-2">
              <span className="text-slate-500">ALARM:</span>
              <span className="text-slate-200 text-right">{meta.alarm}</span>
            </div>
          </div>
        </div>

        <div className="mt-6">
          <div className="mb-2 font-mono text-[11px] uppercase tracking-wider text-slate-400">
            Trigger Transition
          </div>
          <div className="flex flex-wrap gap-2">
            {meta.next.map((tr) => (
              <button
                key={tr.label}
                onClick={() => setCurrent(tr.target)}
                className="inline-flex items-center gap-1.5 rounded-lg border border-slate-700 bg-slate-950 px-3 py-1.5 text-xs font-medium text-slate-200 hover:border-cyan-500/50 hover:text-cyan-300 transition"
              >
                <Play className="h-3 w-3 text-cyan-400" />
                {tr.label} → <span className="font-mono text-cyan-300">{tr.target}</span>
              </button>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
