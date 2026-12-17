export const PROFILE = {
  brand: '<HRS />',
  initials: 'HR',
  name: 'Hafiz Rabi-Us-Saim',
  firstName: 'Hafiz',
  lastName: 'Rabi-Us-Saim',
  handle: '@hafizrabiussaim',
  roleTitle: 'MERN Stack Developer',
  roles: [
    'MERN Stack Developer',
    'React & Node.js Specialist',
    'Full Stack Engineer',
    'UI/UX Enthusiast',
  ],
  availability: 'Available for freelance & full-time roles',
  email: 'hafizrabiussaim@gmail.com',
  phone: '+92 336-7947525',
  phoneHref: 'tel:+923367947525',
  location: 'Lahore, Pakistan',
  locationUrl: 'https://maps.google.com/?q=Lahore,Pakistan',
  githubUrl: import.meta.env.VITE_GITHUB_URL || '',
  linkedinUrl: import.meta.env.VITE_LINKEDIN_URL || '',
  contactFormEndpoint: import.meta.env.VITE_CONTACT_FORM_ENDPOINT || '',
};

export const ABOUT_STATS = [
  { value: '3+', label: 'Years Coding', iconKey: 'code' },
  { value: '10+', label: 'Projects Built', iconKey: 'zap' },
  { value: '3', label: 'Languages Spoken', iconKey: 'globe' },
  { value: '7th', label: 'Semester CS', iconKey: 'graduation' },
];

export const LANGUAGES = ['English', 'Urdu', 'Punjabi'];

export const SERVICES = [
  {
    id: 'fullstack',
    title: 'Full Stack Web Development',
    iconKey: 'layers',
    accent: 'blue',
    description:
      'End-to-end MERN applications engineered from database schema to responsive React UI, built for reliability and maintainability.',
    deliverables: ['MERN Architecture', 'Auth & Role Guards', 'Production Deployment'],
  },
  {
    id: 'react-frontend',
    title: 'React Frontend Development',
    iconKey: 'monitor',
    accent: 'cyan',
    description:
      'Fast, component-driven React.js interfaces and Figma-to-code implementations with clean state management and accessibility.',
    deliverables: ['Component Libraries', 'Figma to React', 'Responsive Layouts'],
  },
  {
    id: 'node-api',
    title: 'Node.js & REST API Development',
    iconKey: 'server',
    accent: 'violet',
    description:
      'Secure Express.js backends with JWT authentication, structured validation, file streaming, and third-party AI or service integrations.',
    deliverables: ['Express REST APIs', 'JWT Authentication', 'File & AI Pipelines'],
  },
  {
    id: 'mongodb',
    title: 'MongoDB Database Integration',
    iconKey: 'database',
    accent: 'blue',
    description:
      'Structured NoSQL data modeling, clean CRUD workflows, and efficient persistence layers tailored for scalable web apps.',
    deliverables: ['Schema Design', 'Query Integration', 'Data Validation'],
  },
  {
    id: 'responsive-ui',
    title: 'Responsive Website Development',
    iconKey: 'smartphone',
    accent: 'cyan',
    description:
      'Mobile-first layouts tested across phone, tablet, and desktop breakpoints with modern CSS3 and Tailwind styling.',
    deliverables: ['Mobile-First CSS', 'Cross-Browser UI', 'Theme Support'],
  },
  {
    id: 'bug-fixing',
    title: 'Website Bug Fixing & Optimization',
    iconKey: 'wrench',
    accent: 'amber',
    description:
      'Debugging React rendering issues, fixing API or layout regressions, and improving page speed and Lighthouse scores.',
    deliverables: ['UI & API Debugging', 'Performance Tuning', 'Code Cleanup'],
  },
];

export const SKILL_GROUPS = [
  {
    title: 'Frontend Development',
    iconKey: 'monitor',
    accent: 'blue',
    summary: 'Building responsive, accessible interfaces and component-driven web apps.',
    skills: [
      'React.js',
      'React Native',
      'JavaScript (ES6+)',
      'HTML5',
      'CSS3',
      'Responsive Web Design',
      'UI/UX Principles',
    ],
  },
  {
    title: 'Backend Development',
    iconKey: 'server',
    accent: 'cyan',
    summary: 'Designing secure server-side APIs, authentication, and media pipelines.',
    skills: [
      'Node.js',
      'Express.js',
      'RESTful APIs',
      'JWT Authentication',
      'Multer',
      'Sharp',
      'AI Vision API Integration',
    ],
  },
  {
    title: 'Databases',
    iconKey: 'database',
    accent: 'violet',
    summary: 'Structuring reliable NoSQL schemas and persistent application data.',
    skills: ['MongoDB', 'NoSQL Data Modeling', 'CRUD & API Persistence'],
  },
  {
    title: 'Development Tools',
    iconKey: 'wrench',
    accent: 'amber',
    summary: 'Daily workflow tools for version control, UI prototyping, and core programming.',
    skills: ['Git', 'GitHub', 'Figma', 'C / C++', 'Python (AI)'],
  },
  {
    title: 'Deployment and Cloud',
    iconKey: 'cloud',
    accent: 'blue',
    summary: 'Shipping secure web builds with HTTPS practices and performance tuning.',
    skills: [
      'Full Stack Deployment',
      'HTTPS & API Security',
      'Performance Optimization',
      'WordPress',
    ],
  },
];

