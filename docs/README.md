---
layout: home
permalink: index.html

repository-name: e22-3yp-MedFlow
title: MedFlow — Smart Syringe Infusion Pump
---

# MedFlow: Smart Syringe Infusion Pump with Remote Monitoring

> **CO3060 — Computer Systems Design Project (3YP · 2026)**
> Department of Computer Engineering, University of Peradeniya

> **Medical Safety Disclaimer:** This project is an **experimental educational prototype** developed by a student engineering team and tested **exclusively with water**. It is **not a medical device**, has not received regulatory approval, and must **never be connected to, or used on, a human or animal patient**. Design concepts are oriented toward IEC 60601-2-24 for learning purposes only.

---

## Team

- **E/22/154** — Inuwara S.A.T. ([e22154@eng.pdn.ac.lk](mailto:e22154@eng.pdn.ac.lk))
- **E/22/203** — Kumara R.M.S.S. ([e22203@eng.pdn.ac.lk](mailto:e22203@eng.pdn.ac.lk))
- **E/22/211** — Liyanage H.M. ([e22211@eng.pdn.ac.lk](mailto:e22211@eng.pdn.ac.lk))
- **E/22/269** — A.W.H. Panchani ([e22269@eng.pdn.ac.lk](mailto:e22269@eng.pdn.ac.lk))

**Supervisor:** Ms. Yasodha Vimukthi ([yasodhav@eng.pdn.ac.lk](mailto:yasodhav@eng.pdn.ac.lk))

---

