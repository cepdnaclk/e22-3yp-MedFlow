from datetime import datetime, timezone
from sqlalchemy import Column, Integer, String, Float, Boolean, DateTime, ForeignKey, Index, func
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

