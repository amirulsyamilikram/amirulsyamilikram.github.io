import type { PhotoAsset } from './profile';

export type ProjectCategory = 'projects' | 'industrial';

export interface SpecEntry {
  label: string;
  value: string;
  mono?: boolean;
}

export interface ReportDoc {
  id: string;
  title: string;
  subtitle: string;
  pdfPath: string;
  badge: string;
  format: string;
  pages: string;
  summary: string;
}

export interface ChartBar {
  label: string;
  beforePercent?: number;
  beforeDisplay?: string;
  afterPercent: number;
  afterDisplay: string;
  note?: string;
}

export interface SimpleChartConfig {
  heading: string;
  subtitle: string;
  mode: 'comparison' | 'single';
  beforeLabel?: string;
  afterLabel?: string;
  bars: ChartBar[];
  footnote?: string;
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
  badge?: string;
  title: string;
  shortTitle: string;
  period: string;
  organization: string;
  location: string;
  role: string;
  summary: string;
  keyResult: string;
  heroPhoto: PhotoAsset;
  report?: ReportDoc;
  specs: SpecEntry[];
  objective: string[];
  methodology: string[];
  outcomes: string[];
  chart?: SimpleChartConfig;
  gallery: PhotoAsset[];
  table?: DataTableConfig;
  deliverables: string[];
  scopeNote: string;
}

export const projectCategories: { id: 'all' | ProjectCategory; label: string }[] = [
  { id: 'all', label: 'All projects' },
  { id: 'projects', label: 'Engineering Projects' },
  { id: 'industrial', label: 'Industrial Experience' },
];

