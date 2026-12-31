import { useEffect, useRef, useState } from 'react';
import * as THREE from 'three';
import { OrbitControls } from 'three/examples/jsm/controls/OrbitControls.js';
import {
  AlertOctagon,
  Camera,
  Check,
  Edit3,
  Layers,
  Pause,
  Play,
  RotateCcw,
  Sparkles,
  Volume2,
  VolumeX,
  X,
} from 'lucide-react';

interface PumpPart {
  id: string;
  defaultName: string;
  subsystem: string;
  spec: string;
  explodeOffset: [number, number, number];
  camPos: [number, number, number];
  camTarget: [number, number, number];
}

const DEFAULT_PARTS: PumpPart[] = [
  {
    id: 'enclosure',
    defaultName: 'Two-Tier PETG Enclosure',
    subsystem: 'Mechanics',
    spec: 'Beveled 3D-printed clinical housing isolating the 12 V drive rail from the ESP32-S3 logic compartment.',
    explodeOffset: [0, -0.85, 0],
    camPos: [6.2, 4.1, 6.8],
    camTarget: [0, 0.3, 0],
  },
  {
    id: 'motor',
    defaultName: 'NEMA 17 Stepper + Jaw Coupler',
    subsystem: 'Actuation',
    spec: '1.7 A bipolar NEMA 17 driven by TMC2209 (1/16 µstep StealthChop) with elastomer-spider flexible coupler.',
    explodeOffset: [-1.2, 0.25, 0],
    camPos: [-4.6, 2.5, 3.6],
    camTarget: [-2.0, 0.85, -0.2],
  },
  {
    id: 'drivetrain',
    defaultName: 'T8 Lead Screw & 8 mm Guide Rods',
    subsystem: 'Actuation',
    spec: '200 mm T8 trapezoidal screw (2 mm lead, 1600 steps/mm) with dual chrome 8 mm guide rods & SK8 end blocks.',
    explodeOffset: [0, 0.45, -0.8],
    camPos: [0.5, 3.2, -4.6],
    camTarget: [0.3, 0.75, -0.25],
  },
  {
    id: 'carriage',
    defaultName: 'LM8UU Carriage + 5 kg Load Cell',
    subsystem: 'Safety',
    spec: 'Dual-bearing carriage carrying the aluminum strain-gauge load cell + HX711 for pressure-scaled occlusion detection.',
    explodeOffset: [-0.25, 1.0, 0],
    camPos: [-1.8, 2.9, 3.8],
    camTarget: [-0.3, 1.0, 0.0],
  },
  {
    id: 'syringe',
    defaultName: '50 mL Graduated Syringe & V-Cradle',
    subsystem: 'Fluidics',
    spec: 'Transparent polycarbonate syringe (water-only test) with dual-ring plunger, Luer-lock IV line, and V-cradle clamp.',
    explodeOffset: [0.45, 1.35, 0.45],
    camPos: [4.2, 2.6, 4.2],
    camTarget: [1.15, 1.1, 0.18],
  },
  {
    id: 'tof',
    defaultName: 'VL53L0X ToF Sensor Bridge',
    subsystem: 'Sensors',
    spec: 'Overhead I2C laser rangefinder scanning syringe outer diameter to suggest the calibrated inner-area profile.',
    explodeOffset: [0.25, 2.0, 0],
    camPos: [3.2, 3.4, 3.6],
    camTarget: [1.05, 1.65, 0.15],
  },
  {
    id: 'display',
    defaultName: '2.4" ILI9341 TFT + Tactile Controls',
    subsystem: 'HMI',
    spec: '240×320 SPI color touch UI, 4 physical buttons (Start/Pause/Bolus/Rate), piezo buzzer, and R/Y/G status LEDs.',
    explodeOffset: [0, 0.05, 1.25],
    camPos: [-0.6, 2.1, 4.8],
    camTarget: [-0.5, 0.35, 1.25],
  },
  {
    id: 'endstops',
    defaultName: 'Home & EOT Micro Limit Switches',
    subsystem: 'Safety',
    spec: 'Normally-closed hardware endstops wired to Core 1 interrupts for < 1 ms emergency motor halt.',
    explodeOffset: [0, 0.3, -1.15],
    camPos: [0.4, 2.6, -4.4],
    camTarget: [0.3, 0.55, -0.7],
  },
];

const CAMERA_PRESETS: { label: string; pos: [number, number, number]; target: [number, number, number] }[] = [
  { label: 'Overview', pos: [5.6, 3.8, 6.2], target: [0.1, 0.55, 0.1] },
  { label: 'Front UI', pos: [-0.4, 2.0, 5.2], target: [-0.4, 0.35, 1.1] },
  { label: 'Drive Train', pos: [-4.4, 2.7, 3.8], target: [-1.1, 0.85, -0.2] },
  { label: 'Syringe & ToF', pos: [4.2, 2.8, 4.0], target: [1.1, 1.15, 0.15] },
];

const STORAGE_KEY = 'medflow_3d_part_names_v1';

function createRoundedBoxShape(w: number, h: number, r: number) {
  const s = new THREE.Shape();
  const x = -w / 2;
  const y = -h / 2;
  s.moveTo(x + r, y);
  s.lineTo(x + w - r, y);
  s.quadraticCurveTo(x + w, y, x + w, y + r);
  s.lineTo(x + w, y + h - r);
  s.quadraticCurveTo(x + w, y + h, x + w - r, y + h);
  s.lineTo(x + r, y + h);
  s.quadraticCurveTo(x, y + h, x, y + h - r);
  s.lineTo(x, y + r);
  s.quadraticCurveTo(x, y, x + r, y);
  return s;
}

function createSyringeScaleTexture() {
  const canvas = document.createElement('canvas');
  canvas.width = 512;
  canvas.height = 128;
  const ctx = canvas.getContext('2d');
  if (ctx) {
    ctx.clearRect(0, 0, 512, 128);
    ctx.strokeStyle = 'rgba(226, 232, 240, 0.85)';
    ctx.fillStyle = 'rgba(226, 232, 240, 0.9)';
    ctx.font = 'bold 16px monospace';
    for (let i = 0; i <= 50; i += 2) {
      const x = 40 + (i / 50) * 432;
      const major = i % 10 === 0;
      ctx.lineWidth = major ? 2.5 : 1.2;
      ctx.beginPath();
      ctx.moveTo(x, 38);
      ctx.lineTo(x, major ? 70 : 54);
      ctx.stroke();
      if (major) {
        ctx.fillText(`${50 - i}`, x - 9, 92);
      }
    }
  }
  const tex = new THREE.CanvasTexture(canvas);
  tex.needsUpdate = true;
  return tex;
}

