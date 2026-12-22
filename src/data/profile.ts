export interface PhotoAsset {
  src: string;
  alt: string;
  caption: string;
  aspect?: '4/3' | '16/10' | '3/4' | '16/9' | 'auto';
  fit?: 'cover' | 'contain';
  position?: string;
}

export interface EducationEntry {
  degree: string;
  institution: string;
  location: string;
  period: string;
  cgpa: string;
  extras?: string;
  details: string[];
}

export interface ExperienceEntry {
  role: string;
  organization: string;
  location: string;
  period: string;
  duration: string;
  summary: string;
  bullets: string[];
  photos: PhotoAsset[];
  privacyNote?: string;
}

export interface CertificationEntry {
  title: string;
  issuer: string;
  date: string;
  credentialId?: string;
  note?: string;
  image?: PhotoAsset;
}

export interface SkillGroup {
  domain: string;
  items: string[];
}

export interface Profile {
  brandName: string;
  fullName: string;
  shortName: string;
  roleLine: string;
  headline: string;
  heroSummary: string;
  location: string;
  locationBase: string;
  availability: string;
  email: string;
  linkedinUrl: string;
  githubUrl: string;
  repoUrl: string;
  cvPdfPath: string;
  heroPhoto: PhotoAsset;
  quickFacts: { label: string; value: string }[];
  aboutParagraphs: string[];
  focusAreas: { title: string; description: string }[];
  education: EducationEntry[];
  experience: ExperienceEntry[];
  leadership: {
    title: string;
    rank: string;
    organization: string;
    period: string;
    commissioningDate: string;
    summary: string;
    bullets: string[];
    linkedinPostUrl: string;
    photos: PhotoAsset[];
  };
  certifications: CertificationEntry[];
  skills: SkillGroup[];
}

