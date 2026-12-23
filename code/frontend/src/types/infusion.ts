export const DEMO_PUMP_ID = '__medflow_demo_no_hardware__';

export interface Patient {
  id: string;
  full_name: string;
  patient_code: string | null;
  created_at: string;
}

export type InfusionStatus = 'running' | 'completed' | 'paused' | 'stopped' | 'alarmed';

export interface InfusionSession {
  id: string;
  patient_id: string;
  patient: Patient;
  pump_id: string;
  medication_name: string;
  flow_rate_ml_min: number;
  target_volume_ml: number;
  delivered_ml: number;
  started_at: string;
  ended_at: string | null;
  duration_seconds: number | null;
  status: InfusionStatus;
  notes: string | null;
  operator_name: string | null;
}

export interface CreatePatient {
  full_name: string;
  patient_code?: string | null;
}

export interface CreateInfusionSession {
  patient_id: string;
  pump_id: string;
  medication_name: string;
  flow_rate_ml_min: number;
  target_volume_ml: number;
  delivered_ml: number;
  notes?: string | null;
  operator_name?: string | null;
}

export interface CreateDemoInfusionSession {
  patient_id: string;
  medication_name: string;
  flow_rate_ml_min: number;
  target_volume_ml: number;
  delivered_ml: number;
  notes?: string | null;
  operator_name?: string | null;
}

export interface UpdateInfusionSession {
  status?: InfusionStatus;
  delivered_ml?: number;
  notes?: string | null;
}