function drawLiveTft(
  ctx: CanvasRenderingContext2D,
  flowRate: number,
  infusedMl: number,
  occlusion: boolean,
  running: boolean
) {
  ctx.fillStyle = occlusion ? '#2a0610' : '#020617';
  ctx.fillRect(0, 0, 320, 210);

  // Outer bezel frame
  ctx.strokeStyle = occlusion ? '#f43f5e' : running ? '#06b6d4' : '#f59e0b';
  ctx.lineWidth = 5;
  ctx.strokeRect(4, 4, 312, 202);

  // Header bar
  ctx.fillStyle = occlusion ? '#be123c' : '#0f172a';
  ctx.fillRect(8, 8, 304, 34);

  ctx.fillStyle = '#f8fafc';
  ctx.font = 'bold 15px monospace';
  const statusText = occlusion ? 'ALARM: OCCLUSION!' : running ? 'MEDFLOW · RUNNING' : 'MEDFLOW · PAUSED';
  ctx.fillText(statusText, 18, 30);

  // Main Flow Rate
  ctx.fillStyle = occlusion ? '#fda4af' : '#22d3ee';
  ctx.font = 'bold 42px monospace';
  ctx.fillText(`${flowRate.toFixed(1)}`, 18, 92);
  ctx.fillStyle = '#94a3b8';
  ctx.font = 'bold 16px monospace';
  ctx.fillText('mL/hr', 160, 92);

  // Telemetry metrics
  ctx.fillStyle = '#e2e8f0';
  ctx.font = '14px monospace';
  ctx.fillText(`INFUSED: ${infusedMl.toFixed(1)} / 50.0 mL`, 18, 128);

  const forceN = occlusion ? 28.4 : 4.2 + (flowRate / 200) * 2.1;
  ctx.fillStyle = occlusion ? '#fb7185' : '#34d399';
  ctx.fillText(`FORCE: ${forceN.toFixed(1)} N   BAT: 12.1 V`, 18, 152);

  // Progress bar
  const pct = Math.min(1, infusedMl / 50);
  ctx.fillStyle = '#1e293b';
  ctx.fillRect(18, 172, 284, 16);
  ctx.fillStyle = occlusion ? '#f43f5e' : '#06b6d4';
  ctx.fillRect(18, 172, Math.max(8, 284 * pct), 16);
}

