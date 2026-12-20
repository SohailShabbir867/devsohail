// ── Shared Social Links, Portfolio Data & Site Config ──
// Single source of truth — update links & copy here only.

export type PageRoute = 'home' | 'work' | 'about' | 'contact';

export interface NavItem {
  label: string;
  route: PageRoute;
  href: string;
}

export interface AboutHighlight {
  id: string;
  title: string;
  description?: string;
  isInfoList?: boolean;
}

export interface InfoItem {
  label: string;
  value: string;
  href?: string;
}

export interface EducationItem {
  degree: string;
  institution: string;
  date: string;
  summary: string;
  highlights: string[];
  featured?: boolean;
}

export interface ExperienceItem {
  id: string;
  role: string;
  company: string;
  focusTag: string;
  period?: string;
  projectHighlight: string;
  summary: string;
  responsibilities: string[];
  technologies: string[];
  featured?: boolean;
}

export type ProjectCategory = 'Full-Stack' | 'AI' | 'Client Work' | 'Front-End';

export interface PortfolioProject {
  id: string;
  number: string;
  year: string;
  title: string;
  category: ProjectCategory;
  featured?: boolean;
  isPrivate?: boolean;
  useMockup?: boolean;
  description: string;
  architecture: string;
  outcome: string;
  image?: string;
  imageFit?: 'cover' | 'contain';
  live?: string;
  liveLabel?: string;
  github?: string;
  tags: string[];
}

export interface CapabilityItem {
  number: string;
  title: string;
  description: string;
  deliverables: string[];
  iconName: 'layers' | 'cpu' | 'repeat' | 'server' | 'layout' | 'shield';
}

export interface ProcessStep {
  step: string;
  title: string;
  description: string;
}

export interface JourneyMilestone {
  step: string;
  period: string;
  title: string;
  subtitle: string;
  description: string;
}

export interface StatItem {
  value: string;
  label: string;
}

export interface CaptionSegment {
  text: string;
  startSec: number;
  endSec: number;
}

export const SOCIAL_LINKS = {
  github:    'https://github.com/SohailShabbir867',
  linkedin:  'https://www.linkedin.com/in/sohail-shabbir-546a12375/',
  facebook:  'https://www.facebook.com/share/1aeJrN99UA/',
  instagram: 'https://www.instagram.com/sohailshabbir04',
  whatsapp:  'https://wa.me/923291729925',
  tiktok:    'https://www.tiktok.com/@sohail.shabeer4',
  email:     'mailto:sohailshabbir2005@gmail.com',
};

export const SITE_DATA = {
  brandFirst:  'Dev',
  brandSecond: 'Sohail',
  firstName:   'Sohail',
  lastName:    'Shabbir',
  name:        'Sohail Shabbir',
  jobTitle:    'Full Stack Developer | AI Agents & Automation',
  email:       'sohailshabbir2005@gmail.com',
  phone:       '+92 329 1729925',
  location:    'Rahim Yar Khan, Pakistan',
  domain:      'https://devsohail.tech',
  cv:          'https://drive.google.com/file/d/1kcXV6ug3PhmZGFPTqi37Az63yUPnpKi4/view?usp=sharing',
  blogSite:    'https://dailyblogs.website/',
};

export const PAGE_META: Record<PageRoute, { title: string; description: string }> = {
  home: {
    title: 'Sohail Shabbir — Full Stack Developer | AI Agents & Automation',
    description:
      'Sohail Shabbir (Dev Sohail) is a remote Full Stack Developer from Pakistan building SaaS platforms, AI agents, automations, and web apps with React, Next.js, TypeScript, Node.js, and MongoDB.',
  },
  work: {
    title: 'Selected Work & Projects | Sohail Shabbir — devsohail.tech',
    description:
      'Explore full-stack MERN apps, AI agents, TypeScript MCP servers, client websites, and responsive front-end builds engineered by Sohail Shabbir.',
  },
  about: {
    title: 'About Sohail Shabbir — Full Stack Software Engineer | devsohail.tech',
    description:
      'Learn about Sohail Shabbir’s journey, engineering experience at Blizon Technologies and Revona Technologies, education at IUB, skills, and interests.',
  },
  contact: {
    title: 'Contact Sohail Shabbir — Hire a Full Stack & AI Developer',
    description:
      'Start a project with Sohail Shabbir for SaaS platforms, AI web apps, MCP servers, workflow automations, or full-stack web engineering.',
  },
};

