import json
import logging
import asyncio
import math
import os
import paho.mqtt.client as mqtt
from datetime import datetime, timezone
from .database import SessionLocal
from .models import Device, TelemetryRecord, AlarmRecord

logger = logging.getLogger("mqtt_service")
logging.basicConfig(level=logging.INFO)

MQTT_BROKER_HOST = os.getenv("MQTT_BROKER_HOST", "localhost")
MQTT_BROKER_PORT = int(os.getenv("MQTT_BROKER_PORT", 1883))

class MQTTService:
    def __init__(self, ws_broadcast_callback=None):
        self.client = mqtt.Client(mqtt.CallbackAPIVersion.VERSION2)
        self.ws_broadcast_callback = ws_broadcast_callback
        self.loop = None

        self.client.on_connect = self.on_connect
        self.client.on_message = self.on_message

    def on_connect(self, client, userdata, flags, rc, properties=None):
        logger.info(f"Connected to MQTT Broker with code {rc}")
        client.subscribe([
            ("medflow/+/telemetry", 0),
            ("medflow/+/status", 0),
            ("medflow/+/alarms", 0),
            ("pumps/+/telemetry", 0),
            ("pumps/+/alarms", 0),
        ])
        logger.info("Subscribed to MedFlow and legacy pump telemetry and alarm topics")

    def on_message(self, client, userdata, msg):
        db = None
        try:
            parts = msg.topic.split("/")
            if len(parts) != 3 or parts[0] not in {"medflow", "pumps"} or not parts[1]:
                return

            topic_root, device_id, message_type = parts
            if message_type not in {"telemetry", "status", "alarms"}:
                return
            if topic_root == "pumps" and message_type == "status":
                return

            received_at = datetime.now(timezone.utc)
            if message_type == "status":
                status = msg.payload.decode().strip().lower()
                if status not in {"online", "offline"}:
                    raise ValueError(f"Unknown device status: {status!r}")
                payload = {"pump_id": device_id, "status": status}
            else:
                payload = json.loads(msg.payload.decode())
                if not isinstance(payload, dict):
                    raise ValueError("MQTT payload must be a JSON object")
                payload_device_id = payload.get("pump_id", payload.get("device_id"))
                if payload_device_id is not None and payload_device_id != device_id:
                    raise ValueError("MQTT topic device ID does not match payload device ID")
                if topic_root == "pumps" and message_type == "telemetry":
                    payload["flow_ml_min"] = self._finite_number(payload, "flow_rate_ml_h") / 60
                    payload["pos_cm"] = self._finite_number(payload, "distance_mm") / 10
                    payload["load_g"] = self._finite_number(payload, "force_grams")

            logger.info("Received MQTT message on %s", msg.topic)

            db = SessionLocal()
            device = db.get(Device, device_id)
            if device is None:
                device = Device(id=device_id, name=f"Pump {device_id}")
                db.add(device)

            device.last_seen = received_at
            if message_type == "status":
                device.status = status.upper()
            elif message_type == "telemetry":
                state = payload.get("state")
                if not isinstance(state, str) or not state:
                    raise ValueError("Telemetry payload is missing a pump state")

                flow_ml_min = self._finite_number(payload, "flow_ml_min")
                delivered_ml = self._finite_number(payload, "delivered_ml")
                pos_cm = self._finite_number(payload, "pos_cm")
                load_g = self._finite_number(payload, "load_g")
                battery_mv = payload.get("battery_mv")
                if battery_mv is not None:
                    battery_mv = int(self._finite_number(payload, "battery_mv"))

                device.status = state
                db.add(TelemetryRecord(
                    device_id=device_id,
                    timestamp=received_at,
                    state=state,
                    flow_ml_min=flow_ml_min,
                    delivered_ml=delivered_ml,
                    pos_cm=pos_cm,
                    load_g=load_g,
                    battery_mv=battery_mv,
                ))
            else:
                device.status = "ALARM"
                force_grams = payload.get("force_grams")
                alarm = AlarmRecord(
                    device_id=device_id,
                    timestamp=received_at,
                    alarm_type=payload.get("alarm_type", "UNKNOWN_ALARM"),
                    severity=payload.get("severity", "CRITICAL"),
                    force_grams=(
                        self._finite_number(payload, "force_grams")
                        if force_grams is not None
                        else None
                    ),
                    message=payload.get("message", "Alarm triggered"),
                )
                db.add(alarm)

            db.commit()

            # Broadcast to real-time WebSockets
            if self.ws_broadcast_callback and self.loop:
                asyncio.run_coroutine_threadsafe(
                    self.ws_broadcast_callback(device_id, payload),
                    self.loop
                )

        except Exception as e:
            if db is not None:
                db.rollback()
            logger.exception("Error processing MQTT message: %s", e)
        finally:
            if db is not None:
                db.close()

    @staticmethod
    def _finite_number(payload, field):
        value = payload.get(field, 0.0)
        if isinstance(value, bool) or not isinstance(value, (int, float)):
            raise ValueError(f"Telemetry field {field!r} must be a number")
        number = float(value)
        if not math.isfinite(number):
            raise ValueError(f"Telemetry field {field!r} must be finite")
        return number

    def publish_command(self, device_id: str, command_data: dict):
        topic = f"medflow/{device_id}/cmd"
        self.client.publish(topic, json.dumps(command_data), qos=1)
        logger.info(f"Published command to {topic}: {command_data}")

    def start(self, event_loop):
        self.loop = event_loop
        try:
            self.client.connect(MQTT_BROKER_HOST, MQTT_BROKER_PORT, 60)
            self.client.loop_start()
            logger.info("MQTT loop started successfully.")
        except Exception as e:
            logger.warning(f"Could not connect to MQTT broker ({e}). Will retry...")

    def stop(self):
        self.client.loop_stop()
        self.client.disconnect()

