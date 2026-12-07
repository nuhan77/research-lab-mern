export const facilities = [
  {
    id: "fac-1",
    name: "Autonomous Robotics Arena",
    category: "Robotics Equipment",
    shortDescription: "A 10m × 10m × 4m motion capture volume for autonomous robot testing and validation.",
    description: `
      <p>The Autonomous Robotics Arena is a dedicated space for testing and validating autonomous robotic systems. The arena features a 20-camera Vicon Vero motion capture system providing sub-millimeter pose tracking at 200 Hz, enabling precise ground truth for localization, mapping, and manipulation experiments.</p>
      
      <p>The arena includes reconfigurable obstacles, a mobile manipulation testbed with standardized objects (YCB object set), and a safety-rated perimeter with emergency stop systems. Overhead gantry provides power and data tethering for long-duration experiments.</p>
      
      <h3>Key Capabilities</h3>
      <ul>
        <li>20-camera Vicon Vero 2.2 MP motion capture (200 Hz, <0.5 mm accuracy)</li>
        <li>10m × 10m × 4m tracking volume</li>
        <li>Reconfigurable obstacle course (walls, ramps, clutter)</li>
        <li>YCB object set + custom 3D printed test objects</li>
        <li>Safety-rated light curtains and emergency stops</li>
        <li>Overhead power/data gantry for untethered operation</li>
        <li>Real-time ROS 2 integration via VRPN</li>
      </ul>
    `,
    specifications: [
      { label: "Tracking Volume", value: "10m × 10m × 4m" },
      { label: "Camera System", value: "20 × Vicon Vero 2.2 MP" },
      { label: "Tracking Rate", value: "200 Hz" },
      { label: "Accuracy", value: "< 0.5 mm" },
      { label: "Safety Rating", value: "ISO 13849-1 PL d" },
      { label: "Software", value: "Vicon Tracker, ROS 2 VRPN" },
    ],
    equipment: [
      "Vicon Vero Motion Capture (20 cameras)",
      "Franka Emika Research 3 Manipulator",
      "Unitree Go1 Quadruped",
      "Clearpath Jackal UGV",
      "YCB Object Set",
      "Custom Mobile Manipulator Platform",
    ],
    images: [
      "/facilities/robotics-arena-1.jpg",
      "/facilities/robotics-arena-2.jpg",
      "/facilities/robotics-arena-3.jpg",
    ],
    thumbnail: "/facilities/robotics-arena-thumb.jpg",
    location: "Room 101, EEE Building (Basement)",
    accessLevel: "Researchers & M.Sc./Hons Students",
    contact: "Arafat Hassan (arafat.hassan@iu.ac.bd)",
    featured: true,
  },
  {
    id: "fac-2",
    name: "Embedded Systems & IoT Testbed",
    category: "Embedded Development Platforms",
    shortDescription: "A comprehensive testbed for developing and validating ultra-low-power embedded systems and IoT networks.",
    description: `
      <p>The Embedded Systems & IoT Testbed provides a complete development and validation environment for ultra-low-power embedded platforms and wireless sensor networks. The facility includes multiple hardware-in-the-loop setups, a 50-node LoRaWAN testbed with gateway diversity, and an anechoic chamber for RF characterization.</p>
      
      <p>The testbed supports end-to-end development from silicon bring-up to full network deployment, with automated regression testing, power profiling, and over-the-air firmware update infrastructure.</p>
      
      <h3>Key Capabilities</h3>
      <ul>
        <li>50-node LoRaWAN testbed (multi-gateway, ChirpStack)</li>
        <li>Anechoic chamber (3m, 30 MHz–6 GHz)</li>
        <li>Automated power profiling (Keysight N6705C, Joulescope)</li>
        <li>HIL simulation (dSPACE MicroLabBox, Typhoon HIL)</li>
        <li>Environmental chamber (-40°C to +85°C, 5–95% RH)</li>
        <li>Automated CI/CD for embedded firmware (GitLab, pytest-embedded)</li>
        <li>Over-the-air update server (Mender, custom)</li>
      </ul>
    `,
    specifications: [
      { label: "LoRaWAN Nodes", value: "50 (STM32L4, nRF52840, ESP32)" },
      { label: "Gateways", value: "3 (Kerlink, RAK, Custom)" },
      { label: "Anechoic Chamber", value: "3m, 30 MHz–6 GHz" },
      { label: "Power Analyzer", value: "Keysight N6705C (4-ch, 100 nA resolution)" },
      { label: "Environmental Chamber", value: "-40°C to +85°C, 5–95% RH" },
      { label: "HIL Platforms", value: "dSPACE MicroLabBox, Typhoon HIL 402" },
    ],
    equipment: [
      "Keysight N6705C DC Power Analyzer",
      "Joulescope JS220",
      "Rohde & Schwarz CMW500",
      "Keysight N9030B PXA Signal Analyzer",
      "dSPACE MicroLabBox",
      "Typhoon HIL 402",
      "ESPEC Environmental Chamber",
      "Custom LoRaWAN Gateway (3x)",
    ],
    images: [
      "/facilities/iot-testbed-1.jpg",
      "/facilities/iot-testbed-2.jpg",
      "/facilities/iot-testbed-3.jpg",
    ],
    thumbnail: "/facilities/iot-testbed-thumb.jpg",
    location: "Room 203, EEE Building",
    accessLevel: "All Lab Members",
    contact: "Nusrat Sultana (nusrat.sultana@iu.ac.bd)",
    featured: true,
  },
  {
    id: "fac-3",
    name: "Power Electronics & Motor Drives Lab",
    category: "Electronic Instruments",
    shortDescription: "A high-power laboratory for wide-bandgap device characterization, motor drive development, and grid emulation.",
    description: `
      <p>The Power Electronics & Motor Drives Lab is a high-power facility designed for research on wide-bandgap semiconductors (SiC, GaN), high-frequency power converters, motor drives, and grid emulation. The lab features four independent test bays with programmable AC/DC sources, regenerative loads, and comprehensive thermal management.</p>
      
      <p>Each bay is equipped with high-bandwidth oscilloscopes, high-voltage differential probes, current transducers, and thermal imaging. A central OPAL-RT real-time simulator enables hardware-in-the-loop testing of grid-connected converters and motor drives.</p>
      
      <h3>Key Capabilities</h3>
      <ul>
        <li>4 independent test bays (up to 100 kW each)</li>
        <li>Regenerative DC loads (Chroma 63600, 120 kW total)</li>
        <li>Programmable AC sources (AMETEK MX45, 45 kVA)</li>
        <li>OPAL-RT eMEGAsim real-time simulator</li>
        <li>High-voltage probes (Tektronix THP1000, 6 kV)</li>
        <li>Current transducers (LEM IT 400-S, 400 A)</li>
        <li>Thermal imaging (FLIR A6750sc, 640×512, 125 Hz)</li>
        <li>SiC/GaN double-pulse test fixture (custom, 1.2 kV/500 A)</li>
      </ul>
    `,
    specifications: [
      { label: "Test Bays", value: "4 (independent, interlocked)" },
      { label: "Max Power per Bay", value: "100 kW" },
      { label: "DC Voltage Range", value: "0–1200 V" },
      { label: "AC Voltage Range", value: "0–480 V (L-L)" },
      { label: "Real-Time Simulator", value: "OPAL-RT eMEGAsim (12 cores)" },
      { label: "Scope Bandwidth", value: "6 GHz (Tektronix DPO76004SX)" },
      { label: "Thermal Camera", value: "FLIR A6750sc (125 Hz, <20 mK NETD)" },
    ],
    equipment: [
      "Tektronix DPO76004SX (6 GHz, 4-ch)",
      "Tektronix THP1000 HV Probes (×4)",
      "LEM IT 400-S Current Transducers (×8)",
      "Chroma 63600 Regenerative DC Loads (×4)",
      "AMETEK MX45 AC Sources (×2)",
      "OPAL-RT eMEGAsim",
      "FLIR A6750sc Thermal Camera",
      "Custom SiC/GaN Double-Pulse Fixture",
      "Keysight E5071C VNA",
    ],
    images: [
      "/facilities/power-lab-1.jpg",
      "/facilities/power-lab-2.jpg",
      "/facilities/power-lab-3.jpg",
    ],
    thumbnail: "/facilities/power-lab-thumb.jpg",
    location: "Room 105, EEE Building (High Voltage Lab)",
    accessLevel: "M.Sc. & Hons Students and Faculty (Safety Training Required)",
    contact: "Rafiq Ahmed (rafiq.ahmed@iu.ac.bd)",
    featured: true,
  },
  {
    id: "fac-4",
    name: "Advanced Sensing & Instrumentation Lab",
    category: "Oscilloscopes and Measurement Tools",
    shortDescription: "Precision measurement facility for sensor characterization, signal integrity analysis, and mixed-signal design validation.",
    description: `
      <p>The Advanced Sensing & Instrumentation Lab provides precision measurement capabilities for sensor characterization, high-speed signal integrity analysis, and mixed-signal IC validation. The lab maintains a vibration-isolated optical table, low-noise power supplies, and a comprehensive suite of source/measure units for sensor and circuit characterization.</p>
      
      <p>Specialized equipment includes a lock-in amplifier for low-level signal recovery, a semiconductor parameter analyzer for device characterization, and a vector network analyzer for RF sensor and antenna measurement up to 26.5 GHz.</p>
      
      <h3>Key Capabilities</h3>
      <ul>
        <li>Vibration-isolated optical table (TMC 784-4430-12)</li>
        <li>Semiconductor parameter analyzer (Keysight B1500A)</li>
        <li>Lock-in amplifier (Zurich Instruments MFLI, 500 kHz–5 MHz)</li>
        <li>Vector network analyzer (Keysight E5071C, 26.5 GHz)</li>
        <li>Arbitrary waveform generator (Keysight M8195A, 65 GSa/s)</li>
        <li>High-resolution DAQ (NI PXIe-4339, 24-bit, 1 MS/s)</li>
        <li>Low-noise SMUs (Keithley 2450, 2461)</li>
        <li>Probe station (Cascade Microtech Summit 12000)</li>
      </ul>
    `,
    specifications: [
      { label: "Parameter Analyzer", value: "Keysight B1500A (10 SMU slots)" },
      { label: "Lock-in Amplifier", value: "Zurich MFLI (500 kHz–5 MHz, <1 nV/√Hz)" },
      { label: "VNA Frequency", value: "100 kHz–26.5 GHz" },
      { label: "AWG Sample Rate", value: "65 GSa/s, 25 GHz BW" },
      { label: "DAQ Resolution", value: "24-bit, 1 MS/s/ch (96 ch max)" },
      { label: "SMU Resolution", value: "1 fA / 100 nV (Keithley 2461)" },
      { label: "Probe Station", value: "200 mm wafer, 300°C chuck" },
    ],
    equipment: [
      "Keysight B1500A Semiconductor Parameter Analyzer",
      "Zurich Instruments MFLI Lock-in Amplifier",
      "Keysight E5071C ENA VNA (26.5 GHz)",
      "Keysight M8195A AWG (65 GSa/s)",
      "NI PXIe-4339 DAQ (24-bit, 96-ch)",
      "Keithley 2450 & 2461 SMUs (×4)",
      "Cascade Summit 12000 Probe Station",
      "TMC Vibration-Isolated Optical Table",
    ],
    images: [
      "/facilities/sensing-lab-1.jpg",
      "/facilities/sensing-lab-2.jpg",
      "/facilities/sensing-lab-3.jpg",
    ],
    thumbnail: "/facilities/sensing-lab-thumb.jpg",
    location: "Room 207, EEE Building",
    accessLevel: "All Lab Members",
    contact: "Md. Kamrul Islam (kamrul.islam@iu.ac.bd)",
    featured: false,
  },
  {
    id: "fac-5",
    name: "High-Performance Computing Cluster",
    category: "Simulation and Computing Facilities",
    shortDescription: "An 8-node GPU cluster for deep learning training, physics simulation, and large-scale optimization.",
    description: `
      <p>The High-Performance Computing Cluster provides computational resources for deep learning model training, large-scale physics simulations, and optimization workloads. The cluster comprises 8 compute nodes interconnected with 100 Gbps InfiniBand, managed by Slurm workload manager with container support via Apptainer/Singularity.</p>
      
      <p>The cluster includes persistent storage (200 TB NVMe, 1 PB HDD), automated backup, and monitoring via Grafana/Prometheus. Pre-installed software stacks include PyTorch, TensorFlow, JAX, CUDA, MPI, and domain-specific packages (Isaac Gym, MuJoCo, OpenFOAM, FEniCS).</p>
      
      <h3>Key Capabilities</h3>
      <ul>
        <li>8 compute nodes (2× AMD EPYC 7763, 64 cores each)</li>
        <li>64× NVIDIA A100 80 GB GPUs (8 per node)</li>
        <li>2 TB DDR4-3200 RAM per node</li>
        <li>100 Gbps NVIDIA Mellanox InfiniBand</li>
        <li>200 TB NVMe scratch (BeeGFS)</li>
        <li>1 PB HDD archive (Ceph)</li>
        <li>Slurm + Apptainer container support</li>
        <li>Grafana/Prometheus monitoring</li>
      </ul>
    `,
    specifications: [
      { label: "Compute Nodes", value: "8" },
      { label: "GPUs", value: "64 × NVIDIA A100 80 GB" },
      { label: "CPU per Node", value: "2 × AMD EPYC 7763 (64 cores)" },
      { label: "RAM per Node", value: "2 TB DDR4-3200" },
      { label: "Interconnect", value: "100 Gbps InfiniBand" },
      { label: "NVMe Scratch", value: "200 TB (BeeGFS)" },
      { label: "Archive Storage", value: "1 PB (Ceph)" },
      { label: "Scheduler", value: "Slurm 23.11" },
    ],
    equipment: [
      "8 × Dell PowerEdge XE9680",
      "64 × NVIDIA A100 80 GB (SXM4)",
      "Mellanox ConnectX-6 InfiniBand",
      "Dell PowerSwitch Z9432F-ON",
      "Synology HD6500 (NVMe)",
      "Custom Ceph Storage Cluster",
    ],
    images: [
      "/facilities/hpc-cluster-1.jpg",
      "/facilities/hpc-cluster-2.jpg",
    ],
    thumbnail: "/facilities/hpc-cluster-thumb.jpg",
    location: "Server Room, EEE Building (Level 3)",
    accessLevel: "All Lab Members (Account Required)",
    contact: "Md. Rezaul Karim (rezaul.karim@iu.ac.bd)",
    featured: true,
  },
  {
    id: "fac-6",
    name: "Prototyping & Fabrication Workshop",
    category: "Experimental Setups",
    shortDescription: "A fully equipped mechanical and electronics prototyping facility for rapid hardware iteration.",
    description: `
      <p>The Prototyping & Fabrication Workshop enables rapid hardware iteration for robotics, embedded systems, and experimental setups. The facility combines additive manufacturing, CNC machining, PCB prototyping, and electronics assembly in a single workspace.</p>
      
      <p>Equipment includes multi-material 3D printers (FDM, SLA, SLS), a 3-axis CNC mill, a PCB prototyping mill, pick-and-place machine, reflow oven, and a comprehensive hand/power tool inventory. A dedicated clean bench supports sensitive sensor and optical assembly.</p>
      
      <h3>Key Capabilities</h3>
      <ul>
        <li>3D Printing: Prusa XL (5-tool), Formlabs Form 3L (SLA), Sintratec S2 (SLS)</li>
        <li>CNC: Tormach 770M (3-axis, 10" × 6" × 6")</li>
        <li>PCB Prototyping: LPKF ProtoMat S103 (4-layer, 4 mil)</li>
        <li>Assembly: Neoden YY1 Pick-and-Place, T962A Reflow Oven</li>
        <li>Test: Keysight 34470A DMM, Siglent SDS1204X-E Scope</li>
        <li>Clean Bench: Class 100 (ISO 5) for optical/sensor assembly</li>
        <li>Materials: Aluminum, titanium, carbon fiber, engineering plastics</li>
      </ul>
    `,
    specifications: [
      { label: "FDM Printer", value: "Prusa XL (5-tool, 360×360×360 mm)" },
      { label: "SLA Printer", value: "Formlabs Form 3L (335×200×300 mm)" },
      { label: "SLS Printer", value: "Sintratec S2 (160×160×160 mm)" },
      { label: "CNC Mill", value: "Tormach 770M (254×152×152 mm)" },
      { label: "PCB Mill", value: "LPKF ProtoMat S103 (4 mil trace/space)" },
      { label: "Pick-and-Place", value: "Neoden YY1 (1200 CPH, 0201 capable)" },
      { label: "Reflow Oven", value: "T962A (8 zones, N2 capable)" },
      { label: "Clean Bench", value: "Class 100 / ISO 5" },
    ],
    equipment: [
      "Prusa XL 5-Toolhead 3D Printer",
      "Formlabs Form 3L SLA Printer",
      "Sintratec S2 SLS Printer",
      "Tormach 770M CNC Mill",
      "LPKF ProtoMat S103 PCB Mill",
      "Neoden YY1 Pick-and-Place",
      "T962A Reflow Oven",
      "Class 100 Clean Bench",
      "Siglent SDS1204X-E Oscilloscope",
      "Keysight 34470A DMM",
    ],
    images: [
      "/facilities/workshop-1.jpg",
      "/facilities/workshop-2.jpg",
      "/facilities/workshop-3.jpg",
    ],
    thumbnail: "/facilities/workshop-thumb.jpg",
    location: "Room 110, EEE Building (Ground Floor)",
    accessLevel: "All Lab Members (Safety Induction Required)",
    contact: "Tasnim Ara (tasnim.ara@iu.ac.bd)",
    featured: false,
  },
];

export type Facility = typeof facilities[0];

export const facilityCategories = [
  "All",
  "Robotics Equipment",
  "Embedded Development Platforms",
  "Electronic Instruments",
  "Oscilloscopes and Measurement Tools",
  "Simulation and Computing Facilities",
  "Experimental Setups",
] as const;