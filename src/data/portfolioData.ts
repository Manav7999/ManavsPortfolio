export type ProjectCategory =
  | 'All'
  | 'AI & Agents'
  | 'Security & Real-Time'
  | 'Mobile & Apps'
  | 'Web & Platforms';

export interface Project {
  id: string;
  title: string;
  category: Exclude<ProjectCategory, 'All'>;
  tagline: string;
  description: string;
  highlights: string[];
  tech: string[];
  featured?: boolean;
}

export const PROFILE = {
  name: 'Manav',
  role: 'AI Full-Stack Developer & Software Engineer',
  education: 'B.Tech CSE — Final Year',
  availability: 'Open to SWE, Full-Stack & AI Engineering Roles',
  headline: 'Building AI-powered web platforms, mobile apps & secure real-time systems.',
  subheadline:
    'Final-year B.Tech Computer Science student specializing in end-to-end software engineering, LLM & AI agent integration, mobile applications, and privacy-first architectures.',
  email: 'manavdutt990@gmail.com',
  github: 'https://github.com/Manav7999',
  linkedin:
    'https://www.linkedin.com/in/manav-dutt-810b25220?utm_source=share_via&utm_content=profile&utm_medium=member_android',
  instagram: 'https://www.instagram.com/manavzee',
  location: 'India',
};

export const CAPABILITIES = [
  {
    id: 'ai',
    title: 'AI Systems & LLM Integration',
    description:
      'Local LLMs, API-key orchestration, prompt pipelines, and autonomous AI agents.',
  },
  {
    id: 'fullstack',
    title: 'Full-Stack Web Engineering',
    description:
      'High-performance web apps, custom app distribution portals, and clean APIs.',
  },
  {
    id: 'mobile',
    title: 'Mobile & Utility Applications',
    description:
      'Custom phone dialers, music players, and mobile-first daily billing tools.',
  },
  {
    id: 'security',
    title: 'E2EE & Real-Time Systems',
    description:
      'End-to-end encrypted messaging, WebRTC audio/video calls, and file sharing.',
  },
];

