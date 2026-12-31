export interface SyringeProfile {
  id: string;
  label: string;
  brand: string;
  volumeMl: number;
  innerDiameterMm: number;
  innerAreaMm2: number;
}

export const SYRINGE_PROFILES: SyringeProfile[] = [
  { id: 'bd-5', label: '5 mL (BD Plastipak)', brand: 'BD Plastipak', volumeMl: 5, innerDiameterMm: 12.5, innerAreaMm2: 122.7 },
  { id: 'bd-10', label: '10 mL (BD Plastipak)', brand: 'BD Plastipak', volumeMl: 10, innerDiameterMm: 15.9, innerAreaMm2: 198.6 },
  { id: 'bd-20', label: '20 mL (BD Plastipak)', brand: 'BD Plastipak', volumeMl: 20, innerDiameterMm: 20.0, innerAreaMm2: 314.2 },
  { id: 'bd-50', label: '50 mL (BD Plastipak)', brand: 'BD Plastipak', volumeMl: 50, innerDiameterMm: 28.0, innerAreaMm2: 615.75 },
  { id: 'terumo-50', label: '50 mL (Terumo SS)', brand: 'Terumo SS', volumeMl: 50, innerDiameterMm: 27.6, innerAreaMm2: 598.3 },
];

export const PINOUT_ROWS = [
  { fn: 'Stepper STEP', gpio: '16', category: 'Motion', notes: 'Hardware timer step pulse output' },
  { fn: 'Stepper DIR', gpio: '17', category: 'Motion', notes: 'HIGH = infuse/forward; LOW = retract' },
  { fn: 'Stepper ENABLE', gpio: '18', category: 'Motion', notes: 'Active-low driver enable' },
  { fn: 'Home Limit Switch', gpio: '6', category: 'Safety', notes: 'Carriage-retracted endstop (NC)' },
  { fn: 'End Limit Switch', gpio: '7', category: 'Safety', notes: 'Fully-dispensed endstop (NC)' },
  { fn: 'HX711 DOUT / SCK', gpio: '4 / 5', category: 'Sensors', notes: '5 kg load-cell ADC data & clock' },
  { fn: 'I2C SDA / SCL', gpio: '1 / 2', category: 'Sensors', notes: 'VL53L0X ToF syringe diameter sensor' },
  { fn: 'TFT MOSI / SCK / MISO', gpio: '11 / 12 / 13', category: 'HMI', notes: 'ILI9341 2.4" SPI display (FSPI bus)' },
  { fn: 'TFT CS / DC', gpio: '10 / 9', category: 'HMI', notes: 'Display chip select & data/command' },
  { fn: 'WS2812 RGB LED', gpio: '48', category: 'HMI', notes: 'Addressable status indicator LED' },
];

export const FAULT_MATRIX = [
  { test: 'Wi-Fi Disconnect', action: 'Disable AP during active infusion', expected: 'Local alarms unaffected; motor continues safely', status: 'Fail-Safe' },
  { test: 'HX711 Disconnect', action: 'Unplug HX711 clock mid-infusion', expected: 'Enters SENSOR_FAULT within 3 s; motor stops', status: 'Critical Stop' },
  { test: 'EOT Limit Switch', action: 'Trigger end-of-travel microswitch', expected: 'Immediate motor stop (< 1 ms via ISR)', status: 'Hardware ISR' },
  { test: 'Battery Undervolt', action: 'Drop supply below 9.4 V', expected: 'SAFE_STOP with audible buzzer and red LED', status: 'Safe Stop' },
  { test: 'VL53L0X Disconnect', action: 'Unplug I2C during SETUP', expected: 'Enters SENSOR_FAULT; infusion cannot start', status: 'Interlock' },
  { test: 'Watchdog Recovery', action: 'Block sensor task past WDT timeout', expected: 'ESP32 reboots cleanly into safe IDLE state', status: 'WDT Reset' },
];

export const BUDGET_ITEMS = [
  { id: 1, item: 'Microcontroller', spec: 'ESP32 / ESP32-S3 DevKit', qty: '1', cost: 4.50, group: 'Compute' },
  { id: 2, item: 'Stepper Motor', spec: 'NEMA 17, 1.7 A, 4-wire', qty: '1', cost: 8.00, group: 'Actuation' },
  { id: 3, item: 'Stepper Driver', spec: 'TMC2209 UART module (1/16 µstep)', qty: '1', cost: 5.50, group: 'Actuation' },
  { id: 4, item: 'Lead Screw', spec: 'T8, 200 mm, 2 mm lead + brass nut', qty: '1', cost: 4.00, group: 'Mechanics' },
  { id: 5, item: 'Guide Rods', spec: '8 mm × 200 mm', qty: '2', cost: 3.00, group: 'Mechanics' },
  { id: 6, item: 'Linear Bearings', spec: 'LM8UU', qty: '2', cost: 2.00, group: 'Mechanics' },
  { id: 7, item: 'Coupler + Bearing', spec: 'Flexible jaw coupler + 608ZZ', qty: '1', cost: 2.50, group: 'Mechanics' },
  { id: 8, item: 'Force Sensor', spec: '5 kg bar load cell + HX711 PCB', qty: '1', cost: 3.50, group: 'Sensors' },
  { id: 9, item: 'ToF Sensor', spec: 'VL53L0X (I2C)', qty: '1', cost: 4.00, group: 'Sensors' },
  { id: 10, item: 'Limit Switches', spec: 'Micro-switch NC', qty: '2', cost: 1.50, group: 'Safety' },
  { id: 11, item: 'TFT Display', spec: '2.4" ILI9341 SPI (240×320)', qty: '1', cost: 7.00, group: 'HMI' },
  { id: 12, item: 'Push Buttons', spec: 'Momentary tactile 6×6 mm', qty: '4', cost: 1.00, group: 'HMI' },
  { id: 13, item: 'Buzzer & LEDs', spec: 'Active piezo buzzer + R/Y/G LEDs', qty: '1 set', cost: 1.30, group: 'Safety' },
  { id: 14, item: 'Power & Protection', spec: 'LM2596 buck, 12 V 3S battery, 2 A fuse, cap, resistors', qty: '1 set', cost: 21.70, group: 'Power' },
  { id: 15, item: 'Enclosure & Misc.', spec: 'PETG filament (~300 g) + wiring/headers', qty: '1 set', cost: 11.00, group: 'Mechanics' },
];

export const TEAM_MEMBERS = [
  { name: 'Inuwara S.A.T.', eNumber: 'E/22/154', email: 'e22154@eng.pdn.ac.lk', initials: 'SI' },
  { name: 'Kumara R.M.S.S.', eNumber: 'E/22/203', email: 'e22203@eng.pdn.ac.lk', initials: 'SK' },
  { name: 'Liyanage H.M.', eNumber: 'E/22/211', email: 'e22211@eng.pdn.ac.lk', initials: 'HL' },
  { name: 'A.W.H. Panchani', eNumber: 'E/22/269', email: 'e22269@eng.pdn.ac.lk', initials: 'HP' },
];

export const SUPERVISOR = {
  name: 'Ms. Yasodha Vimukthi',
  email: 'yasodhav@eng.pdn.ac.lk',
  role: 'Project Supervisor · Dept. of Computer Engineering',
};
