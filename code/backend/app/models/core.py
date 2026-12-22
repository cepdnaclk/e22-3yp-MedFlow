from datetime import datetime, timezone
from uuid import uuid4
from sqlalchemy import (
    CheckConstraint,
    Boolean,
    Column,
    DateTime,
    Float,
    ForeignKey,
    Index,
    Integer,
    String,
    Text,
    UniqueConstraint,
    func,
    text,
)
from sqlalchemy.orm import relationship
from ..database import Base

def utc_now():
    return datetime.now(timezone.utc)

class Device(Base):
    __tablename__ = "devices"

    id = Column(String, primary_key=True) # e.g., "PUMP-S3-001"
    name = Column(String, nullable=False, default="Smart Infusion Pump")
    firmware_version = Column(String, default="1.0.0")
    status = Column(String, default="OFFLINE") # OFFLINE, IDLE, INFUSING, ALARM
    registered_at = Column(DateTime(timezone=True), nullable=False, default=utc_now, server_default=func.now())
    last_seen = Column(DateTime(timezone=True), nullable=False, default=utc_now, server_default=func.now())

    telemetry = relationship("TelemetryRecord", back_populates="device", cascade="all, delete-orphan")
    alarms = relationship("AlarmRecord", back_populates="device", cascade="all, delete-orphan")

class TelemetryRecord(Base):
    __tablename__ = "telemetry_records"

    timestamp = Column(DateTime(timezone=True), primary_key=True, nullable=False, default=utc_now, server_default=func.now())
    id = Column(Integer, primary_key=True, autoincrement=True)
    device_id = Column(String, ForeignKey("devices.id"), nullable=False)
    state = Column(String, nullable=False)
    flow_ml_min = Column(Float, nullable=False, default=0.0, server_default="0")
    delivered_ml = Column(Float, nullable=False, default=0.0, server_default="0")
    pos_cm = Column(Float, nullable=False, default=0.0, server_default="0")
    load_g = Column(Float, nullable=False, default=0.0, server_default="0")
    battery_mv = Column(Integer, nullable=True)

    device = relationship("Device", back_populates="telemetry")

    __table_args__ = (
        Index("idx_device_timestamp", "device_id", "timestamp"),
    )

class AlarmRecord(Base):
    __tablename__ = "alarm_records"

    id = Column(Integer, primary_key=True, autoincrement=True)
    device_id = Column(String, ForeignKey("devices.id"), nullable=False, index=True)
    timestamp = Column(DateTime(timezone=True), nullable=False, default=utc_now, server_default=func.now(), index=True)
    alarm_type = Column(String, nullable=False) # OCCLUSION_DETECTED, LIMIT_REACHED_END, LIMIT_REACHED_HOME
    severity = Column(String, default="CRITICAL")
    force_grams = Column(Float, nullable=True)
    message = Column(String, nullable=False)
    resolved = Column(Boolean, default=False)

    device = relationship("Device", back_populates="alarms")


class Patient(Base):
    __tablename__ = "patients"

    id = Column(String(36), primary_key=True, default=lambda: str(uuid4()))
    full_name = Column(String(200), nullable=False, index=True)
    patient_code = Column(String(100), nullable=True)
    created_at = Column(DateTime(timezone=True), nullable=False, default=utc_now, server_default=func.now())

    infusion_sessions = relationship("InfusionSession", back_populates="patient")

    __table_args__ = (
        UniqueConstraint("patient_code", name="uq_patients_patient_code"),
    )


class InfusionSession(Base):
    __tablename__ = "infusion_sessions"

    id = Column(String(36), primary_key=True, default=lambda: str(uuid4()))
    patient_id = Column(String(36), ForeignKey("patients.id"), nullable=False)
    pump_id = Column(String, ForeignKey("devices.id"), nullable=False)
    medication_name = Column(String(200), nullable=False)
    flow_rate_ml_min = Column(Float, nullable=False)
    target_volume_ml = Column(Float, nullable=False)
    delivered_ml = Column(Float, nullable=False, default=0.0, server_default="0")
    started_at = Column(DateTime(timezone=True), nullable=False, default=utc_now, server_default=func.now())
    ended_at = Column(DateTime(timezone=True), nullable=True)
    duration_seconds = Column(Integer, nullable=True)
    status = Column(String(20), nullable=False, default="running", server_default="running")
    notes = Column(Text, nullable=True)
    operator_name = Column(String(200), nullable=True)
    updated_at = Column(DateTime(timezone=True), nullable=False, default=utc_now, onupdate=utc_now, server_default=func.now())

    patient = relationship("Patient", back_populates="infusion_sessions")
    pump = relationship("Device")

    __table_args__ = (
        CheckConstraint(
            "status IN ('running', 'completed', 'paused', 'stopped', 'alarmed')",
            name="ck_infusion_sessions_status",
        ),
        CheckConstraint("flow_rate_ml_min > 0", name="ck_infusion_sessions_flow_rate"),
        CheckConstraint("target_volume_ml > 0", name="ck_infusion_sessions_target_volume"),
        CheckConstraint("delivered_ml >= 0", name="ck_infusion_sessions_delivered"),
        Index("ix_infusion_sessions_patient_started", "patient_id", "started_at"),
        Index("ix_infusion_sessions_pump_status", "pump_id", "status"),
        Index(
            "uq_infusion_sessions_active_pump",
            "pump_id",
            unique=True,
            postgresql_where=text("status IN ('running', 'paused')"),
            sqlite_where=text("status IN ('running', 'paused')"),
        ),
    )

