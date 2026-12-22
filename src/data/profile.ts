export interface TargetArea {
  title: string;
  description: string;
  sectors: string;
}

export interface TimelineEntry {
  period: string;
  role: string;
  organization: string;
  location: string;
  type: 'Industry' | 'Education';
  highlights: string[];
}

export interface CapabilityGroup {
  domain: string;
  items: string[];
}

export interface CredentialItem {
  label: string;
  value: string;
  detail: string;
}

export interface Profile {
  brandName: string;
  fullName: string;
  shortName: string;
  headline: string;
  positioning: string;
  heroSummary: string;
  locationBase: string;
  availability: string;
  githubUrl: string;
  repoUrl: string;
  // Optional fields: leave empty string until ready to publish publicly.
  // When filled in, corresponding UI buttons appear automatically with zero broken links.
  email: string;
  linkedinUrl: string;
  // Example after placing your PDF in public/cv/: '/cv/Amirul-Syamil-Ikram-CV.pdf'
  cvPdfPath: string;
  targetIntro: string;
  targetAreas: TargetArea[];
  timeline: TimelineEntry[];
  capabilities: CapabilityGroup[];
  credentials: CredentialItem[];
}

export const profile: Profile = {
  brandName: 'amirulsyamilikram',
  fullName: 'Amirul Syamil Ikram Bin Adnan',
  shortName: 'Amirul Syamil Ikram',
  headline: 'Mechanical engineering shaped by aerospace production floors, R&D testing, and clear technical writing.',
  positioning: 'B.Eng (Hons) Mechanical Engineering, UTeM (expected Feb 2027)',
  heroSummary:
    'I am a final-year mechanical engineering student based in Malaysia with 16 months in precision aerospace manufacturing across Singapore and Penang, a 10-week R&D internship at PCA Group, and an individual thermal audit on a single-fanned GPU.',
  locationBase: 'Malaysia & Singapore',
  availability: 'Graduate roles from February 2027',
  githubUrl: 'https://github.com/amirulsyamilikram',
  repoUrl: 'https://github.com/amirulsyamilikram/amirulsyamilikram.github.io',
  email: '',
  linkedinUrl: 'https://www.linkedin.com/in/amirulsyamilikram/',
  cvPdfPath: '',
  targetIntro:
    'Targeting multinational graduate programmes and junior engineering roles in Malaysia and Singapore where technical clarity, disciplined documentation, and operational execution matter.',
  targetAreas: [
    {
      title: 'Engineering Documentation & Controls',
      description:
        'Preparing structured technical reports, test records, citation-verified engineering briefs, and project tracking documents that stand up to formal review.',
      sectors: 'EPC, Oil & Gas, Energy',
    },
    {
      title: 'Reliability & Asset Integrity',
      description:
        'Applying experimental thermal profiling, structured root-cause reasoning, and precision machining familiarity to keep equipment operating reliably.',
      sectors: 'Aerospace, Rotating Equipment, Utilities',
    },
    {
      title: 'Project Management & Supply Chain',
      description:
        'Supporting cross-functional execution, procurement specifications, and disciplined schedule tracking shaped by industrial shop-floor and ROTU training.',
      sectors: 'MNC Graduate Schemes, Operations, Manufacturing',
    },
  ],
  timeline: [
    {
      period: 'Expected Feb 2027',
      role: 'B.Eng (Hons) Mechanical Engineering',
      organization: 'Universiti Teknikal Malaysia Melaka (UTeM)',
      location: 'Melaka, Malaysia',
      type: 'Education',
      highlights: [
        'Current CGPA 3.31 within the Faculty of Mechanical Technology and Engineering (FTKM).',
        'Final Year Project (BMKC 4944): Thermal Audit of Single-Fanned Graphics Processing Unit (GPU) under Continuous Load.',
        'Completed Design Optimization coursework (BMKU4383) using MATLAB and Microsoft Excel Solver.',
      ],
    },
    {
      period: 'Jul to Sep 2025',
      role: 'R&D Intern (10 weeks)',
      organization: 'PCA Group Sdn. Bhd.',
      location: 'Malaysia',
      type: 'Industry',
      highlights: [
        'Completed a 10-week industrial R&D placement supporting technical development tasks and structured engineering documentation.',
        'Maintained disciplined reporting records across assigned evaluations and project reviews.',
      ],
    },
    {
      period: '1 year',
      role: 'Apprentice Machinist',
      organization: 'Avitron Pte. Ltd. (SAM Singapore)',
      location: 'Singapore',
      type: 'Industry',
      highlights: [
        'Gained a full year of precision aerospace machining exposure within an international production environment.',
        'Built practical familiarity with engineering drawings, process discipline, and quality expectations on high-specification components.',
      ],
    },
    {
      period: '4 months',
      role: 'Mechanical Engineering Intern',
      organization: 'SAM Aviatron Penang',
      location: 'Penang, Malaysia',
      type: 'Industry',
      highlights: [
        'Supported aerospace manufacturing operations over a 4-month mechanical engineering internship.',
        'Bridged foundational classroom mechanics with real production workflows and workplace documentation.',
      ],
    },
    {
      period: 'Completed',
      role: 'Diploma in Mechanical Engineering',
      organization: 'Politeknik Seberang Perai',
      location: 'Penang, Malaysia',
      type: 'Education',
      highlights: [
        'Graduated with CGPA 3.59 and MUET Band 4 English proficiency.',
        'Built core foundations in mechanical systems, workshop practice, and technical drawing.',
      ],
    },
  ],
  capabilities: [
    {
      domain: 'Analysis & Optimization',
      items: [
        'Continuous-load thermal auditing',
        'Graphical optimization in MATLAB',
        'Linear programming (LP Simplex)',
        'Nonlinear optimization (GRG Nonlinear)',
        'Structured engineering calculations',
      ],
    },
    {
      domain: 'Documentation & Project Controls',
      items: [
        'Technical report authoring (APA 7th)',
        'Journal manuscript preparation (JMET format)',
        'Primary-source literature verification',
        'Structured specification tables',
        'Methodical record keeping and revision control',
      ],
    },
    {
      domain: 'Aerospace & Industrial Exposure',
      items: [
        'Precision machining workflow familiarity',
        'Shop-floor quality and process discipline',
        'R&D placement execution and reporting',
        'Cross-border MY and SG work experience',
        'Safety and procedure compliance',
      ],
    },
    {
      domain: 'Software & Tooling',
      items: [
        'MATLAB',
        'Microsoft Excel & Solver',
        'Python (openpyxl, pandas)',
        'Technical word processing & reporting',
        'Reference management (Mendeley)',
      ],
    },
  ],
  credentials: [
    {
      label: 'Degree Standing',
      value: 'CGPA 3.31',
      detail: 'B.Eng (Hons) Mechanical Engineering, UTeM (expected Feb 2027)',
    },
    {
      label: 'Diploma Standing',
      value: 'CGPA 3.59',
      detail: 'Diploma in Mechanical Engineering, Politeknik Seberang Perai',
    },
    {
      label: 'English Proficiency',
      value: 'MUET Band 4',
      detail: 'Technical writing and international workplace communication',
    },
    {
      label: 'Leadership & Discipline',
      value: 'ROTU Cadet',
      detail: 'Reserve Officer Training Unit, Universiti Teknikal Malaysia Melaka',
    },
  ],
};
