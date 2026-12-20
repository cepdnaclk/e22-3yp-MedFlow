import React from 'react';
import { TelemetryPacket } from './types/telemetry';
import {
  Activity,
  AlertTriangle,
  Gauge
} from 'lucide-react';

export default function App() {
  const device: TelemetryPacket = {
    device_id: 'PUMP-S3-001',
    state: 'IDLE',
    steps: 12450,
    flow_rate_ml_h: 25.0,
    distance_mm: 36.5,
    force_grams: 480.0,
    limit_switches: { home: false, end: false },
    wifi_rssi: -62
  };
  const OCCLUSION_LIMIT = 1800; // Grams threshold

  const isAlarm = device.state.startsWith('ALARM');
  const isForceWarning = device.force_grams >= OCCLUSION_LIMIT * 0.8;

  return (
    <div className="min-h-screen bg-slate-950 text-slate-100 p-6 font-sans">
      {/* Top Header */}
      <header className="max-w-6xl mx-auto flex items-center justify-between pb-6 border-b border-slate-800">
        <div className="flex items-center gap-3">
          <Activity className="w-8 h-8 text-cyan-400" />
          <div>
            <h1 className="text-2xl font-bold tracking-tight">Smart Infusion Telemetry Station</h1>
            <p className="text-xs text-slate-400">Sample telemetry · local demo only</p>
          </div>
        </div>
        <div className="flex items-center gap-4">
          <div className="flex items-center gap-2 px-3 py-1.5 rounded-full bg-amber-950 border border-amber-700 text-xs text-amber-200">
            <span className="w-2.5 h-2.5 rounded-full bg-amber-400" />
            DEMO ONLY · NO DEVICE CONNECTED
          </div>
        </div>
      </header>

      {/* Main Container */}
      <main className="max-w-6xl mx-auto py-6 space-y-6">
        <div className="p-4 rounded-xl bg-amber-950/60 border border-amber-700 text-amber-100 text-sm">
          Sample telemetry · read-only monitoring · no pump controls
        </div>

        <section
          aria-labelledby="warnings-heading"
          className={`p-4 rounded-xl border ${
            isAlarm || isForceWarning
              ? 'bg-rose-950/80 border-rose-600 text-rose-200'
              : 'bg-slate-900/90 border-slate-800 text-slate-300'
          }`}
        >
          <div className="flex items-center gap-3">
            <AlertTriangle className={`w-5 h-5 ${isAlarm || isForceWarning ? 'text-rose-400' : 'text-slate-500'}`} />
            <div>
              <h2 id="warnings-heading" className="text-sm font-semibold">Warnings</h2>
              <p role="status" className="text-sm">
                {isAlarm
                  ? `Safety alarm active: ${device.state}`
                  : isForceWarning
                    ? 'Occlusion force is approaching the configured limit.'
                    : 'No active warnings.'}
              </p>
            </div>
          </div>
        </section>

        <section aria-label="Readings and outputs" className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {/* State Card */}
          <div className="p-4 bg-slate-900/90 rounded-xl border border-slate-800">
            <span className="text-xs text-slate-400 uppercase tracking-wider">Pump State</span>
            <div className="mt-2 flex items-center justify-between">
              <span className={`text-xl font-bold ${isAlarm ? 'text-rose-400' : 'text-emerald-400'}`}>
                {device.state}
              </span>
              <Activity className="w-5 h-5 text-slate-500" />
            </div>
          </div>

          {/* Flow Rate */}
          <div className="p-4 bg-slate-900/90 rounded-xl border border-slate-800">
            <span className="text-xs text-slate-400 uppercase tracking-wider">Flow Rate Output</span>
            <div className="mt-2 text-2xl font-mono font-bold text-emerald-400">
              {device.flow_rate_ml_h?.toFixed(1) ?? 'N/A'}
              <span className="text-xs font-normal text-slate-400 ml-1">mL/h</span>
            </div>
          </div>

          {/* Occlusion Pressure Card */}
          <div className="p-4 bg-slate-900/90 rounded-xl border border-slate-800">
            <span className="text-xs text-slate-400 uppercase tracking-wider">Occlusion Force</span>
            <div className="mt-2 flex items-baseline justify-between">
              <span className={`text-2xl font-mono font-bold ${device.force_grams >= OCCLUSION_LIMIT ? 'text-rose-400' : 'text-cyan-400'}`}>
                {device.force_grams.toFixed(0)} <span className="text-xs font-normal text-slate-400">g</span>
              </span>
              <span className="text-[10px] text-slate-500">Max: {OCCLUSION_LIMIT}g</span>
            </div>
            {/* Pressure Bar */}
            <div className="w-full bg-slate-800 rounded-full h-1.5 mt-3 overflow-hidden">
              <div 
                className={`h-full ${device.force_grams > OCCLUSION_LIMIT * 0.8 ? 'bg-rose-500' : 'bg-cyan-500'}`}
                style={{ width: `${Math.min(100, (device.force_grams / OCCLUSION_LIMIT) * 100)}%` }}
              />
            </div>
          </div>

          {/* Plunger Distance Card */}
          <div className="p-4 bg-slate-900/90 rounded-xl border border-slate-800">
            <span className="text-xs text-slate-400 uppercase tracking-wider">Plunger Travel (ToF)</span>
            <div className="mt-2 flex items-baseline justify-between">
              <span className="text-2xl font-mono font-bold text-amber-400">
                {device.distance_mm >= 0 ? device.distance_mm.toFixed(1) : 'OOR'}{' '}
                <span className="text-xs font-normal text-slate-400">mm</span>
              </span>
              <Gauge className="w-5 h-5 text-slate-500" />
            </div>
          </div>

          {/* Total Steps */}
          <div className="p-4 bg-slate-900/90 rounded-xl border border-slate-800">
            <span className="text-xs text-slate-400 uppercase tracking-wider">ISR Step Count</span>
            <div className="mt-2 flex items-baseline justify-between">
              <span className="text-2xl font-mono font-bold text-purple-400">
                {device.steps.toLocaleString()}
              </span>
              <span className="text-[10px] text-slate-500">1250 Hz</span>
            </div>
          </div>

          {/* Limit Switch Outputs */}
          <div className="p-4 bg-slate-900/90 rounded-xl border border-slate-800">
            <span className="text-xs text-slate-400 uppercase tracking-wider">Limit Switch Outputs</span>
            <div className="mt-3 flex justify-between text-sm">
              <span>Home: <strong className={device.limit_switches.home ? 'text-amber-400' : 'text-slate-300'}>{device.limit_switches.home ? 'ACTIVE' : 'INACTIVE'}</strong></span>
              <span>End: <strong className={device.limit_switches.end ? 'text-amber-400' : 'text-slate-300'}>{device.limit_switches.end ? 'ACTIVE' : 'INACTIVE'}</strong></span>
            </div>
          </div>
        </section>
      </main>
    </div>
  );
}