export const NAV_ITEMS: NavItem[] = [
  { label: 'Home',    route: 'home',    href: '#home' },
  { label: 'Work',    route: 'work',    href: '#work' },
  { label: 'About',   route: 'about',   href: '#about' },
  { label: 'Contact', route: 'contact', href: '#contact' },
];

export const ROLES = [
  'Full Stack MERN Developer',
  'AI Agents & Automation Builder',
  'TypeScript & Next.js Engineer',
  'MCP Server & AI Engineer',
  'React.js & Node.js Developer',
  'SaaS & Business Automation Developer',
];

export const INTRO_SCRIPT =
  "Hi, I'm Sohail Shabbir, a full-stack developer. I build modern websites, SaaS apps, AI agents, and business automations. Feel free to explore my work and let's build something great together!";

export const INTRO_VIDEO_SRC = '/assets/avatar/sohail-intro.webm';
export const INTRO_POSTER_SRC = '/assets/avatar/sohail-intro-poster.webp';

export const INTRO_TOTAL_SECONDS = 10;

export const INTRO_CAPTION_SEGMENTS: CaptionSegment[] = [
  {
    text: "Hi, I'm Sohail Shabbir, a full-stack developer.",
    startSec: 0,
    endSec: 2.8,
  },
  {
    text: 'I build modern websites, SaaS apps, AI agents, and business automations.',
    startSec: 2.8,
    endSec: 6.9,
  },
  {
    text: "Feel free to explore my work and let's build something great together!",
    startSec: 6.9,
    endSec: 10.5,
  },
];

export const MARQUEE_ROW_1 = [
  'SaaS Platforms',
  'AI Agents & MCP',
  'Full-Stack MERN',
  'React & Next.js',
  'TypeScript',
  'Node.js & Express',
  'Business Automation',
];

export const MARQUEE_ROW_2 = [
  'RAG Pipelines',
  'REST & Real-Time APIs',
  'MongoDB & PostgreSQL',
  'n8n Workflows',
  'Supabase & Auth',
  'Cloudflare & AWS',
  'Responsive UI Systems',
];

export const HOME_STATS: StatItem[] = [
  { value: '9',    label: 'Featured builds' },
  { value: '2',    label: 'Engineering roles' },
  { value: '20+',  label: 'Core technologies' },
  { value: '100%', label: 'Remote ready' },
];

export const ABOUT_INTRO =
  'Full Stack Developer building scalable MERN web apps, SaaS platforms, AI agents, automations, and TypeScript MCP servers for remote clients.';

export const ABOUT_HIGHLIGHTS: AboutHighlight[] = [
  {
    id: 'who-am-i',
    title: 'Who Am I?',
    description:
      'I am Sohail Shabbir (Dev Sohail), a Full Stack Developer based in Rahim Yar Khan, Pakistan, studying BS Software Engineering at The Islamia University of Bahawalpur (IUB). I build production web products with MongoDB, Express.js, React.js, Next.js, TypeScript, and Node.js, and I am available for remote client projects.',
  },
  {
    id: 'ai-mcp',
    title: 'AI Agents, Automations & MCP Architecture',
    description:
      'I build AI agents and workflow automations, integrate practical AI workflows into modern web platforms, and engineer TypeScript Model Context Protocol (MCP) servers alongside clean REST APIs and real-time backends.',
  },
  {
    id: 'personal-details',
    title: 'Personal Details',
    isInfoList: true,
  },
];

export const ABOUT_INFO_ITEMS: InfoItem[] = [
  { label: 'Name',    value: 'Sohail Shabbir' },
  { label: 'Email',   value: 'sohailshabbir2005@gmail.com', href: 'mailto:sohailshabbir2005@gmail.com' },
  { label: 'Phone',   value: '+92 329 1729925',            href: 'tel:+923291729925' },
  { label: 'Country', value: 'Pakistan' },
  { label: 'City',    value: 'Rahim Yar Khan' },
];

export const ABOUT_CORE_STACK = [
  'React.js',
  'Next.js',
  'TypeScript',
  'Node.js',
  'Express.js',
  'MongoDB',
  'PostgreSQL',
  'Supabase',
  'MCP Servers',
  'AI Agents',
  'n8n',
  'Tailwind CSS',
];