export const PROJECTS: Project[] = [
  {
    id: 'chatme',
    title: 'ChatMe — E2EE Messaging & Calling',
    category: 'Security & Real-Time',
    featured: true,
    tagline: 'Zero-phone, zero-Gmail end-to-end encrypted communication suite.',
    description:
      'A privacy-first messaging application where users register using only a username and password — no phone number or Gmail required. Supports encrypted text chat, all-format file sharing, and real-time audio and video calls with friends.',
    highlights: [
      'Full End-to-End Encryption (E2EE) for messages and shared media',
      'Anonymous onboarding with username & password only (no phone/email)',
      'Supports sharing all file types alongside real-time audio & video calls',
    ],
    tech: ['WebRTC', 'E2EE', 'WebSockets', 'Full-Stack', 'Real-Time Audio/Video'],
  },
  {
    id: 'healthscan-pro',
    title: 'HealthScan Pro',
    category: 'AI & Agents',
    featured: true,
    tagline: 'AI-powered medical report analyzer & insight extractor.',
    description:
      'An intelligent healthcare web application that ingests medical lab reports, analyzes biomarkers using AI models, and translates complex clinical values into clear, structured summaries.',
    highlights: [
      'Automated parsing and AI interpretation of medical lab reports',
      'Highlights out-of-range parameters with clear, readable explanations',
      'Built for fast, accessible health-report understanding',
    ],
    tech: ['AI / LLM', 'OCR / Parsing', 'React', 'Backend API'],
  },
  {
    id: 'mgpt',
    title: 'MGPT — Business & Management AI',
    category: 'AI & Agents',
    featured: true,
    tagline: 'Dual-mode chatbot powered by Local LLMs & custom AI API keys.',
    description:
      'A flexible AI assistant built specifically for business operations and management workflows, allowing teams to run either privacy-preserving local LLMs or plug in their own AI API keys.',
    highlights: [
      'Supports both Local LLM inference and external AI API-key integration',
      'Tailored prompt pipelines for management, planning, and business ops',
      'Modular architecture for switching models without changing workflows',
    ],
    tech: ['Local LLM', 'AI APIs', 'Prompt Engineering', 'Full-Stack'],
  },
  {
    id: 'ai-syllabus-designer',
    title: 'AI Syllabus Designer',
    category: 'AI & Agents',
    tagline: 'Structured curriculum and learning-path generator powered by AI.',
    description:
      'An AI-driven educational tool that generates comprehensive, week-by-week syllabi, topic breakdowns, and learning objectives tailored to subject depth and target audience.',
    highlights: [
      'Generates modular course outlines and structured topic progressions',
      'Adapts curriculum depth based on learner level and duration',
      'Clean export-ready formatting for educators and students',
    ],
    tech: ['AI Integration', 'TypeScript', 'React', 'Structured Outputs'],
  },
  {
    id: 'github-profile-agent',
    title: 'GitHub Profile AI Agent',
    category: 'AI & Agents',
    tagline: 'Autonomous AI agent that redesigns & elevates GitHub profiles.',
    description:
      'An AI agent engineered to audit a developer’s repositories and automatically upgrade their GitHub profile overview, README structure, badges, and visual presentation.',
    highlights: [
      'Analyzes repository metadata and developer focus areas',
      'Generates polished, high-impact GitHub profile READMEs automatically',
      'Streamlines developer branding with AI-assisted copy and layout',
    ],
    tech: ['AI Agents', 'GitHub API', 'Markdown Automation', 'LLM'],
  },
  {
    id: 'google-form-ai-agent',
    title: 'Google Form AI Agent',
    category: 'AI & Agents',
    tagline: 'AI agent that builds, understands & automates Google Forms.',
    description:
      'An intelligent AI agent built to automate Google Forms workflows — generating structured form questions from prompts, analyzing responses, and streamlining data collection with AI.',
    highlights: [
      'Generates complete Google Form schemas and question sets from natural language',
      'Automates form workflow handling and response processing',
      'Reduces manual form creation effort for surveys, quizzes, and feedback',
    ],
    tech: ['AI Agents', 'Google Forms API', 'LLM', 'Automation'],
  },
  {
    id: 'personal-app-store',
    title: 'Personal App Store & Web Portal',
    category: 'Web & Platforms',
    featured: true,
    tagline: 'Custom app distribution platform with real-time downloads.',
    description:
      'A self-built App Store ecosystem and dedicated web portal where users can browse, preview, and download applications created by Manav in real time.',
    highlights: [
      'Real-time app listing, versioning, and direct APK/build downloads',
      'Dedicated App Store web interface paired with mobile app distribution',
      'Centralized hub for showcasing and shipping personal software',
    ],
    tech: ['Full-Stack Web', 'Real-Time Downloads', 'Storage & CDN', 'UI/UX'],
  },
  {
    id: 'daily-shop-billing',
    title: 'Daily Shop Expense & Bill Generator',
    category: 'Mobile & Apps',
    tagline: 'Mobile web app for daily purchase tracking & monthly billing.',
    description:
      'A practical mobile web application where users log daily items purchased from shops and automatically generate a consolidated, itemized bill at the end of each month.',
    highlights: [
      'Quick daily item entry optimized for mobile browsers',
      'Automatic monthly aggregation and itemized bill generation',
      'Eliminates manual ledger tracking for households and local shoppers',
    ],
    tech: ['Mobile Web App', 'State Management', 'Bill Generation', 'PWA'],
  },
  {
    id: 'phone-dialer-app',
    title: 'Phone Dialer Application',
    category: 'Mobile & Apps',
    tagline: 'Custom mobile dialer built for speed and clean ergonomics.',
    description:
      'A custom-designed mobile phone dialer application focused on responsive keypad interaction, contact lookup, and streamlined call handling.',
    highlights: [
      'Fast, responsive T9-style dialer interface',
      'Clean contact and recent call organization',
      'Designed with high-contrast dark ergonomics',
    ],
    tech: ['Mobile App', 'Native / Cross-Platform', 'UI Engineering'],
  },
  {
    id: 'music-application',
    title: 'Music Player Application',
    category: 'Mobile & Apps',
    tagline: 'Sleek audio player with smooth playback and library control.',
    description:
      'A dedicated music application crafted for effortless audio playback, playlist management, and a distraction-free listening interface.',
    highlights: [
      'Smooth audio playback controls and queue management',
      'Clean dark-mode media interface',
      'Fast local library browsing and track filtering',
    ],
    tech: ['Mobile App', 'Media Playback', 'Audio APIs', 'UI/UX'],
  },
  {
    id: 'tech-website',
    title: 'Tech Website & Publication Hub',
    category: 'Web & Platforms',
    tagline: 'Dedicated technology web platform for articles & digital tools.',
    description:
      'A custom-built technology website serving as a hub for tech content, engineering updates, and web-based utilities.',
    highlights: [
      'Clean, fast-loading responsive web architecture',
      'Structured content layout for technical articles and updates',
      'SEO-friendly semantic markup and modern navigation',
    ],
    tech: ['React', 'TypeScript', 'Modern CSS', 'Web Performance'],
  },
];

export const SKILL_GROUPS = [
  {
    title: 'AI & LLM Engineering',
    items: [
      'LLM Integration',
      'Local LLMs',
      'AI Agents',
      'Prompt Engineering',
      'API Key Orchestration',
      'AI-Powered Web Apps',
    ],
  },
  {
    title: 'Full-Stack Web',
    items: [
      'React',
      'TypeScript',
      'JavaScript (ES6+)',
      'Node.js',
      'REST APIs',
      'HTML5 & Modern CSS',
    ],
  },
  {
    title: 'Mobile & Real-Time',
    items: [
      'Mobile App Development',
      'Mobile Web Apps (PWA)',
      'WebRTC (Audio/Video)',
      'WebSockets',
      'End-to-End Encryption',
      'File Sharing Systems',
    ],
  },
  {
    title: 'Engineering & Tools',
    items: [
      'Git & GitHub',
      'System Architecture',
      'App Distribution Portals',
      'UI/UX Design',
      'Vite',
      'Problem Solving (CSE)',
    ],
  },
];
