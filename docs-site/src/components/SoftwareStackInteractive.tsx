import { useState } from 'react';
import { Cpu, Database, Layers } from 'lucide-react';

type StackLayer = 'firmware' | 'backend' | 'frontend';

const LAYER_DETAILS: Record<
  StackLayer,
  { title: string; subtitle: string; color: string; items: string[] }
> = {
  firmware: {
    title: 'PlatformIO & FreeRTOS (ESP32-S3)',
    subtitle: 'Core 1 Real-Time Motion · Core 0 Wi-Fi/MQTT',
    color: 'text-cyan-300 border-cyan-500/40 bg-cyan-500/10',
    items: [
      'FastAccelStepper HW timer ISR (1600 steps/mm)',
      'HX711 load-cell polling + dF/dt occlusion check',
      'VL53L0X ToF syringe outer-diameter detection',
      'ILI9341 TFT + XPT2046 touch + LittleFS audit logs',
    ],
  },
  backend: {
    title: 'Mosquitto + FastAPI + TimescaleDB',
    subtitle: 'Docker Compose Telemetry & Patient APIs',
    color: 'text-sky-300 border-sky-500/40 bg-sky-500/10',
    items: [
      'Eclipse Mosquitto MQTT broker (TCP :1883 / WS :9001)',
      'PostgreSQL 16 + TimescaleDB telemetry hypertable',
      'Alembic schema migrations on container startup',
      'REST + WebSocket endpoints for live ward telemetry & alerts',
    ],
  },
  frontend: {
    title: 'React + TypeScript + Tailwind Dashboard',
    subtitle: 'Ward Fleet Overview & Infusion Sessions',
    color: 'text-indigo-300 border-indigo-500/40 bg-indigo-500/10',
    items: [
      'Basic / Advanced telemetry modes with live charts',
      'Event Log with warning & critical alarm filters',
      'Patient-linked Infusion Sessions & history search',
      'Confirmed Emergency Stop + labeled synthetic demo mode',
    ],
  },
};

