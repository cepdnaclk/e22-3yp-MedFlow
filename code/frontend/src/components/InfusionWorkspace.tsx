import React, { FormEvent, useCallback, useEffect, useRef, useState } from 'react';
import {
  createDemoInfusionSession,
  createInfusionSession,
  createPatient,
  listInfusionSessions,
  searchPatients,
  updateInfusionSession,
} from '../services/infusionApi';
import { DEMO_PUMP_ID } from '../types/infusion';
import type {
  CreateDemoInfusionSession,
  InfusionSession,
  InfusionStatus,
  Patient,
} from '../types/infusion';
import './InfusionWorkspace.css';

interface Props {
  pumpId: string | null;
  pumpOnline: boolean;
  pumpState: string | null;
  deliveredMl: number;
  activeSession: InfusionSession | null;
  onActiveSessionChange: (session: InfusionSession | null) => void;
}

const activePumpStates = new Set(['INFUSING', 'PUSHING']);
const terminalStatuses = new Set<InfusionStatus>(['completed', 'stopped', 'alarmed']);

function getErrorMessage(error: unknown): string {
  return error instanceof Error ? error.message : 'The request could not be completed.';
}

function formatDateTime(value: string | null): string {
  return value ? new Date(value).toLocaleString() : '—';
}

function formatDuration(seconds: number | null, startedAt: string, active: boolean): string {
  const totalSeconds = seconds ?? (active
    ? Math.max(Math.floor((Date.now() - new Date(startedAt).getTime()) / 1000), 0)
    : null);
  if (totalSeconds === null) return '—';
  const hours = Math.floor(totalSeconds / 3600);
  const minutes = Math.floor((totalSeconds % 3600) / 60);
  const remainingSeconds = totalSeconds % 60;
  return `${hours}h ${minutes}m ${remainingSeconds}s`;
}