export const TECH_STACK_TAGS = [
  'React.js',
  'React Native',
  'Node.js',
  'Express.js',
  'MongoDB',
  'JavaScript',
  'HTML5',
  'CSS3',
  'REST APIs',
  'JWT',
  'Multer',
  'Sharp',
  'Git',
  'Figma',
  'C++',
  'Python (AI)',
  'WordPress',
];

export const PROJECTS = [
  {
    id: 'doc-image-hub',
    title: 'Document & Image Processing Hub',
    category: 'Full Stack MERN',
    iconKey: 'file',
    accent: 'blue',
    description:
      'A full-stack platform for converting and processing files (PDF, Word, PPT) and compressing/enhancing images at scale.',
    problem:
      'Handling multi-format document conversions and high-volume image uploads often causes server memory spikes and slow user feedback.',
    solution:
      'Engineered a streaming Node.js/Express pipeline using Multer and Sharp with MongoDB tracking so conversions and lossless compression run reliably.',
    highlights: [
      'Secure Node.js API for high-volume file uploads without memory leaks',
      'Supports PDF to Word, PPT to PDF, and lossless image compression/enhancement',
      'Multi-format processing pipeline with real-time progress feedback',
      'Optimized file streaming to avoid server memory exhaustion',
    ],
    tech: ['React.js', 'Node.js', 'Express', 'MongoDB', 'Multer', 'Sharp'],
    featured: true,
    demoUrl: '',
    repoUrl: '',
  },
  {
    id: 'ai-skincare-app',
    title: 'AI Skincare Analysis App',
    category: 'Web & Mobile + AI',
    iconKey: 'brain',
    accent: 'cyan',
    description:
      'Analyzes facial images to deliver personalized skincare diagnostics powered by computer vision AI.',
    problem:
      'Users struggle to identify their skin type and choose compatible skincare routines without personalized, data-driven analysis.',
    solution:
      'Built a cross-platform React Web and React Native app backed by a JWT-guarded Node.js/Express API integrating computer vision diagnostics.',
    highlights: [
      'Integrated 3rd-party computer vision APIs to extract biometric feature metrics securely',
      'Built for both React Web and React Native mobile platforms',
      'Generates personalized product & routine recommendations from AI-detected skin type',
      'End-to-end secure image transmission with HTTPS + JWT-guarded endpoints',
    ],
    tech: ['React', 'React Native', 'Node.js', 'Express', 'AI Vision API', 'JWT'],
    featured: true,
    demoUrl: '',
    repoUrl: '',
  },
  {
    id: 'frontend-suite',
    title: 'Front-End Engineering Suite',
    subtitle: 'Fickflight & UltraEdit Clones',
    category: 'UI/UX & Performance',
    iconKey: 'layout',
    accent: 'violet',
    description:
      'Pixel-perfect recreation of complex real-world UIs — a flight booking app and a professional code editor — translated directly from Figma.',
    problem:
      'Complex production interfaces require exact visual fidelity, smooth interactions, and fast load performance across every screen size.',
    solution:
      'Translated detailed Figma prototypes into modular React components with custom CSS3 animations and mobile-first responsive breakpoints.',
    highlights: [
      'Translated complex Figma prototypes into pixel-perfect React interfaces for Fickflight booking app',
      'Built a high-fidelity UltraEdit clone with high Lighthouse performance scores',
      'Advanced CSS animations and custom component library built from scratch',
      'Fully responsive across all breakpoints with mobile-first design methodology',
    ],
    tech: ['React.js', 'CSS3', 'HTML5', 'Figma', 'Performance Optimization'],
    featured: false,
    demoUrl: '',
    repoUrl: '',
  },
];

export const EDUCATION = [
  {
    id: 'bcs',
    degree: 'Bachelor of Computer Science',
    institution: 'Govt. Science College Lahore',
    affiliation: 'PU Affiliated',
    period: '2023 — 2027',
    status: 'In Progress — 7th Semester',
    accent: 'blue',
  },
  {
    id: 'fsc',
    degree: 'FSc. Pre-Engineering',
    institution: 'Garrison College For Boys',
    affiliation: 'Lahore',
    period: '2021 — 2023',
    status: 'Completed',
    accent: 'violet',
  },
];

export const TRAINING = [
  {
    id: 'qalam',
    title: 'Full Stack Web Development',
    org: 'Qalam Institute',
    type: 'Intensive Training Program',
    period: 'Program Certification',
    details:
      'Comprehensive hands-on MERN Stack training including React, Node.js, Express, MongoDB, REST APIs, JWT auth, deployment, and AI integrations.',
    skills: ['React.js', 'Node.js', 'Express', 'MongoDB', 'REST APIs', 'JWT', 'Deployment'],
    accent: 'cyan',
  },
];

export const CERTIFICATIONS = [
  'MERN Stack Development',
  'AI with Python',
  'WordPress Development',
];
