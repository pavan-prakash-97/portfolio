/**
 * Single source of truth for all portfolio content.
 * Edit this file to update text, links, projects, experience or skills —
 * no component changes required.
 */

export type IconKey =
  | 'flutter'
  | 'dart'
  | 'reactnative'
  | 'react'
  | 'typescript'
  | 'nodejs'
  | 'fastify'
  | 'express'
  | 'postgresql'
  | 'mongodb'
  | 'redis'
  | 'typeorm'
  | 'prisma'
  | 'python'
  | 'aws'
  | 'docker'
  | 'jenkins'
  | 'firebase'
  | 'webrtc'
  | 'websocket'
  | 'github'
  | 'mobx'
  | 'zustand'
  | 'git'
  | 'appdev'
  | 'api'
  | 'validation'
  | 'agile'

export const profile = {
  name: 'Pavan Kumar P',
  shortName: 'Pavan',
  monogram: 'PK',
  location: 'Bangalore, India',
  subtitle:
    '4+ years of experience building scalable web applications, cross-platform mobile apps, and high-performance Node.js APIs.',
  resumeUrl: '/Resume-Pavan-Kumar-P.pdf',
  resumeFileName: 'Resume-Pavan-Kumar-P.pdf',
  availability: 'Open to new projects & full-time roles',
}

export const contact = {
  email: 'pavanwm007@gmail.com',
  phone: '+91-7406086820',
  phoneHref: 'tel:+917406086820',
  linkedin: 'https://www.linkedin.com/in/pavanwm007/',
  github: 'https://github.com/pavan-prakash-97',
  liveProduct: 'https://oppanda.in/login',
}

export const navLinks = [
  { id: 'home', label: 'Home' },
  { id: 'about', label: 'About' },
  { id: 'projects', label: 'Projects' },
  { id: 'experience', label: 'Experience' },
  { id: 'skills', label: 'Skills' },
  { id: 'contact', label: 'Contact' },
] as const

export type SectionId = (typeof navLinks)[number]['id']

/** Minimal hero — greeting, display name, latest role and a short highlights row. */
export const hero = {
  greeting: 'I am',
  /** Full name, shown on a single line in the hero. */
  name: 'Pavan Kumar P',
  latestRole: 'Founder / Full Stack Developer',
  highlights: ['4+ years experience', 'Founder @ OPPANDA', 'Web · Mobile · APIs'],
}

/** Vertical tagline beside the full-body portrait. */
export const stageTagline = ['Architect', 'Engineer', 'Scale', 'Lead']

/** Floating glass badges around the full-body portrait in the contact section. */
export const heroBadges: { label: string; icon: IconKey }[] = [
  { label: 'React.js', icon: 'react' },
  { label: 'Flutter', icon: 'flutter' },
  { label: 'Node.js', icon: 'nodejs' },
  { label: 'PostgreSQL', icon: 'postgresql' },
]

export const metrics = [
  { value: 4, suffix: '+', label: 'Years of experience', icon: 'calendar' },
  { value: 5, suffix: '+', label: 'Production apps & platforms', icon: 'rocket' },
  { value: 15, suffix: '+', label: 'Core technologies', icon: 'layers' },
  { value: 100, suffix: '%', label: 'End-to-end ownership', icon: 'shield' },
] as const

export const about = {
  overline: 'What I do',
  title: ['Crafting digital', 'experiences'],
  body:
    'From the first wireframe to the production deploy, I build products end to end — fast, reliable interfaces on the front, clean real-time APIs behind them, and the cloud plumbing that keeps it all running.',
  points: [
    'Frontend-first engineer with deep React.js & Flutter experience',
    'Shipped live apps on the App Store & Play Store with paying users',
    'Comfortable owning the full stack — UI, APIs, database, CI/CD',
  ],
}

export const services = [
  {
    title: 'Full Stack Web Development',
    icon: 'monitor',
    description: 'Responsive, type-safe web apps with fast UIs and lean, well-structured APIs.',
    tags: ['React.js', 'TypeScript', 'MobX / Zustand', 'Node.js', 'Fastify'],
  },
  {
    title: 'Cross-Platform Mobile Apps',
    icon: 'smartphone',
    description: 'One codebase, native feel — production iOS & Android apps from idea to store.',
    tags: ['Flutter', 'Dart', 'React Native', 'iOS & Android'],
  },
  {
    title: 'Backend & Real-Time APIs',
    icon: 'radio',
    description: 'RESTful services with pagination, validation & error handling, plus live data.',
    tags: ['REST APIs', 'API Design', 'WebRTC', 'WebSockets', 'PostgreSQL', 'Redis'],
  },
  {
    title: 'Cloud & DevOps',
    icon: 'cloud',
    description: 'Containerised builds, automated pipelines and media storage that scales.',
    tags: ['AWS S3 / EC2', 'Docker', 'Jenkins CI/CD', 'Git'],
  },
] as const