export function Pump3DViewer({ theme = 'dark' }: { theme?: 'dark' | 'light' }) {
  const mountRef = useRef<HTMLDivElement | null>(null);
  const [selectedId, setSelectedId] = useState<string>('carriage');
  const [hoveredPartId, setHoveredPartId] = useState<string | null>(null);
  const [isInfusing, setIsInfusing] = useState(true);
  const [isExploded, setIsExploded] = useState(false);
  const [autoRotate, setAutoRotate] = useState(true);
  const [occlusion, setOcclusion] = useState(false);
  const [muted, setMuted] = useState(false);
  const [flowRate, setFlowRate] = useState(35);
  const [editingId, setEditingId] = useState<string | null>(null);
  const [draftName, setDraftName] = useState('');
  const [partNames, setPartNames] = useState<Record<string, string>>(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEY);
      if (saved) return JSON.parse(saved);
    } catch {
      // ignore storage errors
    }
    return Object.fromEntries(DEFAULT_PARTS.map((p) => [p.id, p.defaultName]));
  });

  const stateRef = useRef({
    selectedId,
    isInfusing,
    isExploded,
    autoRotate,
    occlusion,
    flowRate,
    theme,
    refillTick: 0,
    desiredCamPos: null as THREE.Vector3 | null,
    desiredTarget: null as THREE.Vector3 | null,
  });

  useEffect(() => {
    stateRef.current.selectedId = selectedId;
    stateRef.current.isInfusing = isInfusing;
    stateRef.current.isExploded = isExploded;
    stateRef.current.autoRotate = autoRotate;
    stateRef.current.occlusion = occlusion;
    stateRef.current.flowRate = flowRate;
    stateRef.current.theme = theme;
  }, [selectedId, isInfusing, isExploded, autoRotate, occlusion, flowRate, theme]);

  // Synthesized medical piezo buzzer alarm (Web Audio API) during occlusion
  useEffect(() => {
    if (!occlusion || muted) return;

    const AudioCtx = window.AudioContext || (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
    if (!AudioCtx) return;

    const ctx = new AudioCtx();
    if (ctx.state === 'suspended') {
      ctx.resume().catch(() => {});
    }

    const playBurst = () => {
      const now = ctx.currentTime;
      // Smooth clinical IEC 60601-1-8 style hospital infusion pump alarm tone
      const notes: { freq: number; offset: number; dur: number }[] = [
        { freq: 523.25, offset: 0.0, dur: 0.14 },  // C5
        { freq: 659.25, offset: 0.18, dur: 0.14 }, // E5
        { freq: 783.99, offset: 0.36, dur: 0.18 }, // G5
        { freq: 783.99, offset: 0.72, dur: 0.14 }, // G5
        { freq: 1046.5, offset: 0.90, dur: 0.22 }, // C6
      ];

      notes.forEach(({ freq, offset, dur }) => {
        const start = now + offset;
        const osc1 = ctx.createOscillator();
        const osc2 = ctx.createOscillator();
        const gain = ctx.createGain();

        osc1.type = 'sine';
        osc1.frequency.setValueAtTime(freq, start);

        // Subtle second harmonic for crisp medical monitor timbre
        osc2.type = 'triangle';
        osc2.frequency.setValueAtTime(freq * 2, start);

        const subGain = ctx.createGain();
        subGain.gain.setValueAtTime(0.18, start);

        gain.gain.setValueAtTime(0.0001, start);
        gain.gain.linearRampToValueAtTime(0.14, start + 0.02);
        gain.gain.exponentialRampToValueAtTime(0.0001, start + dur);

        osc1.connect(gain);
        osc2.connect(subGain);
        subGain.connect(gain);
        gain.connect(ctx.destination);

        osc1.start(start);
        osc2.start(start);
        osc1.stop(start + dur + 0.02);
        osc2.stop(start + dur + 0.02);
      });
    };

    playBurst();
    const interval = window.setInterval(playBurst, 2200);

    return () => {
      window.clearInterval(interval);
      ctx.close().catch(() => {});
    };
  }, [occlusion, muted]);

  const moveCameraTo = (pos: [number, number, number], target: [number, number, number]) => {
    setAutoRotate(false);
    stateRef.current.desiredCamPos = new THREE.Vector3(...pos);
    stateRef.current.desiredTarget = new THREE.Vector3(...target);
  };

  const focusPart = (part: PumpPart) => {
    setSelectedId(part.id);
    moveCameraTo(part.camPos, part.camTarget);
  };

  const savePartName = (id: string) => {
    const trimmed = draftName.trim();
    if (!trimmed) {
      setEditingId(null);
      return;
    }
    const updated = { ...partNames, [id]: trimmed };
    setPartNames(updated);
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(updated));
    } catch {
      // ignore
    }
    setEditingId(null);
  };

  const resetAllNames = () => {
    const defaults = Object.fromEntries(DEFAULT_PARTS.map((p) => [p.id, p.defaultName]));
    setPartNames(defaults);
    try {
      localStorage.removeItem(STORAGE_KEY);
    } catch {
      // ignore
    }
  };

  useEffect(() => {
    const container = mountRef.current;
    if (!container) return;

    const width = container.clientWidth || 680;
    const height = container.clientHeight || 440;

    const scene = new THREE.Scene();
    scene.background = new THREE.Color('#020617');
    scene.fog = new THREE.Fog('#020617', 12, 24);

    const camera = new THREE.PerspectiveCamera(38, width / height, 0.1, 100);
    camera.position.set(5.6, 3.8, 6.2);

    const renderer = new THREE.WebGLRenderer({ antialias: true, powerPreference: 'high-performance' });
    renderer.setSize(width, height);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    renderer.shadowMap.enabled = true;
    renderer.shadowMap.type = THREE.PCFSoftShadowMap;
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.15;
    container.innerHTML = '';
    container.appendChild(renderer.domElement);

    const controls = new OrbitControls(camera, renderer.domElement);
    controls.enableDamping = true;
    controls.dampingFactor = 0.06;
    controls.minDistance = 3.0;
    controls.maxDistance = 13.5;
    controls.maxPolarAngle = Math.PI / 2 + 0.12;
    controls.target.set(0.1, 0.55, 0.1);

    // Stop camera lerp if user starts dragging manually
    const onControlStart = () => {
      stateRef.current.desiredCamPos = null;
      stateRef.current.desiredTarget = null;
    };
    controls.addEventListener('start', onControlStart);

    // Studio Lighting
    scene.add(new THREE.HemisphereLight('#e0f2fe', '#0f172a', 0.9));

    const keyLight = new THREE.DirectionalLight('#ffffff', 1.65);
    keyLight.position.set(6, 10, 7);
    keyLight.castShadow = true;
    keyLight.shadow.mapSize.set(1024, 1024);
    scene.add(keyLight);

    const cyanRim = new THREE.PointLight('#22d3ee', 2.8, 18);
    cyanRim.position.set(-5.5, 4.5, -4.5);
    scene.add(cyanRim);

    const fillLight = new THREE.PointLight('#38bdf8', 1.5, 16);
    fillLight.position.set(5, 2.5, 5);
    scene.add(fillLight);

    // Studio Floor + Grid
    const floorMat = new THREE.MeshStandardMaterial({ color: '#060d1f', roughness: 0.85, metalness: 0.1 });
    const floor = new THREE.Mesh(
      new THREE.CircleGeometry(10, 48),
      floorMat
    );
    floor.rotation.x = -Math.PI / 2;
    floor.position.y = -0.82;
    floor.receiveShadow = true;
    scene.add(floor);

    const grid = new THREE.GridHelper(12, 24, '#0ea5e9', '#1e293b');
    grid.position.y = -0.81;
    scene.add(grid);

    const pumpRoot = new THREE.Group();
    scene.add(pumpRoot);

    const partGroups: Record<string, THREE.Group> = {};
    const basePositions: Record<string, THREE.Vector3> = {};
    const highlightMaterials: Record<string, THREE.MeshStandardMaterial[]> = {};
    const clickableMeshes: THREE.Object3D[] = [];

    const registerPart = (id: string, group: THREE.Group, mats: THREE.MeshStandardMaterial[]) => {
      group.traverse((obj) => {
        if ((obj as THREE.Mesh).isMesh) {
          obj.userData.partId = id;
          obj.castShadow = true;
          obj.receiveShadow = true;
          clickableMeshes.push(obj);
        }
      });
      partGroups[id] = group;
      basePositions[id] = group.position.clone();
      highlightMaterials[id] = mats;
      pumpRoot.add(group);
    };

    // 1. Two-Tier Beveled PETG Enclosure + Rubber Feet + Vents
    const encGroup = new THREE.Group();
    const encMat = new THREE.MeshStandardMaterial({ color: '#1e293b', roughness: 0.42, metalness: 0.25 });
    const darkTrimMat = new THREE.MeshStandardMaterial({ color: '#0f172a', roughness: 0.55, metalness: 0.35 });
    const rubberMat = new THREE.MeshStandardMaterial({ color: '#020617', roughness: 0.9 });

    const bodyShape = createRoundedBoxShape(5.9, 2.6, 0.25);
    const bodyGeo = new THREE.ExtrudeGeometry(bodyShape, {
      depth: 0.85,
      bevelEnabled: true,
      bevelThickness: 0.08,
      bevelSize: 0.08,
      bevelSegments: 3,
    });
    bodyGeo.rotateX(Math.PI / 2);
    const lowerBody = new THREE.Mesh(bodyGeo, encMat);
    lowerBody.position.set(0, 0.18, 0);

    const topPlate = new THREE.Mesh(new THREE.BoxGeometry(5.5, 0.14, 2.2), darkTrimMat);
    topPlate.position.set(0, 0.28, 0);

    // 4 Rubber feet
    for (const [fx, fz] of [
      [-2.5, -1.0],
      [2.5, -1.0],
      [-2.5, 1.0],
      [2.5, 1.0],
    ]) {
      const foot = new THREE.Mesh(new THREE.CylinderGeometry(0.18, 0.2, 0.12, 16), rubberMat);
      foot.position.set(fx, -0.75, fz);
      encGroup.add(foot);
    }

    // Side cooling vent slots
    for (let i = 0; i < 5; i++) {
      const vent = new THREE.Mesh(new THREE.BoxGeometry(0.04, 0.32, 0.14), rubberMat);
      vent.position.set(-3.04, -0.25, -0.6 + i * 0.3);
      encGroup.add(vent);
    }

    encGroup.add(lowerBody, topPlate);
    registerPart('enclosure', encGroup, [encMat, darkTrimMat]);

    // 2. NEMA 17 Stepper Motor + Ribbed Jaw Coupler
    const motorGroup = new THREE.Group();
    const statorMat = new THREE.MeshStandardMaterial({ color: '#111827', roughness: 0.45, metalness: 0.6 });
    const alumMat = new THREE.MeshStandardMaterial({ color: '#94a3b8', roughness: 0.28, metalness: 0.85 });
    const spiderMat = new THREE.MeshStandardMaterial({ color: '#ef4444', roughness: 0.5 });

    const stator = new THREE.Mesh(new THREE.BoxGeometry(0.76, 0.96, 0.96), statorMat);
    stator.position.set(-2.25, 0.84, -0.25);
    const capBack = new THREE.Mesh(new THREE.BoxGeometry(0.14, 0.98, 0.98), alumMat);
    capBack.position.set(-2.68, 0.84, -0.25);
    const capFront = new THREE.Mesh(new THREE.BoxGeometry(0.14, 0.98, 0.98), alumMat);
    capFront.position.set(-1.82, 0.84, -0.25);

    const couplerGroup = new THREE.Group();
    couplerGroup.position.set(-1.52, 0.84, -0.25);
    const cLeft = new THREE.Mesh(new THREE.CylinderGeometry(0.2, 0.2, 0.18, 24), alumMat);
    cLeft.rotation.z = Math.PI / 2;
    cLeft.position.x = -0.14;
    const cSpider = new THREE.Mesh(new THREE.CylinderGeometry(0.205, 0.205, 0.1, 24), spiderMat);
    cSpider.rotation.z = Math.PI / 2;
    const cRight = new THREE.Mesh(new THREE.CylinderGeometry(0.2, 0.2, 0.18, 24), alumMat);
    cRight.rotation.z = Math.PI / 2;
    cRight.position.x = 0.14;
    couplerGroup.add(cLeft, cSpider, cRight);

    motorGroup.add(stator, capBack, capFront, couplerGroup);
    registerPart('motor', motorGroup, [statorMat, alumMat]);

    // 3. T8 Lead Screw (with threaded rings) + Dual Chrome Guide Rods + SK8 End Block
    const driveGroup = new THREE.Group();
    const chromeMat = new THREE.MeshStandardMaterial({ color: '#cbd5e1', roughness: 0.15, metalness: 0.95 });
    const screwGroup = new THREE.Group();
    screwGroup.position.set(0.45, 0.84, -0.25);
    const screwCore = new THREE.Mesh(new THREE.CylinderGeometry(0.085, 0.085, 3.65, 18), chromeMat);
    screwCore.rotation.z = Math.PI / 2;
    screwGroup.add(screwCore);

    // Subtle thread rings to make rotation visually unmistakable
    for (let i = -16; i <= 16; i += 2) {
      const ring = new THREE.Mesh(new THREE.TorusGeometry(0.09, 0.014, 6, 14), alumMat);
      ring.rotation.y = Math.PI / 2;
      ring.position.x = i * 0.105;
      screwGroup.add(ring);
    }

    const rod1 = new THREE.Mesh(new THREE.CylinderGeometry(0.06, 0.06, 3.65, 16), chromeMat);
    rod1.rotation.z = Math.PI / 2;
    rod1.position.set(0.45, 0.56, -0.62);
    const rod2 = new THREE.Mesh(new THREE.CylinderGeometry(0.06, 0.06, 3.65, 16), chromeMat);
    rod2.rotation.z = Math.PI / 2;
    rod2.position.set(0.45, 0.56, 0.12);

    const endBlock = new THREE.Mesh(new THREE.BoxGeometry(0.24, 0.82, 1.08), alumMat);
    endBlock.position.set(2.32, 0.74, -0.25);

    driveGroup.add(screwGroup, rod1, rod2, endBlock);
    registerPart('drivetrain', driveGroup, [chromeMat, alumMat]);

    // 4. Moving Plunger Carriage + Brass Nut + LM8UU Bearings + 5 kg Load Cell
    const carriageGroup = new THREE.Group();
    const carrMat = new THREE.MeshStandardMaterial({ color: '#0284c7', roughness: 0.32, metalness: 0.35 });
    const brassMat = new THREE.MeshStandardMaterial({ color: '#eab308', roughness: 0.3, metalness: 0.85 });
    const cellMat = new THREE.MeshStandardMaterial({ color: '#e2e8f0', roughness: 0.25, metalness: 0.8 });

    const carriageSub = new THREE.Group();
    carriageSub.position.set(-0.9, 0.84, -0.25);

    const carrBody = new THREE.Mesh(new THREE.BoxGeometry(0.46, 0.82, 1.12), carrMat);
    const brassNut = new THREE.Mesh(new THREE.CylinderGeometry(0.15, 0.15, 0.54, 18), brassMat);
    brassNut.rotation.z = Math.PI / 2;
    const lm1 = new THREE.Mesh(new THREE.CylinderGeometry(0.11, 0.11, 0.52, 16), alumMat);
    lm1.rotation.z = Math.PI / 2;
    lm1.position.set(0, -0.28, -0.37);
    const lm2 = new THREE.Mesh(new THREE.CylinderGeometry(0.11, 0.11, 0.52, 16), alumMat);
    lm2.rotation.z = Math.PI / 2;
    lm2.position.set(0, -0.28, 0.37);

    // 5 kg Bar Load Cell + white silicone strain gauge pad
    const loadCell = new THREE.Mesh(new THREE.BoxGeometry(0.18, 0.62, 0.38), cellMat);
    loadCell.position.set(0.32, 0.22, 0.42);
    const strainPad = new THREE.Mesh(
      new THREE.BoxGeometry(0.2, 0.18, 0.24),
      new THREE.MeshStandardMaterial({ color: '#f8fafc', roughness: 0.7 })
    );
    strainPad.position.set(0.32, 0.22, 0.42);

    carriageSub.add(carrBody, brassNut, lm1, lm2, loadCell, strainPad);
    carriageGroup.add(carriageSub);
    registerPart('carriage', carriageGroup, [carrMat, brassMat, cellMat]);

    // 5. 50 mL Graduated Syringe + Dual-Ring Plunger + IV Extension Tube + V-Cradle
    const syrGroup = new THREE.Group();
    const cradleMat = new THREE.MeshStandardMaterial({ color: '#0ea5e9', roughness: 0.4, metalness: 0.25 });
    const glassMat = new THREE.MeshPhysicalMaterial({
      color: '#f1f5f9',
      transparent: true,
      opacity: 0.32,
      roughness: 0.08,
      metalness: 0.05,
      clearcoat: 1.0,
    });
    const fluidMat = new THREE.MeshStandardMaterial({
      color: '#22d3ee',
      emissive: '#0891b2',
      emissiveIntensity: 0.35,
      transparent: true,
      opacity: 0.78,
      roughness: 0.15,
    });

    // V-Cradle Support Blocks
    const cradleBase = new THREE.Mesh(new THREE.BoxGeometry(1.75, 0.38, 0.84), cradleMat);
    cradleBase.position.set(1.08, 0.54, 0.18);
    const flangeSlot = new THREE.Mesh(new THREE.BoxGeometry(0.16, 0.72, 0.92), darkTrimMat);
    flangeSlot.position.set(0.08, 0.72, 0.18);

    // Barrel + Graduation Overlay
    const barrel = new THREE.Mesh(new THREE.CylinderGeometry(0.33, 0.33, 2.05, 32), glassMat);
    barrel.rotation.z = Math.PI / 2;
    barrel.position.set(1.08, 1.08, 0.18);

    const scaleTex = createSyringeScaleTexture();
    const scaleMesh = new THREE.Mesh(
      new THREE.CylinderGeometry(0.335, 0.335, 1.95, 32, 1, true),
      new THREE.MeshBasicMaterial({ map: scaleTex, transparent: true, side: THREE.DoubleSide })
    );
    scaleMesh.rotation.z = Math.PI / 2;
    scaleMesh.position.set(1.08, 1.08, 0.18);

    const barrelFlange = new THREE.Mesh(new THREE.CylinderGeometry(0.44, 0.44, 0.08, 28), glassMat);
    barrelFlange.rotation.z = Math.PI / 2;
    barrelFlange.position.set(0.06, 1.08, 0.18);

    const luerNozzle = new THREE.Mesh(new THREE.CylinderGeometry(0.06, 0.11, 0.36, 18), glassMat);
    luerNozzle.rotation.z = Math.PI / 2;
    luerNozzle.position.set(2.26, 1.08, 0.18);

    // Curved IV Extension Tubing
    const tubeCurve = new THREE.CatmullRomCurve3([
      new THREE.Vector3(2.42, 1.08, 0.18),
      new THREE.Vector3(2.85, 1.02, 0.25),
      new THREE.Vector3(3.15, 0.55, 0.52),
      new THREE.Vector3(3.35, -0.35, 0.65),
    ]);
    const ivTube = new THREE.Mesh(
      new THREE.TubeGeometry(tubeCurve, 28, 0.042, 12, false),
      new THREE.MeshPhysicalMaterial({ color: '#bae6fd', transparent: true, opacity: 0.6, roughness: 0.15 })
    );

    // Dynamic Fluid Column + Moving Plunger
    const fluid = new THREE.Mesh(new THREE.CylinderGeometry(0.285, 0.285, 1.65, 28), fluidMat);
    fluid.rotation.z = Math.PI / 2;
    fluid.position.set(1.22, 1.08, 0.18);

    const plungerMoving = new THREE.Group();
    plungerMoving.position.set(0.35, 1.08, 0.18);
    const seal1 = new THREE.Mesh(new THREE.CylinderGeometry(0.295, 0.295, 0.09, 24), rubberMat);
    seal1.rotation.z = Math.PI / 2;
    seal1.position.x = 0.05;
    const seal2 = new THREE.Mesh(new THREE.CylinderGeometry(0.295, 0.295, 0.09, 24), rubberMat);
    seal2.rotation.z = Math.PI / 2;
    seal2.position.x = -0.07;
    const rodShaft = new THREE.Mesh(new THREE.CylinderGeometry(0.065, 0.065, 1.08, 14), cellMat);
    rodShaft.rotation.z = Math.PI / 2;
    rodShaft.position.x = -0.62;
    const thumbPad = new THREE.Mesh(new THREE.CylinderGeometry(0.26, 0.26, 0.06, 20), cellMat);
    thumbPad.rotation.z = Math.PI / 2;
    thumbPad.position.x = -1.16;
    plungerMoving.add(seal1, seal2, rodShaft, thumbPad);

    syrGroup.add(cradleBase, flangeSlot, barrel, scaleMesh, barrelFlange, luerNozzle, ivTube, fluid, plungerMoving);
    registerPart('syringe', syrGroup, [cradleMat, fluidMat]);

    // 6. VL53L0X ToF Sensor Bridge + Volumetric Laser Cone
    const tofGroup = new THREE.Group();
    const tofPcbMat = new THREE.MeshStandardMaterial({ color: '#059669', roughness: 0.35, metalness: 0.35 });
    const bridgeBar = new THREE.Mesh(new THREE.BoxGeometry(0.42, 0.16, 1.32), darkTrimMat);
    bridgeBar.position.set(1.08, 1.78, 0.18);
    const tofPcb = new THREE.Mesh(new THREE.BoxGeometry(0.32, 0.06, 0.44), tofPcbMat);
    tofPcb.position.set(1.08, 1.68, 0.18);
    const pillarL = new THREE.Mesh(new THREE.BoxGeometry(0.18, 1.48, 0.18), darkTrimMat);
    pillarL.position.set(1.08, 1.04, -0.45);
    const pillarR = new THREE.Mesh(new THREE.BoxGeometry(0.18, 1.48, 0.18), darkTrimMat);
    pillarR.position.set(1.08, 1.04, 0.81);

    const laserMat = new THREE.MeshBasicMaterial({
      color: '#22d3ee',
      transparent: true,
      opacity: 0.42,
      depthWrite: false,
    });
    const laserCone = new THREE.Mesh(new THREE.CylinderGeometry(0.02, 0.12, 0.34, 18), laserMat);
    laserCone.position.set(1.08, 1.5, 0.18);

    tofGroup.add(bridgeBar, tofPcb, pillarL, pillarR, laserCone);
    registerPart('tof', tofGroup, [tofPcbMat]);

    // 7. 2.4" ILI9341 TFT + Live Dynamic Canvas + 4 Tactile Buttons + Status LEDs
    const dispGroup = new THREE.Group();
    const bezelMat = new THREE.MeshStandardMaterial({ color: '#0f172a', roughness: 0.35, metalness: 0.45 });

    const tftCanvas = document.createElement('canvas');
    tftCanvas.width = 320;
    tftCanvas.height = 210;
    const tftCtx = tftCanvas.getContext('2d');
    const tftTex = new THREE.CanvasTexture(tftCanvas);
    if (tftCtx) drawLiveTft(tftCtx, 35, 12.5, false, true);
    tftTex.needsUpdate = true;

    const panelHolder = new THREE.Group();
    panelHolder.position.set(-0.45, 0.15, 1.38);
    panelHolder.rotation.x = -0.32;

    const bezel = new THREE.Mesh(new THREE.BoxGeometry(2.45, 1.15, 0.14), bezelMat);
    const screenPlane = new THREE.Mesh(
      new THREE.PlaneGeometry(1.62, 1.02),
      new THREE.MeshBasicMaterial({ map: tftTex })
    );
    screenPlane.position.set(-0.34, 0, 0.08);

    // 4 Tactile Push Buttons
    const btnColors = ['#10b981', '#f59e0b', '#0ea5e9', '#64748b'];
    btnColors.forEach((col, i) => {
      const btn = new THREE.Mesh(
        new THREE.CylinderGeometry(0.09, 0.1, 0.09, 16),
        new THREE.MeshStandardMaterial({ color: col, roughness: 0.35 })
      );
      btn.rotation.x = Math.PI / 2;
      btn.position.set(0.76 + (i % 2) * 0.28, 0.12 - Math.floor(i / 2) * 0.32, 0.09);
      panelHolder.add(btn);
    });

    // Status RGB LED
    const statusLedMat = new THREE.MeshStandardMaterial({
      color: '#10b981',
      emissive: '#10b981',
      emissiveIntensity: 1.8,
    });
    const statusLed = new THREE.Mesh(new THREE.SphereGeometry(0.075, 16, 16), statusLedMat);
    statusLed.position.set(0.9, 0.42, 0.09);

    panelHolder.add(bezel, screenPlane, statusLed);
    dispGroup.add(panelHolder);
    registerPart('display', dispGroup, [bezelMat]);

    // 8. Home & EOT Micro Limit Switches
    const swGroup = new THREE.Group();
    const swMat = new THREE.MeshStandardMaterial({ color: '#f43f5e', roughness: 0.4, metalness: 0.3 });
    const swHome = new THREE.Mesh(new THREE.BoxGeometry(0.24, 0.24, 0.18), swMat);
    swHome.position.set(-1.3, 0.46, -0.78);
    const swEot = new THREE.Mesh(new THREE.BoxGeometry(0.24, 0.24, 0.18), swMat);
    swEot.position.set(1.88, 0.46, -0.78);
    swGroup.add(swHome, swEot);
    registerPart('endstops', swGroup, [swMat]);

    // Raycaster for direct 3D Hover & Click
    const raycaster = new THREE.Raycaster();
    const pointer = new THREE.Vector2();
    let pointerDownPos = { x: 0, y: 0 };

    const updatePointer = (e: PointerEvent) => {
      const rect = renderer.domElement.getBoundingClientRect();
      pointer.x = ((e.clientX - rect.left) / rect.width) * 2 - 1;
      pointer.y = -((e.clientY - rect.top) / rect.height) * 2 + 1;
    };

    const onPointerMove = (e: PointerEvent) => {
      updatePointer(e);
      raycaster.setFromCamera(pointer, camera);
      const hits = raycaster.intersectObjects(clickableMeshes, false);
      const hitId = hits[0]?.object?.userData?.partId as string | undefined;
      setHoveredPartId(hitId ?? null);
      renderer.domElement.style.cursor = hitId ? 'pointer' : 'grab';
    };

    const onPointerDown = (e: PointerEvent) => {
      pointerDownPos = { x: e.clientX, y: e.clientY };
    };

    const onPointerUp = (e: PointerEvent) => {
      const moved = Math.hypot(e.clientX - pointerDownPos.x, e.clientY - pointerDownPos.y);
      if (moved > 6) return; // Ignore orbit drags
      updatePointer(e);
      raycaster.setFromCamera(pointer, camera);
      const hits = raycaster.intersectObjects(clickableMeshes, false);
      const hitId = hits[0]?.object?.userData?.partId as string | undefined;
      if (hitId) {
        const part = DEFAULT_PARTS.find((p) => p.id === hitId);
        if (part) focusPart(part);
      }
    };

    renderer.domElement.addEventListener('pointermove', onPointerMove);
    renderer.domElement.addEventListener('pointerdown', onPointerDown);
    renderer.domElement.addEventListener('pointerup', onPointerUp);

    // Animation Loop
    let progress = 0.22;
    let lastRefill = 0;
    let tftTimer = 0;
    let rafId = 0;
    const clock = new THREE.Clock();

    const animate = () => {
      rafId = requestAnimationFrame(animate);
      const dt = Math.min(clock.getDelta(), 0.05);
      const elapsed = clock.getElapsedTime();
      const st = stateRef.current;

      // Sync 3D studio backdrop with Light / Dark theme
      const targetBg = st.theme === 'light' ? '#eef4fb' : '#020617';
      const targetFloor = st.theme === 'light' ? '#e2e8f0' : '#060d1f';
      (scene.background as THREE.Color).set(targetBg);
      if (scene.fog instanceof THREE.Fog) scene.fog.color.set(targetBg);
      floorMat.color.set(targetFloor);

      if (st.refillTick !== lastRefill) {
        progress = 0.05;
        lastRefill = st.refillTick;
      }

      // Smooth camera preset / part focus lerp
      if (st.desiredCamPos && st.desiredTarget) {
        camera.position.lerp(st.desiredCamPos, 0.07);
        controls.target.lerp(st.desiredTarget, 0.07);
        if (camera.position.distanceTo(st.desiredCamPos) < 0.05) {
          st.desiredCamPos = null;
          st.desiredTarget = null;
        }
      }

      controls.autoRotate = st.autoRotate;
      controls.autoRotateSpeed = 0.9;
      controls.update();

      // Mechanical motion driven by live flowRate
      const activeRun = st.isInfusing && !st.occlusion;
      if (activeRun) {
        const speedScale = 0.02 + (st.flowRate / 200) * 0.24;
        progress = (progress + dt * speedScale) % 1;
        const rotDelta = dt * (1.5 + (st.flowRate / 200) * 9.0);
        couplerGroup.rotation.x += rotDelta;
        screwGroup.rotation.x += rotDelta;
      }

      // Synchronized carriage + plunger + fluid column
      const travel = progress * 1.18;
      carriageSub.position.x = -0.9 + travel;
      plungerMoving.position.x = 0.35 + travel;

      const fluidScale = Math.max(0.1, 1 - progress * 0.74);
      fluid.scale.y = fluidScale;
      fluid.position.x = 2.04 - (1.65 * fluidScale) / 2;

      // Dynamic Status LED (Flashing red on occlusion, green running, amber paused)
      if (st.occlusion) {
        const blink = Math.sin(elapsed * 12) > 0;
        statusLedMat.color.set('#f43f5e');
        statusLedMat.emissive.set('#f43f5e');
        statusLedMat.emissiveIntensity = blink ? 2.8 : 0.25;
      } else if (st.isInfusing) {
        statusLedMat.color.set('#10b981');
        statusLedMat.emissive.set('#10b981');
        statusLedMat.emissiveIntensity = 1.6;
      } else {
        statusLedMat.color.set('#f59e0b');
        statusLedMat.emissive.set('#f59e0b');
        statusLedMat.emissiveIntensity = 1.3;
      }

      // Redraw live 3D TFT screen ~6 Hz
      tftTimer += dt;
      if (tftCtx && tftTimer > 0.16) {
        tftTimer = 0;
        drawLiveTft(tftCtx, st.flowRate, progress * 50, st.occlusion, st.isInfusing);
        tftTex.needsUpdate = true;
      }

      // ToF scanning laser pulse
      laserMat.opacity = 0.26 + Math.sin(elapsed * 5.5) * 0.2;

      // Exploded view & emissive selection highlight
      for (const p of DEFAULT_PARTS) {
        const grp = partGroups[p.id];
        const base = basePositions[p.id];
        if (!grp || !base) continue;
        const tx = base.x + (st.isExploded ? p.explodeOffset[0] : 0);
        const ty = base.y + (st.isExploded ? p.explodeOffset[1] : 0);
        const tz = base.z + (st.isExploded ? p.explodeOffset[2] : 0);
        grp.position.x += (tx - grp.position.x) * 0.1;
        grp.position.y += (ty - grp.position.y) * 0.1;
        grp.position.z += (tz - grp.position.z) * 0.1;

        const isSel = st.selectedId === p.id;
        for (const m of highlightMaterials[p.id] ?? []) {
          m.emissive = new THREE.Color(isSel ? '#0891b2' : '#000000');
          m.emissiveIntensity = isSel ? 0.5 + Math.sin(elapsed * 4) * 0.18 : 0;
        }
      }

      renderer.render(scene, camera);
    };

    animate();

    const handleResize = () => {
      if (!container) return;
      const w = container.clientWidth || 680;
      const h = container.clientHeight || 440;
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
      renderer.setSize(w, h);
    };
    window.addEventListener('resize', handleResize);

    return () => {
      cancelAnimationFrame(rafId);
      window.removeEventListener('resize', handleResize);
      controls.removeEventListener('start', onControlStart);
      renderer.domElement.removeEventListener('pointermove', onPointerMove);
      renderer.domElement.removeEventListener('pointerdown', onPointerDown);
      renderer.domElement.removeEventListener('pointerup', onPointerUp);
      controls.dispose();
      scaleTex.dispose();
      tftTex.dispose();
      renderer.dispose();
    };
  }, []);

  const selectedPart = DEFAULT_PARTS.find((p) => p.id === selectedId) ?? DEFAULT_PARTS[0];

  return (
    <div className="animate-tab-in grid gap-6 lg:grid-cols-12">
      {/* 3D Interactive Viewport */}
      <div className="lg:col-span-7 flex flex-col rounded-2xl border border-slate-200 bg-slate-50 dark:border-slate-800 dark:bg-slate-900/60 overflow-hidden transition-colors">
        {/* Top Action Bar */}
        <div className="flex flex-wrap items-center justify-between gap-2 border-b border-slate-200 bg-white dark:border-slate-800 dark:bg-transparent px-4 py-3">
          <div className="flex items-center gap-2">
            <span
              className={`inline-flex h-2 w-2 rounded-full ${
                occlusion ? 'bg-rose-500 animate-ping' : isInfusing ? 'bg-emerald-500 dark:bg-emerald-400 animate-pulse' : 'bg-amber-400'
              }`}
            />
            <span className="font-mono text-xs font-semibold text-cyan-700 dark:text-cyan-300">
              Interactive 3D Pump Prototype
            </span>
          </div>

          <div className="flex flex-wrap items-center gap-1.5">
            <button
              onClick={() => {
                if (occlusion) setOcclusion(false);
                setIsInfusing((v) => !v);
              }}
              className="inline-flex items-center gap-1 rounded-lg border border-slate-300 bg-slate-100 px-2.5 py-1 font-mono text-[11px] text-slate-700 hover:border-cyan-500/50 hover:text-cyan-700 dark:border-slate-700 dark:bg-slate-950 dark:text-slate-200 dark:hover:text-cyan-300 transition"
            >
              {isInfusing && !occlusion ? <Pause className="h-3 w-3" /> : <Play className="h-3 w-3" />}
              {isInfusing && !occlusion ? 'Pause' : 'Infuse'}
            </button>
            <button
              onClick={() => setOcclusion((v) => !v)}
              className={`inline-flex items-center gap-1 rounded-lg border px-2.5 py-1 font-mono text-[11px] transition ${
                occlusion
                  ? 'border-rose-500 bg-rose-500/15 text-rose-700 dark:text-rose-200'
                  : 'border-slate-300 bg-slate-100 text-slate-700 hover:border-rose-500/50 hover:text-rose-600 dark:border-slate-700 dark:bg-slate-950 dark:text-slate-300 dark:hover:text-rose-300'
              }`}
            >
              <AlertOctagon className="h-3 w-3" />
              {occlusion ? 'Clear Alarm' : 'Test Occlusion'}
            </button>
            <button
              onClick={() => setMuted((m) => !m)}
              title={muted ? 'Unmute alarm buzzer' : 'Mute alarm buzzer'}
              aria-label={muted ? 'Unmute alarm buzzer' : 'Mute alarm buzzer'}
              className={`inline-flex items-center gap-1 rounded-lg border px-2 py-1 font-mono text-[11px] transition ${
                muted
                  ? 'border-slate-300 bg-slate-100 text-slate-400 dark:border-slate-700 dark:bg-slate-950 dark:text-slate-500'
                  : 'border-slate-300 bg-slate-100 text-slate-700 hover:border-cyan-500/50 dark:border-slate-700 dark:bg-slate-950 dark:text-slate-300 dark:hover:text-cyan-300'
              }`}
            >
              {muted ? <VolumeX className="h-3.5 w-3.5" /> : <Volume2 className="h-3.5 w-3.5" />}
            </button>
            <button
              onClick={() => setIsExploded((v) => !v)}
              className={`inline-flex items-center gap-1 rounded-lg border px-2.5 py-1 font-mono text-[11px] transition ${
                isExploded
                  ? 'border-cyan-500 bg-cyan-500/15 text-cyan-700 dark:text-cyan-200'
                  : 'border-slate-300 bg-slate-100 text-slate-700 hover:border-cyan-500/50 dark:border-slate-700 dark:bg-slate-950 dark:text-slate-300'
              }`}
            >
              <Layers className="h-3 w-3" />
              {isExploded ? 'Assemble' : 'Explode'}
            </button>
            <button
              onClick={() => setAutoRotate((v) => !v)}
              className={`inline-flex items-center gap-1 rounded-lg border px-2.5 py-1 font-mono text-[11px] transition ${
                autoRotate
                  ? 'border-emerald-500/50 bg-emerald-500/15 text-emerald-700 dark:text-emerald-300'
                  : 'border-slate-300 bg-slate-100 text-slate-700 hover:border-cyan-500/50 dark:border-slate-700 dark:bg-slate-950 dark:text-slate-300'
              }`}
            >
              <Sparkles className="h-3 w-3" />
              Orbit
            </button>
          </div>
        </div>

        {/* Camera Presets + Flow Slider Strip */}
        <div className="flex flex-wrap items-center justify-between gap-3 border-b border-slate-200 bg-slate-50 dark:border-slate-800/80 dark:bg-slate-950/60 px-4 py-2 text-[11px]">
          <div className="flex flex-wrap items-center gap-1.5">
            <Camera className="h-3.5 w-3.5 text-slate-500" />
            {CAMERA_PRESETS.map((preset) => (
              <button
                key={preset.label}
                onClick={() => moveCameraTo(preset.pos, preset.target)}
                className="rounded-md border border-slate-300 bg-white px-2 py-0.5 font-mono text-slate-700 hover:border-cyan-500/50 hover:text-cyan-700 dark:border-slate-800 dark:bg-slate-900 dark:text-slate-300 dark:hover:text-cyan-300 transition"
              >
                {preset.label}
              </button>
            ))}
          </div>

          <div className="flex items-center gap-2">
            <span className="font-mono text-slate-500 dark:text-slate-400">Rate:</span>
            <input
              type="range"
              min={5}
              max={200}
              step={5}
              value={flowRate}
              onChange={(e) => setFlowRate(Number(e.target.value))}
              className="w-24 accent-cyan-500 cursor-pointer"
            />
            <span className="w-16 font-mono font-semibold text-cyan-700 dark:text-cyan-300">{flowRate} mL/hr</span>
          </div>
        </div>

        {/* Three.js Canvas + Hover Pill */}
        <div className="relative h-[380px] sm:h-[440px] w-full">
          <div ref={mountRef} className="h-full w-full" />
          {hoveredPartId && (
            <div className="pointer-events-none absolute top-3 left-3 rounded-lg border border-cyan-500/40 bg-white/90 dark:bg-slate-950/85 px-3 py-1.5 font-mono text-xs text-cyan-800 dark:text-cyan-200 backdrop-blur shadow-sm">
              Click to inspect: <strong>{partNames[hoveredPartId]}</strong>
            </div>
          )}
        </div>

        <div className="flex flex-wrap items-center justify-between gap-2 border-t border-slate-200 bg-white dark:border-slate-800 dark:bg-slate-950/80 px-4 py-2.5 font-mono text-[11px] text-slate-500 dark:text-slate-400">
          <span>Click any 3D part to zoom & inspect · Drag to orbit · Scroll to zoom</span>
          <button
            onClick={() => {
              stateRef.current.refillTick += 1;
            }}
            className="text-cyan-700 dark:text-cyan-300 hover:underline font-semibold"
          >
            Refill Syringe ↺
          </button>
        </div>
      </div>

      {/* Part Inspector & Renameable Parts List */}
      <div className="lg:col-span-5 flex flex-col justify-between rounded-2xl border border-slate-200 bg-slate-50/70 dark:border-slate-800 dark:bg-slate-900/50 p-5 transition-colors">
        <div>
          <div className="flex items-center justify-between gap-2 mb-3">
            <div>
              <div className="font-mono text-[11px] uppercase tracking-wider text-cyan-700 dark:text-cyan-400">
                Assembly Components
              </div>
              <h3 className="text-base font-bold text-slate-900 dark:text-white">Click to Focus · Rename Parts</h3>
            </div>
            <button
              onClick={resetAllNames}
              title="Reset part names to defaults"
              className="inline-flex items-center gap-1 rounded-lg border border-slate-300 bg-white px-2.5 py-1 font-mono text-[11px] text-slate-600 hover:border-cyan-500/50 hover:text-cyan-700 dark:border-slate-700 dark:bg-slate-950 dark:text-slate-400 dark:hover:text-cyan-300 transition"
            >
              <RotateCcw className="h-3 w-3" />
              Reset Names
            </button>
          </div>

          <div className="space-y-2 max-h-[330px] overflow-y-auto pr-1">
            {DEFAULT_PARTS.map((part) => {
              const isSelected = selectedId === part.id;
              const isEditing = editingId === part.id;
              const currentLabel = partNames[part.id] ?? part.defaultName;

              return (
                <div
                  key={part.id}
                  onClick={() => !isEditing && focusPart(part)}
                  className={`rounded-xl border px-3.5 py-2.5 transition cursor-pointer ${
                    isSelected
                      ? 'border-cyan-500/60 bg-cyan-500/10'
                      : 'border-slate-200 bg-white hover:border-slate-300 dark:border-slate-800 dark:bg-slate-950/60 dark:hover:border-slate-700'
                  }`}
                >
                  <div className="flex items-center justify-between gap-2">
                    {isEditing ? (
                      <div className="flex flex-1 items-center gap-1.5" onClick={(e) => e.stopPropagation()}>
                        <input
                          type="text"
                          value={draftName}
                          onChange={(e) => setDraftName(e.target.value)}
                          onKeyDown={(e) => {
                            if (e.key === 'Enter') savePartName(part.id);
                            if (e.key === 'Escape') setEditingId(null);
                          }}
                          autoFocus
                          className="w-full rounded-md border border-cyan-500 bg-white dark:bg-slate-900 px-2 py-1 text-xs text-slate-900 dark:text-white focus:outline-none"
                        />
                        <button
                          onClick={() => savePartName(part.id)}
                          className="rounded-md bg-cyan-500 p-1 text-white dark:text-slate-950 hover:bg-cyan-400"
                          aria-label="Save part name"
                        >
                          <Check className="h-3.5 w-3.5" />
                        </button>
                        <button
                          onClick={() => setEditingId(null)}
                          className="rounded-md bg-slate-200 dark:bg-slate-800 p-1 text-slate-700 dark:text-slate-300 hover:bg-slate-300 dark:hover:bg-slate-700"
                          aria-label="Cancel rename"
                        >
                          <X className="h-3.5 w-3.5" />
                        </button>
                      </div>
                    ) : (
                      <>
                        <div className="min-w-0">
                          <div className="truncate text-xs font-semibold text-slate-900 dark:text-white">{currentLabel}</div>
                          <div className="font-mono text-[10px] text-cyan-700 dark:text-cyan-400">{part.subsystem}</div>
                        </div>
                        <button
                          onClick={(e) => {
                            e.stopPropagation();
                            setEditingId(part.id);
                            setDraftName(currentLabel);
                          }}
                          title="Rename this part"
                          className="shrink-0 rounded-lg border border-slate-200 bg-slate-50 p-1.5 text-slate-500 hover:border-cyan-500/50 hover:text-cyan-700 dark:border-slate-800 dark:bg-slate-900 dark:text-slate-400 dark:hover:text-cyan-300 transition"
                        >
                          <Edit3 className="h-3.5 w-3.5" />
                        </button>
                      </>
                    )}
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* Selected Part Details */}
        <div className="mt-4 rounded-xl border border-cyan-500/30 bg-white dark:bg-slate-950/80 p-3.5">
          <div className="flex items-center justify-between">
            <span className="font-mono text-[11px] uppercase tracking-wider text-cyan-700 dark:text-cyan-400">
              {selectedPart.subsystem}
            </span>
            <span className="font-mono text-[10px] text-slate-500">Camera Focused</span>
          </div>
          <div className="mt-1 text-sm font-bold text-slate-900 dark:text-white">{partNames[selectedPart.id]}</div>
          <p className="mt-1 text-xs leading-relaxed text-slate-600 dark:text-slate-400">{selectedPart.spec}</p>
        </div>
      </div>
    </div>
  );
}
