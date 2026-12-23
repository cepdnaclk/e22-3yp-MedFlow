import React, { useEffect, useMemo, useRef, useState } from 'react';
import mqtt from 'mqtt';
import {
  Activity,
  AlertTriangle,
  Battery,
  Gauge,
  Menu,
  Moon,
  Pause,
  Play,
  RotateCcw,
  Syringe,
  Sun,
  X,
} from 'lucide-react';
import { LineChart, Line, XAxis, YAxis, CartesianGrid, ReferenceLine, ResponsiveContainer, Tooltip } from 'recharts';
import InfusionWorkspace from './components/InfusionWorkspace';
import { DEMO_PUMP_ID } from './types/infusion';
import type { InfusionSession } from './types/infusion';

type View = 'dashboard' | 'events' | 'infusions';
type Theme = 'dark' | 'light';
type EventLevel = 'info' | 'warning' | 'critical';
type ExperienceMode = 'basic' | 'advanced';
type EventFilter = 'all' | 'warning' | 'critical';
type ChartWindow = 15 | 30 | 60;

interface Telemetry {
  pump_id?: string;
  state: string;
  flow_ml_min: number;
  delivered_ml: number;
  pos_cm: number;
  load_g: number;
  battery_mv?: number;
}

interface Pump {
  id: string;
  status: 'online' | 'offline';
  telemetry: Telemetry | null;
  history: Array<{ time: string; force: number }>;
  lastState: string;
  simulated?: boolean;
}

interface DashboardEvent {
  id: number;
  time: string;
  level: EventLevel;
  message: string;
}

const OCCLUSION_LIMIT_G = 4000;
const GRAMS_TO_NEWTONS = 9.81 / 1000;
const OCCLUSION_LIMIT_N = OCCLUSION_LIMIT_G * GRAMS_TO_NEWTONS;
const MAX_STROKE_CM = 10.5;
const MAX_CHART_POINTS = 60;
const THEME_STORAGE_KEY = 'medflow_theme';
const EXPERIENCE_MODE_STORAGE_KEY = 'medflow_experience_mode';
const SIMULATED_PUMP_ID = 'DEMO-PUMP-01';

function getInitialView(): View {
  const hash = window.location.hash.slice(1);
  if (hash === 'events' || hash === 'infusions') return hash;
  return 'dashboard';
}

function getInitialTheme(): Theme {
  const savedTheme = window.localStorage.getItem(THEME_STORAGE_KEY);
  const theme: Theme = savedTheme === 'light' || savedTheme === 'dark'
    ? savedTheme
    : window.matchMedia('(prefers-color-scheme: light)').matches
      ? 'light'
      : 'dark';
  document.documentElement.dataset.theme = theme;
  return theme;
}

function getInitialExperienceMode(): ExperienceMode {
  return window.localStorage.getItem(EXPERIENCE_MODE_STORAGE_KEY) === 'advanced'
    ? 'advanced'
    : 'basic';
}

function finiteNumber(value: unknown): number {
  const parsed = Number(value);
  return Number.isFinite(parsed) ? parsed : 0;
}

function parseTelemetry(payload: string): Telemetry {
  const value: unknown = JSON.parse(payload);
  if (!value || typeof value !== 'object' || Array.isArray(value)) {
    throw new Error('Telemetry payload must be a JSON object.');
  }

  const data = value as Record<string, unknown>;
  if (typeof data.state !== 'string') {
    throw new Error('Telemetry payload is missing a pump state.');
  }

  return {
    pump_id: typeof data.pump_id === 'string' ? data.pump_id : undefined,
    state: data.state,
    flow_ml_min: finiteNumber(data.flow_ml_min),
    delivered_ml: finiteNumber(data.delivered_ml),
    pos_cm: finiteNumber(data.pos_cm),
    load_g: finiteNumber(data.load_g),
    battery_mv: data.battery_mv === undefined ? undefined : finiteNumber(data.battery_mv),
  };
}

function displayState(state: string | undefined): string {
  if (!state) return 'WAITING';
  return state;
}

function getStateEvent(state: string, pumpId: string): { level: EventLevel; message: string } | null {
  if (state === 'OVERLOAD') return { level: 'critical', message: `${pumpId}: Critical overload reported; motor stopped.` };
  if (state === 'MAX LIMIT') return { level: 'critical', message: `${pumpId}: End-of-travel limit reached.` };
  if (state === 'PUSHING') return { level: 'info', message: `${pumpId}: Infusion active.` };
  if (state === 'PAUSED') return { level: 'warning', message: `${pumpId}: Infusion paused.` };
  if (state === 'READY') return { level: 'info', message: `${pumpId}: Pump ready.` };
  return { level: 'warning', message: `${pumpId}: State changed to ${state}.` };
}