#### Table of Contents
1. [Introduction](#introduction)
2. [Solution Architecture](#solution-architecture)
3. [Hardware & Software Designs](#hardware-and-software-designs)
4. [Testing](#testing)
5. [Detailed Budget](#detailed-budget)
6. [Conclusion](#conclusion)
7. [Links](#links)

---

## Introduction

Clinical syringe infusion pumps deliver precise fluid volumes over controlled durations, yet commercial units are often expensive and lack accessible remote telemetry in resource-constrained settings. **MedFlow** addresses this by combining a low-cost, stepper-driven syringe infusion pump prototype with an end-to-end IoT monitoring platform.

### Key Capabilities
- **Deterministic Flow Delivery:** Step-rate-controlled NEMA 17 stepper motor with 1/16 microstepping and a T8 lead screw (2 mm lead, 1600 steps/mm resolution) supporting 5 mL to 50/60 mL syringes at ~5–200 mL/hr.
- **Automatic Syringe Diameter Detection:** Overhead VL53L0X Time-of-Flight (ToF) sensor measures outer diameter in a V-shaped cradle and suggests the matching syringe profile for operator confirmation.
- **Pressure-Scaled Occlusion Detection:** A 5 kg load cell with an HX711 ADC monitors plunger force and triggers alarms using a pressure threshold (`P_alarm = F_threshold / A_syringe`), scaling consistently across syringe sizes.
- **Independent Local Safety:** Hardware home and end-of-travel limit switches, local audible/visual alarms, and task watchdogs operate independently of Wi-Fi or server connectivity.
- **Real-Time Remote Telemetry:** Dual-core ESP32-S3 firmware streams telemetry over MQTT to a Dockerized FastAPI + TimescaleDB backend and a React + TypeScript web dashboard, alongside Telegram alarm notifications.

---

## Solution Architecture

MedFlow is structured into three decoupled layers so that real-time motor control and safety remain isolated from network latency or server downtime:

```
+-------------------------------------------------------------------+
| 1. Edge Device (ESP32-S3 Dual-Core N16R8)                         |
|                                                                   |
|  Core 1 (Motion & Safety)          Core 0 (Networking)            |
|  - HW Timer ISR Step Generator     - Non-blocking Wi-Fi Stack     |
|  - Limit Switch Endstops           - MQTT Telemetry & Status      |
|  - HX711 Load Cell & VL53L0X ToF   - Telegram Alarm Alerts        |
|  - ILI9341 TFT + Local Alarms                                     |
+---------------------------------+---------------------------------+
                                  | MQTT (medflow/{id}/telemetry, status)
                                  v
+-------------------------------------------------------------------+
| 2. Backend Platform (Docker Compose)                              |
|  - Eclipse Mosquitto (TCP :1883 / WebSocket :9001)                |
|  - FastAPI Gateway (REST API + WebSocket streaming)               |
|  - PostgreSQL 16 + TimescaleDB (hypertable + Alembic migrations)  |
+---------------------------------+---------------------------------+
                                  | REST / WebSocket / MQTT-WS
                                  v
+-------------------------------------------------------------------+
| 3. Frontend Dashboard (React + TypeScript + Tailwind CSS)         |
|  - Fleet Overview (Basic / Advanced modes & synthetic demo mode)  |
|  - Event Log (Warning & Critical filters)                         |
|  - Patient-Linked Infusion Sessions & History                     |
+-------------------------------------------------------------------+
```

---

## Hardware and Software Designs

### 1. Mechanical & Kinematic Model

The mechanical drive converts rotary stepper motion into linear plunger travel via a T8 lead screw (2 mm lead) with 1/16 microstepping (3200 steps/rev, giving **1600 steps/mm**).

| Variable | Unit | Formula / Meaning |
|---|---|---|
| Plunger velocity (`v`) | mm/s | `(Q × 1000) / (3600 × A)` |
| Step frequency (`f_step`) | steps/s | `v × 1600` |
| Delivered volume (`V_infused`) | mL | `N_step / (1600 × A / 1000)` |
| Occlusion pressure (`P_alarm`) | N/mm² | `F_threshold / A` |

*Example (50 mL BD Plastipak, `d ≈ 28.0 mm`, `A ≈ 615.75 mm²` at `Q = 25 mL/hr`):*  
`v ≈ 0.01128 mm/s`, `f_step ≈ 18.05 steps/s` (~55.4 ms per step pulse), and `~129,920` total steps for full 50 mL delivery over 2 hours.

### 2. Hardware & Firmware Pinout (`ESP32-S3-DevKitC-1`)

The firmware pin assignments defined in `code/firmware/include/pinout.h` map peripherals as follows:

| Function | ESP32-S3 GPIO | Notes |
|---|---:|---|
| Stepper STEP | 16 | Step pulse output |
| Stepper DIR | 17 | HIGH = infuse/forward; LOW = retract |
| Stepper ENABLE | 18 | Active-low driver enable |
| Home Limit Switch | 6 | Carriage-retracted endstop |
| End Limit Switch | 7 | Fully-dispensed endstop |
| HX711 DOUT / SCK | 4 / 5 | 5 kg load-cell ADC interface |
| I2C SDA / SCL | 1 / 2 | VL53L0X ToF syringe diameter sensor |
| TFT MOSI / SCK / MISO | 11 / 12 / 13 | ILI9341 FSPI bus |
| TFT CS / DC | 10 / 9 | Display chip select & data/command |
| WS2812 RGB LED | 48 | Addressable status LED |

### 3. Firmware State Machine & Safety

The firmware operates as a deterministic state machine (`IDLE`, `SETUP`, `RUNNING`, `PAUSED`, `BOLUS`, and fault/alarm states `OCCLUSION`, `SYRINGE_EMPTY`, `END_OF_TRAVEL`, `LOW_BATTERY`, `SENSOR_FAULT`). Critical alarms (`OCCLUSION`, `END_OF_TRAVEL`, `SENSOR_FAULT`) halt the motor immediately and trigger local buzzer/LED alerts regardless of network status.

### 4. Backend & Web Dashboard

- **MQTT & Ingestion:** Eclipse Mosquitto brokers telemetry on port `1883` (TCP) and `9001` (WebSocket). A FastAPI service ingests telemetry into a PostgreSQL 16 + TimescaleDB hypertable managed with Alembic migrations.
- **Dashboard Views:** Built with React, TypeScript, and Tailwind CSS, providing a **Dashboard** (Basic and Advanced telemetry views), **Event Log** (with warning/critical filters), and **Infusion Sessions** (patient search/registration and session metadata history).
- **Safety Boundaries:** The web dashboard is designed for monitoring and session logging; Emergency Stop for an online hardware pump requires explicit confirmation, while a clearly labeled synthetic demo mode allows UI evaluation without hardware.

---

## Testing

All physical tests are conducted exclusively with **water** (`1 mL ≈ 1 g`) using a calibrated digital scale.

### 1. Gravimetric Flow Accuracy Protocol
- **Method:** Measure syringe inner diameter with a digital calliper, infuse degassed water for 30 minutes at target rates (`10`, `25`, `50`, `100 mL/hr` across 10 mL and 50 mL syringes), and compare dispensed mass against `V_calc = Q × 0.5`.
- **Acceptance Criterion:** Percentage error `|e| ≤ 5%`.

### 2. Fail-Safe & Fault Injection Matrix

| Test Case | Action | Expected Outcome |
|---|---|---|
| **Wi-Fi Disconnect** | Disable AP during active infusion | Local alarms unaffected; motor continues safely |
| **HX711 Disconnect** | Unplug HX711 clock mid-infusion | Enters `SENSOR_FAULT` within 3 s; motor stops |
| **EOT Limit Switch** | Trigger end-of-travel microswitch | Immediate motor stop (< 1 ms via ISR) |
| **Battery Undervolt** | Drop supply below 9.4 V | `SAFE_STOP` with buzzer and red LED |
| **VL53L0X Disconnect** | Unplug I2C during `SETUP` | Enters `SENSOR_FAULT`; infusion cannot start |
| **Watchdog Recovery** | Block sensor task past WDT timeout | Device reboots into safe `IDLE` state |

---

## Detailed Budget

| # | Component | Specification | Qty | Est. Cost (USD) |
|---:|---|---|:---:|---:|
| 1 | Microcontroller | ESP32 / ESP32-S3 DevKit | 1 | 4.50 |
| 2 | Stepper Motor | NEMA 17, 1.7 A, 4-wire | 1 | 8.00 |
| 3 | Stepper Driver | TMC2209 UART module | 1 | 5.50 |
| 4 | Lead Screw | T8, 200 mm, 2 mm lead + brass nut | 1 | 4.00 |
| 5 | Guide Rods | 8 mm × 200 mm | 2 | 3.00 |
| 6 | Linear Bearings | LM8UU | 2 | 2.00 |
| 7 | Coupler + Bearing | Flexible jaw coupler + 608ZZ | 1 | 2.50 |
| 8 | Force Sensor | 5 kg bar load cell + HX711 PCB | 1 | 3.50 |
| 9 | ToF Sensor | VL53L0X (I2C) | 1 | 4.00 |
| 10 | Limit Switches | Micro-switch NC | 2 | 1.50 |
| 11 | TFT Display | 2.4" ILI9341 SPI (240×320) | 1 | 7.00 |
| 12 | Push Buttons | Momentary tactile 6×6 mm | 4 | 1.00 |
| 13 | Buzzer & LEDs | Active piezo buzzer + R/Y/G LEDs | 1 set | 1.30 |
| 14 | Power & Protection | LM2596 buck, 12 V 3S battery, 2 A fuse, cap, resistors | 1 set | 21.70 |
| 15 | Enclosure & Misc. | PETG filament (~300 g) + wiring/headers | 1 set | 11.00 |
| | **Total** | | | **~80.50** |

---

## Conclusion

MedFlow demonstrates a complete, low-cost smart syringe infusion pump prototype combining deterministic dual-core embedded motion control with modern IoT observability. By separating safety-critical actuation from Wi-Fi/MQTT telemetry and applying pressure-scaled occlusion detection, the system maintains reliable local operation while streaming live status to a TimescaleDB-backed web dashboard.

### Future Developments
- Complete verified PCB schematic and layout artifacts in `Circuit Design/`.
- Add role-based authentication, TLS transport security, and audit logging to the FastAPI backend.
- Configure automated TimescaleDB retention policies and expand gravimetric calibration profiles across additional syringe brands.

---

## Links

- [Project Repository](https://github.com/cepdnaclk/{{ page.repository-name }}){:target="_blank"}
- [Project Page](https://cepdnaclk.github.io/{{ page.repository-name }}){:target="_blank"}
- [Department of Computer Engineering](http://www.ce.pdn.ac.lk/){:target="_blank"}
- [University of Peradeniya](https://eng.pdn.ac.lk/){:target="_blank"}
