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

export const PROBLEM_SOLUTION = [
  {
    problem: 'High Cost of Commercial Pumps',
    solutions: ['Cost-effective Smart Syringe Infusion Pump (~22,500 LKR BOM)'],
  },
  {
    problem: 'Low User-Friendliness of Existing Systems',
    solutions: [
      'Simple & Intuitive TFT + Touch UI',
      'Automatic Syringe Size Detection (VL53L0X)',
      'Drug Library with Dose Limits',
      'Patient-Based Infusion History',
    ],
  },
  {
    problem: 'No Remote Visibility',
    solutions: ['IoT-Based Remote Monitoring (Nurse Station & Mobile Dashboard)'],
  },
];

export const DATA_CONTROL_PIPELINES = [
  {
    color: 'amber',
    steps: [
      { title: 'VL53L0X Laser Distance', link: 'mm' },
      { title: 'Stroke & Volume Calculation', link: 'Δx' },
      { title: 'Displacement Verification Loop', link: 'STEP / DIR' },
      { title: 'Stepper Motor Driver Pulse', link: null },
    ],
  },
  {
    color: 'sky',
    steps: [
      { title: 'HX711 Force Load Cell', link: 'ADC' },
      { title: 'Force Scaling & dF/dt Derivative', link: 'dF/dt' },
      { title: 'Dual Occlusion Safety Engine', link: 'Graphics' },
      { title: 'ILI9341 Bedside GUI Render', link: null },
    ],
  },
  {
    color: 'emerald',
    steps: [
      { title: 'XPT2046 Touch Controller', link: '(X, Y)' },
      { title: 'Touch Command Dispatcher', link: 'Events' },
      { title: 'Main Pump State Machine', link: 'WS Data' },
      { title: 'Asynchronous Web Server', link: null },
    ],
  },
  {
    color: 'rose',
    steps: [
      { title: 'Syringe Barrel Profiles', link: 'Config' },
      { title: 'Audit Event Packager', link: 'Logs' },
      { title: 'LittleFS Flash Storage', link: 'CSV / JSON' },
      { title: 'Nurse Station & Mobile Clients', link: null },
    ],
  },
];

export const DESIGN_RATIONALE = [
  {
    pillar: 'Efficiency',
    accent: 'cyan',
    points: [
      'T8 Lead Screw (2 mm lead) for high mechanical precision',
      '1/16 Microstepping (TMC2209) for smooth low-flow delivery',
      'Hardware Timer ISRs for jitter-free STEP pulses',
      'Lightweight ~1 Hz JSON telemetry payload',
    ],
  },
  {
    pillar: 'Dependability',
    accent: 'emerald',
    points: [
      'Pressure-based occlusion threshold (P = F / A) across syringe sizes',
      'Dual-path alarms (local buzzer/LED + remote Web/Mobile dashboard)',
      'Hardware NC home & end-of-travel endstops',
      'FreeRTOS task watchdog timer (WDT) recovery',
    ],
  },
  {
    pillar: 'Security & Privacy',
    accent: 'rose',
    points: [
      'Read-only remote monitoring & confirmed Emergency Stop',
      'WPA2 Wi-Fi network isolation',
      'Offline-first safety: local control independent of Wi-Fi',
      'Strict separation of simulated demo & real hardware telemetry',
    ],
  },
];

