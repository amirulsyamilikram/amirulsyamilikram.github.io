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
  roleLineTop: string;
  roleLineSub: string;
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
  roleLineTop: 'Final Year Mechanical Engineering Student, UTeM',
  roleLineSub: 'Second Lieutenant (Wataniah)',
  headline: 'Aerospace manufacturing, R&D engineering, and practical mechanical design.',
  heroSummary:
    'I study Mechanical Engineering at Universiti Teknikal Malaysia Melaka and bring 16 months of precision aerospace CNC manufacturing experience in Singapore and Penang, plus a 10 week R&D internship at PCA Group. I am open to graduate roles in mechanical, project, reliability, field service, and commissioning engineering from February 2027.',
  location: 'Bukit Mertajam, Penang, Malaysia',
  locationBase: 'Malaysia and Singapore',
  availability: 'February 2027',
  email: 'amirulsyamilikram@gmail.com',
  linkedinUrl: 'https://www.linkedin.com/in/amirulsyamilikram/',
  githubUrl: 'https://github.com/amirulsyamilikram',
  repoUrl: 'https://github.com/amirulsyamilikram/amirulsyamilikram.github.io',
  cvPdfPath: '/cv/Amirul-Syamil-Ikram-CV.pdf',
  heroPhoto: {
    src: '/images/hero/amirul-workshop.jpg',
    alt: 'Amirul Syamil Ikram standing beside the LearnGen wind turbine prototype inside the UTeM workshop',
    caption: 'With the assembled LearnGen V4 wind turbine prototype in the UTeM mechanical workshop.',
    aspect: 'auto',
    fit: 'contain',
  },
  quickFacts: [
    { label: 'Based in', value: 'Penang, Malaysia' },
    { label: 'Degree CGPA', value: '3.31 / 4.00 (UTeM)' },
    { label: 'Industry experience', value: '16 months aerospace plus R&D' },
    { label: 'Available from', value: 'February 2027' },
  ],
  aboutParagraphs: [
    'My background combines mechanical engineering studies at UTeM with hands on aerospace manufacturing at SAM Group and an R&D internship at PCA Group. On the shop floor, I worked with CNC machining centres, fixture setup, dial indicator alignment, and dimensional inspection.',
    'Outside coursework, I enjoy turning ideas into working prototypes backed by clear technical reports. Recent projects include the LearnGen modular wind turbine for classroom education and an individual infrared thermal study on a single fan GPU under continuous load.',
    'Three years in the Reserve Officer Training Unit (PALAPES DARAT) strengthened my leadership, discipline, and ability to stay calm under pressure. I am seeking graduate roles where practical fieldwork, clear documentation, and teamwork all matter.',
  ],
  focusAreas: [
    {
      title: 'CAD Design and Fabrication',
      description:
        '3D modelling, exploded drawings, bills of materials, FDM 3D printing, and sensor wiring using SolidWorks, Inventor, and Arduino.',
    },
    {
      title: 'Aerospace Manufacturing and QA',
      description:
        'Fixture setup, datum alignment, Fastems pallet handling, overhead crane rigging, and IPIP dimensional inspection across Singapore and Penang.',
    },
    {
      title: 'Testing and Engineering Reports',
      description:
        'Structured experiments, infrared thermography, response surface analysis, and formal technical reports written to university standards.',
    },
  ],
  education: [
    {
      degree: 'Bachelor of Mechanical Engineering with Honours',
      institution: 'Universiti Teknikal Malaysia Melaka (UTeM)',
      location: 'Melaka, Malaysia',
      period: 'Oct 2023 to Feb 2027',
      cgpa: 'CGPA 3.31 / 4.00',
    },
    {
      degree: 'Diploma in Mechanical Engineering',
      institution: 'Politeknik Seberang Perai',
      location: 'Penang, Malaysia',
      period: 'Jun 2019 to Jul 2022',
      cgpa: 'CGPA 3.59 / 4.00',
      extras: 'MUET Band 4',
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
        'Supported commercial signage design, CAD revisions, fabrication follow up, and electrical safety inspections for international retail and petrol brands.',
      bullets: [
        'Prepared and revised 2D engineering drawings and 3D assembly models using SolidWorks, DraftSight, and AutoCAD to support manufacturing releases.',
        'Detailed commercial signage structures including pylons, support frames, mounting brackets, and sheet metal enclosures.',
        'Updated technical documentation and drawing revisions while coordinating with workshop fabrication and assembly teams.',
        'Participated in visual quality inspections and electrical safety checks, including HiPot testing on illuminated LED signage.',
      ],
      photos: [
        {
          src: '/images/pca/solidworks-totem.jpg',
          alt: 'Exploded SolidWorks assembly of a modular structural signage totem frame',
          caption: 'Exploded SolidWorks assembly of a modular signage totem frame and sheet metal cladding panels.',
          fit: 'contain',
        },
      ],
      privacyNote: 'Confidential client drawings, dimensions, and branded signage photographs are excluded.',
    },
    {
      role: 'Apprentice Machinist',
      organization: 'Avitron Pte. Ltd. (SAM Group)',
      location: 'Singapore',
      period: 'Sep 2022 to Sep 2023',
      duration: '1 year',
      summary:
        'Completed structured precision aerospace machining training inside an international production environment.',
      bullets: [
        'Operated CNC machining equipment for aerospace components and supported setup, tooling preparation, and routine maintenance.',
        'Interpreted engineering drawings, geometric tolerances, and work instructions to support repeatable production and troubleshooting.',
        'Checked component dimensions with precision measuring instruments to verify compliance with drawing specifications.',
        'Performed post machining deburring, component cleaning, and final visual inspection to meet aerospace quality standards.',
      ],
      photos: [
        {
          src: '/images/sam/sg-cnc-casing.jpg',
          alt: 'Horizontal CNC spindle setup alongside a machined cylindrical aerospace engine casing',
          caption: 'Horizontal CNC spindle beside a precision machined cylindrical aerospace engine casing.',
          fit: 'contain',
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
        'Hands on production training covering aerospace nacelle beam fixture setup, 5 axis CNC loading, Auto Datum probing, overhead crane rigging, and post machining IPIP inspection.',
      bullets: [
        'Installed and adjusted Zero Clamp and Normal Clamp fixtures for commercial aircraft nacelle structural beams, cleaning seating surfaces and aligning clamps with feeler shims, torque wrenches, and Dial Test Indicators across X, Y, and Z axes.',
        'Operated Fastems automated pallet stations to load fixtures into 5 axis CNC machining centres, ran pre cycle Foreign Object Debris (FOD) checks, and assisted sequential Auto Datum probing logged into Excel verification graphs.',
        'Rigged fixtures and heavy aluminium workpieces safely using wireless 3 axis overhead bridge cranes, sling belts, and eye bolts under technician supervision.',
        'Completed In Process Inspection Plan (IPIP) checks after washing using bore gauges, Go and No Go thread and plug gauges, digital calipers, vernier height gauges, and 24 point DTI flatness mapping with full job router traceability.',
      ],
      photos: [
        {
          src: '/images/sam/pg-dial-indicator.jpg',
          alt: 'Aerospace aluminium nacelle beam aligned with magnetic base dial indicators',
          caption: 'Aerospace aluminium nacelle beam verified with magnetic base dial indicators on a CNC fixture.',
          fit: 'contain',
        },
        {
          src: '/images/sam/pg-fixture-setup.jpg',
          alt: 'Installing modular locating blocks and clamps on a CNC fixture table',
          caption: 'Setting up modular locating blocks and workholding clamps inside a CNC machining centre.',
          fit: 'contain',
        },
        {
          src: '/images/sam/pg-height-gauge.jpg',
          alt: 'Dimensional inspection of a machined beam using a Mitutoyo height gauge',
          caption: 'Dimensional inspection using a Mitutoyo height gauge on a black granite surface plate.',
          fit: 'contain',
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
      'Completed three years of structured reserve officer training alongside full time mechanical engineering studies, culminating in Royal Commissioning at the 44th PALAPES Ceremony. Earlier service included Askar Wataniah (509 Regiment) during diploma studies.',
    bullets: [
      'Commissioned as Second Lieutenant (Leftenan Muda) on 12 September 2026 during the 44th Public University PALAPES Royal Commissioning Ceremony.',
      'Strengthened team coordination, discipline, resilience, and practical decision making under tight schedules.',
      'Balanced demanding field training commitments alongside engineering coursework, labs, and final year deliverables.',
    ],
    linkedinPostUrl: 'https://www.linkedin.com/feed/update/urn:li:activity:7506731655731134465/',
    photos: [
      {
        src: '/images/leadership/palapes-commissioning.jpg',
        alt: 'Amirul Syamil Ikram receiving his Royal Commissioning Scroll as Second Lieutenant',
        caption: 'Receiving the Royal Commissioning Scroll (Watikah Tauliah) during the 44th PALAPES Ceremony.',
        fit: 'contain',
      },
      {
        src: '/images/leadership/palapes-cohort.jpg',
        alt: 'Official cohort group photograph of newly commissioned UTeM PALAPES officers',
        caption: 'Newly commissioned UTeM PALAPES officer cohort on 12 September 2026.',
        fit: 'contain',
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
      note: 'Systematic problem solving and inventive engineering methodology. Physical certificate copy available on request.',
    },
  ],
  skills: [
    {
      domain: 'CAD and Engineering Design',
      items: [
        'SolidWorks',
        'Autodesk Inventor',
        'CATIA',
        'AutoCAD and DraftSight',
        'Fusion 360',
        'ANSYS Workbench (FEA)',
        '2D Engineering Drawings and BOM',
      ],
    },
    {
      domain: 'Manufacturing and Machining',
      items: [
        'CNC Machining (3 and 5 axis)',
        'Zero Clamp and Normal Clamp Setup',
        'Auto Datum Probing and Fastems FMS',
        'Overhead Bridge Crane Rigging',
        'Sheet Metal Detailing',
        'FDM 3D Printing (Ultimaker Cura)',
      ],
    },
    {
      domain: 'Inspection and Quality',
      items: [
        'In Process Inspection Plan (IPIP)',
        'Dial Test Indicators and 24 Point Flatness',
        'Bore, Height, Plug, and Pin Gauges',
        'Go and No Go Gauges, Calipers, Micrometers',
        'HiPot Electrical Safety Testing',
        'Lean Six Sigma, Root Cause, FOD and 5S',
      ],
    },
    {
      domain: 'Analysis and Software',
      items: [
        'Infrared Thermography',
        'Design Expert (RSM)',
        'MATLAB',
        'Microsoft Excel (Solver)',
        'Arduino and Python',
        'Microsoft Word and PowerPoint',
      ],
    },
    {
      domain: 'Languages',
      items: ['Malay (Native, Fluent)', 'English (Upper Intermediate, MUET Band 4)'],
    },
  ],
};
