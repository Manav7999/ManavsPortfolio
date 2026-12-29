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
    id: 'formsaathi',
    title: 'FormSaathi — Exam Form & Document Helper',
    category: 'Web & Platforms',
    featured: true,
    tagline: 'One-stop exam form & document preparation portal for SSC, UPSC, IBPS, RRB & State PSC.',
    description:
      'A web portal and PWA built to simplify Indian government exam applications. Helps candidates crop, compress, and format photos, signatures, and PDFs to exact exam specifications with dark/light mode support.',
    highlights: [
      'Client-side image cropping & compression tailored for exam upload limits',
      'Built-in PDF assembly & manipulation powered by pdf-lib',
      'Supabase backend integration with installable PWA experience',
    ],
    tech: ['React', 'TypeScript', 'Tailwind CSS', 'Supabase', 'pdf-lib'],
  },
  {
    id: 'android-doctor',
    title: 'Android Doctor v1.5',
    category: 'Mobile & Apps',
    featured: true,
    tagline: '61 KB native Android diagnostics, 165Hz speaker cleaner & APK bug detector.',
    description:
      'An ultra-lightweight (~61 KB) native Android diagnostics and repair app (Android 5.1 to 14–17+) with zero external libraries and zero ads, paired with a 16-language download website featuring a live Web Audio 165Hz tone preview.',
    highlights: [
      '0–100 Health Score covering RAM, storage, battery, root, test-keys & security patch',
      '165Hz acoustic speaker dust/water cleaner, APK Doctor & safe deep junk scanner',
      'Hardware tests (dead-pixel, ghost-touch, network DNS) & Hinglish/English/Hindi UI',
    ],
    tech: ['Java', 'Native Android', 'AudioTrack', 'Zero-Dependency', 'HTML/CSS/JS'],
  },
  {
    id: 'nox-ai',
    title: 'NOX AI — Desktop AI Assistant',
    category: 'AI & Agents',
    featured: true,
    tagline: 'Rust-powered Windows AI assistant with Local Ollama, Cloud LLMs & Local RAG.',
    description:
      'A privacy-first Windows desktop AI assistant built with Rust, Tauri 2, SQLite, React, and TypeScript. Supports local Ollama inference, cloud OpenAI-compatible providers secured in Windows Credential Manager, document RAG, and voice controls.',
    highlights: [
      'Dual-mode AI: local Ollama auto-detection + OpenAI/OpenRouter/Groq via OS keyring',
      'Local RAG over PDF, DOCX, TXT & MD with SQLite persistence & source attribution',
      'Push-to-Talk voice assistant, live CPU/RAM diagnostics & on-demand clipboard tools',
    ],
    tech: ['Rust', 'Tauri 2', 'SQLite', 'React', 'TypeScript', 'Ollama / RAG'],
  },
  {
    id: 'minichat',
    title: 'MiniChat — Offline Chat & File Sharing',
    category: 'Security & Real-Time',
    featured: true,
    tagline: 'Free offline chat & file sharing for old Android (4.1–14+) and Windows Desktop.',
    description:
      'A lightweight cross-platform communication app for direct Wi-Fi and Hotspot messaging, photo, video, and document sharing without relying on internet connectivity, paired with a dedicated download website.',
    highlights: [
      'Works across Android 4.1 to 14+ and Windows Desktop over local Wi-Fi / Hotspot',
      'Fast offline transfer for text messages, photos, videos & documents',
      'Dedicated web download hub for APK and desktop builds',
    ],
    tech: ['Android (Gradle)', 'Desktop App', 'Local Wi-Fi / Hotspot', 'File Sharing'],
  },
  {
    id: 'linkdesk',
    title: 'LinkDesk — Remote Screen Sharing & Control',
    category: 'Security & Real-Time',
    featured: true,
    tagline: 'AnyDesk-style cross-platform remote access with a 7-digit device code.',
    description:
      'A cross-platform remote screen sharing and control suite connecting Desktop ↔ Desktop, Mobile ↔ Desktop, and Mobile ↔ Mobile using a clean 7-digit unique device code, WebRTC streaming, and native Win32/Android control agents.',
    highlights: [
      'WebRTC hardware-accelerated screen sharing with Node.js WebSocket signaling & TURN',
      'Zero-dependency Python Win32 agent for real remote mouse & keyboard control',
      'Native Kotlin Android app using MediaProjection & AccessibilityService',
    ],
    tech: ['WebRTC', 'Node.js', 'WebSockets', 'Python (Win32)', 'Kotlin Android'],
  },
  {
    id: 'multiscreen-cast',
    title: 'MultiScreen Cast — Wireless Android Hub',
    category: 'Mobile & Apps',
    tagline: 'Cast & control multiple Android phones wirelessly in a laptop grid.',
    description:
      'A desktop utility to wirelessly mirror and control multiple Android phones side-by-side on a laptop screen using mouse and keyboard, with no-USB Android 11+ pairing and 1-click USB-to-Wi-Fi switching for older devices.',
    highlights: [
      'Auto-grid screen wall with Focus Mode, saved phones & quality presets',
      'No-USB wireless pairing (Android 11+) and 1-click USB → Wi-Fi migration',
      'Group actions: Home, Back, Recents, Wake, Screenshot & text/URL broadcast',
    ],
    tech: ['Python', 'ADB', 'scrcpy', 'Android', 'Desktop GUI'],
  },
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
      'Local LLMs (Ollama)',
      'Local RAG Pipelines',
      'AI Agents',
      'Prompt Engineering',
      'API Key Orchestration',
    ],
  },
  {
    title: 'Full-Stack Web',
    items: [
      'React',
      'TypeScript',
      'Tailwind CSS',
      'Node.js & REST APIs',
      'Supabase',
      'HTML5 & Modern CSS',
    ],
  },
  {
    title: 'Mobile, Desktop & Real-Time',
    items: [
      'Native Android (Java / Kotlin)',
      'Rust & Tauri 2 (Desktop)',
      'WebRTC (Audio/Video & Remote)',
      'WebSockets & E2EE',
      'Mobile Web Apps (PWA)',
      'ADB / scrcpy & Win32',
    ],
  },
  {
    title: 'Engineering & Tools',
    items: [
      'Python',
      'SQLite',
      'Git & GitHub',
      'System Architecture',
      'App Distribution Portals',
      'Vite',
    ],
  },
];
