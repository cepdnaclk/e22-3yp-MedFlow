# MedFlow Circuit Design

This is the hardware-design landing page for the MedFlow smart syringe infusion
pump prototype. It summarizes the firmware pin assignments and documents where
the circuit diagrams, wiring notes, and component information belong.

> [!CAUTION]
> **Educational prototype only.** This project is not a medical device and is
> not approved for clinical use. It must never be connected to or used on a
> person or animal. Hardware testing must use water only and be performed by
> people familiar with safe electronics practices.

## Design status

The firmware pin map is available, but this folder does not yet contain a
verified schematic, PCB layout, or bill of materials. The pin table below is a
software reference, not a complete wiring or safety specification. Confirm
every connection against the exact ESP32-S3 board and peripheral-module
datasheets before powering the circuit.

## System overview

The ESP32-S3 coordinates the motor driver, travel-limit switches, force sensor,
distance sensor, display, and status LED. The diagram shows signal relationships
only; it does not specify power rails or electrical protection.

```mermaid
flowchart LR
    MCU["ESP32-S3 DevKitC-1"]
    DRIVER["Stepper driver"]
    MOTOR["Stepper motor"]
    LIMITS["Home and end limit switches"]
    HX["HX711"]
    LOAD["Load cell"]
    TOF["VL53L0X"]
    TFT["ILI9341 TFT"]
    LED["WS2812 RGB LED"]

    MCU -->|"STEP / DIR / ENABLE"| DRIVER
    DRIVER --> MOTOR
    LIMITS -->|"GPIO 6 / 7"| MCU
    HX -->|"DOUT / SCK: GPIO 4 / 5"| MCU
    LOAD --> HX
    TOF -->|"I2C: GPIO 1 / 2"| MCU
    MCU -->|"FSPI: GPIO 9-13"| TFT
    MCU -->|"GPIO 48"| LED
```

## Firmware pin reference

These assignments are defined in
[`code/firmware/include/pinout.h`](../code/firmware/include/pinout.h) for the
ESP32-S3 DevKitC-1 firmware.

| Function | ESP32-S3 GPIO | Connection / notes |
|---|---:|---|
| Stepper STEP | 16 | Step pulse output |
| Stepper DIR | 17 | HIGH = infuse/forward; LOW = retract |
| Stepper ENABLE | 18 | Active-low driver enable |
| Home limit switch | 6 | Carriage-retracted endstop |
| End limit switch | 7 | Fully-dispensed endstop |
| HX711 DOUT | 4 | Load-cell ADC data |
| HX711 SCK | 5 | Load-cell ADC clock |
| I2C SDA | 1 | VL53L0X data |
| I2C SCL | 2 | VL53L0X clock |
| TFT MOSI | 11 | FSPI data out |
| TFT SCK | 12 | FSPI clock |
| TFT MISO | 13 | FSPI data in |
| TFT CS | 10 | Chip select |
| TFT DC | 9 | Data/command select |
| TFT RESET | Not assigned | Defined as `-1`; display reset is tied to 3.3 V in the firmware comments |
| WS2812 RGB LED | 48 | Addressable status LED data |

## Wiring and power notes

- Treat the pin list as the current firmware mapping, not proof that a wiring
  harness has been built or validated.
- Verify GPIO voltage compatibility, connector pinouts, driver current limits,
  sensor power requirements, and the board's available pins against the exact
  hardware revisions being used.
- Do not connect or disconnect motor power while the circuit is energized.
- Keep motor power within the driver's and motor's ratings, and verify
  grounding and decoupling in the completed schematic before testing.
- The firmware uses hardware limit switches and load-cell readings; these
  features do not replace independent electrical and mechanical safety checks.

## Files in this folder

Add reviewed design artifacts here and link them from this page:

| Artifact | Status |
|---|---|
| Circuit schematic | Not yet added |
| Wiring diagram | Not yet added |
| Bill of materials | Not yet added |
| PCB layout / fabrication files | Not yet added |

## Related project files

- [Firmware pin map](../code/firmware/include/pinout.h)
- [Firmware configuration](../code/firmware/platformio.ini)
- [Project overview](../README.md)
