import type { PhotoAsset } from './profile';

export type ProjectCategory = 'design-opensource' | 'thermal-analysis' | 'industrial';

export interface SpecEntry {
  label: string;
  value: string;
  mono?: boolean;
}

export interface BlueprintDoc {
  id: string;
  title: string;
  subtitle: string;
  pdfPath: string;
  badge: string;
  format: string;
  pages: string;
  summary: string;
}

export interface DataTableConfig {
  heading: string;
  caption?: string;
  columns: string[];
  rows: string[][];
}

export interface ProjectCaseStudy {
  slug: string;
  category: ProjectCategory;
  categoryLabel: string;
  featured?: boolean;
  isOpenSource?: boolean;
  badge?: string;
  title: string;
  shortTitle: string;
  period: string;
  organization: string;
  location: string;
  role: string;
  summary: string;
  heroPhoto: PhotoAsset;
  blueprint?: BlueprintDoc;
  specs: SpecEntry[];
  objective: string[];
  methodology: string[];
  outcomes: string[];
  gallery: PhotoAsset[];
  table?: DataTableConfig;
  deliverables: string[];
  scopeNote: string;
}

export const projectCategories: { id: 'all' | ProjectCategory; label: string }[] = [
  { id: 'all', label: 'All projects' },
  { id: 'design-opensource', label: 'Design & Open-Source' },
  { id: 'thermal-analysis', label: 'Thermal & Analysis' },
  { id: 'industrial', label: 'Industrial Experience' },
];

