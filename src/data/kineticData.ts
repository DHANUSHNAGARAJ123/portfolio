export type ThemeId =
  | 'black-gold'
  | 'plum-rosegold'
  | 'obsidian-platinum'
  | 'racing-brass'
  | 'espresso-bronze';

export interface ThemePalette {
  id: ThemeId;
  name: string;
  isLight: boolean;
  bg: string;
  bgRgb: string;
  surface: string;
  surfaceSolid: string;
  surfaceElev: string;
  border: string;
  borderStrong: string;
  text: string;
  muted: string;
  accent: string;
  accentSoft: string;
  accentContrast: string;
  secondary: string;
  threeBg: number;
  threeKey: number;
  threeFill: number;
  threeRim: number;
  threeMetal: number;
  threeAccent: number;
  threeSecondary: number;
}

export const THEME_PALETTES: Record<ThemeId, ThemePalette> = {
  'black-gold': {
    id: 'black-gold',
    name: 'Black & Gold',
    isLight: false,
    bg: '#090305',
    bgRgb: '9, 3, 5',
    surface: 'rgba(74, 15, 31, 0.28)',
    surfaceSolid: '#14070a',
    surfaceElev: 'rgba(74, 15, 31, 0.55)',
    border: 'rgba(216, 180, 103, 0.16)',
    borderStrong: 'rgba(216, 180, 103, 0.45)',
    text: '#f5f0e6',
    muted: '#a49b89',
    accent: '#d8b467',
    accentSoft: 'rgba(216, 180, 103, 0.12)',
    accentContrast: '#0e0b05',
    secondary: '#efe7d6',
    threeBg: 0x090305,
    threeKey: 0x261f12,
    threeFill: 0x4a0f1f,
    threeRim: 0xd8b467,
    threeMetal: 0x9c8b68,
    threeAccent: 0xd8b467,
    threeSecondary: 0x8e2440,
  },
  'plum-rosegold': {
    id: 'plum-rosegold',
    name: 'Plum & Rose Gold',
    isLight: false,
    bg: '#0a0709',
    bgRgb: '10, 7, 9',
    surface: 'rgba(24, 15, 20, 0.38)',
    surfaceSolid: '#120b0f',
    surfaceElev: 'rgba(34, 21, 28, 0.62)',
    border: 'rgba(223, 177, 152, 0.16)',
    borderStrong: 'rgba(223, 177, 152, 0.44)',
    text: '#f6eff1',
    muted: '#ad9aa1',
    accent: '#dfb198',
    accentSoft: 'rgba(223, 177, 152, 0.12)',
    accentContrast: '#140b0e',
    secondary: '#f2dfd4',
    threeBg: 0x0a0709,
    threeKey: 0x291820,
    threeFill: 0x120b10,
    threeRim: 0xdfb198,
    threeMetal: 0xa48883,
    threeAccent: 0xdfb198,
    threeSecondary: 0xf2dfd4,
  },
  'obsidian-platinum': {
    id: 'obsidian-platinum',
    name: 'Obsidian & Platinum',
    isLight: false,
    bg: '#070708',
    bgRgb: '7, 7, 8',
    surface: 'rgba(20, 20, 23, 0.38)',
    surfaceSolid: '#101013',
    surfaceElev: 'rgba(28, 28, 33, 0.62)',
    border: 'rgba(232, 227, 217, 0.14)',
    borderStrong: 'rgba(232, 227, 217, 0.42)',
    text: '#f3f1ed',
    muted: '#9c9a96',
    accent: '#e8e3d9',
    accentSoft: 'rgba(232, 227, 217, 0.11)',
    accentContrast: '#0b0b0c',
    secondary: '#c8b89a',
    threeBg: 0x070708,
    threeKey: 0x202024,
    threeFill: 0x0e0e11,
    threeRim: 0xe8e3d9,
    threeMetal: 0x8f8e8c,
    threeAccent: 0xe8e3d9,
    threeSecondary: 0xc8b89a,
  },
  'racing-brass': {
    id: 'racing-brass',
    name: 'Forest & Brass',
    isLight: false,
    bg: '#050a08',
    bgRgb: '5, 10, 8',
    surface: 'rgba(13, 24, 19, 0.4)',
    surfaceSolid: '#0a120f',
    surfaceElev: 'rgba(19, 34, 27, 0.64)',
    border: 'rgba(201, 168, 106, 0.16)',
    borderStrong: 'rgba(201, 168, 106, 0.45)',
    text: '#eff3ef',
    muted: '#93a39a',
    accent: '#c9a86a',
    accentSoft: 'rgba(201, 168, 106, 0.12)',
    accentContrast: '#09100c',
    secondary: '#dce7e0',
    threeBg: 0x050a08,
    threeKey: 0x162b21,
    threeFill: 0x09120e,
    threeRim: 0xc9a86a,
    threeMetal: 0x7d8f82,
    threeAccent: 0xc9a86a,
    threeSecondary: 0xe5d6b5,
  },
  'espresso-bronze': {
    id: 'espresso-bronze',
    name: 'Espresso & Bronze',
    isLight: false,
    bg: '#0b0806',
    bgRgb: '11, 8, 6',
    surface: 'rgba(25, 18, 14, 0.4)',
    surfaceSolid: '#120d0a',
    surfaceElev: 'rgba(35, 25, 19, 0.64)',
    border: 'rgba(214, 149, 96, 0.16)',
    borderStrong: 'rgba(214, 149, 96, 0.45)',
    text: '#f5ede5',
    muted: '#a89688',
    accent: '#d69560',
    accentSoft: 'rgba(214, 149, 96, 0.12)',
    accentContrast: '#140b05',
    secondary: '#ead9c8',
    threeBg: 0x0b0806,
    threeKey: 0x2b1d14,
    threeFill: 0x140d09,
    threeRim: 0xd69560,
    threeMetal: 0x997c65,
    threeAccent: 0xd69560,
    threeSecondary: 0xead9c8,
  },
};

