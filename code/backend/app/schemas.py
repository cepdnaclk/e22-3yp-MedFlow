from datetime import datetime
from typing import Dict, Literal, Optional
from pydantic import BaseModel, ConfigDict, Field, field_validator

class LimitSwitchStatus(BaseModel):
    home: bool = False
    end: bool = False

class TelemetryPayload(BaseModel):
    device_id: str
    timestamp: Optional[float] = None
    state: str
    steps: int
    flow_rate_ml_h: float = 0.0
    distance_mm: float
    force_grams: float
    limit_switches: LimitSwitchStatus
    wifi_rssi: Optional[int] = None

class AlarmPayload(BaseModel):
    device_id: str
    timestamp: Optional[float] = None
    alarm_type: str
    severity: str = "CRITICAL"
    force_grams: Optional[float] = None
    motor_stopped: bool = True
    message: str

class CommandPayload(BaseModel):
    command: str = Field(..., description="STOP, INFUSE, PAUSE, RETRACT, TARE_SCALE, or SET_RATE")
    param: Optional[float] = None
    issued_by: Optional[str] = "Admin"


class PatientCreate(BaseModel):
    full_name: str = Field(min_length=1, max_length=200)
    patient_code: Optional[str] = Field(default=None, max_length=100)

    @field_validator("full_name")
    @classmethod
    def normalize_full_name(cls, value: str) -> str:
        value = value.strip()
        if not value:
            raise ValueError("Patient name cannot be blank.")
        return value

    @field_validator("patient_code")
    @classmethod
    def normalize_patient_code(cls, value: Optional[str]) -> Optional[str]:
        if value is None:
            return None
        value = value.strip()
        return value or None


class PatientRead(BaseModel):
    model_config = ConfigDict(from_attributes=True)

    id: str
    full_name: str
    patient_code: Optional[str]
    created_at: datetime


class InfusionSessionCreate(BaseModel):
    patient_id: str = Field(min_length=1, max_length=36)
    pump_id: str = Field(min_length=1, max_length=100)
    medication_name: str = Field(min_length=1, max_length=200)
    flow_rate_ml_min: float = Field(gt=0, allow_inf_nan=False)
    target_volume_ml: float = Field(gt=0, allow_inf_nan=False)
    delivered_ml: float = Field(default=0, ge=0, allow_inf_nan=False)
    notes: Optional[str] = None
    operator_name: Optional[str] = Field(default=None, max_length=200)

    @field_validator("medication_name")
    @classmethod
    def normalize_medication_name(cls, value: str) -> str:
        value = value.strip()
        if not value:
            raise ValueError("Medication name cannot be blank.")
        return value

    @field_validator("notes", "operator_name")
    @classmethod
    def normalize_optional_text(cls, value: Optional[str]) -> Optional[str]:
        if value is None:
            return None
        value = value.strip()
        return value or None


class DemoInfusionSessionCreate(BaseModel):
    patient_id: str = Field(min_length=1, max_length=36)
    medication_name: str = Field(min_length=1, max_length=200)
    flow_rate_ml_min: float = Field(gt=0, allow_inf_nan=False)
    target_volume_ml: float = Field(gt=0, allow_inf_nan=False)
    delivered_ml: float = Field(default=0, ge=0, allow_inf_nan=False)
    notes: Optional[str] = None
    operator_name: Optional[str] = Field(default=None, max_length=200)

    @field_validator("medication_name")
    @classmethod
    def normalize_medication_name(cls, value: str) -> str:
        value = value.strip()
        if not value:
            raise ValueError("Medication name cannot be blank.")
        return value

    @field_validator("notes", "operator_name")
    @classmethod
    def normalize_optional_text(cls, value: Optional[str]) -> Optional[str]:
        if value is None:
            return None
        value = value.strip()
        return value or None


class InfusionSessionUpdate(BaseModel):
    status: Optional[Literal["running", "completed", "paused", "stopped", "alarmed"]] = None
    delivered_ml: Optional[float] = Field(default=None, ge=0, allow_inf_nan=False)
    notes: Optional[str] = None

    @field_validator("notes")
    @classmethod
    def normalize_notes(cls, value: Optional[str]) -> Optional[str]:
        if value is None:
            return None
        value = value.strip()
        return value or None


class InfusionSessionRead(BaseModel):
    model_config = ConfigDict(from_attributes=True)

    id: str
    patient_id: str
    patient: PatientRead
    pump_id: str
    medication_name: str
    flow_rate_ml_min: float
    target_volume_ml: float
    delivered_ml: float
    started_at: datetime
    ended_at: Optional[datetime]
    duration_seconds: Optional[int]
    status: str
    notes: Optional[str]
    operator_name: Optional[str]

