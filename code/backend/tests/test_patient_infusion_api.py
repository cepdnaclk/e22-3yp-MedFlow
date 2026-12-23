import unittest
from datetime import datetime, timezone
from types import SimpleNamespace
from unittest.mock import patch

from fastapi import HTTPException
from sqlalchemy import create_engine
from sqlalchemy.orm import sessionmaker

from app.api.v1.infusions import (
    create_demo_infusion_session,
    create_infusion_session,
    list_infusion_sessions,
    update_infusion_session,
)
from app.config import settings
from app.constants import DEMO_PUMP_ID, DEMO_PUMP_NAME
from app.api.v1.patients import create_patient, search_patients
from app.database import Base
from app.models import Device, InfusionSession, Patient
from app.mqtt_service import MQTTService
from app.schemas import (
    DemoInfusionSessionCreate,
    InfusionSessionCreate,
    InfusionSessionUpdate,
    PatientCreate,
)


class PatientInfusionApiTests(unittest.TestCase):
    def setUp(self):
        self.demo_mode_enabled = settings.ENABLE_DEMO_MODE
        self.engine = create_engine("sqlite://")
        test_tables = [Device.__table__, Patient.__table__, InfusionSession.__table__]
        Base.metadata.create_all(self.engine, tables=test_tables)
        self.session_factory = sessionmaker(bind=self.engine)
        self.db = self.session_factory()
        self.pump_id = "test-pump"
        self.db.add(Device(id=self.pump_id, name="Test pump", status="INFUSING"))
        self.db.commit()

    def tearDown(self):
        settings.ENABLE_DEMO_MODE = self.demo_mode_enabled
        self.db.close()
        Base.metadata.drop_all(self.engine, tables=[InfusionSession.__table__, Patient.__table__, Device.__table__])
        self.engine.dispose()

    def test_patient_creation_and_search_by_name_id_and_code(self):
        patient = create_patient(
            PatientCreate(full_name="  Test Patient  ", patient_code="TEST-001"),
            self.db,
        )

        self.assertEqual(patient.full_name, "Test Patient")
        self.assertEqual(search_patients("test patient", 50, self.db)[0].id, patient.id)
        self.assertEqual(search_patients(patient.id, 50, self.db)[0].id, patient.id)
        self.assertEqual(search_patients("TEST-001", 50, self.db)[0].id, patient.id)

    def test_duplicate_patient_code_returns_conflict(self):
        create_patient(PatientCreate(full_name="First Test", patient_code="DUP-1"), self.db)

        with self.assertRaises(HTTPException) as raised:
            create_patient(PatientCreate(full_name="Second Test", patient_code="DUP-1"), self.db)

        self.assertEqual(raised.exception.status_code, 409)

    def test_session_requires_existing_patient(self):
        with self.assertRaises(HTTPException) as raised:
            create_infusion_session(
                InfusionSessionCreate(
                    patient_id="missing-patient",
                    pump_id=self.pump_id,
                    medication_name="Test fluid",
                    flow_rate_ml_min=1,
                    target_volume_ml=100,
                ),
                self.db,
            )

        self.assertEqual(raised.exception.status_code, 404)

    def test_session_history_and_completion_persist(self):
        patient = create_patient(PatientCreate(full_name="History Test"), self.db)
        infusion = create_infusion_session(
            InfusionSessionCreate(
                patient_id=patient.id,
                pump_id=self.pump_id,
                medication_name="Test fluid",
                flow_rate_ml_min=2.5,
                target_volume_ml=250,
                delivered_ml=12,
                operator_name="Test operator",
            ),
            self.db,
        )

        listed = list_infusion_sessions(
            patient_id=patient.id,
            query=None,
            pump_id=None,
            active_only=False,
            date_from=None,
            date_to=None,
            limit=100,
            db=self.db,
        )
        self.assertEqual(len(listed), 1)
        self.assertEqual(listed[0].patient.full_name, "History Test")
        self.assertEqual(listed[0].delivered_ml, 12)

        completed = update_infusion_session(
            infusion.id,
            InfusionSessionUpdate(status="completed", delivered_ml=240),
            self.db,
        )
        self.assertEqual(completed.status, "completed")
        self.assertEqual(completed.delivered_ml, 240)
        self.assertIsNotNone(completed.ended_at)
        self.assertIsNotNone(completed.duration_seconds)

    def test_pump_must_report_active_and_only_one_session_can_run(self):
        patient = create_patient(PatientCreate(full_name="Pump State Test"), self.db)
        self.db.get(Device, self.pump_id).status = "OFFLINE"
        self.db.commit()
        payload = InfusionSessionCreate(
            patient_id=patient.id,
            pump_id=self.pump_id,
            medication_name="Test fluid",
            flow_rate_ml_min=1,
            target_volume_ml=100,
        )

        with self.assertRaises(HTTPException) as raised:
            create_infusion_session(payload, self.db)
        self.assertEqual(raised.exception.status_code, 409)

        pump = self.db.get(Device, self.pump_id)
        pump.status = "INFUSING"
        self.db.commit()
        create_infusion_session(payload, self.db)

        with self.assertRaises(HTTPException) as raised:
            create_infusion_session(payload, self.db)
        self.assertEqual(raised.exception.status_code, 409)

    def test_demo_session_is_stored_without_real_pump_telemetry(self):
        settings.ENABLE_DEMO_MODE = True
        patient = create_patient(PatientCreate(full_name="Demo Patient"), self.db)

        infusion = create_demo_infusion_session(
            DemoInfusionSessionCreate(
                patient_id=patient.id,
                medication_name="Sample fluid",
                flow_rate_ml_min=2,
                target_volume_ml=100,
                delivered_ml=5,
            ),
            self.db,
        )

        demo_pump = self.db.get(Device, DEMO_PUMP_ID)
        self.assertEqual(infusion.pump_id, DEMO_PUMP_ID)
        self.assertEqual(infusion.patient.full_name, "Demo Patient")
        self.assertEqual(demo_pump.name, DEMO_PUMP_NAME)
        self.assertEqual(demo_pump.status, "DEMO")

    def test_demo_session_is_unavailable_when_demo_mode_is_disabled(self):
        settings.ENABLE_DEMO_MODE = False
        patient = create_patient(PatientCreate(full_name="Demo Disabled Patient"), self.db)

        with self.assertRaises(HTTPException) as raised:
            create_demo_infusion_session(
                DemoInfusionSessionCreate(
                    patient_id=patient.id,
                    medication_name="Sample fluid",
                    flow_rate_ml_min=2,
                    target_volume_ml=100,
                ),
                self.db,
            )

        self.assertEqual(raised.exception.status_code, 404)

    @patch("app.mqtt_service.SessionLocal")
    def test_reserved_demo_pump_id_is_ignored_by_mqtt_ingestion(self, session_local):
        service = MQTTService()
        message = SimpleNamespace(
            topic=f"medflow/{DEMO_PUMP_ID}/telemetry",
            payload=b'{"state":"INFUSING"}',
        )

        service.on_message(None, None, message)

        session_local.assert_not_called()

    def test_telemetry_updates_session_status_and_alarm_end_time(self):
        patient = create_patient(PatientCreate(full_name="Telemetry Test"), self.db)
        infusion = create_infusion_session(
            InfusionSessionCreate(
                patient_id=patient.id,
                pump_id=self.pump_id,
                medication_name="Test fluid",
                flow_rate_ml_min=1,
                target_volume_ml=100,
            ),
            self.db,
        )
        service = MQTTService()

        service._update_active_infusion(
            self.db,
            self.pump_id,
            "PAUSED",
            datetime.now(timezone.utc),
            {"delivered_ml": 10},
        )
        self.db.commit()
        self.db.refresh(infusion)
        self.assertEqual(infusion.status, "paused")
        self.assertEqual(infusion.delivered_ml, 10)

        service._update_active_infusion(
            self.db,
            self.pump_id,
            "ALARM_OCCLUSION",
            datetime.now(timezone.utc),
            {"delivered_ml": 12},
        )
        self.db.commit()
        self.db.refresh(infusion)
        self.assertEqual(infusion.status, "alarmed")
        self.assertEqual(infusion.delivered_ml, 12)
        self.assertIsNotNone(infusion.ended_at)
        self.assertIsNotNone(infusion.duration_seconds)


if __name__ == "__main__":
    unittest.main()