export const PORTFOLIO_PROJECTS: PortfolioProject[] = [
  {
    id: 'c17-speed-to-lead',
    number: '01',
    year: '2026',
    title: 'C17 — Speed-to-Lead Dashboard',
    category: 'Client Work',
    featured: true,
    isPrivate: true,
    useMockup: true,
    description:
      'Client SaaS platform built during my role at Blizon Technologies: real-time lead management, unified multi-channel inbox, performance dashboards, role-based access control (RBAC), and automated follow-up workflows.',
    architecture:
      'React.js & Next.js TypeScript frontend paired with Express.js REST APIs, MongoDB + Supabase/PostgreSQL persistence, RBAC permission guards, and automated Speed-to-Lead workflow triggers.',
    outcome:
      'Built for private client operations at Blizon Technologies to cut inbound lead response times and centralize sales conversations in one dashboard. Public demo link is private — portfolio reference linked below.',
    live: 'https://devsohail.tech/#work',
    liveLabel: 'Portfolio Reference',
    tags: ['Next.js', 'TypeScript', 'Node.js', 'Supabase', 'RBAC', 'Automation'],
  },
  {
    id: 'mern-dailyblogs',
    number: '02',
    year: '2026',
    title: 'MERN Stack Blogging Website',
    category: 'Full-Stack',
    featured: true,
    description:
      'Full-stack MERN blogging platform featuring JWT authentication, rich text publishing, real-time chat interactions, and an integrated TypeScript MCP server for AI blog posting.',
    architecture:
      'React front-end connected to an Express.js + Node.js REST API, MongoDB document schemas, JWT auth middleware, Socket-driven real-time chat, and a custom TypeScript MCP server exposing blog CRUD tools to AI agents.',
    outcome:
      'Enables seamless manual and AI-assisted publishing workflows with real-time reader interaction and clean role-gated authoring.',
    image: '/assets/projects/dailyblogs.webp',
    live: 'https://dailyblogs.website/',
    github: 'https://github.com/SohailShabbir867/Daily_Blogs',
    tags: ['React.js', 'Node.js', 'MongoDB', 'Express', 'MCP Server'],
  },
  {
    id: 'mern-roombridge',
    number: '03',
    year: '2026',
    title: 'RoomBridge — Room & Hostel Finder',
    category: 'Full-Stack',
    featured: true,
    description:
      'Room and accommodation discovery platform built on the MERN stack, with real-time chat, geo-filtering, and verified property listings.',
    architecture:
      'Full-stack MERN application pairing Tailwind CSS discovery views with MongoDB listing storage, location-based filtering APIs, and Socket.io direct messaging between renters and owners.',
    outcome:
      'Streamlines hostel and room discovery with instant owner communication, search filters, and structured verified listing cards.',
    image: '/assets/projects/roombridge.webp',
    live: 'https://roombridge.site',
    tags: ['React.js', 'Tailwind CSS', 'Socket.io', 'MongoDB'],
  },
  {
    id: 'ai-researchflow',
    number: '04',
    year: '2026',
    title: 'AI ResearchFlow',
    category: 'AI',
    featured: true,
    useMockup: true,
    description:
      'Autonomous AI research engine powered by Google Gemini and arXiv APIs. It orchestrates parallel search, synthesizes academic literature, and generates structured reports.',
    architecture:
      'React client orchestrating parallel arXiv API queries and Google Gemini synthesis prompts to rank papers, extract core findings, and assemble structured literature reports.',
    outcome:
      'Turns multi-hour manual literature reviews into fast, repeatable structured briefs for students and researchers.',
    tags: ['React.js', 'Gemini', 'arXiv API', 'AI Agents'],
  },
  {
    id: 'hassan-mahmood-portfolio',
    number: '05',
    year: '2026',
    title: 'Hassan Mahmood — Developer Portfolio',
    category: 'Client Work',
    featured: true,
    useMockup: true,
    description:
      'Client portfolio designed and built end to end: multi-page Work, About, and Contact views with project filtering and case-study modals, a light/dark theme, scroll-reveal motion, an animated voice-intro avatar, and per-page SEO.',
    architecture:
      'React + Vite multi-view architecture powered by hash routing, custom CSS design tokens supporting dark/light themes, Lucide icons, scroll-reveal transitions, and a WebGL sprite-rigged speaking avatar.',
    outcome:
      'Delivered a polished, responsive personal brand platform with clear service positioning, interactive storytelling, and fast static hosting.',
    live: 'https://hassanmahmood.dev',
    github: 'https://github.com/hassanmahmood2238-creator/dev-hassan',
    tags: ['React', 'Vite', 'Lucide Icons', 'Custom CSS', 'Dark Mode'],
  },
  {
    id: 'blizon-internal-portal',
    number: '06',
    year: '2026',
    title: 'Blizon Internal Portal',
    category: 'Client Work',
    featured: true,
    description:
      'Internal team portal combining EOS workflows and team chat as a Slack replacement, with audio and video calling, AI-powered MCP proposal creation, and meeting summaries.',
    architecture:
      'Modular internal web suite unifying real-time chat channels, calling features, EOS operational views, automated meeting recap pipelines, and MCP-powered AI proposal generation.',
    outcome:
      'Centralized team communication, operational planning, and proposal drafting inside one cohesive internal workspace.',
    image: '/assets/projects/blizon-portal.webp',
    imageFit: 'contain',
    live: 'https://portal.blizon.tech',
    liveLabel: 'Open Portal',
    tags: [
      'Blizon EOS',
      'Team Chat',
      'Audio & Video',
      'AI MCP Proposals',
      'Meeting Summaries',
    ],
  },
  {
    id: 'ecommerce-platform',
    number: '07',
    year: '2025',
    title: 'Modern E-Commerce Storefront',
    category: 'Front-End',
    description:
      'Responsive e-commerce storefront with category filtering, product search, cart state management, and an optimized checkout flow.',
    architecture:
      'Semantic HTML5, modular CSS3 layout grids, and vanilla JavaScript state management handling product filtering, search queries, and live cart totals.',
    outcome:
      'Lightweight zero-dependency storefront demonstrating crisp responsiveness and intuitive shopping UX.',
    image: '/assets/projects/ecommerce.webp',
    live: 'https://SohailShabbir867.github.io/eCommerce-website/',
    github: 'https://github.com/SohailShabbir867/eCommerce-website',
    tags: ['HTML5', 'CSS3', 'JavaScript', 'Responsive Design'],
  },
  {
    id: 'weather-app',
    number: '08',
    year: '2025',
    title: 'Real-Time Weather Intelligence',
    category: 'Front-End',
    description:
      'Weather application using the OpenWeatherMap API for location-based forecasts and live weather updates.',
    architecture:
      'Async/await fetch integration with the OpenWeatherMap REST API, structured error states for invalid cities, and responsive dashboard cards styled with CSS3.',
    outcome:
      'Delivers instant temperature, humidity, wind, and condition readouts across desktop and mobile viewports.',
    image: '/assets/projects/weatherapp.webp',
    live: 'https://SohailShabbir867.github.io/my-app/',
    github: 'https://github.com/SohailShabbir867/my-app',
    tags: ['JavaScript', 'OpenWeather API', 'CSS3', 'Async/Await'],
  },
  {
    id: 'password-generator',
    number: '09',
    year: '2024',
    title: 'Cryptographic Password Generator',
    category: 'Front-End',
    description:
      'Customizable password generator with character-set options, strength evaluation, and one-click clipboard copying.',
    architecture:
      'Pure client-side JavaScript generator using configurable entropy controls, dynamic strength meter indicators, and Clipboard API integration.',
    outcome:
      'Fast offline-friendly security utility built for instant strong password creation with clear UX feedback.',
    image: '/assets/projects/password-generator.webp',
    live: 'https://SohailShabbir867.github.io/Password_Generator-/',
    github: 'https://github.com/SohailShabbir867/Password_Generator-',
    tags: ['JavaScript', 'HTML5', 'CSS3', 'Security'],
  },
];