export const profile: Profile = {
  brandName: 'Amirul Syamil',
  fullName: 'Amirul Syamil Ikram Bin Adnan',
  shortName: 'Amirul Syamil Ikram',
  roleLine: 'Mechanical Engineering Student at UTeM | Second Lieutenant (Wataniah)',
  headline: 'Aerospace manufacturing, R&D testing, and practical mechanical design.',
  heroSummary:
    'Final-year Mechanical Engineering student at Universiti Teknikal Malaysia Melaka (graduating February 2027) with 16 months of precision aerospace CNC machining experience across Singapore and Penang, plus R&D internship work at PCA Group. Seeking graduate roles in mechanical, project, reliability, and commissioning engineering.',
  location: 'Bukit Mertajam, Penang, Malaysia',
  locationBase: 'Malaysia & Singapore',
  availability: 'Graduate roles from Feb 2027',
  email: 'amirulsyamilikram@gmail.com',
  linkedinUrl: 'https://www.linkedin.com/in/amirulsyamilikram/',
  githubUrl: 'https://github.com/amirulsyamilikram',
  repoUrl: 'https://github.com/amirulsyamilikram/amirulsyamilikram.github.io',
  cvPdfPath: '/cv/Amirul-Syamil-Ikram-CV.pdf',
  heroPhoto: {
    src: '/images/hero/amirul-workshop.jpg',
    alt: 'Amirul Syamil Ikram standing beside the LearnGen wind turbine prototype in the UTeM workshop',
    caption: 'With the assembled LearnGen V4 wind turbine prototype in the UTeM mechanical workshop.',
    aspect: '4/3',
    position: 'center 25%',
  },
  quickFacts: [
    { label: 'Based in', value: 'Penang, Malaysia' },
    { label: 'Degree CGPA', value: '3.31 / 4.00 (UTeM)' },
    { label: 'Industry experience', value: '16 mo aerospace + R&D' },
    { label: 'Availability', value: 'February 2027' },
  ],
  aboutParagraphs: [
    'I am a final-year Mechanical Engineering student at Universiti Teknikal Malaysia Melaka (UTeM), with a current CGPA of 3.31. My industrial background includes precision aerospace CNC machining, fixture setup, and quality inspection in Malaysia and Singapore, as well as research and development engineering at PCA Group.',
    'I enjoy applying engineering fundamentals through practical projects covering CAD design, fabrication, testing, and troubleshooting. My academic work includes the LearnGen modular educational wind turbine prototype, an experimental thermal audit of a single-fanned GPU under continuous load, and open-source technical documentation.',
    'Alongside my studies, I completed three years of Reserve Officer Training Unit (PALAPES DARAT) training and was commissioned as a Second Lieutenant in September 2026. I also served in Askar Wataniah (509 Regiment) during my diploma. I am seeking graduate opportunities in mechanical engineering, project engineering, equipment reliability, field service, and commissioning within global engineering and energy companies.',
  ],
  focusAreas: [
    {
      title: 'Design & Fabrication',
      description:
        '3D modelling, exploded drawings, BOMs, 3D printing, and sensor integration in SolidWorks, Inventor, and Arduino.',
    },
    {
      title: 'Precision Manufacturing & QA',
      description:
        'CNC fixture setup, dial-indicator alignment, dimensional inspection, and shop-floor discipline built across SAM Singapore and Penang.',
    },
    {
      title: 'Reliability & Documentation',
      description:
        'Structured technical reporting, experimental thermal auditing, and clear engineering documentation ready for formal review.',
    },
  ],
  education: [
    {
      degree: 'Bachelor of Mechanical Engineering with Honours',
      institution: 'Universiti Teknikal Malaysia Melaka (UTeM)',
      location: 'Melaka, Malaysia',
      period: 'Oct 2023 to Feb 2027 (expected)',
      cgpa: 'CGPA 3.31 / 4.00',
      details: [
        'Relevant coursework: Solid Mechanics, Heat Transfer, Engineering Design, Additive Manufacturing, Subtractive Manufacturing, Design Optimization (BMKU4383).',
        'Integrated Design Project (BMKK 4913): LearnGen Educational Wind Turbine Prototype.',
        'Final Year Project (BMKC 4944): Thermal Audit of Single-Fanned GPU under Continuous Load.',
        'Activities: PALAPES DARAT (2023 to 2026), commissioned as Second Lieutenant.',
      ],
    },
    {
      degree: 'Diploma in Mechanical Engineering',
      institution: 'Politeknik Seberang Perai',
      location: 'Penang, Malaysia',
      period: 'Jun 2019 to Jul 2022',
      cgpa: 'CGPA 3.59 / 4.00',
      extras: 'MUET Band 4',
      details: [
        'Foundation in mechanical engineering, manufacturing processes, engineering drawing, and workshop practices.',
        'Activities: Askar Wataniah (509 Regiment).',
      ],
    },
  ],
  experience: [
    {
      role: 'Research and Development Intern',
      organization: 'PCA Group Sdn. Bhd.',
      location: 'Nilai, Negeri Sembilan, Malaysia',
      period: '21 Jul to 26 Sep 2025',
      duration: '10 weeks',
      summary:
        'Supported commercial signage structural design, 2D/3D engineering revisions, fabrication follow-up, and electrical safety inspections.',
      bullets: [
        'Prepared and revised 2D engineering drawings and 3D assembly models using SolidWorks, DraftSight, and AutoCAD.',
        'Assisted in designing and detailing commercial signage structures, pylons, support frames, mounting brackets, and sheet metal components.',
        'Supported technical documentation and drawing revisions for client and manufacturing requirements.',
        'Participated in quality inspections and electrical safety testing, including HiPot testing for LED signage.',
        'Gained practical exposure to fabrication, assembly, and illuminated signage manufacturing for major international retail and petrol brands.',
      ],
      photos: [
        {
          src: '/images/pca/solidworks-totem.jpg',
          alt: 'Exploded SolidWorks assembly of a modular structural signage totem frame',
          caption: 'Exploded SolidWorks structural assembly of a modular signage totem frame and sheet-metal cladding panels (no client drawings shown).',
          aspect: '16/10',
        },
      ],
      privacyNote: 'Confidential client drawings, dimensions, and branded factory signage are excluded.',
    },
    {
      role: 'Apprentice Machinist',
      organization: 'Avitron Pte. Ltd. (SAM Group)',
      location: 'Singapore',
      period: 'Sep 2022 to Sep 2023',
      duration: '1 year',
      summary:
        'Completed structured precision aerospace manufacturing training in an international production environment.',
      bullets: [
        'Received structured training in aerospace manufacturing and precision engineering.',
        'Operated CNC equipment and gained experience in setup, tooling, maintenance, and troubleshooting.',
        'Interpreted engineering drawings and specifications.',
        'Performed post-machining deburring, component cleaning, and visual inspection.',
        'Developed precision measurement, dimensional inspection, and quality assurance skills alongside experienced machinists.',
      ],
      photos: [
        {
          src: '/images/sam/sg-cnc-casing.jpg',
          alt: 'Horizontal CNC spindle setup alongside a machined cylindrical aerospace engine casing',
          caption: 'Horizontal CNC spindle positioned beside a precision-machined cylindrical aerospace engine casing.',
          aspect: '3/4',
        },
      ],
      privacyNote: 'Customer part numbers and inspection sheets are omitted for confidentiality.',
    },
    {
      role: 'Industrial Trainee (Mechanical Engineering)',
      organization: 'SAM Aviatron (M) Sdn. Bhd.',
      location: 'Penang Science Park, Malaysia',
      period: '7 Mar to 22 Jul 2022',
      duration: '19 weeks',
      summary:
        'Assisted CNC fixture installation, workpiece alignment, dimensional inspection, and rigging for aerospace nacelle beams.',
      bullets: [
        'Assisted with CNC fixture installation and setup for aerospace nacelle beams.',
        'Performed workpiece positioning, clamping, and alignment inside and outside machining centres.',
        'Used dial indicators, dial calipers, micrometers, and height gauges for precision measurements.',
        'Assisted with machine probing, datum alignment, visual inspections, and quality control.',
        'Gained exposure to overhead cranes, rigging tools, and 5-axis CNC machining operations.',
      ],
      photos: [
        {
          src: '/images/sam/pg-dial-indicator.jpg',
          alt: 'Aerospace aluminum nacelle beam aligned with magnetic-base dial indicators',
          caption: 'Aerospace aluminum nacelle beam verified with magnetic-base dial indicators on a CNC fixture.',
          aspect: '4/3',
        },
        {
          src: '/images/sam/pg-fixture-setup.jpg',
          alt: 'Setting up modular locating blocks and clamps on a CNC fixture table',
          caption: 'Installing modular locating blocks and workholding clamps inside the CNC machining centre.',
          aspect: '4/3',
        },
        {
          src: '/images/sam/pg-height-gauge.jpg',
          alt: 'Dimensional inspection of a machined beam using a Mitutoyo height gauge',
          caption: 'Dimensional inspection using a Mitutoyo height gauge on a black granite surface plate.',
          aspect: '3/4',
        },
      ],
    },
  ],
  leadership: {
    title: 'Reserve Officer Training Unit (PALAPES DARAT)',
    rank: 'Second Lieutenant (Leftenan Muda)',
    organization: 'Universiti Teknikal Malaysia Melaka (UTeM)',
    period: 'Oct 2023 to Sep 2026',
    commissioningDate: '12 September 2026',
    summary:
      'Completed three years of structured reserve officer training alongside a full-time mechanical engineering degree, culminating in Royal Commissioning at the 44th PALAPES Ceremony. Previously served in Askar Wataniah (509 Regiment) during diploma studies.',
    bullets: [
      'Commissioned as Second Lieutenant (Leftenan Muda) on 12 September 2026 during the 44th Public University PALAPES Royal Commissioning Ceremony.',
      'Built practical leadership, team coordination, discipline, resilience, and calm decision-making under pressure.',
      'Balanced demanding military training schedules with full-time engineering coursework and lab deliverables.',
    ],
    linkedinPostUrl: 'https://www.linkedin.com/feed/update/urn:li:activity:7506731655731134465/',
    photos: [
      {
        src: '/images/leadership/palapes-commissioning.jpg',
        alt: 'Amirul Syamil Ikram receiving his Royal Commissioning Scroll as Second Lieutenant',
        caption: 'Receiving the Royal Commissioning Scroll (Watikah Tauliah) during the 44th PALAPES Commissioning Ceremony.',
        aspect: '4/3',
        position: 'center 20%',
      },
      {
        src: '/images/leadership/palapes-cohort.jpg',
        alt: 'Official cohort group photograph of newly commissioned UTeM PALAPES officers',
        caption: 'Newly commissioned UTeM PALAPES officer cohort on 12 September 2026.',
        aspect: 'auto',
      },
    ],
  },
  certifications: [
    {
      title: 'Lean Six Sigma White Belt Certification',
      issuer: 'Council for Six Sigma Certification (CSSC)',
      date: '22 December 2026',
      credentialId: 'Pzy8ID6Br7',
      image: {
        src: '/images/certs/cssc-white-belt.jpg',
        alt: 'Official Council for Six Sigma Certification Lean Six Sigma White Belt certificate for Amirul Syamil Ikram',
        caption: 'Official CSSC Lean Six Sigma White Belt certificate (ID: Pzy8ID6Br7).',
      },
    },
    {
      title: 'TRIZ Level 1 Certification',
      issuer: 'Malaysia TRIZ Innovation Association (MyTRIZ)',
      date: 'May 2026',
      note: 'Systematic problem solving and inventive engineering methodology. Physical certificate scan to be uploaded after issuer check.',
    },
  ],
  skills: [
    {
      domain: 'Mechanical & Manufacturing',
      items: [
        'Engineering Design & CAD',
        'SolidWorks & Sheet Metal Design',
        'Engineering Drawing & GD&T Reading',
        'CNC Machining (3 & 5-axis)',
        'Fixture Setup & Datum Alignment',
        'Precision Measurement & QA/QC',
        '3D Printing (FDM / PETG)',
        'Finite Element Analysis (FEA)',
      ],
    },
    {
      domain: 'Quality & Improvement',
      items: [
        'Lean Six Sigma (White Belt)',
        'Root Cause Analysis',
        'Quality Management',
        'Manufacturing Process Improvement',
        'TRIZ (Level 1)',
        'Creative Problem Solving',
      ],
    },
    {
      domain: 'Software & Technology',
      items: [
        'SolidWorks',
        'Autodesk Inventor',
        'CATIA',
        'AutoCAD & DraftSight',
        'ANSYS Workbench',
        'Fusion 360 & Ultimaker Cura',
        'MATLAB & Excel Solver',
        'Arduino & Python (pandas, openpyxl)',
        'Microsoft Excel, Word, PowerPoint',
      ],
    },
    {
      domain: 'Leadership & Operations',
      items: [
        'Team Leadership & Coordination',
        'Structured Decision-Making',
        'Time & Schedule Management',
        'Technical Documentation',
        'Cross-border MY & SG Teamwork',
      ],
    },
    {
      domain: 'Languages',
      items: ['Malay (Fluent)', 'English (MUET Band 4, technical writing)'],
    },
  ],
};