export type ProjectVisual = 'agreement' | 'streaming' | 'notes' | 'mentorship' | 'commerce'

export interface FeaturedProject {
  name: string
  subtitle: string
  description: string
  tags: string[]
  visual: ProjectVisual
  liveUrl?: string
  repoUrl?: string
  badge: string
}

export const featuredProjects: FeaturedProject[] = [
  {
    name: 'OPPANDA',
    subtitle: 'Agreement Generation Platform',
    description:
      'Full-stack legal-tech web app built to simplify agreement preparation and automated PDF generation in under 5 minutes.',
    tags: ['React.js', 'Node.js', 'PostgreSQL', 'Python'],
    visual: 'agreement',
    liveUrl: 'https://oppanda.in/login',
    badge: 'Live · Founder',
  },
  {
    name: 'Tussle',
    subtitle: 'Live-Streaming Social App & Moderation Dashboard',
    description:
      'Live iOS/Android app with real-time gifting & low-latency WebRTC streaming, paired with a virtualized React moderation portal.',
    tags: ['Flutter', 'WebRTC', 'React.js', 'Fastify'],
    visual: 'streaming',
    badge: 'App Store · Play Store',
  },
  {
    name: 'Notesight',
    subtitle: 'Cross-Platform Mobile App',
    description:
      'iOS & Android app with secure authentication flows, API integrations and a reusable component library — tuned for performance and clean architecture.',
    tags: ['React Native', 'Zustand'],
    visual: 'notes',
    badge: 'iOS · Android',
  },
  {
    name: 'InzpireU',
    subtitle: 'Mentorship Web Platform',
    description:
      'Dynamic mentorship portal with a component-driven React.js frontend, backed by lightweight Node.js APIs with Redis caching and TypeORM.',
    tags: ['React.js', 'Zustand', 'Node.js', 'Redis', 'TypeORM'],
    visual: 'mentorship',
    badge: 'Web Platform',
  },
  {
    name: 'Nigh',
    subtitle: 'Social Commerce Mobile Apps',
    description:
      'Nigh & Nigh Pro — social commerce apps for iOS and Android with responsive screens, backend API integrations and Firebase sign-in (email & Google).',
    tags: ['Flutter (Dart)', 'MobX'],
    visual: 'commerce',
    badge: 'iOS · Android',
  },
]

const gh = (repo: string) => `${contact.github}/${repo}`

export const openSourceRepos = [
  { name: 'React---OCR', description: 'Convert documents to text, right in the browser.', language: 'TypeScript', url: gh('React---OCR') },
  { name: 'Delivery-Tracking-Assessment', description: 'Delivery tracking flow built as a technical assessment.', language: 'TypeScript', url: gh('Delivery-Tracking-Assessment') },
  { name: 'Tiny-Talkers', description: 'Web app for little learners, deployed on Vercel.', language: 'TypeScript', url: gh('Tiny-Talkers'), liveUrl: 'https://tiny-talkers-nine.vercel.app' },
  { name: 'Clock_App', description: 'Clock app built with Flutter.', language: 'Dart', url: gh('Clock_App') },
  { name: 'motoly', description: 'Motoly app, with a TypeScript backend in motoly-server.', language: 'TypeScript', url: gh('motoly') },
]

export interface Experience {
  company: string
  url?: string
  role: string
  period: string
  location: string
  type: string
  summary: string
  highlights: string[]
  stack: string[]
}