export const PROJECT_FILTERS: Array<'All' | ProjectCategory> = [
  'All',
  'Full-Stack',
  'AI',
  'Client Work',
  'Front-End',
];

export const CAPABILITIES_DATA: CapabilityItem[] = [
  {
    number: '01',
    title: 'MERN & SaaS Products',
    description:
      'End-to-end web products — dashboards, portals, and multi-user platforms — built with React, Next.js, TypeScript, Node.js, and MongoDB.',
    deliverables: ['Product MVPs', 'Admin dashboards', 'Auth & RBAC'],
    iconName: 'layers',
  },
  {
    number: '02',
    title: 'AI Web Apps & Agents',
    description:
      'Practical AI features inside real products: research assistants, chat experiences, MCP servers, and agent workflows grounded in your data.',
    deliverables: ['AI agents', 'RAG & search', 'TypeScript MCP'],
    iconName: 'cpu',
  },
  {
    number: '03',
    title: 'Business Automations',
    description:
      'Replace repetitive manual work with reliable n8n and API automations that connect your tools, move data, and keep teams in sync.',
    deliverables: ['n8n workflows', 'Tool syncing', 'Smart alerts'],
    iconName: 'repeat',
  },
  {
    number: '04',
    title: 'Backend & REST APIs',
    description:
      'Clean REST APIs and third-party integrations with authentication, validation, database modeling, and real-time Socket.io support.',
    deliverables: ['REST APIs', 'MongoDB / SQL', 'Real-time chat'],
    iconName: 'server',
  },
  {
    number: '05',
    title: 'Interactive UI Engineering',
    description:
      'Responsive, accessible interfaces and portfolio experiences crafted with Tailwind CSS, Framer Motion, and clean dark/light design systems.',
    deliverables: ['Design systems', 'Responsive UI', 'Motion polish'],
    iconName: 'layout',
  },
  {
    number: '06',
    title: 'Cloud, SEO & Performance',
    description:
      'Static prerendering, clean metadata, structured JSON-LD, Cloudflare security/routing, and fast production deployments.',
    deliverables: ['SSR / prerender', 'Cloudflare', 'Core Web Vitals'],
    iconName: 'shield',
  },
];

