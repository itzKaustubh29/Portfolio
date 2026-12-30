import buggyImg from '../resources/buggy.png';

// Propeller BEMT + Python Optimisation
import propOptimizedCad from '../resources/propeller-optimized-cad.jpg';
import propBaselineCad from '../resources/propeller-baseline-cad.jpg';
import propStreamlines from '../resources/propeller-fluent-streamlines.jpg';
import propPressure from '../resources/propeller-imported-pressure.jpg';
import propDeformation from '../resources/propeller-total-deformation.jpg';
import propSchematic from '../resources/propeller-workbench-schematic.png';

import prop2 from '../resources/02_thrust_vs_torque.png'
import prop3 from '../resources/03_twr_vs_fom.png'
import prop4 from '../resources/04_stress_vs_deformation.png'
import prop5 from '../resources/05_input_effects.png'
import prop6 from '../resources/06_model_quality.png'
import prop7 from '../resources/07_inputs_vs_twr.png'
import prop8 from '../resources/08_convergence.png'
// Fin-Tube Heat Exchanger Thermal Study
import hxCad from '../resources/heatexchanger-cad.jpg';
import hxMeshCloseup from '../resources/heatexchanger-mesh-closeup.jpg';
import hxMeshDomain from '../resources/heatexchanger-mesh-domain.jpg';
import hxBoundaryConditions from '../resources/heatexchanger-boundary-conditions.jpg';
import hxPressureDrop from '../resources/heatexchanger-pressure-drop.png';
import hxTempDrop from '../resources/heatexchanger-temp-drop.png';
import hxPressureBack from '../resources/heatexchanger-pressure-back.png';

// Self-Balancing Stick
import stickCover from '../resources/self-balancing-stick-cover.jpg';
import stickVideo from '../resources/self-balancing-stick.mp4';

// IoT: ESP8266 Web-Based Home Automation
import ledCover from '../resources/web-based-led-cover.jpg';
import ledVideo1 from '../resources/web based led.mp4';
import ledVideo2 from '../resources/web based led 2.mp4';

// IoT: ESP8266 Bluetooth Game Controller
import iotCover from '../resources/iot-controller-cover.jpg';
import iotVideo1 from '../resources/iot 1.mp4';
import iotVideo2 from '../resources/iot 2.mp4';

/** @typedef {{ type?: 'image' | 'video', src: string, poster?: string }} MediaItem */

export const getMediaSrc = (item) => {
  if (!item) return '';
  if (typeof item === 'string') return item;
  return item.src ?? '';
};

export const isVideoMedia = (item) => {
  if (!item) return false;
  if (typeof item === 'object' && item.type === 'video') return true;
  return /\.mp4(\?|$)/i.test(getMediaSrc(item));
};