export const THEME_LIST: ThemePalette[] = [
  THEME_PALETTES['black-gold'],
  THEME_PALETTES['plum-rosegold'],
  THEME_PALETTES['obsidian-platinum'],
  THEME_PALETTES['racing-brass'],
  THEME_PALETTES['espresso-bronze'],
];

export interface PortfolioProfile {
  name: string;
  headline: string;
  roles: string[];
  location: string;
  availability: string;
  degree: string;
  college: string;
  cgpa: string;
  graduationYear: string;
  introLead: string;
  introBody: string;
  photoUrl: string;
  resumeName: string;
  resumeDataUrl: string;
  gmail: string;
  linkedinUrl: string;
  githubUrl: string;
}

export const DEFAULT_PROFILE: PortfolioProfile = {
  name: 'Dhanush N',
  headline: 'Engineering scalable web platforms and responsive 3D interfaces that turn complex workflows into calm software.',
  roles: [
    'Full-Stack Software Engineer',
    'Frontend & 3D Web Developer',
    'Java & Cloud Backend Engineer',
    'Computer Science Graduate',
  ],
  location: 'Erode, India',
  availability: 'Open to Software Engineer roles',
  degree: 'B.Tech Artificial Intelligence & Data Science',
  college: 'Shree Venkateshwara Hi-Tech Engineering College, Erode',
  cgpa: '8.92 / 10',
  graduationYear: '2027',
  introLead: 'I am a passionate Software Development Engineer and final-year B.Tech student in Artificial Intelligence and Data Science with a CGPA of 8.92.',
  introBody:
    'I enjoy building intelligent applications and practical software solutions that address real-world challenges. With hands-on experience in Python, Java, React.js, FastAPI, REST APIs, and database technologies, I have developed AI-powered projects like TC Shield and SmartExtract AI. My hackathon experiences have strengthened my problem-solving, teamwork, and technical skills. I am always eager to learn new technologies, take on challenges, and grow as a Software Development Engineer while contributing to impactful projects.',
  photoUrl: '/images/dhanush_about.jpg',
  resumeName: '',
  resumeDataUrl: '',
  gmail: 'nagarajdhanush88@gmail.com',
  linkedinUrl: 'https://www.linkedin.com/in/dhanushnagaraj',
  githubUrl: 'https://github.com/DHANUSHNAGARAJ123',
};