export default function InfusionWorkspace({
  pumpId,
  pumpOnline,
  pumpState,
  deliveredMl,
  activeSession,
  onActiveSessionChange,
}: Props) {
  const [patientQuery, setPatientQuery] = useState('');
  const [patients, setPatients] = useState<Patient[]>([]);
  const [patientLoading, setPatientLoading] = useState(false);
  const [patientError, setPatientError] = useState('');
  const [selectedPatient, setSelectedPatient] = useState<Patient | null>(null);
  const [demoMode, setDemoMode] = useState(false);
  const [demoSession, setDemoSession] = useState<InfusionSession | null>(null);
  const [showNewPatient, setShowNewPatient] = useState(false);
  const [newPatientName, setNewPatientName] = useState('');
  const [newPatientCode, setNewPatientCode] = useState('');
  const [medicationName, setMedicationName] = useState('');
  const [flowRate, setFlowRate] = useState('');
  const [targetVolume, setTargetVolume] = useState('');
  const [notes, setNotes] = useState('');
  const [operatorName, setOperatorName] = useState('');
  const [deliveredVolume, setDeliveredVolume] = useState(String(deliveredMl));
  const [saving, setSaving] = useState(false);
  const [formError, setFormError] = useState('');
  const [activeSessionError, setActiveSessionError] = useState('');
  const [historyQuery, setHistoryQuery] = useState('');
  const [dateFrom, setDateFrom] = useState('');
  const [dateTo, setDateTo] = useState('');
  const [history, setHistory] = useState<InfusionSession[]>([]);
  const [historyLoading, setHistoryLoading] = useState(false);
  const [historyError, setHistoryError] = useState('');
  const [historyRevision, setHistoryRevision] = useState(0);
  const [selectedHistory, setSelectedHistory] = useState<InfusionSession | null>(null);
  const historyDetailRef = useRef<HTMLDivElement | null>(null);
  const lastActiveSnapshot = useRef('');
  const displayedSession = demoMode ? demoSession : activeSession;
  const pumpIsActivelyInfusing = demoMode || activePumpStates.has((pumpState ?? '').toUpperCase());

  useEffect(() => {
    if (selectedHistory) {
      historyDetailRef.current?.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
    }
  }, [selectedHistory]);

  useEffect(() => {
    let current = true;
    setPatientLoading(true);
    setPatientError('');
    const timer = window.setTimeout(() => {
      searchPatients(patientQuery)
        .then((results) => {
          if (current) setPatients(results);
        })
        .catch((error: unknown) => {
          if (current) setPatientError(getErrorMessage(error));
        })
        .finally(() => {
          if (current) setPatientLoading(false);
        });
    }, 250);
    return () => {
      current = false;
      window.clearTimeout(timer);
    };
  }, [patientQuery]);

  const refreshActiveSession = useCallback(async () => {
    if (demoMode) {
      try {
        const sessions = await listInfusionSessions({ pumpId: DEMO_PUMP_ID, activeOnly: true, limit: 10 });
        const nextSession = sessions[0] ?? null;
        const snapshot = nextSession
          ? `${nextSession.id}:${nextSession.status}:${nextSession.delivered_ml}`
          : '';
        if (snapshot !== lastActiveSnapshot.current) {
          lastActiveSnapshot.current = snapshot;
          setHistoryRevision((revision) => revision + 1);
        }
        setDemoSession(nextSession);
        if (nextSession) setDeliveredVolume(String(nextSession.delivered_ml));
        setActiveSessionError('');
      } catch (error) {
        setActiveSessionError(getErrorMessage(error));
      }
      return;
    }

    if (!pumpId) {
      onActiveSessionChange(null);
      return;
    }
    try {
      const sessions = await listInfusionSessions({ pumpId, activeOnly: true, limit: 10 });
      const nextSession = sessions[0] ?? null;
      const snapshot = nextSession
        ? `${nextSession.id}:${nextSession.status}:${nextSession.delivered_ml}`
        : '';
      if (snapshot !== lastActiveSnapshot.current) {
        lastActiveSnapshot.current = snapshot;
        setHistoryRevision((revision) => revision + 1);
      }
      onActiveSessionChange(nextSession);
      if (nextSession) setDeliveredVolume(String(nextSession.delivered_ml));
      setActiveSessionError('');
    } catch (error) {
      setActiveSessionError(getErrorMessage(error));
    }
  }, [demoMode, onActiveSessionChange, pumpId]);

  useEffect(() => {
    void refreshActiveSession();
    const timer = window.setInterval(() => void refreshActiveSession(), 5000);
    return () => window.clearInterval(timer);
  }, [refreshActiveSession]);

  useEffect(() => {
    if (selectedHistory) {
      historyDetailRef.current?.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
    }
  }, [selectedHistory]);

  useEffect(() => {
    let current = true;
    if (dateFrom && dateTo && dateFrom > dateTo) {
      setHistoryError('Start date must be on or before end date.');
      setHistory([]);
      setHistoryLoading(false);
      return () => {
        current = false;
      };
    }

    setHistoryLoading(true);
    setHistoryError('');
    const timer = window.setTimeout(() => {
      listInfusionSessions({
        query: historyQuery,
        dateFrom,
        dateTo,
        limit: 100,
      })
        .then((sessions) => {
          if (current) setHistory(sessions);
        })
        .catch((error: unknown) => {
          if (current) setHistoryError(getErrorMessage(error));
        })
        .finally(() => {
          if (current) setHistoryLoading(false);
        });
    }, 200);
    return () => {
      current = false;
      window.clearTimeout(timer);
    };
  }, [dateFrom, dateTo, historyQuery, historyRevision]);

  const choosePatient = (patient: Patient) => {
    setSelectedPatient(patient);
    setPatientQuery(patient.full_name);
    setShowNewPatient(false);
    setPatientError('');
    setFormError('');
  };

  const registerPatient = async () => {
    setPatientError('');
    try {
      const patient = await createPatient({
        full_name: newPatientName.trim(),
        patient_code: newPatientCode.trim() || null,
      });
      choosePatient(patient);
      setNewPatientName('');
      setNewPatientCode('');
      setShowNewPatient(false);
    } catch (error) {
      setPatientError(getErrorMessage(error));
    }
  };

  const saveActiveSession = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setFormError('');
    if (!selectedPatient) {
      setFormError('Select an existing patient or register a new patient before saving.');
      return;
    }
    if (!demoMode && (!pumpId || !pumpOnline)) {
      setFormError('Select an online pump before recording an infusion session.');
      return;
    }
    if (!demoMode && !pumpIsActivelyInfusing) {
      setFormError('The selected pump must report INFUSING before its session can be recorded.');
      return;
    }
    const parsedFlowRate = Number(flowRate);
    const parsedTargetVolume = Number(targetVolume);
    const parsedDeliveredVolume = Number(deliveredVolume);
    if (!medicationName.trim() || !Number.isFinite(parsedFlowRate) || parsedFlowRate <= 0
      || !Number.isFinite(parsedTargetVolume) || parsedTargetVolume <= 0
      || !Number.isFinite(parsedDeliveredVolume) || parsedDeliveredVolume < 0) {
      setFormError('Enter a medication name, positive flow rate and target volume, and a non-negative delivered volume.');
      return;
    }

    setSaving(true);
    try {
      const sessionData: CreateDemoInfusionSession = {
        patient_id: selectedPatient.id,
        medication_name: medicationName.trim(),
        flow_rate_ml_min: parsedFlowRate,
        target_volume_ml: parsedTargetVolume,
        delivered_ml: parsedDeliveredVolume,
        notes: notes.trim() || null,
        operator_name: operatorName.trim() || null,
      };
      let session: InfusionSession;
      if (demoMode) {
        session = await createDemoInfusionSession(sessionData);
        setDemoSession(session);
      } else if (pumpId) {
        session = await createInfusionSession({ ...sessionData, pump_id: pumpId });
        onActiveSessionChange(session);
      } else {
        setFormError('Select an online pump before recording an infusion session.');
        return;
      }
      setDeliveredVolume(String(session.delivered_ml));
      setHistoryRevision((revision) => revision + 1);
    } catch (error) {
      setFormError(getErrorMessage(error));
    } finally {
      setSaving(false);
    }
  };

  const updateSession = async (updates: { status?: InfusionStatus; delivered_ml?: number }) => {
    if (!displayedSession) return;
    setFormError('');
    setSaving(true);
    try {
      const session = await updateInfusionSession(displayedSession.id, updates);
      const activeSessionAfterUpdate = terminalStatuses.has(session.status) ? null : session;
      if (demoMode) setDemoSession(activeSessionAfterUpdate);
      else onActiveSessionChange(activeSessionAfterUpdate);
      setHistoryRevision((revision) => revision + 1);
      setDeliveredVolume(String(session.delivered_ml));
    } catch (error) {
      setFormError(getErrorMessage(error));
    } finally {
      setSaving(false);
    }
  };

  const patientIdentity = (patient: Patient) => (
    <>
      <strong>{patient.full_name}</strong>
      <span>ID: {patient.id}</span>
      {patient.patient_code && <span>Code: {patient.patient_code}</span>}
    </>
  );

  return (
    <div className="infusion-workspace">
      <section className="card infusion-record-card">
        <div className="infusion-heading">
          <div>
            <div className="card-title">Patient-linked infusion session</div>
            <p className="infusion-muted">
              Session recording only. This feature does not send pump commands or configure medication, rate, or volume.
            </p>
          </div>
          <span className={`session-status ${displayedSession ? displayedSession.status : 'none'}`}>
            {displayedSession?.status ?? 'No recorded session'}
          </span>
        </div>

        <div className="demo-mode-control">
          <label>
            <input
              type="checkbox"
              checked={demoMode}
              disabled={Boolean(activeSession) || Boolean(demoSession)}
              onChange={(event) => {
                if (activeSession) return;
                setDemoMode(event.target.checked);
                setFormError('');
                setActiveSessionError('');
              }}
            />
            Use demo pump (no hardware)
          </label>
          <p>
            {demoMode
              ? 'DEMO MODE: use synthetic sample data only. This simulated pump sends no commands and does not represent real telemetry.'
              : 'No real online pump? Enable demo mode to enter synthetic sample sessions.'}
          </p>
        </div>

        {demoMode && <p className="demo-mode-banner" role="status">DEMO PUMP — NO PHYSICAL DEVICE CONNECTED</p>}

        {displayedSession ? (
          <div className="active-session-details">
            <div className="selected-patient">
              {patientIdentity(displayedSession.patient)}
            </div>
            {demoMode && <p className="demo-mode-banner">Sample session only — not real pump activity.</p>}
            <div className="session-facts">
              <span><b>Pump</b>{demoMode ? 'DEMO (no hardware)' : displayedSession.pump_id}</span>
              <span><b>Medication</b>{displayedSession.medication_name}</span>
              <span><b>Rate</b>{displayedSession.flow_rate_ml_min} mL/min</span>
              <span><b>Target</b>{displayedSession.target_volume_ml} mL</span>
              <span><b>Delivered</b>{displayedSession.delivered_ml} mL</span>
              <span><b>Started</b>{formatDateTime(displayedSession.started_at)}</span>
              <span><b>Duration</b>{formatDuration(displayedSession.duration_seconds, displayedSession.started_at, true)}</span>
            </div>
            <div className="session-update-row">
              <label>
                Recorded delivered volume (mL)
                <input
                  type="number"
                  min="0"
                  step="any"
                  value={deliveredVolume}
                  onChange={(event) => setDeliveredVolume(event.target.value)}
                />
              </label>
              <button
                type="button"
                disabled={saving || !Number.isFinite(Number(deliveredVolume)) || Number(deliveredVolume) < 0}
                onClick={() => void updateSession({ delivered_ml: Number(deliveredVolume) })}
              >
                Save volume
              </button>
              {displayedSession.status === 'paused' ? (
                <button type="button" disabled={saving} onClick={() => void updateSession({ status: 'running' })}>
                  Resume record
                </button>
              ) : (
                <button type="button" disabled={saving} onClick={() => void updateSession({ status: 'paused' })}>
                  Pause record
                </button>
              )}
              <button type="button" disabled={saving} onClick={() => void updateSession({ status: 'completed' })}>
                Complete record
              </button>
              <button type="button" className="secondary-action" disabled={saving} onClick={() => void updateSession({ status: 'stopped' })}>
                Mark stopped
              </button>
            </div>
            <p className="infusion-muted">These actions update history only; they do not pause, resume, or stop the pump.</p>
          </div>
        ) : (
          <div className="infusion-form">
            <fieldset className="patient-picker">
              <legend>Patient <span className="required-mark">Required</span></legend>
              {selectedPatient ? (
                <div className="selected-patient">
                  {patientIdentity(selectedPatient)}
                  <button
                    type="button"
                    className="text-button"
                    onClick={() => {
                      setSelectedPatient(null);
                      setPatientQuery('');
                    }}
                  >
                    Change patient
                  </button>
                </div>
              ) : (
                <>
                  <label className="field-label" htmlFor="patientSearch">Search by patient name, ID, or patient code</label>
                  <input
                    id="patientSearch"
                    type="search"
                    autoComplete="off"
                    value={patientQuery}
                    onChange={(event) => {
                      setPatientQuery(event.target.value);
                      setSelectedPatient(null);
                    }}
                    placeholder="Search patients…"
                  />
                  {patientLoading && <p className="infusion-muted">Searching patients…</p>}
                  {!patientLoading && patients.length > 0 && (
                    <ul className="patient-results" aria-label="Patient search results">
                      {patients.map((patient) => (
                        <li key={patient.id}>
                          <button type="button" onClick={() => choosePatient(patient)}>
                            {patientIdentity(patient)}
                          </button>
                        </li>
                      ))}
                    </ul>
                  )}
                  {!patientLoading && patientQuery.trim() && patients.length === 0 && (
                    <p className="infusion-muted">No matching patient found. Register a new patient below.</p>
                  )}
                  <button
                    type="button"
                    className="text-button"
                    onClick={() => {
                      setNewPatientName(patientQuery.trim());
                      setShowNewPatient((shown) => !shown);
                    }}
                  >
                    {showNewPatient ? 'Cancel new patient' : 'Register a new patient'}
                  </button>
                  {showNewPatient && (
                    <div className="new-patient-form">
                      <label>
                        Full name *
                        <input
                          required
                          maxLength={200}
                          value={newPatientName}
                          onChange={(event) => setNewPatientName(event.target.value)}
                        />
                      </label>
                      <label>
                        Patient code / MRN (optional)
                        <input
                          maxLength={100}
                          value={newPatientCode}
                          onChange={(event) => setNewPatientCode(event.target.value)}
                        />
                      </label>
                      <button type="button" disabled={!newPatientName.trim()} onClick={() => void registerPatient()}>
                        Save patient
                      </button>
                    </div>
                  )}
                </>
              )}
            </fieldset>

            <form className="session-entry-form" noValidate onSubmit={saveActiveSession}>
              <div className="infusion-field-grid">
                <label>
                  Medication name *
                  <input
                    required
                    maxLength={200}
                    value={medicationName}
                    onChange={(event) => setMedicationName(event.target.value)}
                  />
                </label>
                <label>
                  Flow rate (mL/min) *
                  <input
                    required
                    type="number"
                    min="0.001"
                    step="any"
                    value={flowRate}
                    onChange={(event) => setFlowRate(event.target.value)}
                  />
                </label>
                <label>
                  Target volume (mL) *
                  <input
                    required
                    type="number"
                    min="0.001"
                    step="any"
                    value={targetVolume}
                    onChange={(event) => setTargetVolume(event.target.value)}
                  />
                </label>
                <label>
                  Delivered volume (mL)
                  <input
                    type="number"
                    min="0"
                    step="any"
                    value={deliveredVolume}
                    onChange={(event) => setDeliveredVolume(event.target.value)}
                  />
                </label>
                <label>
                  Operator (optional)
                  <input
                    maxLength={200}
                    value={operatorName}
                    onChange={(event) => setOperatorName(event.target.value)}
                  />
                </label>
                <label>
                  Notes (optional)
                  <input
                    value={notes}
                    onChange={(event) => setNotes(event.target.value)}
                  />
                </label>
              </div>

              <div className="record-session-footer">
                <div>
                  <strong>Selected pump:</strong> {demoMode ? 'DEMO (no hardware)' : `${pumpId ?? 'none'} · ${pumpState ?? 'no telemetry'}`}
                  <p className="infusion-muted">
                    {demoMode
                      ? 'Sample session values are stored as demo history only.'
                      : 'Record is available only after telemetry reports an active infusion. Start the pump using its approved workflow.'}
                  </p>
                </div>
                <button type="submit" disabled={saving}>
                  {saving ? 'Saving…' : demoMode ? 'Record sample infusion' : 'Record active infusion'}
                </button>
              </div>
            </form>
          </div>
        )}
        {formError && <p className="form-feedback error" role="alert">{formError}</p>}
        {activeSessionError && <p className="form-feedback error" role="alert">{activeSessionError}</p>}
        {patientError && <p className="form-feedback error" role="alert">{patientError}</p>}
        {!selectedPatient && !displayedSession && (
          <p className="form-feedback">A patient must be selected before this infusion session can be recorded.</p>
        )}
        {selectedPatient && !pumpIsActivelyInfusing && !displayedSession && (
          <p className="form-feedback">Waiting for the selected pump to report INFUSING. No pump command will be sent from this page.</p>
        )}
      </section>

      <section className="card infusion-history-card">
        <div className="infusion-heading">
          <div>
            <div className="card-title">Infusion history</div>
            <p className="infusion-muted">Filter by patient name, ID, patient code, and start-date range.</p>
          </div>
        </div>
        <div className="history-filters">
          <label>
            Patient name or ID
            <input
              type="search"
              value={historyQuery}
              onChange={(event) => setHistoryQuery(event.target.value)}
              placeholder="Search patient history…"
            />
          </label>
          <label>
            From
            <input type="date" value={dateFrom} onChange={(event) => setDateFrom(event.target.value)} />
          </label>
          <label>
            To
            <input type="date" value={dateTo} onChange={(event) => setDateTo(event.target.value)} />
          </label>
        </div>
        {historyLoading && <p className="infusion-muted">Loading history…</p>}
        {historyError && <p className="form-feedback error" role="alert">{historyError}</p>}
        {!historyLoading && !historyError && history.length === 0 && (
          <p className="empty-history">No infusion sessions match these filters.</p>
        )}
        {history.length > 0 && (
          <div className="history-table-wrap">
            <table className="history-table">
              <thead>
                <tr>
                  <th>Started</th>
                  <th>Patient</th>
                  <th>Patient ID</th>
                  <th>Medication</th>
                  <th>Pump</th>
                  <th>Rate</th>
                  <th>Volume</th>
                  <th>Status</th>
                  <th>Details</th>
                </tr>
              </thead>
              <tbody>
                {history.map((session) => (
                  <tr key={session.id}>
                    <td>{formatDateTime(session.started_at)}</td>
                    <td>{session.patient.full_name}</td>
                    <td className="patient-id-cell">{session.patient.id}</td>
                    <td>{session.medication_name}</td>
                    <td>{session.pump_id === DEMO_PUMP_ID ? 'DEMO (no hardware)' : session.pump_id}</td>
                    <td>{session.flow_rate_ml_min} mL/min</td>
                    <td>{session.delivered_ml} / {session.target_volume_ml} mL</td>
                    <td><span className={`session-status ${session.status}`}>{session.status}</span></td>
                    <td>
                      <button
                        type="button"
                        className="text-button"
                        onClick={() => {
                          if (selectedHistory?.id === session.id) {
                            historyDetailRef.current?.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
                          } else {
                            setSelectedHistory(session);
                          }
                        }}
                      >
                        View
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
        {selectedHistory && (
          <div ref={historyDetailRef} className="history-detail" aria-live="polite">
            <div className="infusion-heading">
              <h3>Session details</h3>
              <button type="button" className="text-button" onClick={() => setSelectedHistory(null)}>Close</button>
            </div>
            <div className="selected-patient">{patientIdentity(selectedHistory.patient)}</div>
            <div className="session-facts">
              <span><b>Session ID</b>{selectedHistory.id}</span>
              <span><b>Pump</b>{selectedHistory.pump_id === DEMO_PUMP_ID ? 'DEMO (no hardware)' : selectedHistory.pump_id}</span>
              <span><b>Medication</b>{selectedHistory.medication_name}</span>
              <span><b>Flow rate</b>{selectedHistory.flow_rate_ml_min} mL/min</span>
              <span><b>Delivered / target</b>{selectedHistory.delivered_ml} / {selectedHistory.target_volume_ml} mL</span>
              <span><b>Status</b>{selectedHistory.status}</span>
              <span><b>Start</b>{formatDateTime(selectedHistory.started_at)}</span>
              <span><b>End</b>{formatDateTime(selectedHistory.ended_at)}</span>
              <span><b>Duration</b>{formatDuration(selectedHistory.duration_seconds, selectedHistory.started_at, false)}</span>
              <span><b>Operator</b>{selectedHistory.operator_name || '—'}</span>
              <span><b>Notes</b>{selectedHistory.notes || '—'}</span>
            </div>
          </div>
        )}
      </section>
    </div>
  );
}
