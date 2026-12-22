from typing import Optional

from fastapi import APIRouter, Depends, HTTPException, Query
from sqlalchemy.exc import IntegrityError
from sqlalchemy.orm import Session
from sqlalchemy import or_

from ...database import get_db
from ...models import Patient
from ...schemas import PatientCreate, PatientRead

router = APIRouter(prefix="/api/patients", tags=["patients"])


@router.get("", response_model=list[PatientRead])
def search_patients(
    query: Optional[str] = Query(default=None, max_length=200),
    limit: int = Query(default=50, ge=1, le=100),
    db: Session = Depends(get_db),
):
    patients = db.query(Patient)
    if query and query.strip():
        term = f"%{query.strip()}%"
        patients = patients.filter(
            or_(
                Patient.id.ilike(term),
                Patient.full_name.ilike(term),
                Patient.patient_code.ilike(term),
            )
        )
    return patients.order_by(Patient.full_name, Patient.id).limit(limit).all()


@router.get("/{patient_id}", response_model=PatientRead)
def get_patient(patient_id: str, db: Session = Depends(get_db)):
    patient = db.get(Patient, patient_id)
    if patient is None:
        raise HTTPException(status_code=404, detail="Patient not found.")
    return patient


@router.post("", response_model=PatientRead, status_code=201)
def create_patient(payload: PatientCreate, db: Session = Depends(get_db)):
    patient = Patient(**payload.model_dump())
    db.add(patient)
    try:
        db.commit()
        db.refresh(patient)
    except IntegrityError as exc:
        db.rollback()
        raise HTTPException(
            status_code=409,
            detail="A patient with this patient_code already exists.",
        ) from exc
    return patient