export default function App() {
  const [theme, setTheme] = useState<Theme>(getInitialTheme);
  const [experienceMode, setExperienceMode] = useState<ExperienceMode>(getInitialExperienceMode);
  const [view, setView] = useState<View>(getInitialView);
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [connected, setConnected] = useState(false);
  const [pumps, setPumps] = useState<Record<string, Pump>>({});
  const [selectedPumpId, setSelectedPumpId] = useState<string | null>(null);
  const [manualPumpId, setManualPumpId] = useState('');
  const [events, setEvents] = useState<DashboardEvent[]>([]);
  const [now, setNow] = useState(() => new Date());
  const [activeSession, setActiveSession] = useState<InfusionSession | null>(null);
  const [pendingStopPumpId, setPendingStopPumpId] = useState<string | null>(null);
  const [demoSimulation, setDemoSimulation] = useState(false);
  const [demoPaused, setDemoPaused] = useState(false);
  const [eventFilter, setEventFilter] = useState<EventFilter>('all');
  const [chartWindow, setChartWindow] = useState<ChartWindow>(60);
  const pumpsRef = useRef<Record<string, Pump>>({});
  const clientRef = useRef<ReturnType<typeof mqtt.connect> | null>(null);
  const stopDialogRef = useRef<HTMLDialogElement | null>(null);
  const pumpBeforeDemoRef = useRef<string | null>(null);

  useEffect(() => {
    document.documentElement.dataset.theme = theme;
    window.localStorage.setItem(THEME_STORAGE_KEY, theme);
  }, [theme]);

  useEffect(() => {
    window.localStorage.setItem(EXPERIENCE_MODE_STORAGE_KEY, experienceMode);
    document.documentElement.dataset.mode = experienceMode;
  }, [experienceMode]);

  useEffect(() => {
    const syncViewFromLocation = () => {
      setView(getInitialView());
      setSidebarOpen(false);
    };
    window.addEventListener('hashchange', syncViewFromLocation);
    window.addEventListener('popstate', syncViewFromLocation);
    return () => {
      window.removeEventListener('hashchange', syncViewFromLocation);
      window.removeEventListener('popstate', syncViewFromLocation);
    };
  }, []);

  const addEvent = (level: EventLevel, message: string) => {
    setEvents((current) => [
      { id: Date.now() + Math.random(), time: new Date().toLocaleTimeString('en-GB'), level, message },
      ...current,
    ].slice(0, 100));
  };

  useEffect(() => {
    const timer = window.setInterval(() => setNow(new Date()), 1000);
    return () => window.clearInterval(timer);
  }, []);

  useEffect(() => {
    const savedBroker = window.localStorage.getItem('medflow_broker_ws');
    const brokerHost = window.location.hostname || 'localhost';
    const brokerUrl = savedBroker || `ws://${brokerHost}:9001`;
    const client = mqtt.connect(brokerUrl, {
      clientId: `medflow-frontend-${Math.random().toString(16).slice(2, 8)}`,
      reconnectPeriod: 3000,
      connectTimeout: 5000,
      queueQoSZero: false,
    });
    clientRef.current = client;

    client.on('connect', () => {
      setConnected(true);
      addEvent('info', `Connected to Mosquitto (${brokerUrl}).`);
      client.subscribe(['medflow/+/telemetry', 'medflow/+/status'], (error) => {
        if (error) addEvent('warning', `MQTT subscription failed: ${error.message}`);
      });
    });

    client.on('reconnect', () => setConnected(false));
    client.on('offline', () => {
      setConnected(false);
      addEvent('warning', 'Mosquitto broker is offline; reconnecting.');
    });
    client.on('close', () => setConnected(false));
    client.on('error', (error) => addEvent('warning', `MQTT error: ${error.message}`));

    client.on('message', (topic, payload) => {
      const [root, pumpId, kind] = topic.split('/');
      if (root !== 'medflow' || !pumpId || !kind) return;
      if (pumpId === DEMO_PUMP_ID || pumpId === SIMULATED_PUMP_ID) return;

      if (kind === 'status') {
        const status = payload.toString().trim() === 'online' ? 'online' : 'offline';
        const previous = pumpsRef.current[pumpId];
        if (!previous || previous.status !== status) {
          addEvent(status === 'online' ? 'info' : 'warning', `${pumpId} is ${status}.`);
        }
        pumpsRef.current = {
          ...pumpsRef.current,
          [pumpId]: previous
            ? { ...previous, status }
            : { id: pumpId, status, telemetry: null, history: [], lastState: '' },
        };
        setPumps(pumpsRef.current);
        setSelectedPumpId((current) => current ?? pumpId);
        return;
      }

      if (kind !== 'telemetry') return;

      try {
        const telemetry = parseTelemetry(payload.toString());
        const previous = pumpsRef.current[pumpId];
        const history = [
          ...(previous?.history ?? []),
          {
            time: new Date().toLocaleTimeString('en-GB'),
            force: Number((telemetry.load_g * GRAMS_TO_NEWTONS).toFixed(3)),
          },
        ].slice(-MAX_CHART_POINTS);

        if (previous?.lastState !== telemetry.state) {
          const stateEvent = getStateEvent(telemetry.state, pumpId);
          if (stateEvent) addEvent(stateEvent.level, stateEvent.message);
        }

        pumpsRef.current = {
          ...pumpsRef.current,
          [pumpId]: { id: pumpId, status: 'online', telemetry, history, lastState: telemetry.state },
        };
        setPumps(pumpsRef.current);
        setSelectedPumpId((current) => current ?? pumpId);
      } catch (error) {
        const message = error instanceof Error ? error.message : 'Unknown telemetry parsing error.';
        addEvent('warning', `${pumpId}: Invalid telemetry (${message})`);
      }
    });

    return () => {
      clientRef.current = null;
      client.end(true);
    };
  }, []);

  useEffect(() => {
    if (!demoSimulation) return undefined;

    let sampleIndex = 0;
    const updateDemoTelemetry = () => {
      sampleIndex += 1;
      const previous = pumpsRef.current[SIMULATED_PUMP_ID];
      const previousDelivered = previous?.telemetry?.delivered_ml ?? 0;
      const deliveredMl = demoPaused
        ? previousDelivered
        : Math.min(previousDelivered + 0.08, 36);
      const state = demoPaused ? 'PAUSED' : deliveredMl >= 36 ? 'READY' : 'PUSHING';
      const telemetry: Telemetry = {
        pump_id: SIMULATED_PUMP_ID,
        state,
        flow_ml_min: state === 'PUSHING' ? 2.4 : 0,
        delivered_ml: deliveredMl,
        pos_cm: Number((deliveredMl / 50 * MAX_STROKE_CM).toFixed(2)),
        load_g: Number((1700 + Math.sin(sampleIndex / 4) * 90).toFixed(1)),
        battery_mv: 3920,
      };
      const history = [
        ...(previous?.history ?? []),
        {
          time: new Date().toLocaleTimeString('en-GB'),
          force: Number((telemetry.load_g * GRAMS_TO_NEWTONS).toFixed(3)),
        },
      ].slice(-MAX_CHART_POINTS);
      const nextPumps = {
        ...pumpsRef.current,
        [SIMULATED_PUMP_ID]: {
          id: SIMULATED_PUMP_ID,
          status: 'online' as const,
          telemetry,
          history,
          lastState: state,
          simulated: true,
        },
      };
      pumpsRef.current = nextPumps;
      setPumps(nextPumps);
    };

    updateDemoTelemetry();
    const timer = window.setInterval(updateDemoTelemetry, 1000);
    return () => window.clearInterval(timer);
  }, [demoPaused, demoSimulation]);

  useEffect(() => {
    const dialog = stopDialogRef.current;
    if (pendingStopPumpId) {
      if (dialog && !dialog.open) dialog.showModal();
    } else if (dialog?.open) {
      dialog.close();
    }
  }, [pendingStopPumpId]);

  const selectedPump = selectedPumpId ? pumps[selectedPumpId] : undefined;
  const telemetry = selectedPump?.telemetry;
  const pumpIds = useMemo(() => Object.keys(pumps).sort(), [pumps]);
  const state = telemetry?.state ?? 'READY';
  const forceN = telemetry ? telemetry.load_g * GRAMS_TO_NEWTONS : null;
  const delivered = telemetry?.delivered_ml ?? 0;
  const position = telemetry?.pos_cm ?? 0;
  const flow = telemetry?.flow_ml_min ?? 0;
  const isAlarm = state === 'OVERLOAD' || state === 'MAX LIMIT';
  const isWarning = state === 'PAUSED';
  const battery = telemetry?.battery_mv;
  const chartData = selectedPump?.history ?? [];
  const canEmergencyStop = connected && selectedPump?.status === 'online' && !selectedPump.simulated;
  const visibleEvents = events.filter((event) => eventFilter === 'all' || event.level === eventFilter);
  const visibleChartData = chartData.slice(-chartWindow);

  const selectView = (nextView: View) => {
    const nextHash = nextView === 'dashboard' ? '' : `#${nextView}`;
    if (window.location.hash !== nextHash) {
      window.history.pushState(
        null,
        '',
        `${window.location.pathname}${window.location.search}${nextHash}`,
      );
    }
    setView(nextView);
    setSidebarOpen(false);
  };

  const startDemoSimulation = () => {
    pumpBeforeDemoRef.current = selectedPumpId;
    setDemoPaused(false);
    setDemoSimulation(true);
    setSelectedPumpId(SIMULATED_PUMP_ID);
    addEvent('info', 'DEMO: Started synthetic telemetry. No physical pump is connected.');
  };

  const stopDemoSimulation = () => {
    const realPumps = Object.fromEntries(
      Object.entries(pumpsRef.current).filter(([pumpId]) => pumpId !== SIMULATED_PUMP_ID),
    );
    pumpsRef.current = realPumps;
    setPumps(realPumps);
    setDemoSimulation(false);
    setDemoPaused(false);
    setSelectedPumpId((current) => {
      if (current !== SIMULATED_PUMP_ID) return current;
      const previousPump = pumpBeforeDemoRef.current;
      return previousPump && realPumps[previousPump]
        ? previousPump
        : Object.keys(realPumps).sort()[0] ?? null;
    });
    addEvent('info', 'DEMO: Stopped synthetic telemetry.');
  };

  const toggleDemoPause = () => {
    setDemoPaused((paused) => !paused);
    addEvent('info', `DEMO: Synthetic telemetry ${demoPaused ? 'resumed' : 'paused'}.`);
  };

  const addManualPump = () => {
    const id = manualPumpId.trim();
    if (!id) return;
    if (id === DEMO_PUMP_ID || id === SIMULATED_PUMP_ID) {
      addEvent('warning', 'That pump ID is reserved for demo use.');
      setManualPumpId('');
      return;
    }
    if (!pumpsRef.current[id]) {
      pumpsRef.current = {
        ...pumpsRef.current,
        [id]: { id, status: 'offline', telemetry: null, history: [], lastState: '' },
      };
      setPumps(pumpsRef.current);
    }
    setSelectedPumpId(id);
    setManualPumpId('');
  };

  const requestEmergencyStop = () => {
    if (selectedPump?.simulated) {
      addEvent('warning', 'DEMO: Commands are disabled for simulated telemetry.');
      return;
    }
    if (!selectedPumpId || selectedPump?.status !== 'online') {
      addEvent('warning', 'Select an online pump before requesting an emergency stop.');
      return;
    }
    if (!connected || !clientRef.current?.connected) {
      addEvent('warning', 'Emergency stop unavailable: MQTT is disconnected.');
      return;
    }
    setPendingStopPumpId(selectedPumpId);
  };

  const confirmEmergencyStop = () => {
    const pumpId = pendingStopPumpId;
    const client = clientRef.current;
    if (!pumpId) return;

    if (
      !connected
      || !client?.connected
      || pumpsRef.current[pumpId]?.status !== 'online'
      || pumpsRef.current[pumpId]?.simulated
    ) {
      addEvent('critical', `${pumpId}: Emergency stop was not sent because the pump or MQTT connection is unavailable.`);
      setPendingStopPumpId(null);
      return;
    }

    client.publish(`medflow/${pumpId}/cmd`, JSON.stringify({ action: 'stop' }), { qos: 0 }, (error) => {
      if (error) {
        addEvent('critical', `${pumpId}: Emergency stop command failed to publish (${error.message}).`);
        return;
      }
      addEvent('critical', `${pumpId}: Emergency stop command published. Verify the pump reports stopped.`);
    });
    setPendingStopPumpId(null);
  };

  useEffect(() => {
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') setSidebarOpen(false);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, []);

  return (
    <div className="medflow-app">
      <header className="topbar">
        <div className="topbar-brand">
          <button
            className="sidebar-toggle"
            type="button"
            aria-label={sidebarOpen ? 'Close dashboard navigation' : 'Open dashboard navigation'}
            aria-expanded={sidebarOpen}
            aria-controls="dashboardSidebar"
            onClick={() => setSidebarOpen((open) => !open)}
          >
            <Menu size={20} />
          </button>
            <span className={`pulse-dot ${connected ? 'online' : 'offline'}`} aria-hidden="true" />
          <span className="brand-name">MedFlow</span>
            <span className="brand-subtitle">
              {view === 'events' ? 'Event Log' : view === 'infusions' ? 'Patient Infusion History' : 'Multi-Pump MQTT Control'}
            </span>
        </div>
        <div className="topbar-right">
          <span className="selected-pump">Selected: <b>{selectedPumpId ?? 'none'}</b></span>
          <span className="clock-display">{now.toLocaleTimeString('en-GB')}</span>
          <button
            className="theme-toggle"
            type="button"
            aria-label={`Switch to ${theme === 'dark' ? 'light' : 'dark'} theme`}
            aria-pressed={theme === 'dark'}
            title={`Switch to ${theme === 'dark' ? 'light' : 'dark'} theme`}
            onClick={() => setTheme((current) => current === 'dark' ? 'light' : 'dark')}
          >
            {theme === 'dark'
              ? <Sun size={18} aria-hidden="true" />
              : <Moon size={18} aria-hidden="true" />}
          </button>
          <span className={`connection-badge ${connected ? 'online' : 'offline'}`} title={connected ? 'Connected to Mosquitto' : 'Disconnected from Mosquitto'}>
            <span className="connection-dot" />
            {connected ? 'MQTT LIVE' : 'OFFLINE'}
          </span>
        </div>
      </header>

      <div className="workspace-toolbar">
        <nav className="workspace-nav" aria-label="Main views">
          <button className={view === 'dashboard' ? 'active' : ''} type="button" onClick={() => selectView('dashboard')}>Dashboard</button>
          <button className={view === 'infusions' ? 'active' : ''} type="button" onClick={() => selectView('infusions')}>Infusion sessions</button>
          <button className={view === 'events' ? 'active' : ''} type="button" onClick={() => selectView('events')}>Event log</button>
        </nav>
        <div className="experience-switch" role="group" aria-label="Interface mode">
          <span>Mode</span>
          <button
            type="button"
            aria-pressed={experienceMode === 'basic'}
            className={experienceMode === 'basic' ? 'active' : ''}
            onClick={() => setExperienceMode('basic')}
          >
            Basic
          </button>
          <button
            type="button"
            aria-pressed={experienceMode === 'advanced'}
            className={experienceMode === 'advanced' ? 'active' : ''}
            onClick={() => setExperienceMode('advanced')}
          >
            Advanced
          </button>
        </div>
      </div>

      {demoSimulation && (
        <div className="demo-banner" role="status">
          <Activity size={17} aria-hidden="true" />
          <span><strong>SIMULATION ONLY</strong> — {SIMULATED_PUMP_ID} is synthetic data; no physical pump is connected and commands are disabled.</span>
        </div>
      )}

      <div
        className={`sidebar-backdrop ${sidebarOpen ? 'open' : ''}`}
        aria-hidden="true"
        onClick={() => setSidebarOpen(false)}
      />
      <aside
        id="dashboardSidebar"
        className={`sidebar ${sidebarOpen ? 'open' : ''}`}
        aria-label="Dashboard navigation"
        aria-hidden={!sidebarOpen}
      >
        <div className="sidebar-heading">
          <span>Navigation</span>
          <button className="sidebar-close" type="button" aria-label="Close dashboard navigation" onClick={() => setSidebarOpen(false)}>
            <X size={20} />
          </button>
        </div>
        <nav className="sidebar-nav" aria-label="Dashboard sections">
          <button className={view === 'dashboard' ? 'active' : ''} type="button" onClick={() => selectView('dashboard')}>Dashboard</button>
          <button className={view === 'infusions' ? 'active' : ''} type="button" onClick={() => selectView('infusions')}>Infusion sessions</button>
          <button className={view === 'events' ? 'active' : ''} type="button" onClick={() => selectView('events')}>Event log</button>
        </nav>
      </aside>

      {view === 'dashboard' && (isAlarm || isWarning || (forceN !== null && forceN >= OCCLUSION_LIMIT_N * 0.8)) && (
        <section className={`alarm-banner ${isAlarm ? 'critical' : 'warning'}`} role="alert">
          <AlertTriangle size={20} />
          <span>
            {isAlarm
              ? `${selectedPumpId ?? 'Pump'} — ${state === 'OVERLOAD' ? 'CRITICAL OVERLOAD — motor stopped' : 'END OF TRAVEL — 10.5 cm limit reached'}`
              : isWarning
                ? `${selectedPumpId ?? 'Pump'} — infusion paused`
                : `${selectedPumpId ?? 'Pump'} — load approaching the occlusion limit`}
          </span>
        </section>
      )}

      {view === 'dashboard' ? (
        <main className={`page dashboard-page ${experienceMode}`}>
          <section className="fleet-bar" aria-label="Pump fleet">
            <div className="fleet-list">
              {pumpIds.length === 0 ? (
                <span className="fleet-empty">Waiting for pumps on <code>medflow/+/telemetry</code>…</span>
              ) : pumpIds.map((pumpId) => {
                const pump = pumps[pumpId];
                return (
                  <button
                    className={`pump-pill ${pumpId === selectedPumpId ? 'active' : ''}`}
                    key={pumpId}
                    type="button"
                    onClick={() => setSelectedPumpId(pumpId)}
                    title={pump.simulated ? 'Synthetic demo telemetry; no physical pump connected.' : `Select ${pumpId}`}
                  >
                    <span className={`pump-dot ${pump.status}`} />
                    <b>{pump.simulated ? `DEMO · ${pumpId}` : pumpId}</b>
                    <span className={`pump-state ${pump.telemetry?.state ?? 'WAIT'}`}>{displayState(pump.telemetry?.state)}</span>
                  </button>
                );
              })}
            </div>
            <form className="pump-picker" onSubmit={(event) => { event.preventDefault(); addManualPump(); }}>
              <input
                aria-label="Pump ID"
                placeholder="pump-01"
                value={manualPumpId}
                onChange={(event) => setManualPumpId(event.target.value)}
              />
              <button type="submit">Select Pump</button>
            </form>
            <div className="demo-simulator-controls">
              {!demoSimulation ? (
                <button className="demo-start-button" type="button" onClick={startDemoSimulation}>
                  <Play size={15} aria-hidden="true" /> Start demo data
                </button>
              ) : (
                <>
                  <button type="button" onClick={toggleDemoPause}>
                    {demoPaused ? <Play size={15} aria-hidden="true" /> : <Pause size={15} aria-hidden="true" />}
                    {demoPaused ? 'Resume demo' : 'Pause demo'}
                  </button>
                  <button className="demo-stop-button" type="button" onClick={stopDemoSimulation}>
                    <RotateCcw size={15} aria-hidden="true" /> Stop demo
                  </button>
                </>
              )}
            </div>
          </section>

          <section className="kpi-grid" aria-label="Pump readings">
            <article className="card kpi-card">
              <div className="card-title">Pump State</div>
              <div className={`kpi-value state-${stateClass(state)}`}>{displayState(state)}</div>
              <div className="kpi-sub">{selectedPumpId ? `${selectedPumpId} · 50 mL Syringe` : '50 mL Syringe'}</div>
            </article>
            <article className="card kpi-card">
              <div className="card-title">Flow Rate</div>
              <div className="kpi-value">{flow.toFixed(1)}</div>
              <div className="kpi-unit">mL / min</div>
            </article>
            <article className="card kpi-card">
              <div className="card-title">Volume Delivered</div>
              <div className="volume-reading">
                <div>
                  <div className="kpi-value">{delivered.toFixed(2)}</div>
                  <div className="kpi-unit">mL</div>
                  <div className="kpi-sub">of 50 mL total</div>
                </div>
                <div className="volume-ring" role="img" aria-label={`${Math.round(Math.min(delivered / 50, 1) * 100)} percent delivered`}>
                  <svg viewBox="0 0 100 100" aria-hidden="true">
                    <circle className="ring-track" cx="50" cy="50" r="45" />
                    <circle className="ring-progress" cx="50" cy="50" r="45" style={{ strokeDashoffset: 283 * (1 - Math.min(delivered / 50, 1)) }} />
                  </svg>
                  <span>{Math.round(Math.min(delivered / 50, 1) * 100)}%</span>
                </div>
              </div>
            </article>
            <article className="card kpi-card">
              <div className="card-title">Plunger Position</div>
              <div className="kpi-value">{position.toFixed(2)}</div>
              <div className="kpi-unit">cm</div>
              <div className="progress-track"><div className="progress-fill" style={{ width: `${Math.min(position / MAX_STROKE_CM, 1) * 100}%` }} /></div>
              <div className="kpi-sub">of {MAX_STROKE_CM} cm</div>
            </article>
          </section>

          <section className="card active-patient-card" aria-label="Active infusion patient">
            <div className="card-title">Active infusion patient</div>
            {activeSession && activeSession.pump_id === selectedPumpId ? (
              <div className="active-patient-summary">
                <strong>{activeSession.patient.full_name}</strong>
                <span>Patient ID: {activeSession.patient.id}</span>
                {activeSession.patient.patient_code && <span>Patient code: {activeSession.patient.patient_code}</span>}
                <span>{activeSession.medication_name} · {activeSession.status} · Pump {activeSession.pump_id}</span>
              </div>
            ) : (
              <p className="infusion-muted">No patient-linked infusion session is recorded for this pump.</p>
            )}
          </section>

          {experienceMode === 'basic' ? (
            <section className="card basic-quick-panel">
              <div className="basic-quick-heading">
                <div>
                  <div className="card-title">Quick actions</div>
                  <p className="kpi-sub">Open patient sessions or review recent system events.</p>
                </div>
                <span className={`session-status ${selectedPump?.status === 'online' ? 'running' : 'none'}`}>
                  {selectedPump?.simulated ? 'Demo data' : selectedPump?.status ?? 'No pump'}
                </span>
              </div>
              <div className="basic-quick-actions">
                <button type="button" onClick={() => selectView('infusions')}>Open infusion sessions</button>
                <button type="button" onClick={() => selectView('events')}>Review event log ({events.length})</button>
              </div>
              <p className="basic-latest-event">
                {events[0] ? `Latest event · ${events[0].time} · ${events[0].message}` : 'No system events yet.'}
              </p>
            </section>
          ) : (
          <section className="main-grid">
            <article className="card chart-card">
              <div className="chart-card-heading">
                <div className="card-title">Load Cell — Live Waveform</div>
                <div className="chart-window-control" role="group" aria-label="Chart sample window">
                  {([15, 30, 60] as const).map((count) => (
                    <button
                      type="button"
                      key={count}
                      className={chartWindow === count ? 'active' : ''}
                      aria-pressed={chartWindow === count}
                      onClick={() => setChartWindow(count)}
                    >
                      {count} points
                    </button>
                  ))}
                </div>
              </div>
              <div className="chart-series-legend" aria-label="Chart series">
                <span><i className="chart-series-line" />Load Force (N)</span>
                <span><i className="chart-series-limit" />Overload Limit</span>
              </div>
              <div className="chart-wrap">
                <ResponsiveContainer width="100%" height="100%">
                  <LineChart data={visibleChartData} margin={{ top: 16, right: 12, bottom: 4, left: 0 }}>
                    <CartesianGrid stroke="var(--chart-grid)" vertical={false} />
                    <XAxis
                      dataKey="time"
                      tick={{ fill: 'var(--chart-label)', fontSize: 11 }}
                      axisLine={{ stroke: 'var(--chart-axis)' }}
                      tickLine={false}
                      interval="preserveStartEnd"
                      minTickGap={18}
                    />
                    <YAxis domain={[0, 50]} tick={{ fill: 'var(--chart-label)', fontSize: 11 }} axisLine={false} tickLine={false} label={{ value: 'Force (N)', angle: -90, position: 'insideLeft', fill: 'var(--muted)', fontSize: 11 }} />
                    <Tooltip
                      labelFormatter={(time) => `Time: ${time}`}
                      contentStyle={{ background: 'var(--chart-tooltip-bg)', borderColor: 'var(--border)', color: 'var(--text-primary)' }}
                    />
                    <ReferenceLine y={OCCLUSION_LIMIT_N} stroke="var(--red)" strokeDasharray="6 4" />
                    <Line type="monotone" dataKey="force" name="Load Force (N)" stroke="var(--accent)" strokeWidth={2} dot={false} isAnimationActive={false} />
                  </LineChart>
                </ResponsiveContainer>
              </div>
              <div className="chart-legend">
                <span>Latest: <b>{forceN === null ? '—' : forceN.toFixed(2)} N</b></span>
                <span>Limit: <b className="limit-value">{OCCLUSION_LIMIT_N.toFixed(1)} N</b></span>
              </div>
            </article>

            <article className="card outputs-card">
              <div className="card-title">Reported Outputs · Read-only</div>
              <div className="output-row">
                <span><Activity size={15} /> Pump output state</span>
                <strong className={isAlarm ? 'text-danger' : ''}>{selectedPump ? displayState(state) : 'NO DATA'}</strong>
              </div>
              <div className="output-row">
                <span><Gauge size={15} /> Flow output</span>
                <strong>{flow.toFixed(1)} mL / min</strong>
              </div>
              <div className="output-row">
                <span><Syringe size={15} /> Plunger position</span>
                <strong>{position.toFixed(2)} / {MAX_STROKE_CM} cm</strong>
              </div>
              <div className="output-row">
                <span><AlertTriangle size={15} /> Occlusion threshold</span>
                <strong>{OCCLUSION_LIMIT_N.toFixed(1)} N</strong>
              </div>
              {battery !== undefined && (
                <div className="output-row">
                  <span><Battery size={15} /> Battery</span>
                  <strong>{(battery / 1000).toFixed(2)} V</strong>
                </div>
              )}
              <button
                className="emergency-stop-button"
                type="button"
                disabled={!canEmergencyStop}
                onClick={requestEmergencyStop}
                title={
                  selectedPump?.simulated
                    ? 'Emergency stop is disabled for simulated data.'
                    : !connected
                    ? 'Connect to Mosquitto to enable emergency stop.'
                    : !selectedPump || selectedPump.status !== 'online'
                      ? 'Select an online pump to enable emergency stop.'
                      : `Send an emergency stop to ${selectedPumpId}.`
                }
              >
                <AlertTriangle size={17} />
                Emergency Stop
              </button>
              <p className="emergency-stop-hint">
                {selectedPump?.simulated
                  ? 'Simulation only. Pump commands are disabled.'
                  : canEmergencyStop
                    ? `Targets ${selectedPumpId} only.`
                    : 'Select an online pump and connect to Mosquitto.'}
              </p>
              <p className="read-only-note">Telemetry and outputs are read-only. Emergency Stop sends a command to the selected pump.</p>
            </article>
          </section>
          )}
        </main>
      ) : view === 'events' ? (
        <main className="page event-page">
          <section className="card event-card">
            <div className="event-heading">
              <div>
                <div className="card-title">Event Log</div>
                <p className="kpi-sub">MQTT connection, pump state changes, and warnings</p>
              </div>
              <span className="event-count">{visibleEvents.length} / {events.length} events</span>
            </div>
            <div className="event-filter-control" role="group" aria-label="Filter events">
              {(['all', 'warning', 'critical'] as const).map((filter) => (
                <button
                  key={filter}
                  type="button"
                  className={eventFilter === filter ? 'active' : ''}
                  aria-pressed={eventFilter === filter}
                  onClick={() => setEventFilter(filter)}
                >
                  {filter === 'all' ? 'All' : filter === 'warning' ? 'Warnings' : 'Critical'}
                </button>
              ))}
            </div>
            {visibleEvents.length === 0 ? (
              <div className="empty-events">{events.length === 0 ? 'No events recorded this session.' : 'No events match this filter.'}</div>
            ) : (
              <div className="event-list" role="log" aria-live="polite">
                {visibleEvents.map((event) => (
                  <article className={`event-row ${event.level}`} key={event.id}>
                    <time>{event.time}</time>
                    <span className="event-indicator" />
                    <p>{event.message}</p>
                  </article>
                ))}
              </div>
            )}
          </section>
        </main>
      ) : null}

      <main className="page infusion-page" hidden={view !== 'infusions'}>
        <InfusionWorkspace
          pumpId={selectedPumpId}
          pumpOnline={selectedPump?.status === 'online' && !selectedPump.simulated}
          pumpState={selectedPump?.simulated ? null : telemetry?.state ?? null}
          deliveredMl={delivered}
          activeSession={activeSession}
          onActiveSessionChange={setActiveSession}
        />
      </main>

      <dialog
        ref={stopDialogRef}
        className="stop-dialog"
        aria-labelledby="stopDialogTitle"
        aria-describedby="stopDialogDescription"
        onCancel={(event) => {
          event.preventDefault();
          setPendingStopPumpId(null);
        }}
      >
        {pendingStopPumpId && (
          <>
            <div className="stop-dialog-icon"><AlertTriangle size={22} /></div>
            <h2 id="stopDialogTitle">Confirm Emergency Stop</h2>
            <p id="stopDialogDescription">
              Send an immediate stop command to <strong>{pendingStopPumpId}</strong>?
              Confirm the pump has stopped using its reported status.
            </p>
            <div className="stop-dialog-actions">
              <button
                className="stop-cancel-button"
                type="button"
                autoFocus
                onClick={() => setPendingStopPumpId(null)}
              >
                Cancel
              </button>
              <button className="stop-confirm-button" type="button" onClick={confirmEmergencyStop}>
                Confirm Stop
              </button>
            </div>
          </>
        )}
      </dialog>
    </div>
  );
}

function stateClass(state: string): string {
  return state.replace(/[^A-Z]/g, '-').toLowerCase();
}
