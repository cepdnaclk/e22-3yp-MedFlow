import type {
  CreateInfusionSession,
  CreateDemoInfusionSession,
  CreatePatient,
  InfusionSession,
  Patient,
  UpdateInfusionSession,
} from '../types/infusion';

const API_BASE_URL = `http://${window.location.hostname || 'localhost'}:8000`;

interface InfusionFilters {
  query?: string;
  patientId?: string;
  pumpId?: string;
  activeOnly?: boolean;
  dateFrom?: string;
  dateTo?: string;
  limit?: number;
}

function getErrorMessage(body: unknown, fallback: string): string {
  if (typeof body !== 'object' || body === null || !('detail' in body)) return fallback;
  const { detail } = body;
  if (typeof detail === 'string') return detail;
  if (Array.isArray(detail)) {
    return detail.map((item) => {
      if (typeof item === 'object' && item !== null && 'msg' in item && typeof item.msg === 'string') {
        return item.msg;
      }
      return 'Invalid request.';
    }).join(' ');
  }
  return fallback;
}

async function request<T>(path: string, init?: RequestInit): Promise<T> {
  const response = await fetch(`${API_BASE_URL}${path}`, {
    ...init,
    headers: {
      'Content-Type': 'application/json',
      ...init?.headers,
    },
  });
  const body: unknown = await response.json().catch(() => null);
  if (!response.ok) {
    throw new Error(getErrorMessage(body, `Request failed (${response.status}).`));
  }
  return body as T;
}

export function searchPatients(query: string): Promise<Patient[]> {
  const params = new URLSearchParams({ limit: '50' });
  if (query.trim()) params.set('query', query.trim());
  return request<Patient[]>(`/api/patients?${params.toString()}`);
}

export function createPatient(patient: CreatePatient): Promise<Patient> {
  return request<Patient>('/api/patients', {
    method: 'POST',
    body: JSON.stringify(patient),
  });
}

export function listInfusionSessions(filters: InfusionFilters = {}): Promise<InfusionSession[]> {
  const params = new URLSearchParams();
  if (filters.query?.trim()) params.set('query', filters.query.trim());
  if (filters.patientId) params.set('patient_id', filters.patientId);
  if (filters.pumpId) params.set('pump_id', filters.pumpId);
  if (filters.activeOnly) params.set('active_only', 'true');
  if (filters.dateFrom) params.set('date_from', filters.dateFrom);
  if (filters.dateTo) params.set('date_to', filters.dateTo);
  params.set('limit', String(filters.limit ?? 100));
  return request<InfusionSession[]>(`/api/infusion-sessions?${params.toString()}`);
}

export function createInfusionSession(session: CreateInfusionSession): Promise<InfusionSession> {
  return request<InfusionSession>('/api/infusion-sessions', {
    method: 'POST',
    body: JSON.stringify(session),
  });
}

export function createDemoInfusionSession(session: CreateDemoInfusionSession): Promise<InfusionSession> {
  return request<InfusionSession>('/api/infusion-sessions/demo', {
    method: 'POST',
    body: JSON.stringify(session),
  });
}

export function updateInfusionSession(
  sessionId: string,
  updates: UpdateInfusionSession,
): Promise<InfusionSession> {
  return request<InfusionSession>(`/api/infusion-sessions/${encodeURIComponent(sessionId)}`, {
    method: 'PATCH',
    body: JSON.stringify(updates),
  });
}
