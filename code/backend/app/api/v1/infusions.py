from datetime import date, datetime, time, timedelta, timezone
from typing import Optional

from fastapi import APIRouter, Depends, HTTPException, Query
from sqlalchemy import or_
from sqlalchemy.exc import IntegrityError
from sqlalchemy.orm import Session, selectinload

from ...config import settings
from ...constants import DEMO_PUMP_ID, DEMO_PUMP_NAME
from ...database import get_db
from ...models import Device, InfusionSession, Patient
from ...schemas import (
    DemoInfusionSessionCreate,
    InfusionSessionCreate,
    InfusionSessionRead,
    InfusionSessionUpdate,
)

router = APIRouter(prefix="/api/infusion-sessions", tags=["infusion sessions"])
ACTIVE_STATUSES = ("running", "paused")
TERMINAL_STATUSES = ("completed", "stopped", "alarmed")
ACTIVE_PUMP_STATES = ("INFUSING", "PUSHING")


def _session_query(db: Session):
    return db.query(InfusionSession).options(selectinload(InfusionSession.patient))


@router.get("", response_model=list[InfusionSessionRead])
def list_infusion_sessions(
    patient_id: Optional[str] = Query(default=None),
    query: Optional[str] = Query(default=None, max_length=200),
    pump_id: Optional[str] = Query(default=None, max_length=100),
    active_only: bool = False,
    date_from: Optional[date] = None,
    date_to: Optional[date] = None,
    limit: int = Query(default=100, ge=1, le=200),
    db: Session = Depends(get_db),
):
    if date_from and date_to and date_from > date_to:
        raise HTTPException(status_code=422, detail="date_from must be on or before date_to.")

    sessions = _session_query(db).join(Patient)
    if patient_id:
        sessions = sessions.filter(InfusionSession.patient_id == patient_id)
    if query and query.strip():
        term = f"%{query.strip()}%"
        sessions = sessions.filter(
            or_(
                Patient.id.ilike(term),
                Patient.full_name.ilike(term),
                Patient.patient_code.ilike(term),
            )
        )
    if pump_id:
        sessions = sessions.filter(InfusionSession.pump_id == pump_id)
    if active_only:
        sessions = sessions.filter(InfusionSession.status.in_(ACTIVE_STATUSES))
    if date_from:
        sessions = sessions.filter(
            InfusionSession.started_at >= datetime.combine(date_from, time.min, tzinfo=timezone.utc)
        )
    if date_to:
        sessions = sessions.filter(
            InfusionSession.started_at
            < datetime.combine(date_to + timedelta(days=1), time.min, tzinfo=timezone.utc)
        )

    return sessions.order_by(InfusionSession.started_at.desc()).limit(limit).all()


@router.get("/{session_id}", response_model=InfusionSessionRead)
def get_infusion_session(session_id: str, db: Session = Depends(get_db)):
    session = _session_query(db).filter(InfusionSession.id == session_id).first()
    if session is None:
        raise HTTPException(status_code=404, detail="Infusion session not found.")
    return session


@router.post("", response_model=InfusionSessionRead, status_code=201)
def create_infusion_session(payload: InfusionSessionCreate, db: Session = Depends(get_db)):
    patient = db.get(Patient, payload.patient_id)
    if patient is None:
        raise HTTPException(status_code=404, detail="Patient not found.")

    pump = db.get(Device, payload.pump_id)
    if pump is None:
        raise HTTPException(status_code=404, detail="Pump not found.")
    if (pump.status or "").upper() not in ACTIVE_PUMP_STATES:
        raise HTTPException(
            status_code=409,
            detail="The pump must report an active infusion before recording its session.",
        )

    _ensure_no_active_session(db, payload.pump_id)

    infusion = InfusionSession(**payload.model_dump())
    return _persist_infusion_session(db, infusion)


@router.post("/demo", response_model=InfusionSessionRead, status_code=201)
def create_demo_infusion_session(
    payload: DemoInfusionSessionCreate,
    db: Session = Depends(get_db),
):
    if not settings.ENABLE_DEMO_MODE:
        raise HTTPException(status_code=404, detail="Demo mode is disabled.")

    patient = db.get(Patient, payload.patient_id)
    if patient is None:
        raise HTTPException(status_code=404, detail="Patient not found.")

    demo_pump = db.get(Device, DEMO_PUMP_ID)
    if demo_pump is not None and demo_pump.name != DEMO_PUMP_NAME:
        raise HTTPException(status_code=409, detail="Reserved demo pump ID is already in use.")

    _ensure_no_active_session(db, DEMO_PUMP_ID)
    if demo_pump is None:
        db.add(Device(id=DEMO_PUMP_ID, name=DEMO_PUMP_NAME, status="DEMO"))
    infusion = InfusionSession(**payload.model_dump(), pump_id=DEMO_PUMP_ID)
    return _persist_infusion_session(db, infusion)


def _ensure_no_active_session(db: Session, pump_id: str):
    active_session = (
        db.query(InfusionSession)
        .filter(
            InfusionSession.pump_id == pump_id,
            InfusionSession.status.in_(ACTIVE_STATUSES),
        )
        .first()
    )
    if active_session is not None:
        raise HTTPException(status_code=409, detail="This pump already has an active infusion session.")


def _persist_infusion_session(db: Session, infusion: InfusionSession):
    db.add(infusion)
    try:
        db.commit()
        db.refresh(infusion)
    except IntegrityError as exc:
        db.rollback()
        raise HTTPException(
            status_code=409,
            detail="This pump already has an active infusion session or the supplied references are invalid.",
        ) from exc
    return _session_query(db).filter(InfusionSession.id == infusion.id).first()


@router.patch("/{session_id}", response_model=InfusionSessionRead)
def update_infusion_session(
    session_id: str,
    payload: InfusionSessionUpdate,
    db: Session = Depends(get_db),
):
    updates = payload.model_dump(exclude_unset=True)
    if not updates:
        raise HTTPException(status_code=422, detail="At least one session field must be provided.")

    infusion = (
        db.query(InfusionSession)
        .filter(InfusionSession.id == session_id)
        .with_for_update()
        .first()
    )
    if infusion is None:
        raise HTTPException(status_code=404, detail="Infusion session not found.")
    if infusion.status in TERMINAL_STATUSES:
        raise HTTPException(status_code=409, detail="A finished infusion session cannot be changed.")

    next_status = updates.get("status")
    if next_status is not None:
        if next_status in TERMINAL_STATUSES:
            ended_at = datetime.now(timezone.utc)
            started_at = infusion.started_at
            if started_at.tzinfo is None:
                started_at = started_at.replace(tzinfo=timezone.utc)
            infusion.ended_at = ended_at
            infusion.duration_seconds = max(int((ended_at - started_at).total_seconds()), 0)
        elif next_status == "running":
            infusion.ended_at = None
            infusion.duration_seconds = None
        infusion.status = next_status

    if "delivered_ml" in updates:
        infusion.delivered_ml = updates["delivered_ml"]
    if "notes" in updates:
        infusion.notes = updates["notes"]

    db.commit()
    db.refresh(infusion)
    return _session_query(db).filter(InfusionSession.id == infusion.id).first()