export const experience: Experience[] = [
  {
    company: 'OPPANDA',
    url: 'https://oppanda.in/login',
    role: 'Founder & Full Stack Developer',
    period: 'Jan 2026 – Present',
    location: 'Bangalore · Remote',
    type: 'Full Time',
    summary: 'Founded and built OPPANDA, a web platform that simplifies preparing and generating agreements.',
    highlights: [
      'Built the React.js frontend and Node.js backend for a seamless agreement-generation workflow.',
      'Integrated PostgreSQL for data and Python for PDF rendering and document generation.',
      'Own the full stack — UI, backend APIs, database integration and document rendering.',
    ],
    stack: ['React.js', 'Node.js', 'PostgreSQL', 'Python'],
  },
  {
    company: 'Datafortune',
    role: 'Full Stack Developer',
    period: 'July 2025 – Dec 2025',
    location: 'Pune · Remote',
    type: 'Full Time',
    summary: 'Built and maintained Notesight, a cross-platform React Native app for iOS and Android.',
    highlights: [
      'Implemented authentication flows, API integrations and reusable UI components.',
      'Focused on performance optimisation and clean architecture across Android and iOS.',
      'Worked closely with backend and design teams on consistent user experiences.',
    ],
    stack: ['React Native', 'Zustand', 'REST APIs'],
  },
  {
    company: 'InzpireU',
    role: 'Full Stack Developer',
    period: 'July 2024 – June 2025',
    location: 'Bangalore · Remote',
    type: 'Full Time',
    summary: 'Frontend-heavy role on a mentorship web platform with lightweight Node.js APIs.',
    highlights: [
      'Built a dynamic React.js frontend with Zustand and Ant Design and reusable components.',
      'Developed backend APIs with Fastify, Node.js, Redis and TypeORM to support platform features.',
    ],
    stack: ['React.js', 'Zustand', 'Node.js', 'Redis', 'TypeORM'],
  },
  {
    company: 'Tussle Inc.',
    role: 'Frontend Developer',
    period: 'Dec 2023 – June 2024',
    location: 'Orlando, USA · Remote',
    type: 'Full Time',
    summary: 'Social live-streaming app with gifting — live on the App Store and Play Store with paying users.',
    highlights: [
      'Built and tested Flutter/Dart features using MVC, with low-latency WebRTC live streaming.',
      'Created a React moderation dashboard with React Virtualized infinite scroll and MobX state.',
      'Contributed Fastify / Node.js / TypeORM APIs for dashboard data and integrations.',
    ],
    stack: ['Flutter', 'WebRTC', 'React.js', 'MobX', 'Fastify'],
  },
  {
    company: 'Nigh Technologies',
    role: 'Frontend Developer',
    period: 'Dec 2022 – Nov 2023',
    location: 'Boulder, USA · Remote',
    type: 'Full Time',
    summary: 'Nigh App & Nigh Pro — social commerce mobile apps built with Flutter.',
    highlights: [
      'Implemented responsive UI screens and integrated backend APIs.',
      'Added Firebase authentication with email/password and Google Sign-In.',
    ],
    stack: ['Flutter (Dart)', 'MobX', 'Firebase'],
  },
]

export const education = [
  { degree: 'Bachelor of Computer Applications (BCA)', school: 'K.S.O.U, Mysore' },
  { degree: 'Diploma in Computer Science & Engineering', school: 'P.V.P Polytechnic, Bangalore' },
]

export const techStack: { group: string; items: { name: string; icon: IconKey }[] }[] = [
  {
    group: 'Mobile',
    items: [
      { name: 'Flutter (Dart)', icon: 'flutter' },
      { name: 'React Native', icon: 'reactnative' },
      { name: 'Firebase', icon: 'firebase' },
    ],
  },
  {
    group: 'Frontend',
    items: [
      { name: 'React.js', icon: 'react' },
      { name: 'TypeScript', icon: 'typescript' },
      { name: 'MobX', icon: 'mobx' },
      { name: 'Zustand', icon: 'zustand' },
    ],
  },
  {
    group: 'Backend',
    items: [
      { name: 'Node.js', icon: 'nodejs' },
      { name: 'Fastify', icon: 'fastify' },
      { name: 'Express.js', icon: 'express' },
      { name: 'Python', icon: 'python' },
    ],
  },
  {
    group: 'Data',
    items: [
      { name: 'PostgreSQL', icon: 'postgresql' },
      { name: 'MongoDB', icon: 'mongodb' },
      { name: 'Redis', icon: 'redis' },
      { name: 'TypeORM', icon: 'typeorm' },
      { name: 'Prisma', icon: 'prisma' },
    ],
  },
  {
    group: 'Cloud & DevOps',
    items: [
      { name: 'AWS (S3, EC2)', icon: 'aws' },
      { name: 'Docker', icon: 'docker' },
      { name: 'Jenkins', icon: 'jenkins' },
      { name: 'Git', icon: 'git' },
    ],
  },
  {
    group: 'Practices',
    items: [
      { name: 'Web/Mobile Application Development', icon: 'appdev' },
      { name: 'API Design & Integration', icon: 'api' },
      { name: 'Pagination, Validation & Error Handling', icon: 'validation' },
      { name: 'Sprint / Agile', icon: 'agile' },
    ],
  },
]

export const footer = {
  headline: ["Let's build", 'something great', 'together.'],
  body: 'Have a product in mind, a team to join, or just want to say hello? My inbox is always open.',
}