export const projects: ProjectCaseStudy[] = [
  {
    slug: 'learngen-wind-turbine',
    category: 'design-opensource',
    categoryLabel: 'Design & Open-Source',
    featured: true,
    isOpenSource: true,
    badge: 'Open-Source Blueprint',
    title: 'LearnGen Educational Wind Turbine Prototype',
    shortTitle: 'LearnGen Wind Turbine',
    period: '2025 to 2026 (IDP1 & IDP2)',
    organization: 'UTeM FTKM (Group S5S6G2)',
    location: 'Melaka, Malaysia',
    role: 'Team member (CAD, 3D printing, BOM, sensors)',
    summary:
      'Modular 3-blade horizontal-axis wind turbine built for STEM classroom demonstrations, featuring NACA 4412 PETG blades, motorized servo yaw drive, brushless generator, and live Arduino OLED telemetry.',
    heroPhoto: {
      src: '/images/learngen/prototype-lab.jpg',
      alt: 'Assembled LearnGen V4 modular wind turbine prototype standing inside the UTeM lab',
      caption: 'Assembled LearnGen V4 prototype in the UTeM Applied Mechanics Laboratory.',
      aspect: '4/3',
      position: 'center 25%',
    },
    blueprint: {
      id: 'learngen-pdf',
      title: 'LearnGen Wind Turbine Blueprint',
      subtitle: 'Open-Source Hardware Documentation (CC BY 4.0)',
      pdfPath: '/docs/learngen-wind-turbine-blueprint.pdf',
      badge: 'Open-Source CC BY 4.0',
      format: 'PDF Blueprint',
      pages: '2 pages',
      summary: 'Design evolution (V2 to V4), labeled prototype photos, cutaway CAD, and verified 14-item RM 82.22 core electromechanical BOM.',
    },
    specs: [
      { label: 'Course code', value: 'BMKK 4913', mono: true },
      { label: 'Airfoil profile', value: 'NACA 4412 (3-blade)', mono: true },
      { label: 'Core COTS BOM', value: 'RM 82.22', mono: true },
      { label: 'License', value: 'CC BY 4.0 (docs)' },
    ],
    objective: [
      'Educational wind turbine kits often come as sealed units where students cannot inspect the drivetrain, wiring, or blade geometry. Our four-student UTeM team (Amirul Syamil Ikram, Abdul Rahman, Faizwan Alif, and Muhammad Afiq) designed LearnGen as a modular, repairable prototype for hands-on learning.',
      'Across three iterations (V2 virtual planetary gearbox, V3 1:3 spur gear bench test, and V4 final physical build), we kept the hardware accessible using 3D-printed PETG parts, off-the-shelf bearings, stainless steel mast tubing, and quick-release wire terminals.',
    ],
    methodology: [
      'Maintained the V2, V3, and V4 SolidWorks master assemblies, modular blade joints, and Flow Simulation files (supervised by Ts. Dr. Nurul Hanim Binti Razak).',
      'Fabricated interlocking three-segment NACA 4412 PETG rotor blades, nacelle shells, yaw spur gears, and 3-cup anemometer parts via FDM 3D printing and slicing.',
      'Consolidated electromechanical, filament, sensor, bearing, and fastener procurement under a single traceable BOM spreadsheet (RM 82.22 core electromechanical list; RM 152.22 including 2 rolls of PETG; roughly RM 558 cumulative multi-iteration prototype spend under the RM 700 PDS budget target).',
      'Integrated Arduino Uno sensing with an AS5600 12-bit magnetic encoder, A3144 Hall-effect sensors, MG996R metal-gear yaw servo, 0.96-inch OLED display, and dual-18650 power regulation.',
    ],
    outcomes: [
      'Delivered a working, modular physical V4 prototype demonstrated in the UTeM Applied Mechanics Laboratory with live OLED telemetry showing wind direction, lock state, wind speed, rotor RPM, and battery voltage.',
      'Upgraded drivetrain reliability from high-friction 3D-printed planetary gears to a direct-coupled Nidec brushless generator (SIC-37CVL-F140-5) with motorized MG996R yaw control.',
      'Published an open-source PDF hardware blueprint summarizing CAD architecture, photos, verified BOM, and honest test-scope caveats so other students can learn from or adapt the build.',
    ],
    gallery: [
      {
        src: '/images/learngen/cad-cutaway.jpg',
        alt: 'Annotated SolidWorks V2 cutaway showing hub, planetary gear, BLDC motor, and tachometer',
        caption: 'SolidWorks V2 longitudinal cutaway labelling the hub, planetary gear train, BLDC generator, wind vane, and tachometer.',
        aspect: '4/3',
        fit: 'contain',
      },
      {
        src: '/images/learngen/oled-telemetry.jpg',
        alt: 'Live 0.96 inch OLED display showing wind direction, speed, RPM, and battery voltage',
        caption: 'Live 0.96 in OLED display reading AS5600 wind-vane direction, wind speed, RPM, and battery voltage next to the 3-cup anemometer.',
        aspect: '3/4',
      },
      {
        src: '/images/learngen/modular-blade-parts.jpg',
        alt: '3D-printed interlocking PETG NACA 4412 blade segments and rotor hub',
        caption: 'Three interlocking PETG blade segments (NACA 4412), central hub, nose cone, and fasteners.',
        aspect: '16/10',
      },
      {
        src: '/images/learngen/nacelle-interior.jpg',
        alt: 'Inside the 3D-printed nacelle showing spur gears, servo, and terminal block',
        caption: 'Nacelle interior showing the meshing yaw spur gears, MG996R servo, and labelled push-fit terminals.',
        aspect: '4/3',
      },
      {
        src: '/images/learngen/nacelle-subassemblies.jpg',
        alt: 'Flat-lay of 3D-printed nacelle, cup anemometer, wind vane, and spring brackets',
        caption: '3D-printed subassemblies: nacelle shell, cup anemometer, wind vane fin, and compliant spring brackets.',
        aspect: '16/10',
      },
      {
        src: '/images/learngen/nacelle-mast.jpg',
        alt: 'Assembled LearnGen nacelle mounted on red mast collar with rear anemometer and vane',
        caption: 'Assembled nacelle on its threaded mast collar with rear cup anemometer and wind-vane sensor module.',
        aspect: '4/3',
      },
    ],
    table: {
      heading: 'Verified Core Electromechanical BOM (RM 82.22)',
      caption: 'Transcribed directly from LearnGen_BOM_FINAL.xlsx (V4 upgrades such as Nidec BLDC, OLED, AS5600, and MG996R are documented separately in the PDF blueprint).',
      columns: ['ID', 'Component', 'Qty', 'Total (RM)'],
      rows: [
        ['E01', 'NEMA 17 Stepper Motor (17HS4401) bench generator', '1', '31.99'],
        ['E02', 'Diode 1N4007', '2', '1.98'],
        ['E03 / E04', 'Electrolytic Capacitors (1000 uF & 330 uF, 35 V)', '2 each', '2.20'],
        ['M01 / M02', 'Miniature Bearings MR63 (4x) & MR128 (1x)', '5', '9.20'],
        ['M03', 'Deep-Groove Ball Bearing 6006 ZZ', '2', '8.40'],
        ['M04', 'Stainless Steel Rod (1.8 x 500 mm)', '1', '7.59'],
        ['E05', 'Copper Hookup Wire', '3', '5.07'],
        ['E06 / E09', '5 V Step-Up Module & MT3608 Boost Converter', '1 each', '6.39'],
        ['E07 / M05', 'A3144 Hall-Effect Sensors (2x) & Neodymium Magnets (4x)', '6', '4.80'],
        ['E08', 'Bridge Rectifier KBP310 (3 A, 1000 V)', '2', '4.60'],
      ],
    },
    deliverables: [
      'Open-source CC BY 4.0 PDF Hardware Blueprint',
      'SolidWorks V2 to V4 CAD assemblies and cutaways',
      'Physical V4 modular prototype with live OLED telemetry',
      'Verified core BOM spreadsheet and purchase receipts',
    ],
    scopeNote:
      'Electrical figures in the IDP2 report (about 5 V, 0.2 to 0.4 A, 1.0 to 2.0 W at roughly 200 RPM) came from manual bench rotation, not calibrated wind-tunnel testing. PDS power targets are design goals only and are not claimed as measured turbine output.',
  },
  {
    slug: 'gpu-thermal-audit',
    category: 'thermal-analysis',
    categoryLabel: 'Thermal & Analysis',
    badge: 'FYP Technical Brief',
    title: 'Thermal Audit of Single-Fanned GPU under Continuous Load',
    shortTitle: 'Single-Fan GPU Thermal Audit',
    period: '2026 (BMKC 4944, FYP)',
    organization: 'UTeM FTKM',
    location: 'Melaka, Malaysia',
    role: 'Individual undergraduate researcher',
    summary:
      'Experimental infrared thermography and Design-Expert 13 RSM audit of a single-fanned ASUS TURBO-GTX1070-8G under continuous 100% load, achieving -8.6 C core cooling and -21% power with zero hashrate loss.',
    heroPhoto: {
      src: '/images/gpu/testbench-setup.jpg',
      alt: 'Open-frame GPU thermal audit bench with live IR tablet and telemetry monitor',
      caption: 'Instrumented test bench for the solo ASUS TURBO-GTX1070-8G with fixed IR camera stand and live telemetry.',
      aspect: '16/10',
    },
    blueprint: {
      id: 'gpu-pdf',
      title: 'GPU Thermal Audit Technical Brief',
      subtitle: 'Experimental Protocol, 13-Run IR Matrix & ANOVA Summary',
      pdfPath: '/docs/gpu-thermal-audit-brief.pdf',
      badge: 'Technical Brief',
      format: 'PDF Brief',
      pages: '2 pages',
      summary: 'Complete methodology, Run 4 vs Run 5 IR thermography comparison, 13-run CCD collage, ANOVA model verification, and hotspot migration finding.',
    },
    specs: [
      { label: 'Course code', value: 'BMKC 4944', mono: true },
      { label: 'Hardware unit', value: 'ASUS TURBO-GTX1070-8G', mono: true },
      { label: 'Core temp drop', value: '-8.6 C (67.0 to 58.4 C)', mono: true },
      { label: 'Board power drop', value: '-34.0 W (-21.0%)', mono: true },
    ],
    objective: [
      'Single-fanned radial-blower graphics cards draw cooling air across a compact enclosed shroud and rely on a single exhaust path, making them sensitive to sustained thermal load and voltage-induced heat.',
      'This strictly individual Final Year Project (supervised by Dr. Muhammad Zulfattah Bin Zakaria) applies Response Surface Methodology (RSM) and rear-PCB infrared thermography exclusively to the ASUS TURBO-GTX1070-8G to reduce steady-state operating temperature and power draw without sacrificing compute throughput.',
    ],
    methodology: [
      'Ran an 8-point Phase 1 feasibility screen and 15-minute transient step-response test to verify VBIOS power limits (170.0 W max) and establish an 8-minute steady-state run protocol (IR capture at t = 7:30 min).',
      'Executed a randomized 13-run face-centered Central Composite Design (CCD) in Stat-Ease Design-Expert 13 across core voltage (0.800, 0.850, 0.900 V) and locked core frequency (1506, 1595, 1683 MHz) at 100% fan duty (~4200 RPM) under fixed KAWPOW DAG #620 load.',
      'Captured perpendicular rear-PCB Ironbow thermograms (emissivity 0.95, 6-spot audit following ISO 18434-1 and ASTM E1934 guidance) alongside 1-second GPU-Z CSV telemetry.',
      'Validated the numerical desirability optimum (0.800 V, 1506 MHz, D = 0.993) with three independent confirmation runs.',
    ],
    outcomes: [
      'Core temperature linear model achieved F = 78.55, p < 0.0001, R-squared = 0.9402 (Adjusted 0.9282, Predicted 0.9070), identifying core voltage as the dominant thermal driver (F = 154.65) while core frequency was non-significant (p = 0.1487).',
      'Optimal point (Run 5) vs peak load (Run 4): GPU core temperature dropped -8.6 C (67.02 to 58.43 C), IR peak rear PCB dropped -9.8 C (76.6 to 66.8 C), die-backside IR dropped -12.7 C (76.6 to 63.9 C), and power dropped -34.0 W (-21.0%) with 0% hashrate loss (constant mean 12.45 MH/s).',
      'Discovered spatial hotspot migration across 6 of 6 runs at 0.800 V: the hottest rear-PCB region moved from behind the GP104 die to the top GDDR5/VRM PCB edge (66.8 to 68.8 C), proving the diagnostic value of full-field IR imaging.',
      'Confirmation validation passed within tolerance: hashrate error -0.58% (within 95% PI) and core temperature error +2.92% (ambient-normalized delta-T improved by 0.63 C).',
    ],
    gallery: [
      {
        src: '/images/gpu/ir-13runs-collage.jpg',
        alt: 'Complete 13-run CCD rear-PCB infrared thermography matrix of ASUS TURBO-GTX1070-8G',
        caption: 'Complete 13-run CCD infrared thermography matrix (Ironbow, emissivity 0.95, 100% blower speed).',
        aspect: '16/9',
      },
      {
        src: '/images/gpu/ir-run4-peak.jpg',
        alt: 'Run 4 peak load thermogram at 0.900 V and 1683 MHz showing 76.6 C hotspot',
        caption: 'Peak Load (Run 4: 0.900 V, 1683 MHz, 161.8 W): 76.6 C hotspot directly behind GP104 die.',
        aspect: '16/10',
      },
      {
        src: '/images/gpu/ir-run5-optimal.jpg',
        alt: 'Run 5 optimal thermogram at 0.800 V and 1506 MHz showing hotspot migration',
        caption: 'Optimal Point (Run 5: 0.800 V, 1506 MHz, 127.8 W): die drops to 63.9 C; hotspot moves to top edge at 66.8 C.',
        aspect: '16/10',
      },
      {
        src: '/images/gpu/teardown-pcb.jpg',
        alt: 'Disassembled solo ASUS TURBO-GTX1070-8G PCB and single radial blower cooler',
        caption: 'Disassembled bare GP104 PCB and single-fan radial blower shroud prior to testing.',
        aspect: '4/3',
      },
      {
        src: '/images/gpu/rsm-contour.jpg',
        alt: 'Design-Expert 2D contour plot of GPU core temperature vs voltage and frequency',
        caption: 'Design-Expert 2D contour plot showing core temperature dependence on core voltage versus frequency.',
        aspect: '4/3',
        fit: 'contain',
      },
      {
        src: '/images/gpu/card-hero.jpg',
        alt: 'Reassembled single-fanned ASUS TURBO-GTX1070-8G graphics card',
        caption: 'Single-fanned radial-blower ASUS TURBO-GTX1070-8G hardware unit.',
        aspect: '16/10',
      },
    ],
    table: {
      heading: 'Peak Load (Run 4) vs. RSM Optimal Setting (Run 5)',
      caption: 'Measured steady-state averages across 120 s CSV windows (n = 1 each, validated by 3 confirmation runs).',
      columns: ['Metric', 'Run 4 (Peak: 0.90 V, 1683 MHz)', 'Run 5 (Opt: 0.80 V, 1506 MHz)', 'Change'],
      rows: [
        ['GPU Core Temperature', '67.02 C', '58.43 C', '-8.6 C'],
        ['IR Peak Rear PCB', '76.6 C (GP104 die)', '66.8 C (top edge)', '-9.8 C'],
        ['GP104 Die Backside IR', '76.6 C', '63.9 C', '-12.7 C'],
        ['Total Board Power', '161.8 W', '127.8 W', '-34.0 W (-21.0%)'],
        ['Hashrate (KAWPOW)', '12.45 MH/s mean', '12.45 MH/s mean', '0% loss'],
      ],
    },
    deliverables: [
      '2-page Technical Audit Brief PDF',
      'PSM I & PSM II reports and JMET journal draft',
      '13-run CCD infrared thermography archive',
      'Design-Expert 13 ANOVA & confirmation records',
    ],
    scopeNote:
      'Strictly individual study conducted exclusively on the single-fanned ASUS TURBO-GTX1070-8G. No other graphics card models are included in this audit.',
  },
  {
    slug: 'sls-powder-bed-fusion',
    category: 'design-opensource',
    categoryLabel: 'Design & Open-Source',
    isOpenSource: true,
    badge: 'Open-Source Spec (Concept)',
    title: '100 mm PA6 Polymer SLS Printer Blueprint',
    shortTitle: '100 mm PA6 SLS Blueprint',
    period: '2026 (Design Phase)',
    organization: 'Independent Open-Source Project',
    location: 'Malaysia',
    role: 'System designer & documentation author',
    summary:
      'Open-source architecture blueprint, orthographic drawing, ASEAN BOM market estimate, and Class 1 safety interlock specification for a low-cost 220 C polymer SLS printer built with hand tools.',
    heroPhoto: {
      src: '/images/sls/orthographic-blueprint.svg',
      alt: 'Orthographic vector blueprint of the 100 mm PA6 three-deck polymer SLS printer',
      caption: 'Orthographic blueprint of the 500 x 420 x 640 mm three-deck thermally isolated polymer SLS design.',
      aspect: 'auto',
    },
    blueprint: {
      id: 'sls-pdf',
      title: '100 mm PA6 SLS Printer Blueprint',
      subtitle: 'Open-Source Design, ASEAN BOM Study & HSE Spec (CC BY 4.0)',
      pdfPath: '/docs/sls-100mm-pa6-blueprint.pdf',
      badge: 'Open-Source CC BY 4.0',
      format: 'PDF Blueprint',
      pages: '2 pages',
      summary: 'Orthographic system drawing, zero-weld mechanical architecture, estimated ASEAN sourcing cost bands, and Class 1 laser / thermal safety matrix.',
    },
    specs: [
      { label: 'Build volume', value: '100 x 100 x 100 mm', mono: true },
      { label: 'Thermal deck', value: '220 C isolated', mono: true },
      { label: 'Optical source', value: '5 W 450 nm diode', mono: true },
      { label: 'Project stage', value: 'Design spec (not built)' },
    ],
    objective: [
      'Commercial Selective Laser Sintering (SLS) machines remain far outside student and small-lab budgets. This independent open-source design study explores a compact 100 mm PA6/PA12 printer engineered around bolted sheet metal, 2020 aluminum extrusion, and off-the-shelf components buildable without welding, a lathe, or CNC machining.',
      'Thermal safety, electrical protection, and laser interlocks are specified up front alongside mechanical packaging so the blueprint serves as a realistic, responsible starting point before fabrication.',
    ],
    methodology: [
      'Separated the chassis into three thermal decks (500 x 420 x 640 mm) isolating cold electronics and XY gantry optics from the 220 C heated powder bed via a 200 x 200 x 4 mm Borosilicate 3.3 optical window and 5015 air-knife.',
      'Specified zero-weld bolted 3 mm steel dual cylinders, PTFE sandwich wiper pistons, dual 250 mm SFU1204 ball screws (2:1 belted Z-drive targeting 0.01 mm/full step), and a counter-rotating 25 mm stainless steel recoater on MGN12H rails.',
      'Benchmarked late-2026 sourcing across Pinduoduo+Malaysia versus AliExpress+Malaysia including mandatory HSE/PPE, powder dryer, and freight.',
      'Defined hardware-first safety layers: Class 1 light-tight enclosure, dual-series door interlocks, hardware E-stop, KSD301 230 C thermal cutoffs, SIRIM 30 mA RCD, HEPA + activated carbon exhaust, and OD6+ laser safety eyewear.',
    ],
    outcomes: [
      'Completed a cohesive Phase 2 design package combining orthographic vector blueprint, itemized BOM study, trade studies, and HSE safety matrix.',
      'Estimated complete build cost (hardware plus mandatory HSE/PPE and powder tooling) at MYR 2,809 to 4,717 (approx. USD 631 to 1,060) via ASEAN sourcing, roughly 38% below equivalent AliExpress estimates.',
      'Published openly under CC BY 4.0 with explicit stage gating ahead of SolidWorks SLDASM export and physical prototyping.',
    ],
    gallery: [],
    table: {
      heading: 'Estimated ASEAN Sourcing Cost Bands (Late 2026 Market Estimates)',
      caption: 'Indicative planning estimates only. Verify supplier quotes and local compliance before purchasing.',
      columns: ['Scope', 'Subsystems Included', 'PDD + MY (MYR)', 'AliEx + MY (MYR)'],
      rows: [
        ['Machine Hardware (A to E)', 'Frame, cylinders, SFU1204 Z, MGN12H recoater, heaters, 5 W laser, optics, BTT Octopus', '1,726 to 2,874', '3,067 to 5,192'],
        ['Full Build + HSE (A to H)', 'Hardware plus Class 1 enclosure, PPE, PA6 powder, dryer, sieving, freight', '2,809 to 4,717', '4,509 to 7,605'],
      ],
    },
    deliverables: [
      'Open-source CC BY 4.0 PDF Blueprint & Safety Spec',
      'Orthographic SVG system blueprint',
      'Subsystems A to H ASEAN BOM pricing study',
      'Validation gate roadmap (CAD, Thermal, Sintering)',
    ],
    scopeNote:
      'Concept and CAD specification phase only. This machine has not yet been physically constructed, and no sintered print parts or measured tolerances are claimed.',
  },
  {
    slug: 'laptop-cooling-pad-cad',
    category: 'design-opensource',
    categoryLabel: 'Design & Open-Source',
    badge: 'SolidWorks CAD & BOM',
    title: 'Laptop Cooling Pad CAD Design',
    shortTitle: 'Laptop Cooling Pad CAD',
    period: 'Academic Project',
    organization: 'UTeM (Group 2)',
    location: 'Melaka, Malaysia',
    role: 'CAD modeller & assembly drawing contributor',
    summary:
      'Four-fan honeycomb laptop cooling pad designed in SolidWorks with complete 3D assembly, exploded engineering drawing, USB/LCD control enclosure, and verified 15-part bill of materials.',
    heroPhoto: {
      src: '/images/cooling-pad/cad-assembly.jpg',
      alt: 'Isometric SolidWorks render of the four-fan honeycomb laptop cooling pad assembly',
      caption: 'SolidWorks isometric assembly showing dual 120 mm outer fans, dual 70 mm inner fans, and control PCB.',
      aspect: '16/10',
    },
    blueprint: {
      id: 'cooling-pad-pdf',
      title: 'Laptop Cooling Pad CAD & BOM Sheet',
      subtitle: 'SolidWorks Isometric Render, Exploded Drawing & 15-Part BOM',
      pdfPath: '/docs/laptop-cooling-pad-sheet.pdf',
      badge: 'CAD & BOM Sheet',
      format: 'PDF Sheet',
      pages: '1 page',
      summary: 'Isometric CAD view, exploded Figure 5.3.1 drawing, and complete transcribed 15-part material and quantity table.',
    },
    specs: [
      { label: 'CAD platform', value: 'SolidWorks', mono: true },
      { label: 'Fan layout', value: '2x 120 mm + 2x 70 mm', mono: true },
      { label: 'BOM items', value: '15 components', mono: true },
      { label: 'Drawing type', value: 'Exploded A3 + BOM' },
    ],
    objective: [
      'Model a multi-fan ergonomic laptop cooling pad as a manufacturable multi-part SolidWorks assembly combining structural plastics, stainless steel mesh/hardware, rubber pads, and simple control electronics.',
    ],
    methodology: [
      'Created individual part models and mating constraints for the PE High Density base, stainless steel perforated cage, tilt-stand rod (AISI 321), silicone rubber pads, USB port subassembly, and ABS button extenders.',
      'Arranged dual 120 x 120 mm outer fans and dual 70 x 70 mm inner fans inside a dark-grey honeycomb chassis with rear elevation stand slots.',
      'Generated a ballooned exploded assembly drawing (Figure 5.3.1) and linked 15-item SolidWorks Bill of Materials.',
    ],
    outcomes: [
      'Produced a clean isometric CAD showcase render and complete ballooned exploded drawing suitable for manufacturing communication.',
      'Documented part names, material assignments, and quantities transparently without inventing unverified airflow or cooling temperature figures.',
    ],
    gallery: [
      {
        src: '/images/cooling-pad/exploded-bom.jpg',
        alt: 'Ballooned SolidWorks exploded assembly engineering drawing with 15-part BOM table',
        caption: 'Figure 5.3.1: Exploded SolidWorks engineering drawing and 15-part Bill of Materials.',
        aspect: '4/3',
        fit: 'contain',
      },
    ],
    table: {
      heading: 'Verified 15-Part Bill of Materials (Key Groups)',
      caption: 'Full 15-row BOM is included in the downloadable PDF sheet. Mass decimals from compressed source screenshots are omitted for accuracy.',
      columns: ['Item', 'Part Name', 'Material', 'Qty'],
      rows: [
        ['1', 'Base', 'PE High Density', '1'],
        ['2 & 3', 'Assembly Fan 7x7 & 12x12', 'Subassemblies', '2 each'],
        ['4 & 5', 'LCD Assembly & USB Assembly', 'Subassemblies (Cu / Al-Bronze)', '1 each'],
        ['6 & 10', 'USB Cover & LCD Enclosure', 'PE High Density', '1 each'],
        ['7 & 8', 'Adjustable Stand Fix & Rod Stand', 'HDPE / AISI 321 SS', '1 each'],
        ['9', 'Button Extender', 'ABS', '3'],
        ['11 & 14', 'Rubber Pad (2x) & Laptop Grip Foam (1x)', 'Silicon Rubber / PEEK', '3'],
        ['12 & 13', 'Top Perforated Cage & M2.5 x 5 PHMS', 'Stainless Steel', '1 + 4'],
        ['15', 'Laptop Grip', 'PE High Density', '1'],
      ],
    },
    deliverables: [
      '1-page PDF CAD & BOM Reference Sheet',
      'SolidWorks isometric assembly render',
      'Ballooned exploded engineering drawing (Figure 5.3.1)',
    ],
    scopeNote:
      'Academic CAD modelling project only. No physical prototype test temperatures or CFD airflow claims are published here.',
  },
  {
    slug: 'design-optimization',
    category: 'thermal-analysis',
    categoryLabel: 'Thermal & Analysis',
    badge: 'Coursework Pack',
    title: 'Engineering Design Optimization: Graphical, SQP & Pareto Workflows',
    shortTitle: 'Design Optimization Pack',
    period: '2026 (BMKU4383)',
    organization: 'UTeM FTKM',
    location: 'Melaka, Malaysia',
    role: 'Undergraduate engineer',
    summary:
      'Four structured engineering optimization studies solved with MATLAB R2026b (graphical feasibility, interval search, fmincon SQP with KKT checks, fgoalattain Pareto) and Microsoft Excel Solver.',
    heroPhoto: {
      src: '/images/optimization/heat-exchanger-pareto.jpg',
      alt: 'MATLAB Pareto front plotting heat transfer against material cost for a 10-fin heat exchanger',
      caption: 'Assignment 4: Multi-objective Pareto front trading heat transfer Q against fin cost C.',
      aspect: '4/3',
    },
    blueprint: {
      id: 'opt-pdf',
      title: 'Design Optimization Reference Pack',
      subtitle: 'BMKU4383 Methods, Results Table & MATLAB Plots',
      pdfPath: '/docs/design-optimization-pack.pdf',
      badge: 'Technical Pack',
      format: 'PDF Pack',
      pages: '1 page',
      summary: 'Concise summary of all four optimization assignments with exact solver optima, KKT multiplier checks, and MATLAB plots.',
    },
    specs: [
      { label: 'Course code', value: 'BMKU4383', mono: true },
      { label: 'MATLAB toolbox', value: 'fmincon / fgoalattain', mono: true },
      { label: 'Excel engines', value: 'LP Simplex & GRG', mono: true },
      { label: 'Key study', value: '10-fin Pareto trade-off' },
    ],
    objective: [
      'Formulate real mechanical design problems with explicit decision variables, objective functions, and active physical constraints, then cross-check analytical intuition with numerical solvers.',
    ],
    methodology: [
      'Assignment 1: Plotted feasible regions in MATLAB for 2-variable linear programming and a minimum-mass thin-walled tubular column under compressive stress and Euler buckling.',
      'Assignment 2: Built auditable Microsoft Excel Solver workbooks solving linear (LP Simplex) and nonlinear (GRG Nonlinear) constrained problems.',
      'Assignment 3: Coded Grid Search, Golden Section, and Fibonacci Search from scratch in MATLAB and benchmarked evaluation counts against built-in fminbnd.',
      'Assignment 4: Solved minimum-weight steel cantilever beam design via fmincon (SQP) with KKT verification, and mapped a 10-fin aluminum heat exchanger Pareto frontier using weighted sums and fgoalattain.',
    ],
    outcomes: [
      'Tubular column minimum-mass optimum at R* = 0.1553 m, t* = 0.410 mm, m* = 15.70 kg along the stress-buckling intersection.',
      'Fibonacci interval search cut function evaluations by 65% versus uniform grid search (44 vs 127 evaluations) at 0.001 tolerance.',
      'Cantilever beam mass reduced by 82.7% from initial guess to 10.88 kg, mathematically verified by strictly positive KKT multipliers.',
      'Heat exchanger fgoalattain compromise delivered 63.3% of the heat-transfer gain at 36.7% of the material cost range (Q* = 530.58 W, Cost = $420.08).',
    ],
    gallery: [
      {
        src: '/images/optimization/tubular-column-feasible.jpg',
        alt: 'MATLAB feasible design plot (zoomed optimum region) for minimum-mass thin-walled tubular column',
        caption: 'Assignment 1 (Q3, zoomed optimum region): Tubular column stress vs Euler buckling feasible boundary and mass contours.',
        aspect: '4/3',
        fit: 'contain',
      },
      {
        src: '/images/optimization/tubular-column-domain.jpg',
        alt: 'Full design domain contours for tubular column optimization',
        caption: 'Assignment 1 (Q3, full domain): Design domain (R and t bounds) with objective mass contours.',
        aspect: '4/3',
        fit: 'contain',
      },
    ],
    table: {
      heading: 'Verified Optimum Summary',
      columns: ['Study', 'Method / Tool', 'Verified Result'],
      rows: [
        ['A1 Q3: Tubular Column', 'MATLAB graphical stress/buckling', 'R* = 0.1553 m, t* = 0.410 mm, m* = 15.70 kg'],
        ['A2: Solver Workbooks', 'Excel LP Simplex & GRG Nonlinear', 'Auditable linear & nonlinear verification'],
        ['A3: Unconstrained 1D', 'Grid / Golden / Fibonacci vs fminbnd', 'x* = ln(4) ~ 1.3863 (44 evals Fibonacci)'],
        ['A4 Q1: Cantilever Beam', 'fmincon (SQP) + KKT check', 'w* = 10 mm, t* = 69.28 mm, m* = 10.88 kg'],
        ['A4 Q2: 10-Fin Exchanger', 'Pareto sweep + fgoalattain', 't* = 2.10 mm, Q* = 530.58 W, $420.08'],
      ],
    },
    deliverables: [
      '1-page PDF Technical Reference Pack',
      'MATLAB R2026b scripts and graphical/Pareto plots',
      'Excel Solver optimization workbooks',
    ],
    scopeNote:
      'Academic coursework problems solved under stated textbook boundary assumptions.',
  },
  {
    slug: 'pca-rd-internship',
    category: 'industrial',
    categoryLabel: 'Industrial Experience',
    title: 'R&D Industrial Internship: PCA Group Sdn. Bhd.',
    shortTitle: 'PCA Group R&D Internship',
    period: '21 Jul to 26 Sep 2025 (10 weeks)',
    organization: 'PCA Group Sdn. Bhd.',
    location: 'Nilai, Negeri Sembilan',
    role: 'Research and Development Intern',
    summary:
      'Ten-week R&D internship preparing 2D/3D engineering drawings in SolidWorks, DraftSight, and AutoCAD, revising structural signage assemblies, and supporting HiPot electrical safety inspections.',
    heroPhoto: {
      src: '/images/pca/solidworks-totem.jpg',
      alt: 'Exploded SolidWorks structural assembly of a commercial signage totem frame',
      caption: 'Exploded SolidWorks structural assembly of a modular signage totem frame and cladding panels.',
      aspect: '16/10',
    },
    specs: [
      { label: 'Window', value: '21 Jul to 26 Sep 2025', mono: true },
      { label: 'Duration', value: '10 weeks', mono: true },
      { label: 'CAD tools', value: 'SolidWorks, DraftSight, AutoCAD' },
      { label: 'Testing exposure', value: 'HiPot LED safety check' },
    ],
    objective: [
      'Apply mechanical CAD, sheet metal detailing, and engineering documentation discipline inside an active industrial R&D team serving international retail and petrol brands.',
    ],
    methodology: [
      'Prepared and revised 2D engineering drawings and 3D assembly models in SolidWorks, DraftSight, and AutoCAD.',
      'Assisted in detailing commercial signage structures, pylons, support frames, mounting brackets, and sheet metal parts.',
      'Maintained drawing revision logs and technical documentation aligned with manufacturing and client requirements.',
      'Participated in fabrication floor inspections and electrical safety testing, including HiPot testing for illuminated LED signage.',
    ],
    outcomes: [
      'Delivered traceable drawing revisions and manufacturing-ready documentation across a 10-week live R&D schedule.',
      'Built practical insight linking CAD assembly modelling directly to sheet-metal fabrication, assembly, and electrical safety compliance.',
    ],
    gallery: [],
    deliverables: [
      '2D/3D signage structural drawing revisions',
      'Weekly progress logs and university industrial training dossier',
      'Quality and HiPot safety inspection participation records',
    ],
    scopeNote:
      'Confidential employer drawings, dimensions, customer trademarks, and factory floor images containing third-party brand logos are intentionally excluded.',
  },
  {
    slug: 'sam-aerospace-manufacturing',
    category: 'industrial',
    categoryLabel: 'Industrial Experience',
    title: 'Aerospace Precision Manufacturing: SAM Singapore & Penang',
    shortTitle: 'SAM Aerospace Manufacturing',
    period: 'Mar 2022 to Sep 2023',
    organization: 'Avitron Pte. Ltd. & SAM Aviatron (M)',
    location: 'Singapore & Penang',
    role: 'Apprentice Machinist & Industrial Trainee',
    summary:
      'Sixteen months of precision aerospace CNC manufacturing exposure across Singapore and Penang covering multi-axis setup, nacelle beam fixture alignment, dimensional inspection, and overhead crane rigging.',
    heroPhoto: {
      src: '/images/sam/pg-dial-indicator.jpg',
      alt: 'Aerospace aluminum nacelle beam inspected with magnetic-base dial indicators',
      caption: 'Aerospace aluminum nacelle beam alignment check using magnetic-base dial indicators on a CNC fixture.',
      aspect: '4/3',
    },
    specs: [
      { label: 'Singapore tenure', value: 'Sep 2022 to Sep 2023', mono: true },
      { label: 'Penang tenure', value: 'Mar to Jul 2022', mono: true },
      { label: 'Sector', value: 'Aerospace CNC Mfg' },
      { label: 'Equipment', value: '3 & 5-axis CNC, cranes' },
    ],
    objective: [
      'Build firsthand shop-floor understanding of how high-specification aerospace components move from engineering blueprints to inspected, compliant physical hardware.',
    ],
    methodology: [
      'Penang (SAM Aviatron, 19 weeks): Installed CNC fixtures for aerospace nacelle beams, performed clamping, machine probing, datum alignment, overhead crane rigging, and in-process inspection with dial indicators, calipers, micrometers, and height gauges.',
      'Singapore (Avitron Pte. Ltd., 1 year): Operated CNC machines inside an international aerospace production environment, interpreted technical blueprints, handled tooling setup and troubleshooting, and executed post-machining deburring, cleaning, and visual QA.',
    ],
    outcomes: [
      'Gained rare pre-graduation cross-border aerospace manufacturing experience in both Malaysia and Singapore.',
      'Developed disciplined habits around tolerance verification, measurement repeatability, safety procedures, and clear communication between engineering offices and production floors.',
    ],
    gallery: [
      {
        src: '/images/sam/sg-cnc-casing.jpg',
        alt: 'Horizontal CNC spindle setup alongside a cylindrical aerospace engine casing',
        caption: 'SAM Singapore: Horizontal CNC spindle beside a machined cylindrical aerospace engine casing.',
        aspect: '3/4',
      },
      {
        src: '/images/sam/pg-fixture-setup.jpg',
        alt: 'Installing modular locating blocks and clamps on a CNC fixture table',
        caption: 'SAM Penang: Installing modular locating blocks and workholding clamps inside a CNC machining centre.',
        aspect: '4/3',
      },
      {
        src: '/images/sam/pg-height-gauge.jpg',
        alt: 'Operating a Mitutoyo height gauge on a granite surface plate',
        caption: 'SAM Penang: Dimensional inspection of a machined structural beam with a Mitutoyo height gauge.',
        aspect: '3/4',
      },
    ],
    deliverables: [
      '1-year Apprentice Machinist term (Avitron Pte. Ltd., Singapore)',
      '19-week Industrial Training report (SAM Aviatron Penang)',
      'Cross-border aerospace quality & safety foundation',
    ],
    scopeNote:
      'Specific customer part numbers, tolerances, proprietary process sheets, and quality inspection forms are excluded under confidentiality norms.',
  },
];

export function getFeaturedProject(): ProjectCaseStudy {
  return projects.find((p) => p.featured) ?? projects[0];
}

export function getAllBlueprints(): BlueprintDoc[] {
  return projects
    .map((p) => p.blueprint)
    .filter((doc): doc is BlueprintDoc => Boolean(doc));
}