export const projects: ProjectCaseStudy[] = [
  {
    slug: 'gpu-thermal-audit',
    category: 'projects',
    categoryLabel: 'Individual Final Year Project (FYP)',
    badge: 'Individual Final Year Project (FYP)',
    title: 'Cooling Study on a Single Fan Graphics Card',
    shortTitle: 'Single Fan GPU Cooling Study',
    period: '2026',
    organization: 'UTeM FTKM (BMKC 4944)',
    location: 'Melaka, Malaysia',
    role: 'Individual Final Year Project (FYP) researcher',
    summary:
      'Investigated the thermal performance of a single-fan ASUS GTX 1070 using infrared thermography and structured experiments to reduce temperature and power consumption while maintaining measured hashrate.',
    keyResult: '8.6 °C lower GPU core temperature and 21% less power, with no measured reduction in hashrate',
    heroPhoto: {
      src: '/images/gpu/testbench-setup.jpg',
      alt: 'Open frame graphics card test bench with fixed thermal camera stand and monitoring screen',
      caption: 'Test bench built for the single fan ASUS GTX 1070 with a fixed thermal camera stand and live data logging.',
      fit: 'contain',
    },
    report: {
      id: 'gpu-report',
      title: 'Single Fan GPU Thermal Audit Report',
      subtitle: 'Formal University Style Technical Report (BMKC 4944)',
      pdfPath: '/docs/gpu-thermal-audit-report.pdf',
      badge: 'Final Year Project',
      format: 'Technical Report',
      pages: '10 pages',
      summary: 'Full test setup, 13 run experimental dataset, statistical tables, screening charts, contour plots, repeat checks, and complete thermal camera gallery.',
    },
    specs: [
      { label: 'Course code', value: 'BMKC 4944', mono: true },
      { label: 'Hardware tested', value: 'ASUS GTX 1070 (8 GB)', mono: true },
      { label: 'Chip temp drop', value: '8.6 °C cooler', mono: true },
      { label: 'Power saved', value: '34.0 W less (21%)', mono: true },
    ],
    objective: [
      'A single fan graphics card pulls cooling air through one small channel, so it gets hot and uses extra electricity when running non stop. High voltage makes the chip run hotter than necessary.',
      'This individual final year project tested one ASUS TURBO GTX 1070 card using a thermal camera and structured experiments. The goal was to lower heat and power draw while maintaining hashrate in the tested workload.',
    ],
    methodology: [
      'Set up an open test stand with the thermal camera locked at a fixed distance and logged live chip temperature, power, and speed every second.',
      'First checked safe power limits and waited until the card heated up to a steady level before recording every test result.',
      'Tested 13 planned combinations of voltage (0.80 to 0.90 V) and speed (1506 to 1683 MHz) with the cooling fan running at full speed.',
      'Repeated the best setting three more times on separate runs to confirm the results were reliable.',
    ],
    outcomes: [
      'Lowering the operating voltage from 0.90 V to 0.80 V cooled the main chip by 8.6 °C (67.0 to 58.4 °C).',
      'Thermal camera images behind the main chip dropped by 12.7 °C (76.6 to 63.9 °C), and the hottest spot anywhere on the board dropped by 9.8 °C.',
      'Power use fell by 34.0 W (21% savings, from 161.8 W down to 127.8 W) while the measured hashrate remained 12.45 MH/s in the comparison runs.',
      'At the cooler 0.80 V setting, the warmest spot shifted from behind the main chip to the upper memory and power edge (66.8 to 68.8 °C), which is a useful clue for better cooling pad placement. Full statistical models and plots are included in the 10 page PDF report.',
    ],
    chart: {
      heading: 'Before vs After: Simple Results Comparison',
      subtitle: 'Average readings over two steady minutes at the highest tested setting compared with the best tuned setting.',
      mode: 'comparison',
      beforeLabel: 'High Power Setting (0.90 V)',
      afterLabel: 'Best Tuned Setting (0.80 V)',
      bars: [
        {
          label: 'GPU Core Temperature',
          beforePercent: 100,
          beforeDisplay: '67.0 °C',
          afterPercent: 87,
          afterDisplay: '58.4 °C',
          note: '8.6 °C cooler',
        },
        {
          label: 'Back of Main Chip (Thermal Camera)',
          beforePercent: 100,
          beforeDisplay: '76.6 °C',
          afterPercent: 83,
          afterDisplay: '63.9 °C',
          note: '12.7 °C cooler',
        },
        {
          label: 'Hottest Point on Board',
          beforePercent: 100,
          beforeDisplay: '76.6 °C',
          afterPercent: 87,
          afterDisplay: '66.8 °C',
          note: '9.8 °C cooler',
        },
        {
          label: 'Total Power Used',
          beforePercent: 100,
          beforeDisplay: '161.8 W',
          afterPercent: 79,
          afterDisplay: '127.8 W',
          note: '21% less power',
        },
        {
          label: 'Measured Hashrate',
          beforePercent: 100,
          beforeDisplay: '12.45 MH/s',
          afterPercent: 100,
          afterDisplay: '12.45 MH/s',
          note: 'Hashrate maintained',
        },
      ],
      footnote: 'Confirmed across three repeat runs (0.58% speed difference and 2.92% temperature difference before room temperature adjustment).',
    },
    gallery: [
      {
        src: '/images/gpu/teardown-pcb.jpg',
        alt: 'Opened graphics card showing the main circuit board and single blower fan',
        caption: 'Opened graphics card showing the main circuit board and single blower fan before testing.',
        fit: 'contain',
      },
      {
        src: '/images/gpu/ir-run4-peak.jpg',
        alt: 'Thermal camera view before tuning showing a 76.6 °C hot spot behind the main chip',
        caption: 'Before tuning: thermal camera shows a 76.6 °C hot spot behind the main chip at high power.',
        fit: 'contain',
      },
      {
        src: '/images/gpu/ir-run5-optimal.jpg',
        alt: 'Thermal camera view after tuning showing 63.9 °C behind the main chip',
        caption: 'After tuning: the measured temperature behind the GPU drops 12.7 °C to 63.9 °C while maintaining hashrate.',
        fit: 'contain',
      },
    ],
    table: {
      heading: 'Quick Summary Table',
      caption: 'All 13 test combinations, statistical regression data, and full thermal photos appear inside the 10 page PDF report.',
      columns: ['What Was Measured', 'High Power Setting', 'Best Tuned Setting', 'Improvement'],
      rows: [
        ['GPU Core Temperature', '67.02 °C', '58.43 °C', '8.6 °C cooler'],
        ['Back of Main Chip (Thermal Camera)', '76.6 °C', '63.9 °C', '12.7 °C cooler'],
        ['Hottest Point on Board', '76.6 °C (behind chip)', '66.8 °C (top edge)', '9.8 °C cooler'],
        ['Total Power Used', '161.8 W', '127.8 W', '34.0 W less (21% savings)'],
        ['Measured Hashrate', '12.45 MH/s', '12.45 MH/s', 'Hashrate maintained'],
      ],
    },
    deliverables: [
      '10 page formal technical report PDF',
      'Simple test bench and thermal camera photos',
      'Complete 13 run experimental data archive',
      'Repeat confirmation checks',
    ],
    scopeNote:
      'Individual study conducted strictly on one single fan ASUS TURBO GTX 1070 graphics card. No other graphics cards are compared.',
  },
  {
    slug: 'learngen-wind-turbine',
    category: 'projects',
    categoryLabel: 'Integrated Design Project',
    badge: 'Technical Report PDF',
    title: 'LearnGen Classroom Wind Turbine Prototype',
    shortTitle: 'LearnGen Wind Turbine',
    period: '2025 to 2026',
    organization: 'UTeM FTKM (Group S5S6G2B)',
    location: 'Melaka, Malaysia',
    role: 'Lead prototype development: mechanical design, fabrication, electronics and testing',
    summary:
      'A low-cost modular wind turbine developed by a four-member team for hands-on education, allowing students to explore rotor blades, yaw mechanisms, power generation and live sensor data.',
    keyResult: 'Working classroom turbine with live sensor screen and RM 82.22 core parts cost',
    heroPhoto: {
      src: '/images/learngen/prototype-lab.jpg',
      alt: 'Assembled LearnGen wind turbine prototype standing inside the UTeM laboratory',
      caption: 'Completed LearnGen wind turbine prototype standing inside the UTeM laboratory.',
      fit: 'contain',
    },
    report: {
      id: 'learngen-report',
      title: 'LearnGen Wind Turbine Technical Report',
      subtitle: 'Formal Project Report with Drawings, Parts List, and Test Results',
      pdfPath: '/docs/learngen-wind-turbine-report.pdf',
      badge: 'Team Prototype',
      format: 'Technical Report',
      pages: '11 pages',
      summary: 'Design options compared, safety risk review, airflow and stress analysis, full SolidWorks drawings, version upgrades, complete parts list, and honest blower test findings.',
    },
    specs: [
      { label: 'Course code', value: 'BMKK 4913', mono: true },
      { label: 'Blade shape', value: 'NACA 4412 (3 blade)', mono: true },
      { label: 'Core parts cost', value: 'RM 82.22', mono: true },
      { label: 'Team size', value: '4 students' },
    ],
    objective: [
      'Small commercial wind turbines are expensive and sealed shut, so students cannot open them to see how they work. Our four student team built LearnGen under a RM 700 target so teachers can take apart the blades, gears, and electronics safely in class.',
      'We refined the build through three versions, improving how smoothly it spins, how easy it is to assemble, and how live readings show on a small screen.',
    ],
    methodology: [
      'Led the hands-on technical development, designing the complete mechanical assembly and producing SolidWorks models and engineering drawings across the prototype iterations.',
      'Fabricated, 3D printed and assembled prototype components, including modular PETG blade sections and outer housings.',
      'Tracked core purchases including filament, bearings, mast pipe, and electronics across 14 receipts (RM 82.22 core electromechanical parts list).',
      'Integrated the Arduino controller, wind direction and speed sensors, yaw motor, generator and live display, including electronic wiring and soldering.',
      'Developed and tested Arduino firmware with AI assistance to integrate sensors, control and display functions.',
      'Conducted prototype testing, troubleshooting and iterative improvements, coordinating with teammates who supported assembly and project completion.',
    ],
    outcomes: [
      'Finished a working classroom prototype with a live screen showing wind direction, wind speed, spin speed, and battery voltage.',
      'In laboratory blower tests, fiberglass blades produced 3.05 W while 3D printed PETG blades produced 2.02 W, showing why composite blades catch more power while printed blades are cheaper to swap.',
      'Recorded an honest safety finding: the hollow bolt hole at the fiberglass blade root showed a low strength margin (safety factor 0.44) at strong 14.14 m/s blower speed, so future versions should reinforce that root joint. Full drawings and engineering calculations sit in the 11 page PDF report.',
    ],
    chart: {
      heading: 'Simple Blower Test Results',
      subtitle: 'Measured mechanical output across the three setups tested with a lab blower and load cell.',
      mode: 'single',
      bars: [
        {
          label: 'Fiberglass Blades (108 RPM)',
          afterPercent: 100,
          afterDisplay: '3.05 W',
          note: '51% more output than printed blades',
        },
        {
          label: '3D Printed PETG Blades (75 RPM)',
          afterPercent: 66,
          afterDisplay: '2.02 W',
          note: 'Easy to print and swap in class',
        },
        {
          label: '3 Cup Wind Sensor (282 RPM)',
          afterPercent: 46,
          afterDisplay: '1.41 W',
          note: 'Measures live wind speed',
        },
      ],
      footnote: 'Measured with a laboratory blower rather than a calibrated wind tunnel.',
    },
    gallery: [
      {
        src: '/images/learngen/oled-telemetry.jpg',
        alt: 'Live small screen reading wind direction, wind speed, spin speed, and battery voltage',
        caption: 'Live small screen showing wind direction, wind speed, spin speed, and battery voltage.',
        fit: 'contain',
      },
      {
        src: '/images/learngen/nacelle-interior.jpg',
        alt: 'Inside the opened turbine housing showing steering gears, servo motor, and tidy wiring',
        caption: 'Inside the opened housing showing the steering gears, servo motor, and tidy wiring.',
        fit: 'contain',
      },
      {
        src: '/images/learngen/modular-blade-parts.jpg',
        alt: 'Three piece 3D printed blade set ready to snap together',
        caption: 'Three piece 3D printed blade set designed to snap together for classroom demos.',
        fit: 'contain',
      },
      {
        src: '/images/learngen/dwg-general-assembly.jpg',
        alt: 'Clean overall turbine assembly drawing made in SolidWorks',
        caption: 'Clean overall assembly drawing created in SolidWorks before workshop fabrication.',
        fit: 'contain',
      },
    ],
    table: {
      heading: 'Bench and Blower Test Summary',
      caption: 'Early 20 to 25 W targets in the planning document were design goals, not measured results.',
      columns: ['Part Tested', 'Spin Speed (RPM)', 'Measured Output', 'What It Shows'],
      rows: [
        ['Hand turned bench test', 'About 200', '1.0 to 2.0 W (approx 5 V)', 'Confirms wiring and generator produce power'],
        ['3D printed PETG blades', '75.0', '2.02 W mechanical', 'Repeatable classroom build, easy to replace'],
        ['Fiberglass blades', '108.2', '3.05 W mechanical', '51% more output from smoother, stiffer blades'],
        ['3 cup wind sensor', '281.7', '1.41 W mechanical', 'Tracks live incoming wind speed'],
      ],
    },
    deliverables: [
      '11 page formal technical report PDF',
      'Working classroom turbine with live screen',
      'SolidWorks 3D assemblies and workshop drawings',
      'Tracked parts list and purchase receipts',
    ],
    scopeNote:
      'Team project by four students (Group S5S6G2B). Output figures come from manual bench spins and an industrial blower rather than a calibrated wind tunnel.',
  },
  {
    slug: 'laptop-cooling-pad-cad',
    category: 'projects',
    categoryLabel: 'SolidWorks CAD Project',
    badge: 'CAD Report PDF',
    title: 'Four Fan Laptop Cooling Pad 3D Model and Drawings',
    shortTitle: 'Laptop Cooling Pad CAD',
    period: 'Oct 2023 to Jan 2024',
    organization: 'UTeM (BMKU 2323, Group 2)',
    location: 'Melaka, Malaysia',
    role: 'Co lead for 3D modelling and drawings',
    summary:
      'Measured a real four fan laptop cooling pad by hand and rebuilt every part in SolidWorks with full assembly drawings, exploded views, and a 15 item parts list.',
    keyResult: 'Complete 3D SolidWorks model, 23 part drawings, and 15 item parts list',
    heroPhoto: {
      src: '/images/cooling-pad/cad-assembly.jpg',
      alt: '3D SolidWorks model of the four fan laptop cooling pad showing two large and two small fans',
      caption: '3D SolidWorks model showing the two large 120 mm fans, two smaller 70 mm fans, and metal mesh cover.',
      fit: 'contain',
    },
    report: {
      id: 'cooling-pad-report',
      title: 'Laptop Cooling Pad SolidWorks CAD Report',
      subtitle: 'Modelling Steps, Engineering Drawings, and 15 Item Parts List',
      pdfPath: '/docs/laptop-cooling-pad-report.pdf',
      badge: 'CAD Only Project',
      format: 'Technical Report',
      pages: '7 pages',
      summary: 'Explains how each part was measured and modelled in SolidWorks, key clearance checks, high resolution assembly drawings, and the complete 15 item weight and material list.',
    },
    specs: [
      { label: 'Course code', value: 'BMKU 2323', mono: true },
      { label: 'Fan layout', value: '2 large + 2 small', mono: true },
      { label: 'Parts list', value: '15 main items', mono: true },
      { label: 'Drawings made', value: '23 part sheets' },
    ],
    objective: [
      'Take a real four fan laptop cooling pad, measure every piece accurately with calipers, and rebuild it completely in SolidWorks so every part fits together properly on screen and on paper.',
    ],
    methodology: [
      'Co led part measuring, 3D modelling, and drawing layouts alongside teammate Muhammad Afiq inside a four student group.',
      'Built curved fan blades, copper motor coils, perforated metal mesh, and the honeycomb plastic base using SolidWorks modelling features.',
      'Checked that the folding stand and front laptop stopper swing and rest without bumping other parts before exporting the 23 part sheets along with the assembly and exploded drawing set.',
    ],
    outcomes: [
      'Completed the full 3D assembly, four exploded subassembly views, 23 part drawings, and an 82 page group report.',
      'Compiled a 15 item master parts list with material types and estimated part weights calculated inside SolidWorks.',
    ],
    chart: {
      heading: 'Component Weight Breakdown (from SolidWorks)',
      subtitle: 'Estimated mass of the main assemblies calculated inside SolidWorks from assigned materials.',
      mode: 'single',
      bars: [
        {
          label: 'Main Plastic Base (1 part)',
          afterPercent: 100,
          afterDisplay: '1,813 g',
          note: 'Main honeycomb support frame',
        },
        {
          label: 'Top Metal Mesh Cover (1 part)',
          afterPercent: 34,
          afterDisplay: '625 g',
          note: 'Protects fans while letting air pass',
        },
        {
          label: 'Four Cooling Fans (2 large, 2 small)',
          afterPercent: 12,
          afterDisplay: '224 g',
          note: 'Two 120 mm and two 70 mm fans',
        },
        {
          label: 'Folding Metal Stand (1 part)',
          afterPercent: 4,
          afterDisplay: '79 g',
          note: 'Raises laptop to comfortable typing angle',
        },
        {
          label: 'Display, USB Ports, and Grip Pad',
          afterPercent: 3,
          afterDisplay: '57 g',
          note: 'Fan control screen and laptop grip',
        },
      ],
    },
    gallery: [
      {
        src: '/images/cooling-pad/exploded-bom.jpg',
        alt: 'Exploded 3D drawing showing how every part stacks together with numbered labels',
        caption: 'Exploded assembly drawing with numbered balloons showing every part and its place in the 15 item list.',
        fit: 'contain',
      },
      {
        src: '/images/cooling-pad/master-assembly-dwg.jpg',
        alt: 'Multi view assembly drawing showing top, side, bottom, and angled views',
        caption: 'Overall assembly drawing showing top, side, bottom, and angled views for manufacturing review.',
        fit: 'contain',
      },
      {
        src: '/images/cooling-pad/part-cage-dwg.jpg',
        alt: 'Drawing of the perforated stainless steel top mesh cover',
        caption: 'Top perforated metal mesh cover drawing prepared in SolidWorks.',
        fit: 'contain',
      },
      {
        src: '/images/cooling-pad/subasm-fan12x12-exploded.jpg',
        alt: 'Exploded drawing of one large 120 mm cooling fan assembly',
        caption: 'Exploded view showing the blades, motor parts, and frame of one 120 mm cooling fan.',
        fit: 'contain',
      },
    ],
    table: {
      heading: 'Main Parts List Summary',
      caption: 'Simplified view of the largest items. The complete 15 item parts list sits inside the 7 page PDF report.',
      columns: ['Main Part', 'Material', 'Qty', 'Weight (g)'],
      rows: [
        ['Main Plastic Base', 'High density plastic', '1', '1,813.24'],
        ['Top Metal Mesh Cover', 'Stainless steel', '1', '624.55'],
        ['Large Cooling Fans (120 mm)', 'Plastic, copper, iron', '2', '63.63 each'],
        ['Small Cooling Fans (70 mm)', 'Plastic, copper, iron', '2', '48.24 each'],
        ['Folding Support Stand', 'Stainless steel', '1', '78.82'],
        ['Control Screen Module', 'Copper, acrylic, bronze', '1', '32.42'],
        ['USB Port Board', 'Copper, bronze', '1', '18.58'],
        ['Laptop Grip Pad', 'PEEK plastic', '1', '5.73'],
      ],
    },
    deliverables: [
      '7 page SolidWorks CAD report PDF',
      'Exploded and overall assembly drawings',
      'Complete 15 item parts and weight list',
    ],
    scopeNote:
      'Digital 3D modelling and technical drawing project only. No physical cooling pad was built and no airflow or temperature tests were performed.',
  },
  {
    slug: 'sls-powder-bed-fusion',
    category: 'projects',
    categoryLabel: 'Self Directed Research',
    badge: 'Ongoing Research Study',
    title: 'Learning Study: How Compact SLS 3D Printers Work',
    shortTitle: 'SLS Printer Research Study',
    period: '2026 (Ongoing)',
    organization: 'Personal Self Study',
    location: 'Penang, Malaysia',
    role: 'Independent learner and researcher',
    summary:
      'Ongoing personal study exploring how compact laser powder 3D printers control heat, protect operators from laser light and fine dust, and estimate rough parts cost before any CAD design starts.',
    keyResult: 'Ongoing personal study covering heat control, laser safety, and rough parts cost',
    heroPhoto: {
      src: '/images/sls/orthographic-blueprint.svg',
      alt: 'Early concept diagram showing three stacked temperature zones for studying an SLS printer',
      caption: 'Early study sketch mapping how electronics stay cool while the middle powder chamber reaches 220 °C.',
      fit: 'contain',
    },
    report: {
      id: 'sls-study',
      title: 'Polymer SLS Self Directed Research Notes',
      subtitle: 'Ongoing Learning Notes, Safety Checklist, and Budget Bands',
      pdfPath: '/docs/sls-printer-research-study.pdf',
      badge: 'Concept Research Only',
      format: 'Research Notes',
      pages: '4 pages',
      summary: 'Covers my learning goals, early three zone heat separation notes, required laser and dust safety layers, and rough late 2026 supplier budget estimates.',
    },
    specs: [
      { label: 'Project stage', value: 'Early learning study' },
      { label: 'Target part size', value: '100 x 100 x 100 mm', mono: true },
      { label: 'Heated chamber', value: '220 °C target', mono: true },
      { label: 'Build status', value: 'Not designed or built' },
    ],
    objective: [
      'Industrial laser powder 3D printers make strong nylon parts without support structures, yet students rarely get to see how they work inside. I started this personal study to understand the engineering challenges before ever trying to design or build one.',
      'My goal right now is learning clearly: how to keep heat away from motors and electronics, how to spread fine powder evenly, and what safety gear is mandatory from day one.',
    ],
    methodology: [
      'Mapped a simple three zone layout keeping the laser and electronics in cool top and bottom bays while isolating a 220 °C heated powder bed in the middle behind heat resistant glass.',
      'Studied practical mechanical parts that could be maintained with basic hand tools, such as bolted steel powder boxes, PTFE wiper seals, ball screws, and linear rails.',
      'Listed mandatory safety protections first: fully closed box with door cutoff switches, proper laser safety goggles, thermal cutoff switches, electrical safety breaker, and fine dust filtration.',
      'Checked rough late 2026 prices from regional and international online stores to understand whether a student scale build would ever be realistic.',
    ],
    outcomes: [
      'Put together a clear four page learning notebook turning scattered research into simple requirements and safety checkpoints.',
      'Set clear next steps before spending money on parts: learn the full SolidWorks layout, double check heat isolation, and test every safety switch conceptually first.',
    ],
    chart: {
      heading: 'Rough Student Budget Study (Late 2026 Estimates)',
      subtitle: 'Preliminary cost ranges researched across suppliers to check feasibility before designing.',
      mode: 'single',
      bars: [
        {
          label: 'Core Printer Parts (Regional Sourcing)',
          afterPercent: 38,
          afterDisplay: 'RM 1,726 to 2,874',
          note: 'Frame, motors, heaters, laser, controller',
        },
        {
          label: 'Full Safe Setup (Regional Sourcing)',
          afterPercent: 62,
          afterDisplay: 'RM 2,809 to 4,717',
          note: 'Adds safety box, goggles, nylon powder, filter',
        },
        {
          label: 'Core Printer Parts (International Sourcing)',
          afterPercent: 68,
          afterDisplay: 'RM 3,067 to 5,192',
          note: 'Same core hardware from global stores',
        },
        {
          label: 'Full Safe Setup (International Sourcing)',
          afterPercent: 100,
          afterDisplay: 'RM 4,509 to 7,605',
          note: 'Full safe setup including shipping',
        },
      ],
      footnote: 'Preliminary market estimates for personal learning only, not supplier quotes.',
    },
    gallery: [],
    table: {
      heading: 'Current Learning Progress',
      caption: 'This project is strictly early stage research. No final CAD assembly or physical machine exists yet.',
      columns: ['Study Stage', 'What It Covers', 'Current Status'],
      rows: [
        ['Heat separation', 'Keeping electronics cool away from the 220 °C heated powder bed', 'Early notes completed'],
        ['Laser and dust safety', 'Closed box, door switches, goggles, heat cutoffs, dust filter', 'Checklist documented'],
        ['Detailed 3D CAD', 'Full SolidWorks model with exact bolt holes and tolerances', 'Not started yet'],
        ['Physical build', 'Buying parts, building hardware, and safe testing', 'Not started yet'],
      ],
    },
    deliverables: [
      '4 page personal research notes PDF',
      'Early three zone layout diagram',
      'Laser, heat, and dust safety checklist',
      'Staged learning plan',
    ],
    scopeNote:
      'Ongoing personal learning and research project only. This is not a finished design, not an open source hardware release, and no machine has been built or tested.',
  },
  {
    slug: 'pca-rd-internship',
    category: 'industrial',
    categoryLabel: 'Industrial Experience',
    title: 'R&D Internship at PCA Group Sdn. Bhd.',
    shortTitle: 'PCA Group R&D Internship',
    period: '21 Jul to 26 Sep 2025',
    organization: 'PCA Group Sdn. Bhd.',
    location: 'Nilai, Negeri Sembilan',
    role: 'Research and Development Intern',
    summary:
      'Spent ten weeks helping the R&D team update 2D and 3D signage drawings, support workshop fabrication, and assist LED electrical safety checks for retail and petrol brands.',
    keyResult: '10 weeks updating 2D and 3D signage drawings and supporting LED safety tests',
    heroPhoto: {
      src: '/images/pca/solidworks-totem.jpg',
      alt: 'Exploded 3D SolidWorks drawing of a tall commercial signage frame and outer metal panels',
      caption: 'Example 3D SolidWorks exploded drawing showing a commercial signage frame and sheet metal panels.',
      fit: 'contain',
    },
    specs: [
      { label: 'Dates', value: '21 Jul to 26 Sep 2025', mono: true },
      { label: 'Duration', value: '10 weeks', mono: true },
      { label: 'Main software', value: 'SolidWorks, AutoCAD' },
      { label: 'Safety check', value: 'HiPot LED testing' },
    ],
    objective: [
      'See how engineering drawings move from computer screens into real steel frames, bent sheet metal panels, and safety tested illuminated signs for major retail and petrol stations.',
    ],
    methodology: [
      'Updated 2D manufacturing drawings and 3D models using SolidWorks, DraftSight, and AutoCAD.',
      'Detailed pylons, steel support frames, mounting brackets, and outer sheet metal covers.',
      'Tracked drawing revisions and checked directly with workshop staff during fabrication and assembly.',
      'Assisted final visual quality checks and HiPot electrical safety testing on completed LED signs.',
    ],
    outcomes: [
      'Kept drawing updates accurate and clearly tracked throughout an active 10 week production schedule.',
      'Learned how design choices on screen affect real welding, sheet metal bending, assembly time, and electrical safety.',
    ],
    gallery: [],
    table: {
      heading: 'Summary of Internship Responsibilities',
      columns: ['Work Area', 'What I Did', 'Tools Used'],
      rows: [
        ['2D and 3D Drawings', 'Updated signage frames, brackets, pylons, and sheet metal panels', 'SolidWorks, DraftSight, AutoCAD'],
        ['Workshop Coordination', 'Shared revised drawings and followed progress with assembly teams', 'Revision logs and shop drawings'],
        ['Quality and Safety Checks', 'Supported visual inspections and electrical safety testing on LED signs', 'HiPot tester and check sheets'],
      ],
    },
    deliverables: [
      'Updated 2D and 3D signage drawings',
      'Weekly training logbooks and report',
      'Inspection and HiPot safety support',
    ],
    scopeNote:
      'Confidential employer drawings, dimensions, customer trademarks, and factory floor images showing third party brands are excluded.',
  },
  {
    slug: 'sam-aerospace-manufacturing',
    category: 'industrial',
    categoryLabel: 'Industrial Experience',
    title: 'Aerospace CNC Manufacturing: SAM Singapore and Penang',
    shortTitle: 'SAM Aerospace Manufacturing',
    period: 'Mar 2022 to Sep 2023',
    organization: 'Avitron Pte. Ltd. and SAM Aviatron (M)',
    location: 'Singapore and Penang',
    role: 'Apprentice Machinist and Industrial Trainee',
    summary:
      'Sixteen months working inside aerospace CNC factories in Penang and Singapore, setting up heavy fixtures, aligning aircraft parts with dial gauges, and checking final dimensions.',
    keyResult: '16 months of aerospace CNC setup, dial alignment, and part inspection in SG and Penang',
    heroPhoto: {
      src: '/images/sam/pg-dial-indicator.jpg',
      alt: 'Checking alignment of an aluminium aircraft structural beam using dial gauges on a CNC fixture',
      caption: 'Checking alignment of an aircraft aluminium structural beam using dial gauges on a CNC fixture.',
      fit: 'contain',
    },
    specs: [
      { label: 'Singapore', value: 'Sep 2022 to Sep 2023', mono: true },
      { label: 'Penang', value: '7 Mar to 22 Jul 2022', mono: true },
      { label: 'Industry', value: 'Aerospace CNC' },
      { label: 'Equipment', value: '3 and 5 axis CNC' },
    ],
    objective: [
      'Build real shop floor experience turning raw metal and strict aerospace drawings into precisely machined, inspected aircraft engine and structural parts.',
    ],
    methodology: [
      'In Penang (19 weeks): Installed heavy fixtures for aircraft nacelle beams using overhead bridge cranes, torque wrenches, shims, and dial gauges. Loaded pallets with Fastems automation, cleared debris before cuts, assisted Auto Datum probing, and recorded 24 point flatness checks and gauge inspections.',
      'In Singapore (1 year): Operated aerospace CNC machines, read technical blueprints and tolerances, handled tool setups and basic troubleshooting, measured finished parts, and carried out deburring, cleaning, and final visual checks.',
    ],
    outcomes: [
      'Gained 16 months of hands on aerospace manufacturing experience across two countries before completing my degree.',
      'Developed strict habits in careful measurement, tool safety, housekeeping (5S), debris prevention (FOD), and complete paperwork traceability.',
    ],
    gallery: [
      {
        src: '/images/sam/sg-cnc-casing.jpg',
        alt: 'CNC machine beside a cylindrical aerospace engine casing in Singapore',
        caption: 'Machining setup beside a cylindrical aerospace engine casing at Avitron Singapore.',
        fit: 'contain',
      },
      {
        src: '/images/sam/pg-fixture-setup.jpg',
        alt: 'Setting up modular locating blocks and clamps on a CNC fixture table',
        caption: 'Setting up locating blocks and clamps inside a Penang CNC machining centre.',
        fit: 'contain',
      },
      {
        src: '/images/sam/pg-height-gauge.jpg',
        alt: 'Checking part height with a Mitutoyo height gauge on a granite table',
        caption: 'Checking part dimensions with a Mitutoyo height gauge on a granite inspection table.',
        fit: 'contain',
      },
    ],
    table: {
      heading: 'Summary of Both Aerospace Placements',
      columns: ['Placement', 'Period', 'Main Responsibilities', 'Equipment and Gauges'],
      rows: [
        [
          'SAM Aviatron (Penang)',
          '7 Mar to 22 Jul 2022',
          'Fixture setup, crane lifting, pallet loading, probing support, flatness and final part inspection',
          '5 axis CNC, Fastems pallets, overhead crane, dial indicators, bore, height, Go and No Go gauges',
        ],
        [
          'Avitron Pte. Ltd. (Singapore)',
          'Sep 2022 to Sep 2023',
          'Operating CNC machines, blueprint reading, tool prep, deburring, cleaning, and visual quality checks',
          'Aerospace CNC machines, calipers, micrometers, inspection tools, workshop safety equipment',
        ],
      ],
    },
    deliverables: [
      '1 year Apprentice Machinist experience (Singapore)',
      '19 week Industrial Training report (Penang)',
      'Verified setup, probing, and quality inspection skills',
    ],
    scopeNote:
      'Specific customer part numbers, drawing references, tolerances, and inspection sheets are omitted for employer confidentiality.',
  },
];

export function getAllReports(): ReportDoc[] {
  return projects
    .map((p) => p.report)
    .filter((doc): doc is ReportDoc => Boolean(doc));
}