export const INFRASTRUCTURE_ROWS = [
  { category: 'Controller', part: 'ESP32 / ESP32-S3 DevKit', role: 'Dual-core 240 MHz, Wi-Fi/BT, FreeRTOS', power: '3.3 V / 5 V', source: 'USB / LM2596' },
  { category: 'Motor Driver', part: 'TMC2209', role: '1/16 µstep, UART config, stall detect', power: '12 V VM + 3.3 V', source: 'Battery + ESP32' },
  { category: 'Stepper Motor', part: 'NEMA 17', role: 'T8 lead screw, 2 mm lead, 1600 steps/mm', power: '12 V, 0.3–0.8 A', source: 'Battery branch A' },
  { category: 'Force Sensor', part: '5 kg Load Cell + HX711', role: '24-bit ADC, ~10 Hz, GPIO CLK/DAT', power: '3.3 V, ~2 mA', source: 'ESP32 3.3 V' },
  { category: 'ToF Sensor', part: 'VL53L0X', role: 'I2C, up to 2 m, mm precision', power: '3.3 V, ~20 mA', source: 'ESP32 3.3 V' },
  { category: 'Display', part: '2.4" ILI9341 TFT + XPT2046', role: 'SPI, 240×320, 5 Hz refresh + Touch', power: '3.3 V, 80–120 mA', source: 'ESP32 3.3 V' },
  { category: 'Endstops', part: '2× Micro Limit Switch', role: 'GPIO interrupt, home + end-of-travel', power: '3.3 V logic', source: 'ESP32 GPIO' },
  { category: 'Power Reg.', part: 'LM2596 Buck Converter', role: '12 V to 5.00 V regulated logic rail', power: 'Input ≤ 40 V', source: 'Battery branch B' },
  { category: 'Battery', part: '12 V Li-ion / SLA', role: '2 A fuse + switch; R-divider for ADC', power: '12 V nominal', source: 'Primary source' },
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

export const TIMELINE_PHASES = [
  { phase: 'Phase 0: Setup', weeks: 'Wk 1', start: 1, span: 2, color: 'bg-cyan-500', desc: 'Project initialization, repo & toolchain setup' },
  { phase: 'Phase 1: Learn Parts', weeks: 'Wk 2–5', start: 2, span: 4, color: 'bg-teal-500', desc: 'Hardware component validation & datasheet study' },
  { phase: 'Phase 2: Mechanism', weeks: 'Wk 4–8', start: 4, span: 5, color: 'bg-slate-500', desc: '3D print, assemble drivetrain, load cell & cradle, enclosure' },
  { phase: 'Phase 3: Firmware', weeks: 'Wk 6–11', start: 6, span: 6, color: 'bg-emerald-500', desc: 'Motor speed, flow calc, UI, endstops, occlusion, alarm manager' },
  { phase: 'Phase 4: Calibration', weeks: 'Wk 10–14', start: 10, span: 5, color: 'bg-blue-500', desc: 'Weigh dispensed water, tune occlusion thresholds, fault tests' },
  { phase: 'Phase 5: Monitoring App', weeks: 'Wk 9–15', start: 9, span: 7, color: 'bg-rose-500', desc: 'Live dashboard (MQTT/FastAPI/TimescaleDB), offline alerts' },
  { phase: 'Phase 6: Integration', weeks: 'Wk 14–18', start: 14, span: 5, color: 'bg-violet-500', desc: 'Full integration, final testing, demo prep, final report' },
];

export const DEMO_PLAN = [
  { step: 1, title: 'Power On & Self-Check', desc: 'Verify rail voltages, sensor readiness (HX711, VL53L0X), and home endstop.' },
  { step: 2, title: 'Syringe Auto-Detection', desc: 'Mount syringe in V-cradle; VL53L0X measures outer diameter and suggests profile.' },
  { step: 3, title: 'Normal Infusion Run', desc: 'Start water infusion at target mL/hr; track live step-based volume and remote telemetry.' },
  { step: 4, title: 'Occlusion Alarm', desc: 'Clamp line to trigger pressure-scaled threshold; verify instant motor halt & dual-path alarms.' },
  { step: 5, title: 'Low Battery Warning', desc: 'Simulate supply drop (< 10.5 V warn, < 9.5 V safe-stop) with graduated LED/buzzer alerts.' },
  { step: 6, title: 'Wi-Fi Disconnect Resilience', desc: 'Drop AP mid-infusion; confirm uninterrupted local pumping and offline alarm integrity.' },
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
  { id: 1, item: 'ESP32 38-pin Dev Board', qty: 1, cost: 1600, category: 'Controller' },
  { id: 2, item: 'NEMA 17 Stepper Motor', qty: 1, cost: 2800, category: 'Drive' },
  { id: 3, item: 'TMC2209 Driver Module', qty: 1, cost: 1800, category: 'Drive' },
  { id: 4, item: 'T8 Lead Screw 200 mm + Brass Nut', qty: 1, cost: 1800, category: 'Drive' },
  { id: 5, item: '8 mm Guide Rods ×2 + LM8UU', qty: 1, cost: 1650, category: 'Drive' },
  { id: 6, item: 'Flexible Coupler + 608ZZ Bearing', qty: 1, cost: 700, category: 'Drive' },
  { id: 7, item: '5 kg Load Cell + HX711 Module', qty: 1, cost: 850, category: 'Sensor' },
  { id: 8, item: 'VL53L0X ToF Sensor Module', qty: 1, cost: 800, category: 'Sensor' },
  { id: 9, item: 'Micro Limit Switch ×2', qty: 2, cost: 460, category: 'Sensor' },
  { id: 10, item: '2.4" ILI9341 TFT Display', qty: 1, cost: 3050, category: 'Interface' },
  { id: 11, item: 'Push Buttons ×4', qty: 4, cost: 50, category: 'Interface' },
  { id: 12, item: 'Buzzer (active) + LEDs R/Y/G', qty: 1, cost: 200, category: 'Interface' },
  { id: 13, item: 'LM2596 Buck Converter Module', qty: 1, cost: 450, category: 'Power' },
  { id: 14, item: '12 V 2 A DC Power Adapter', qty: 1, cost: 1950, category: 'Power' },
  { id: 15, item: 'Fuse Holder + 2 A Fuse', qty: 1, cost: 525, category: 'Power' },
  { id: 16, item: 'Resistors 10 kΩ + 2.2 kΩ', qty: 2, cost: 30, category: 'Power' },
  { id: 17, item: '100 µF Capacitor', qty: 1, cost: 90, category: 'Power' },
  { id: 18, item: 'Miscellaneous (wire, headers)', qty: 1, cost: 400, category: 'Other' },
  { id: 19, item: 'PETG Filament (~300 g)', qty: 1, cost: 1900, category: 'Enclosure' },
];

export const ESTIMATED_TOTAL_LKR = 22500;

export const TEAM_MEMBERS = [
  { name: 'Inuwara S.A.T.', eNumber: 'E/22/154', email: 'e22154@eng.pdn.ac.lk', initials: 'SI', portfolio: 'https://www.thecn.com/TI218', github: 'https://github.com/tharu200304', linkedin: 'https://www.linkedin.com/in/tharusha-inuwara-3b93b9345', photo: 'images/team/e22154.jpg', photoPos: 'object-[50%_22%]' },
  { name: 'Kumara R.M.S.S.', eNumber: 'E/22/203', email: 'e22203@eng.pdn.ac.lk', initials: 'SK', portfolio: 'https://www.thecn.com/SK2527', github: 'https://github.com/SajithK203', linkedin: 'https://www.linkedin.com/in/sajith-kumara-108647404/', photo: 'images/team/e22203.jpg', photoPos: 'object-[50%_30%]' },
  { name: 'Liyanage H.M.', eNumber: 'E/22/211', email: 'e22211@eng.pdn.ac.lk', initials: 'HL', portfolio: 'https://www.thecn.com/HL990', github: 'https://github.com/Hareen-Liyanage', linkedin: 'https://www.linkedin.com/in/hareen-liyanage/', photo: 'images/team/e22211.jpg', photoPos: 'object-[50%_20%]' },
  { name: 'Panchani A.W.H.', eNumber: 'E/22/269', email: 'e22269@eng.pdn.ac.lk', initials: 'HP', portfolio: 'https://www.thecn.com/HW688', github: 'https://github.com/Hasara-269', linkedin: 'https://www.linkedin.com/in/hasara-weerawarna-964a99410', photo: 'images/team/e22269.jpg', photoPos: 'object-[50%_20%]' },
];

export const SUPERVISOR = {
  name: 'Ms. Yasodha Vimukthi',
  email: 'yasodhav@eng.pdn.ac.lk',
  role: 'Project Supervisor · Dept. of Computer Engineering',
  profile: 'https://people.ce.pdn.ac.lk/staff/academic/yasodha-vimukthi/',
  portfolio: 'https://www.thecn.com/MV621',
  linkedin: 'https://www.linkedin.com/in/yasodha-vimukthi',
  photo: 'images/team/supervisor.jpg',
};