export interface TimelineItem {
  id: string;
  type: 'experience' | 'education' | 'certification';
  title: string;
  org: string;
  period: string;
  detail: string;
}

export const DEFAULT_TIMELINE: TimelineItem[] = [
  {
    id: 'tl-1',
    type: 'experience',
    title: 'Software Engineering Intern',
    org: 'CloudStack Labs',
    period: 'May 2025 – Aug 2025',
    detail: 'Refactored REST API pagination and built a React telemetry view that reduced average dashboard load time by 42%.',
  },
  {
    id: 'tl-2',
    type: 'education',
    title: 'B.E. Computer Science & Engineering',
    org: 'Anna University Affiliated College',
    period: '2022 – 2026',
    detail: 'Coursework in Data Structures, DBMS, Operating Systems, Computer Networks, and Distributed Systems. CGPA 8.92/10.',
  },
  {
    id: 'tl-3',
    type: 'certification',
    title: 'AWS Cloud Practitioner & SQL Specialist',
    org: 'Amazon Web Services · HackerRank',
    period: '2025',
    detail: 'Hands-on deployment with EC2, S3, Lambda, RDS, CI/CD pipelines, and complex PostgreSQL query optimization.',
  },
];

export type SkillCategory = 'Languages' | 'Frontend' | 'Backend & Cloud' | 'CS Core & Tools';

export interface SkillNode {
  id: string;
  name: string;
  category: SkillCategory;
  level: number;
  note: string;
}

export const SKILL_CATEGORIES: SkillCategory[] = [
  'Languages',
  'Frontend',
  'Backend & Cloud',
  'CS Core & Tools',
];

export const DEFAULT_SKILLS: SkillNode[] = [
  { id: 'sk-java', name: 'Java', category: 'Languages', level: 88, note: 'OOP, Spring Boot & DSA' },
  { id: 'sk-ts', name: 'TypeScript', category: 'Languages', level: 90, note: 'Strict full-stack apps' },
  { id: 'sk-py', name: 'Python', category: 'Languages', level: 82, note: 'APIs & automation' },
  { id: 'sk-sql', name: 'SQL', category: 'Languages', level: 85, note: 'PostgreSQL indexing' },
  { id: 'sk-react', name: 'React 19', category: 'Frontend', level: 92, note: 'Hooks, state & perf' },
  { id: 'sk-three', name: 'Three.js', category: 'Frontend', level: 80, note: 'WebGL 3D scenes' },
  { id: 'sk-tw', name: 'Tailwind CSS', category: 'Frontend', level: 92, note: 'Responsive systems' },
  { id: 'sk-next', name: 'Next.js', category: 'Frontend', level: 78, note: 'SSR & routing' },
  { id: 'sk-node', name: 'Node.js', category: 'Backend & Cloud', level: 86, note: 'Express & WebSockets' },
  { id: 'sk-pg', name: 'PostgreSQL', category: 'Backend & Cloud', level: 84, note: 'Relational modeling' },
  { id: 'sk-docker', name: 'Docker', category: 'Backend & Cloud', level: 76, note: 'Containerized builds' },
  { id: 'sk-aws', name: 'AWS', category: 'Backend & Cloud', level: 74, note: 'EC2, S3 & RDS' },
  { id: 'sk-dsa', name: 'DSA', category: 'CS Core & Tools', level: 88, note: '320+ problems solved' },
  { id: 'sk-git', name: 'Git & CI/CD', category: 'CS Core & Tools', level: 89, note: 'GitHub Actions' },
  { id: 'sk-os', name: 'OS & Networks', category: 'CS Core & Tools', level: 81, note: 'HTTP, TCP & threads' },
  { id: 'sk-redis', name: 'Redis', category: 'CS Core & Tools', level: 72, note: 'Caching & pub/sub' },
];

export type ProjectDomain = 'Full-Stack' | 'Cloud & Backend' | 'AI';

export interface ProjectItem {
  id: string;
  title: string;
  domain: ProjectDomain;
  year: string;
  summary: string;
  impact: string;
  tech: string[];
  imageUrl: string;
  githubUrl: string;
  liveUrl: string;
}

