# Smart Medical Infusion Pump — IoT Monitoring & Control System

A complete end-to-end IoT platform for remote monitoring and control of the **ESP32-S3 Medical Syringe Infusion Pump**.

---

## 🏗️ System Components

1. **Edge Device (ESP32-S3 Dual Core N16R8)**
   - **Core 1 (Deterministic Motion & Safety)**: Hardware timer ISR step generator, HX711 load-cell occlusion detection, VL53L0X Time-of-Flight travel sensor, limit switches, and ILI9341 SPI color TFT display.
   - **Core 0 (Networking & Telemetry)**: Non-blocking Wi-Fi stack and MQTT client publishing telemetry and availability to `medflow/{id}/telemetry` and `medflow/{id}/status`.

2. **Backend Platform (Dockerized)**
   - **PostgreSQL 16 + TimescaleDB**: Relational device/alarm tables and a time-partitioned telemetry hypertable, managed with Alembic migrations.
   - **Eclipse Mosquitto**: Lightweight MQTT broker (ports `1883` and `9001`).
   - **FastAPI (Python)**: MQTT ingestion, REST endpoints, and WebSocket streaming for connected dashboards.

3. **Frontend Dashboard (React + TypeScript + Tailwind)**
   - MQTT-connected dashboard for pump fleet status, telemetry, warnings, and reported outputs. Dashboard, Event Log, and Infusion Sessions are accessible from the upper-left navigation menu and share one browser tab; the selected section is kept in the URL so it survives refresh and browser back/forward. The header theme switch toggles between light and dark appearances and remembers the selection. The Dashboard's Basic/Advanced selector switches between a simplified live overview with quick actions and detailed telemetry charts; the selector appears only on the Dashboard. The Event Log includes warning and critical filters. A clearly labeled synthetic telemetry demo can be started from the fleet controls. Demo readings are not hardware telemetry, and all pump commands (including Emergency Stop) are disabled for the simulated pump. Emergency Stop for a real online pump remains confirmed; verify the pump's reported state afterward.
   - Patient-linked infusion sessions can be recorded and reviewed from the Infusion Sessions view. Hardware-backed recording requires a selected patient and an active pump reported by telemetry; development demo mode supports synthetic sample sessions without hardware. This feature records session metadata only; it does not start, pause, or stop the pump, and entered medication/rate/volume values are not applied to firmware.

---

## 🚀 Quick Start Guide

### Step 1: Start Backend & Infrastructure with Docker

```bash
cd docker
docker compose up -d --build
```

Verify containers are running:
```bash
docker compose ps
```
- PostgreSQL + TimescaleDB: `localhost:5432` (the backend applies database migrations on startup)
- Mosquitto MQTT: `localhost:1883` (TCP) and `9001` (WebSocket)
- FastAPI Gateway: `http://localhost:8000` (Swagger docs at `http://localhost:8000/docs`)

The telemetry hypertable has no automatic retention policy configured. Choose and document a retention period before enabling data deletion. Before upgrading an existing deployment, back up the `postgres_data` volume; the TimescaleDB migration preserves existing telemetry and converts its legacy units to the current firmware units.

---

### Step 2: Configure & Flash ESP32-S3 Firmware

1. Open `medflow_firmware/medflow_firmware.ino` in the **Arduino IDE**.
2. Set the Wi-Fi credentials, unique pump ID, and MQTT broker address in the network settings near the top of the sketch. For the broker address, use the LAN IP of the computer running Docker.
3. Upload to your **ESP32-S3-DevKitC-1 (N16R8)**.
4. Open the Serial Monitor at `115200 baud` to observe Wi-Fi connection and telemetry streaming.

---

### Step 3: Run the Web Dashboard

```bash
cd frontend
npm install
npm run dev
```
Open `http://localhost:5173` in your browser. The dashboard connects to the MQTT WebSocket broker at `ws://localhost:9001` (or the current host on port `9001`) and subscribes to pump telemetry. Emergency Stop is enabled only when the selected pump and broker are online, and requires confirmation before publishing.

Use the **Basic / Advanced** selector to choose the dashboard detail level; the preference is saved in this browser. In Basic mode, the demo pump provides clearly labeled synthetic readings and local start, pause/resume, and stop actions for trying the interface without hardware. The simulated pump never publishes MQTT commands, and its Emergency Stop control is disabled. Switching modes does not change the connected hardware or its state.

### Patient-linked infusion history

Open **Infusion Sessions** from the dashboard navigation to search patients by name, patient ID, or patient code, or register a patient if no match is found. Patient codes are optional and unique. Select the patient and enter session medication and rate/volume metadata. For hardware-backed recording, wait until the selected pump reports an active infusion. Patient identity is shown on the live dashboard and in history; history can be filtered by patient and start-date range. Session status and delivered volume can be updated or completed in the history view.

The session-recording workflow does not issue pump commands. The current firmware does not apply configured rate or volume values, so start and configure the pump using its approved workflow. The API also has no authentication or role enforcement yet; do not enter real patient information or expose it beyond a trusted development environment until access controls, transport security, and audit requirements are implemented.

For development sample data, the **Use demo pump (no hardware)** option records sessions against a reserved simulated pump and does not require MQTT telemetry. Demo mode is disabled by default (`ENABLE_DEMO_MODE=false`) and is enabled in the local Docker Compose development stack only. Demo records are clearly identified in the history. Do not enable this mode in a clinical or production environment.

The backend applies Alembic migrations during container startup. Patient and infusion APIs are available at:

- `GET /api/patients?query=<name-or-id>` and `POST /api/patients`
- `GET /api/patients/{patient_id}`
- `GET /api/infusion-sessions?query=<name-or-id>&date_from=YYYY-MM-DD&date_to=YYYY-MM-DD`
- `POST /api/infusion-sessions` and `GET /api/infusion-sessions/{session_id}`
- `POST /api/infusion-sessions/demo` for synthetic sample records when `ENABLE_DEMO_MODE=true`
- `PATCH /api/infusion-sessions/{session_id}` to update delivered volume, notes, or session status