export const PROCESS_STEPS: ProcessStep[] = [
  {
    step: '01',
    title: 'Scope & Architecture',
    description: 'We pin down the goal, users, stack, and must-have features before writing a line of code.',
  },
  {
    step: '02',
    title: 'Core Build',
    description: 'I ship in visible increments so you can review real working screens, APIs, and flows early.',
  },
  {
    step: '03',
    title: 'Polish & Optimize',
    description: 'Responsive layouts, accessibility, light/dark contrast, SEO, and edge cases get a dedicated pass.',
  },
  {
    step: '04',
    title: 'Deploy & Handover',
    description: 'Production deployment, live verification, and a clean maintainable codebase ready to grow.',
  },
];

export const JOURNEY_MILESTONES: JourneyMilestone[] = [
  {
    step: '01',
    period: '2019 – 2021',
    title: 'Computer Science Foundations',
    subtitle: 'Matriculation in Science',
    description:
      'Started exploring computing and problem solving at Government High School Jajjah Abbasina, participating in tech fairs and competitions.',
  },
  {
    step: '02',
    period: '2023 – 2025',
    title: 'Logic, Math & Early Web Builds',
    subtitle: 'Intermediate in ICS · Punjab College',
    description:
      'Strengthened math, physics, and programming fundamentals while shipping JavaScript, HTML/CSS, and responsive storefront projects.',
  },
  {
    step: '03',
    period: 'Frontend Role',
    title: 'Production React Engineering',
    subtitle: 'Frontend Developer · Revona Technologies',
    description:
      'Built reusable React and Tailwind CSS interfaces, integrated REST APIs, and contributed to the E-Mechanics web platform.',
  },
  {
    step: '04',
    period: '2025 – Nov 2026',
    title: 'Full-Stack, SaaS & AI Systems',
    subtitle: 'Software Engineer · Blizon Technologies',
    description:
      'Engineered Next.js, TypeScript, Node.js, MongoDB, and Supabase features including C17 Speed-to-Lead dashboards, RBAC, and AI automations.',
  },
  {
    step: '05',
    period: '2025 – Present',
    title: 'IUB & Remote Client Work',
    subtitle: 'BS Software Engineering · Independent',
    description:
      'Pursuing BS Software Engineering at IUB while building SaaS apps, AI agents, TypeScript MCP servers, and bespoke portfolios for remote clients.',
  },
];