export const DEFAULT_PROJECTS: ProjectItem[] = [
  {
    id: 'prj-1', title: "Blood Donation Platform", domain: 'Full-Stack', year: '',
    summary: "A MERN stack web application developed to promote blood donation awareness and participation. Provides user registration, authentication, donation information and blood request sections. Designed with a simple and accessible interface for users.",
    impact: '', tech: ["JavaScript", "React.js", "Node.js", "Express.js", "MongoDB", "Redux Toolkit"], imageUrl: '/images/proj_blood.jpg', githubUrl: 'https://github.com/DHANUSHNAGARAJ123/blood-donation', liveUrl: '',
  },
  {
    id: 'prj-2', title: "HomeEase – Local Service Booking Platform", domain: 'Full-Stack', year: '',
    summary: "A full-stack platform connecting customers with local service professionals. Supports service discovery, booking management, provider dashboards and customer reviews. Implements role-based authentication for customers, providers and administrators.",
    impact: '', tech: ["JavaScript", "React.js", "Node.js", "Express.js", "MongoDB", "JWT"], imageUrl: '/images/proj_homeease.jpg', githubUrl: 'https://github.com/DHANUSHNAGARAJ123/HomeEase', liveUrl: '',
  },
  {
    id: 'prj-3', title: "Street Food Finder", domain: 'Full-Stack', year: '',
    summary: "A full-stack web application designed to help users discover nearby street food vendors. Allows customers to search menus, explore vendor profiles and save favourites. Includes vendor management, admin approvals and Google Maps integration.",
    impact: '', tech: ["Java", "Spring Boot", "React.js", "MongoDB", "JWT"], imageUrl: '/images/proj_streetfood.jpg', githubUrl: 'https://github.com/DHANUSHNAGARAJ123/street-food-finder', liveUrl: '',
  },
  {
    id: 'prj-4', title: "TC Shield – AI Terms & Conditions Analyzer", domain: 'AI', year: '',
    summary: "An AI-powered Chrome extension that analyzes website cookies and Terms & Conditions to identify potential privacy risks. Provides easy-to-understand risk explanations in English and Tamil. Helps users make informed decisions before accepting website policies.",
    impact: '', tech: ["React.js", "Python", "REST API", "Chrome Extension API"], imageUrl: '/images/proj_tcshield.jpg', githubUrl: 'https://github.com/DHANUSHNAGARAJ123/tc-shield-extension/tree/main/tc-analyzer-extension', liveUrl: '',
  },
  {
    id: 'prj-5', title: "SmartExtract AI – Document Intelligence Engine", domain: 'AI', year: '',
    summary: "An AI-powered platform that extracts structured information from invoices, bank statements and insurance documents. Uses Gemini Vision for document processing with field-level confidence scoring. Includes manual correction, analytics and data export features.",
    impact: '', tech: ["Python", "FastAPI", "React.js", "TypeScript", "Gemini AI", "Firebase", "SQLite"], imageUrl: '/images/proj_docusense.jpg', githubUrl: 'https://github.com/DHANUSHNAGARAJ123/docusense-ai', liveUrl: '',
  },
];

export interface ContactMessage {
  id: string;
  senderName: string;
  senderEmail: string;
  company: string;
  message: string;
  attachmentName?: string;
  attachmentDataUrl?: string;
  sentAt: string;
}

export const STORAGE_KEYS = {
  theme: 'kinetic_pf_theme_v1',
  profile: 'kinetic_pf_profile_v1',
  timeline: 'kinetic_pf_timeline_v1',
  skills: 'kinetic_pf_skills_v1',
  projects: 'kinetic_pf_projects_v1',
  lastMessage: 'kinetic_pf_last_msg_v1',
};

export function loadStored<T>(key: string, fallback: T): T {
  try {
    const raw = window.localStorage.getItem(key);
    if (!raw) return fallback;
    return JSON.parse(raw) as T;
  } catch {
    return fallback;
  }
}

export function saveStored<T>(key: string, value: T): void {
  try {
    window.localStorage.setItem(key, JSON.stringify(value));
  } catch {
    // Storage quota exceeded or unavailable; ignore gracefully.
  }
}