export const projectDetails = [
  {
    id: 5,
    title: '55 mm Three-Blade Propeller Optimisation',
    category: 'Aerospace',
    year: '2026',
    tools: ['SolidWorks', 'ANSYS Fluent', 'ANSYS Mechanical', 'Python'],
    image: propOptimizedCad,
    gallery: [
      propOptimizedCad,prop2,prop3,prop4,prop5,prop6,prop7,prop8,
      propStreamlines,
      propPressure,
      propDeformation,
      propSchematic,
      propBaselineCad,
    ],
    video: '',
    description:
      'Parametric CAD, Python surrogate optimisation, BEMT cross-check, and one-way CFD/FEA of a 55 mm three-blade propeller.',
    longDescription:
      'Built a fully parametric 8-variable SolidWorks propeller model (NACA 2412 / SD7037 / E387 sections) linked to an automated Python + ANSYS Workbench one-way fluid-structure workflow, cross-checked against a Blade Element Momentum Theory (BEMT) design.',
    overview:
      'The workflow links SolidWorks CAD parameters (section positions, chord, and pitch at hub, mid, and tip) to ANSYS Fluent pressure loads and Static Structural centrifugal loads, returning thrust, torque, peak stress, deflection, and mass for each candidate. Using Sobol sampling and Gaussian-process surrogates (cross-validated R² of 0.98 for thrust and 0.96 for torque), 63 valid designs were completed across 83 runs with automated detection and rerouting of solver failures (19%). Re-simulation on a refined mesh with a coupled solver raised blade thrust-to-weight from 118 to 190 (+61%) and figure of merit (FOM) from 0.395 to 0.448 (+13%) at 36 MPa peak stress (40 MPa limit) and 5.9 mm deflection. Cross-checking with a low-Reynolds-number BEMT design yielded 0.310 N thrust, 0.0017 N·m torque (5.32 W shaft power), FOM of 0.425, 26 MPa peak stress, and 5.5 mm deflection at 30,000 rpm.',
    highlights: [
      'Blade thrust-to-weight increased from 118 to 190 (+61%) and FOM from 0.395 to 0.448 (+13%)',
      'Gaussian-process surrogates with Sobol sampling: R² = 0.98 (thrust), R² = 0.96 (torque)',
      '63 valid designs completed from 83 runs with automatic handling of 19% solver failures',
      'BEMT cross-check at 30,000 rpm: 0.310 N thrust, 0.0017 N·m torque (5.32 W), FOM 0.425, 26 MPa peak stress',
    ],
    tags: ['SolidWorks', 'ANSYS Fluent', 'FEA', 'Python', 'BEMT'],
  },
  {
    id: 6,
    title: 'Fin-Tube Heat Exchanger Thermal Study',
    category: 'Thermal / CFD',
    year: '2026',
    tools: ['SolidWorks', 'ANSYS Fluent', 'DesignModeler', 'ANSYS Meshing'],
    image: hxCad,
    gallery: [
      hxCad,
      hxMeshCloseup,
      hxMeshDomain,
      hxBoundaryConditions,
      hxPressureDrop,
      hxTempDrop,
      hxPressureBack,
    ],
    video: '',
    description:
      'Steady-state conjugate thermal-fluid CFD of a serpentine fin-tube heat exchanger yielding ~64.6 K temperature drop and ~13.4 Pa pressure drop.',
    longDescription:
      'Modelled a serpentine fin-tube heat exchanger with aluminium plate fins and ran steady-state conjugate thermal-fluid CFD in ANSYS Fluent with resolved boundary layers across water, aluminium, and air domains.',
    overview:
      'The multi-body assembly couples the water fluid volume, aluminium plate-fin array, and surrounding air enclosure, with named selections isolating air inlet/outlet, water inlet/outlet, and the aluminium cover boundary. Local mesh refinement was applied across the fins and serpentine tube bends. Report monitors converged over 100 iterations, measuring a temperature drop (`tempdrop`) of ~64.6 K (stabilising between 64.55 K and 64.61 K), a pressure drop (`pressuredrop`) of ~13.4 Pa (peaking near 14.0 Pa before settling), and an area-weighted average back pressure (`pressureback`) of ~20.4 Pa.',
    highlights: [
      'Converged temperature drop (`tempdrop`) of ~64.6 K across 100 iterations (64.55–64.61 K)',
      'Net pressure drop (`pressuredrop`) of ~13.4 Pa with ~14.0 Pa peak during convergence',
      'Area-weighted average back pressure (`pressureback`) stabilised at ~20.4 Pa',
      'Multi-body conjugate heat transfer mesh with local refinement on fins and serpentine bends',
    ],
    tags: ['SolidWorks', 'ANSYS Fluent', 'CFD', 'Heat Transfer'],
  },
  {
    id: 7,
    title: 'Differential-Thrust Self-Balancing Stick',
    category: 'Controls & Embedded',
    year: '2026',
    tools: ['ESP32', 'MPU-6050', 'PID Control', 'PWM', 'I2C'],
    image: stickCover,
    gallery: [
      { type: 'video', src: stickVideo, poster: stickCover },
      stickCover,
    ],
    video: stickVideo,
    description:
      'Single-axis self-balancing stick actuated by differential thrust from two opposed coreless motors with closed-loop PID on an ESP32.',
    longDescription:
      'Developed a single-axis balancing stick stabilised by differential thrust from two opposed coreless motors—eliminating the need for a reaction wheel or servo—with real-time tilt feedback and PID control running on an ESP32.',
    overview:
      'The closed-loop controller reads real-time tilt angle from an MPU-6050 IMU over I2C and drives the two opposed coreless motors via 8-bit PWM using a hardware-tuned PID loop. In a continuous 58 s bench test, the system recovered from 5+ manual pushes in both directions, returning to upright equilibrium within approximately 1 s after each disturbance.',
    highlights: [
      'Differential-thrust actuation with two opposed coreless motors (no reaction wheel or servo)',
      'Real-time MPU-6050 IMU tilt sensing over I2C and 8-bit PWM motor drive on ESP32',
      'Hardware-tuned PID stabilisation loop',
      'Recovered from 5+ manual pushes in both directions over 58 s, settling in ~1 s each time',
    ],
    tags: ['ESP32', 'MPU-6050', 'PID', 'Embedded'],
  },
  {
    id: 1,
    title: 'Off-Road Buggy Chassis & Suspension',
    category: 'Automotive',
    year: '2024',
    tools: ['Fusion 360', 'ANSYS'],
    image: buggyImg,
    gallery: [buggyImg],
    video: '',
    description:
      'Front double-wishbone suspension geometry and mild-steel CHS space-frame chassis validated with ANSYS static structural analysis.',
    longDescription:
      'Designed front double-wishbone suspension geometry and a fabrication-ready mild-steel CHS space-frame chassis for an off-road buggy, checking stress, deformation, and load paths in ANSYS.',
    overview:
      'Suspension geometry was engineered for a 300 mm ride height and 75 mm roll-centre height to satisfy off-road ground-clearance and lateral-stability requirements. The space-frame chassis was developed from locally available mild-steel circular hollow section (CHS) tubing, with joint layouts planned around welding and fabrication constraints. Representative load cases were simulated using ANSYS static structural analysis to verify stress, deformation, and load paths.',
    highlights: [
      'Front double-wishbone geometry tuned for 300 mm ride height and 75 mm roll-centre height',
      'Space-frame chassis designed from locally available mild-steel CHS sections',
      'Joint layout optimised around real-world welding and fabrication constraints',
      'Stress, deformation, and load paths checked via ANSYS static structural analysis',
    ],
    tags: ['Fusion 360', 'ANSYS', 'Suspension', 'FEA'],
  },
  {
    id: 8,
    title: 'ESP8266 Web-Based Home Automation',
    category: 'IoT',
    year: '2025',
    tools: ['ESP8266', 'Relay Module', 'Wi-Fi', 'HTTP Server', 'HTML'],
    image: ledCover,
    gallery: [
      { type: 'video', src: ledVideo1, poster: ledCover },
      { type: 'video', src: ledVideo2, poster: ledCover },
      ledCover,
    ],
    video: ledVideo1,
    description:
      'Wi-Fi home automation controller using an ESP8266 and relay module to switch household appliances through a hosted HTTP web interface.',
    longDescription:
      'Built an ESP8266-based home automation system that hosts a lightweight HTTP web interface over local Wi-Fi, allowing users to switch a household bulb and appliances remotely via a relay module.',
    overview:
      'The ESP8266 acts as a standalone Wi-Fi node running an embedded HTTP server. Accessing the device IP from any browser on the local network serves an interactive control dashboard with instant ON/OFF toggles. Commands trigger digital GPIO outputs connected to a relay module, safely isolating the low-voltage microcontroller from AC household loads.',
    highlights: [
      'Embedded HTTP web server hosted directly on the ESP8266 over Wi-Fi',
      'Browser-based control interface accessible from any laptop or phone on the LAN',
      'Relay-module switching for safe isolation of household AC loads',
      'Low-cost, standalone automation setup with no external cloud dependency',
    ],
    tags: ['ESP8266', 'Wi-Fi', 'HTTP', 'Relay', 'IoT'],
  },
  {
    id: 9,
    title: 'ESP8266 Bluetooth Game Controller',
    category: 'IoT',
    year: '2025',
    tools: ['ESP8266', 'Bluetooth', 'Joystick Module', 'Embedded C++'],
    image: iotCover,
    gallery: [
      { type: 'video', src: iotVideo1, poster: iotCover },
      { type: 'video', src: iotVideo2, poster: iotCover },
      iotCover,
    ],
    video: iotVideo1,
    description:
      'Wireless ESP8266-based game controller that pairs with a laptop over Bluetooth to steer and play games in real time.',
    longDescription:
      'Designed and prototyped a custom wireless game controller powered by an ESP8266 that streams real-time analog joystick inputs to a laptop over Bluetooth for live gameplay.',
    overview:
      'An analog joystick module wired to the breadboarded ESP8266 captures directional input, which is processed on the microcontroller and transmitted wirelessly to the laptop over Bluetooth. The laptop maps incoming commands directly to game controls, enabling responsive, cable-free steering and gameplay.',
    highlights: [
      'Wireless Bluetooth link between the ESP8266 controller and laptop',
      'Real-time analog joystick input capture and low-latency command streaming',
      'Demonstrated live gameplay steering on a laptop driving game',
      'Compact breadboard prototype ready for custom enclosure integration',
    ],
    tags: ['ESP8266', 'Bluetooth', 'HID', 'IoT'],
  },
];

export const projectFilters = [
  'All Projects',
  'Aerospace',
  'Thermal / CFD',
  'Controls & Embedded',
  'Automotive',
  'IoT',
];