export const PROJECT_INQUIRY_TYPES = [
  'SaaS / Full-Stack App',
  'AI Agent / Automation',
  'Front-End / Next.js',
  'MCP Server & APIs',
  'Portfolio / Business Site',
  'Something else',
] as const;

export const EDUCATION_INTRO =
  'My formal academic foundation in Software Engineering and Computer Science — building core expertise in full-stack development, problem solving, and system architecture.';

export const EDUCATION_DATA: EducationItem[] = [
  {
    degree: 'BS in Software Engineering',
    institution: 'The Islamia University of Bahawalpur',
    date: '2025 – Present',
    summary:
      'Specializing in Full Stack MERN Development (MongoDB, Express.js, React.js, Node.js), REST APIs, and database management while actively participating in coding competitions, hackathons, and developer workshops.',
    highlights: [
      'Specializing in Full Stack MERN Development — MongoDB, Express.js, React.js, Node.js.',
      'Building real-world projects using the MERN stack with REST APIs and database management.',
      'Actively participating in coding competitions, hackathons, and developer workshops.',
    ],
    featured: true,
  },
  {
    degree: 'Intermediate in ICS',
    institution: 'Punjab College of Science Zahir Peer',
    date: '2023 – 2025',
    summary:
      'Studied Mathematics, Physics, and Computer Science for engineering preparation, achieving strong academic results and actively engaging in science clubs.',
    highlights: [
      'Studied Mathematics and Physics for engineering preparation.',
      'Achieved high grades and actively engaged in science clubs.',
    ],
  },
  {
    degree: 'Matriculation in Science',
    institution: 'Government High School Jajjah Abbasina',
    date: '2019 – 2021',
    summary:
      'Focused on Computer Science and general sciences, participating in technology fairs and inter-school academic competitions.',
    highlights: [
      'Focused on Computer Science and general sciences.',
      'Participated in technology fairs and inter-school competitions.',
    ],
  },
];

export const EXPERIENCE_INTRO =
  'Selected work across full-stack engineering and frontend product development.';

export const EXPERIENCE_DATA: ExperienceItem[] = [
  {
    id: 'blizon-technologies',
    role: 'Software Engineer',
    company: 'Blizon Technologies',
    focusTag: 'Full-Stack & AI',
    period: 'Until Nov 2026',
    projectHighlight: 'C17 Speed-to-Lead',
    featured: true,
    summary:
      'Contributed to full-stack web applications, business automation systems, and AI-powered solutions with scalable backend integrations and efficient workflows.',
    responsibilities: [
      'Developed full-stack web application features using React.js, Next.js, TypeScript, and Node.js.',
      'Built and integrated REST APIs using Express.js and connected applications with MongoDB and Supabase.',
      'Contributed to the development of C17, a Speed-to-Lead platform featuring lead management, inbox, dashboards, and workflow automation.',
      'Worked on dashboard development, role-based access control (RBAC), and database integrations.',
      'Explored AI-powered automation and integrations to streamline business workflows.',
      'Collaborated with team members to implement features, troubleshoot issues, and improve application functionality.',
    ],
    technologies: [
      'React.js',
      'Next.js',
      'TypeScript',
      'JavaScript',
      'Node.js',
      'Express.js',
      'MongoDB',
      'Supabase',
      'PostgreSQL',
      'Git',
      'REST APIs',
    ],
  },
  {
    id: 'revona-technologies',
    role: 'Frontend Developer',
    company: 'Revona Technologies',
    focusTag: 'Frontend & UI',
    projectHighlight: 'E-Mechanics Platform',
    summary:
      'Built responsive, user-friendly React web applications with reusable UI components, REST API integrations, and performance-focused interfaces.',
    responsibilities: [
      'Developed responsive and interactive user interfaces using React.js, JavaScript, and Tailwind CSS.',
      'Built reusable frontend components and maintained clean, structured code.',
      'Integrated RESTful APIs to connect frontend applications with backend services.',
      'Worked on the E-Mechanics platform, contributing to frontend functionality and UI improvements.',
      'Collaborated with the development team to fix bugs, improve usability, and deliver features.',
    ],
    technologies: [
      'React.js',
      'JavaScript',
      'Tailwind CSS',
      'HTML5',
      'CSS3',
      'REST APIs',
      'Git',
      'GitHub',
    ],
  },
];
