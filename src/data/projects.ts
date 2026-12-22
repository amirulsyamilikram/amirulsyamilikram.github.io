export type ProjectCategory = 'thermal-rd' | 'aerospace' | 'optimization';

export type DiagramType = 'thermal' | 'rd' | 'manufacturing' | 'optimization';

export interface SpecEntry {
  label: string;
  value: string;
  mono?: boolean;
}

export interface ProjectCaseStudy {
  slug: string;
  category: ProjectCategory;
  categoryLabel: string;
  featured?: boolean;
  title: string;
  shortTitle: string;
  period: string;
  organization: string;
  location: string;
  role: string;
  summary: string;
  spotlightNote: string;
  diagramType: DiagramType;
  diagramCaption: string;
  specs: SpecEntry[];
  objective: string[];
  methodology: string[];
  outcomes: string[];
  deliverables: string[];
  scopeNote: string;
}

export const projectCategories: { id: 'all' | ProjectCategory; label: string }[] = [
  { id: 'all', label: 'All work' },
  { id: 'thermal-rd', label: 'Thermal & R&D' },
  { id: 'aerospace', label: 'Aerospace' },
  { id: 'optimization', label: 'Optimization' },
];

export const projects: ProjectCaseStudy[] = [
  {
    slug: 'gpu-thermal-audit',
    category: 'thermal-rd',
    categoryLabel: 'Thermal & R&D',
    featured: true,
    title: 'Thermal Audit of Single-Fanned Graphics Processing Unit (GPU) under Continuous Load',
    shortTitle: 'Single-Fan GPU Thermal Audit',
    period: 'PSM II (Sem 1 2026/2027)',
    organization: 'UTeM FTKM',
    location: 'Melaka, Malaysia',
    role: 'Principal undergraduate researcher',
    summary:
      'Individual Final Year Project auditing the continuous-load thermal behaviour of a single-fanned blower-style graphics processing unit, supervised by Dr. Muhammad Zulfattah Bin Zakaria and documented to UTeM and JMET standards.',
    spotlightNote:
      'Strictly individual experimental study conducted on the ASUS TURBO-GTX1070-8G blower-cooled unit only.',
    diagramType: 'thermal',
    diagramCaption:
      'Schematic airflow and audit loop for the single-fanned ASUS TURBO-GTX1070-8G under sustained load. Qualitative system diagram only; measured test plots are held in the thesis report.',
    specs: [
      { label: 'Course code', value: 'BMKC 4944', mono: true },
      { label: 'Hardware unit', value: 'ASUS TURBO-GTX1070-8G', mono: true },
      { label: 'Supervisor', value: 'Dr. Muhammad Zulfattah Bin Zakaria' },
      { label: 'Cooling architecture', value: 'Single-fanned radial blower' },
    ],
    objective: [
      'Compact blower-style graphics cards exhaust heated air axially along a single enclosed shroud, making them sensitive to sustained thermal load and restricted cooling margins.',
      'This Final Year Project establishes a repeatable thermal audit procedure focused exclusively on the single-fanned ASUS TURBO-GTX1070-8G to evaluate heat buildup, thermal response, and steady-state behaviour under continuous operation.',
    ],
    methodology: [
      'Structured literature review verified directly against primary research papers using APA 7th attribution and a clean Mendeley reference workflow.',
      'Controlled continuous-load test planning tailored strictly to the individual single-fanned ASUS TURBO-GTX1070-8G hardware configuration.',
      'Standardized data logging, visual inspection, and tightly cropped figure presentation designed for clear engineering review.',
      'Discussion structured around the JMET reporting sequence: general observation, physical mechanism and hypothesis, then supporting literature evidence.',
    ],
    outcomes: [
      'Completed PSM I foundation report and progressed into PSM II continuous-load audit execution, formal progress review, and final seminar preparation.',
      'Authored formal academic documentation aligned with UTeM FTKM formatting rules, Times New Roman submission guidelines, and APA 7th referencing.',
      'Produced a concise journal article draft formatted for JMET submission alongside the full undergraduate thesis report.',
    ],
    deliverables: [
      'PSM I & PSM II engineering progress and final reports',
      'JMET-format technical journal manuscript',
      'Final seminar presentation and evidence figures',
      'Verified primary-source reference library (APA 7th)',
    ],
    scopeNote:
      'Final quantitative test datasets and thermal charts are intentionally withheld here until formal PSM II endorsement and eThesis upload are completed.',
  },
  {
    slug: 'pca-rd-internship',
    category: 'thermal-rd',
    categoryLabel: 'Thermal & R&D',
    title: 'R&D Industrial Internship: PCA Group Sdn. Bhd.',
    shortTitle: 'PCA Group R&D Internship',
    period: 'Jul to Sep 2025 (10 weeks)',
    organization: 'PCA Group Sdn. Bhd.',
    location: 'Malaysia',
    role: 'R&D Intern',
    summary:
      'Ten-week industrial research and development placement focused on structured technical work, organized documentation, and disciplined execution inside an active engineering team.',
    spotlightNote:
      'Applied university engineering fundamentals inside a live R&D reporting schedule across 10 weeks.',
    diagramType: 'rd',
    diagramCaption:
      'Representative R&D execution workflow covering scope definition, evaluation, documentation, and internal review.',
    specs: [
      { label: 'Duration', value: '10 weeks', mono: true },
      { label: 'Window', value: 'Jul to Sep 2025', mono: true },
      { label: 'Function', value: 'Research & Development' },
      { label: 'Organization', value: 'PCA Group Sdn. Bhd.' },
    ],
    objective: [
      'Translate academic mechanical engineering principles into daily industrial R&D execution over a focused 10-week placement.',
      'Support technical development activities while maintaining accurate, traceable documentation suitable for internal engineering review.',
    ],
    methodology: [
      'Followed assigned R&D task scopes with systematic tracking of inputs, observations, and technical follow-ups.',
      'Maintained clean engineering notes and summary updates so project supervisors could review progress without rework.',
      'Balanced independent task completion with direct feedback cycles inside a cross-functional team environment.',
    ],
    outcomes: [
      'Successfully completed the 10-week R&D internship placement as part of the UTeM mechanical engineering degree track.',
      'Strengthened practical readiness for documentation-heavy engineering, product development, and project-control roles.',
    ],
    deliverables: [
      'Industrial training documentation and technical logs',
      'Weekly progress summaries and supervisor review records',
      'Final internship reflection and university evaluation dossier',
    ],
    scopeNote:
      'Specific internal product designs and proprietary company metrics are omitted to respect employer confidentiality.',
  },
  {
    slug: 'sam-aerospace-manufacturing',
    category: 'aerospace',
    categoryLabel: 'Aerospace',
    title: 'Aerospace Precision Manufacturing Track: SAM Singapore & Penang',
    shortTitle: 'SAM Aerospace Manufacturing',
    period: '16 months combined',
    organization: 'Avitron Pte. Ltd. & SAM Aviatron',
    location: 'Singapore & Penang',
    role: 'Apprentice Machinist & Engineering Intern',
    summary:
      'Combined 1 year as Apprentice Machinist at Avitron Pte. Ltd. (SAM Singapore) and 4 months as Mechanical Engineering Intern at SAM Aviatron Penang, building precision engineering discipline across two industrial hubs.',
    spotlightNote:
      'Cross-border aerospace manufacturing perspective linking shop-floor reality to engineering documentation and reliability.',
    diagramType: 'manufacturing',
    diagramCaption:
      'Operational feedback path linking drawing specifications, precision machining execution, quality discipline, and engineering reporting.',
    specs: [
      { label: 'Singapore tenure', value: '1 year', mono: true },
      { label: 'Penang tenure', value: '4 months', mono: true },
      { label: 'Sector', value: 'Aerospace manufacturing' },
      { label: 'Entities', value: 'Avitron Pte. Ltd. & SAM Aviatron' },
    ],
    objective: [
      'Build firsthand understanding of how precision aerospace components move from engineering requirements to compliant physical output.',
      'Carry practical manufacturing awareness forward into graduate roles centered on reliability, quality assurance, project controls, and supply chain coordination.',
    ],
    methodology: [
      'Completed a 1-year apprenticeship at Avitron Pte. Ltd. (SAM Singapore), adapting to high-standard international workplace expectations and safety procedures.',
      'Completed a 4-month mechanical engineering internship at SAM Aviatron Penang, reinforcing links between technical theory and production execution.',
      'Practiced disciplined adherence to technical instructions, measurement standards, and structured floor-level reporting.',
    ],
    outcomes: [
      'Developed rare pre-graduation exposure to aerospace manufacturing environments in both Singapore and Malaysia.',
      'Established clear appreciation for documentation accuracy, tolerance accountability, and proactive communication between engineering offices and production floors.',
    ],
    deliverables: [
      'Completed 1-year apprenticeship term in Singapore',
      'Completed 4-month mechanical engineering internship in Penang',
      'Cross-border industrial reference foundation for MNC graduate roles',
    ],
    scopeNote:
      'Specific customer part numbers, production tolerances, and proprietary aerospace process sheets are excluded under confidentiality norms.',
  },
  {
    slug: 'design-optimization',
    category: 'optimization',
    categoryLabel: 'Optimization',
    title: 'Engineering Design Optimization: Graphical & Solver Workflows',
    shortTitle: 'Design Optimization Workflows',
    period: 'Coursework (UTeM)',
    organization: 'UTeM FTKM',
    location: 'Melaka, Malaysia',
    role: 'Undergraduate engineer',
    summary:
      'Applied coursework solving constrained engineering optimization problems using MATLAB graphical feasibility analysis and Microsoft Excel Solver with both LP Simplex and GRG Nonlinear engines.',
    spotlightNote:
      'Combines analytical problem formulation with transparent, auditable spreadsheet and script-based verification.',
    diagramType: 'optimization',
    diagramCaption:
      'Conceptual feasible region diagram illustrating active linear constraints, objective contours, and boundary optimum identification.',
    specs: [
      { label: 'Course code', value: 'BMKU4383', mono: true },
      { label: 'Primary tools', value: 'MATLAB & Excel Solver' },
      { label: 'Linear engine', value: 'LP Simplex', mono: true },
      { label: 'Nonlinear engine', value: 'GRG Nonlinear', mono: true },
    ],
    objective: [
      'Formulate engineering trade-offs mathematically with clear decision variables, objective functions, and practical design constraints.',
      'Cross-check analytical intuition with numerical solvers so results remain verifiable, auditable, and easy to communicate to stakeholders.',
    ],
    methodology: [
      'Mapped feasible design spaces graphically in MATLAB to identify bounding constraints and extreme-point candidates visually.',
      'Translated constrained linear formulations into structured Microsoft Excel workbooks solved via LP Simplex.',
      'Configured nonlinear engineering objective models inside Excel Solver using the GRG Nonlinear method to evaluate curved constraints and smooth optima.',
    ],
    outcomes: [
      'Demonstrated repeatable workflows bridging graphical verification (MATLAB) with accessible numerical decision tools (Excel Solver).',
      'Built practical modeling discipline directly transferable to project controls, resource allocation, procurement analysis, and engineering trade studies.',
    ],
    deliverables: [
      'MATLAB graphical optimization scripts and plots',
      'Structured Excel Solver workbooks (LP Simplex & GRG Nonlinear)',
      'Formulation and constraint verification reports',
    ],
    scopeNote:
      'Diagram above illustrates the general graphical optimization concept rather than a specific graded problem sheet.',
  },
];

export function getFeaturedProject(): ProjectCaseStudy {
  return projects.find((p) => p.featured) ?? projects[0];
}