export function SoftwareStackInteractive() {
  const [selected, setSelected] = useState<StackLayer>('firmware');
  const detail = LAYER_DETAILS[selected];

  return (
    <div className="animate-tab-in grid gap-6 lg:grid-cols-12">
      {/* Animated Stack Pipeline SVG */}
      <div className="lg:col-span-6 rounded-2xl border border-slate-800 bg-slate-900/50 p-5">
        <div className="mb-3 flex items-center justify-between">
          <div>
            <div className="font-mono text-[11px] uppercase tracking-wider text-cyan-400">
              End-to-End Telemetry Pipeline
            </div>
            <h3 className="text-base font-bold text-white">Click a Layer to Inspect</h3>
          </div>
          <span className="inline-flex items-center gap-1.5 rounded-full border border-cyan-500/30 bg-cyan-500/10 px-2.5 py-0.5 font-mono text-[10px] text-cyan-300">
            <span className="h-1.5 w-1.5 rounded-full bg-cyan-400 animate-pulse" />
            ~1 Hz JSON Stream
          </span>
        </div>

        <svg viewBox="0 0 380 260" className="w-full h-auto">
          <defs>
            <filter id="swGlow" x="-30%" y="-30%" width="160%" height="160%">
              <feGaussianBlur stdDeviation="2.5" result="blur" />
              <feMerge>
                <feMergeNode in="blur" />
                <feMergeNode in="SourceGraphic" />
              </feMerge>
            </filter>
          </defs>

          {/* Flow Lines */}
          <line x1="190" y1="68" x2="190" y2="96" stroke="#22d3ee" strokeWidth="1.8" className="animate-flow-line" />
          <circle r="2.6" fill="#22d3ee" filter="url(#swGlow)">
            <animate attributeName="cx" values="190;190" dur="1.1s" repeatCount="indefinite" />
            <animate attributeName="cy" values="68;96" dur="1.1s" repeatCount="indefinite" />
          </circle>
          <text x="202" y="86" fill="#22d3ee" fontSize="8" fontFamily="monospace">MQTT :1883</text>

          <line x1="190" y1="156" x2="190" y2="184" stroke="#818cf8" strokeWidth="1.8" className="animate-flow-line" />
          <circle r="2.6" fill="#818cf8" filter="url(#swGlow)">
            <animate attributeName="cx" values="190;190" dur="1.1s" repeatCount="indefinite" />
            <animate attributeName="cy" values="156;184" dur="1.1s" repeatCount="indefinite" />
          </circle>
          <text x="202" y="174" fill="#a5b4fc" fontSize="8" fontFamily="monospace">REST / WS :9001</text>

          {/* Node 1: Firmware */}
          <g onClick={() => setSelected('firmware')} className="cursor-pointer">
            <rect
              x="36"
              y="14"
              width="308"
              height="54"
              rx="12"
              fill={selected === 'firmware' ? '#083344' : '#0f172a'}
              stroke={selected === 'firmware' ? '#ffffff' : '#06b6d4'}
              strokeWidth={selected === 'firmware' ? '2' : '1.4'}
            />
            <text x="190" y="37" textAnchor="middle" fill="#f8fafc" fontSize="11" fontFamily="monospace" fontWeight="700">
              1. Edge Firmware (PlatformIO · FreeRTOS)
            </text>
            <text x="190" y="53" textAnchor="middle" fill="#67e8f9" fontSize="8.5" fontFamily="monospace">
              ESP32-S3 · FastAccelStepper · HX711 · VL53L0X
            </text>
          </g>

          {/* Node 2: Backend */}
          <g onClick={() => setSelected('backend')} className="cursor-pointer">
            <rect
              x="36"
              y="96"
              width="308"
              height="60"
              rx="12"
              fill={selected === 'backend' ? '#0c4a6e' : '#0f172a'}
              stroke={selected === 'backend' ? '#ffffff' : '#38bdf8'}
              strokeWidth={selected === 'backend' ? '2' : '1.4'}
            />
            <text x="190" y="121" textAnchor="middle" fill="#f8fafc" fontSize="11" fontFamily="monospace" fontWeight="700">
              2. Docker Backend (FastAPI + TimescaleDB)
            </text>
            <text x="190" y="138" textAnchor="middle" fill="#7dd3fc" fontSize="8.5" fontFamily="monospace">
              Mosquitto · PostgreSQL 16 · Alembic · WebSocket
            </text>
          </g>

          {/* Node 3: Frontend */}
          <g onClick={() => setSelected('frontend')} className="cursor-pointer">
            <rect
              x="36"
              y="184"
              width="308"
              height="58"
              rx="12"
              fill={selected === 'frontend' ? '#1e1b4b' : '#0f172a'}
              stroke={selected === 'frontend' ? '#ffffff' : '#818cf8'}
              strokeWidth={selected === 'frontend' ? '2' : '1.4'}
            />
            <text x="190" y="209" textAnchor="middle" fill="#f8fafc" fontSize="11" fontFamily="monospace" fontWeight="700">
              3. Web Dashboard (React + TypeScript)
            </text>
            <text x="190" y="226" textAnchor="middle" fill="#c7d2fe" fontSize="8.5" fontFamily="monospace">
              Basic/Advanced Views · Event Log · Sessions
            </text>
          </g>
        </svg>
      </div>

      {/* Layer Details */}
      <div className="lg:col-span-6 rounded-2xl border border-slate-800 bg-slate-900/50 p-6 flex flex-col justify-between">
        <div>
          <div className="flex gap-2 mb-5">
            {(
              [
                ['firmware', 'Firmware', Cpu],
                ['backend', 'Backend', Database],
                ['frontend', 'Frontend', Layers],
              ] as const
            ).map(([key, label, Icon]) => (
              <button
                key={key}
                onClick={() => setSelected(key)}
                className={`inline-flex items-center gap-1.5 rounded-lg px-3 py-1.5 text-xs font-medium transition ${
                  selected === key
                    ? 'bg-cyan-500 text-slate-950 font-semibold'
                    : 'border border-slate-700 bg-slate-950 text-slate-400 hover:text-white'
                }`}
              >
                <Icon className="h-3.5 w-3.5" />
                {label}
              </button>
            ))}
          </div>

          <div className={`inline-block rounded-lg border px-2.5 py-1 font-mono text-xs ${detail.color}`}>
            {detail.subtitle}
          </div>
          <h3 className="mt-3 text-xl font-bold text-white">{detail.title}</h3>

          <ul className="mt-4 space-y-2.5 text-sm text-slate-300">
            {detail.items.map((item) => (
              <li key={item} className="flex items-start gap-2.5 rounded-xl border border-slate-800/80 bg-slate-950/60 px-3.5 py-2.5">
                <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-cyan-400" />
                <span>{item}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </div>
  );
}
