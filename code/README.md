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
   - MQTT-connected dashboard for pump fleet status, telemetry, warnings, and reported outputs. Dashboard and Event Log views share one browser tab. The only pump command is a confirmed Emergency Stop for the selected online pump; it publishes `{"action":"stop"}` to `medflow/<pump_id>/cmd`. The UI confirms broker publication, not that the pump physically stopped, so verify its reported state.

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

