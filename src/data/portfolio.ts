export const data = {
  name: 'Abimanyu Bhamakerti',
  email: 'abimanyu.bhamakerti@gmail.com',
  phone: '+62 812-9898-8735',
  github: 'github.com/AbimanyuB',
  githubUrl: 'https://github.com/AbimanyuB',
  linkedin: 'linkedin.com/in/abimanyu-bhamakerti',
  linkedinUrl: 'https://www.linkedin.com/in/abimanyu-bhamakerti',
  cvFile: '/cv/CV_Abimanyu_Bhamakerti_Senior_Fullstack_2027.pdf',
  tagline: 'Tech lead and senior fullstack developer in Bogor, Indonesia.',
  intro:
    'I build systems that carry heavy traffic: MyTelkomsel, an omnichannel CRM, and now hospital finance at Aido Health.',

  // The "core stack" named in the CV summary; names must match skillCategories.
  coreStack: ['React.js', 'Next.js', 'Node.js', 'TypeScript', 'Python', 'PostgreSQL', 'MySQL', 'Redis', 'RabbitMQ', 'AWS', 'GCP'],

  skillCategories: [
    { category: 'Languages', skills: ['TypeScript', 'JavaScript', 'Python', 'PHP', 'Java', 'Kotlin', 'SQL'] },
    {
      category: 'Frontend & Mobile',
      skills: ['React.js', 'Next.js', 'Redux', 'Vite', 'Tailwind CSS', 'React Native', 'Flutter', 'Android'],
    },
    {
      category: 'Backend & Messaging',
      skills: ['Node.js', 'NestJS', 'Express.js', 'Django', 'Laravel', 'REST APIs', 'Microservices', 'Socket.IO', 'WebRTC', 'RabbitMQ', 'Apache Kafka'],
    },
    { category: 'Databases', skills: ['PostgreSQL', 'MySQL', 'MongoDB', 'Redis'] },
    { category: 'Cloud & DevOps', skills: ['AWS', 'GCP', 'Docker', 'Jenkins', 'Nginx', 'Gunicorn', 'CI/CD', 'Turborepo'] },
  ],

  experience: [
    {
      role: 'Senior Fullstack Developer',
      company: 'Aido Health',
      duration: 'Jul 2025 – Present',
      type: 'Healthcare',
      project: 'AIDO (Hospital Integration System - Financial Module)',
      stack: ['Node.js', 'Express.js', 'React.js', 'PostgreSQL', 'Redis', 'RabbitMQ', 'AWS'],
      highlights: [
        'Architected and developed the core financial and billing module within the AIDO platform, handling 1,000+ transactions per hospital and complex reconciliation workflows.',
        'Built scalable backend services with Node.js and Express.js, maintaining reliable data processing for sensitive financial records.',
        'Designed and optimized PostgreSQL relational schemas focused on transaction integrity and query performance.',
        'Implemented asynchronous messaging and task queuing with RabbitMQ to handle high-volume transaction workflows and system integrations.',
        'Leveraged Redis for distributed caching and state management to keep API response times low.',
        'Managed AWS cloud infrastructure and deployment pipelines, maintaining 99.9% uptime and healthcare compliance standards.',
      ],
    },
    {
      role: 'Tech Lead, Business Analyst & Fullstack Developer',
      company: 'PT. Phincon',
      duration: 'Dec 2021 – Jul 2025',
      type: 'Telecommunications & CRM',
      project: 'MyTelkomsel Web & RaiseCall (Omnichannel CRM)',
      stack: ['Node.js', 'NestJS', 'React.js', 'Next.js', 'TypeScript', 'Redux Saga', 'Redux Toolkit', 'MySQL', 'Redis', 'RabbitMQ', 'Apache Kafka', 'Socket.IO', 'WebRTC', 'Docker', 'Jenkins', 'AWS', 'GCP'],
      highlights: [
        'Led and mentored a cross-functional engineering team of 20 developers on MyTelkomsel Web through sprint planning, code reviews, and technical guidance.',
        'Built and scaled features supporting 1,000,000+ daily customers across MyTelkomsel Web while maintaining high availability and low-latency APIs.',
        'Acted as Business Analyst translating stakeholder requirements into UML diagrams, YAML API specs, database designs, and engineering guidelines.',
        'Architected and built RaiseCall, an omnichannel CRM integrating WhatsApp, Telegram, Facebook, Twitter, and WebRTC voice communications.',
        'Implemented real-time messaging with Socket.IO and event-driven processing using RabbitMQ and Apache Kafka for reliable, low-latency operations.',
        'Managed containerized deployments and CI/CD pipelines across AWS and GCP using Docker and Jenkins.',
      ],
    },
    {
      role: 'Fullstack Developer',
      company: 'PT. MitraComm Ekasarana',
      duration: 'Dec 2020 – Dec 2021',
      type: 'Telecommunications',
      project: 'MyTelkomsel Web',
      stack: ['Node.js', 'React.js', 'Redux Saga', 'MySQL', 'Redis', 'Docker', 'Jenkins'],
      highlights: [
        'Developed and maintained fullstack features and RESTful APIs for MyTelkomsel Web, supporting 1,000,000+ daily customers at telco scale.',
        'Built dynamic React.js interfaces with Redux Saga for complex asynchronous workflows.',
        'Utilized MySQL and Redis for efficient data storage and caching, and automated Docker/Jenkins CI/CD releases.',
      ],
    },
    {
      role: 'Fullstack & Mobile Developer',
      company: 'PT. Lawencon Internasional',
      duration: 'Dec 2018 – Dec 2020',
      type: 'Telecommunications & Banking',
      project: 'MyTelkomsel (Web & Android) & Bank Mandiri Internal CRM App',
      stack: ['Node.js', 'React.js', 'Redux Saga', 'Android', 'Java', 'Kotlin', 'MySQL', 'Redis', 'Jenkins'],
      highlights: [
        'Developed new features and RESTful APIs for MyTelkomsel Web and maintained the native Android app using Java and Kotlin.',
        'Designed and built an internal CRM mobile application for Bank Mandiri covering authentication, contact management, and real-time task updates.',
        'Automated testing and deployment workflows with Jenkins alongside MySQL and Redis backend data layers.',
      ],
    },
  ],

  portfolio: [
    {
      name: 'AIDO Health',
      description:
        'Hospital information system for running daily operations and medical records. I work on its financial module.',
      url: 'https://aido.id/',
      stack: ['Node.js', 'Express.js', 'React.js', 'PostgreSQL', 'Redis', 'RabbitMQ', 'AWS'],
      category: 'Healthcare',
      cover: { image: '/projects/aido.webp', background: '#8fe3c4', text: '#0a1a4a' },
    },
    {
      name: 'MyTelkomsel Web',
      description:
        'Customer portal for Telkomsel, used by 1,000,000+ customers a day to manage accounts, subscribe to services, pay bills and get support.',
      url: 'https://my.telkomsel.com/login/web',
      stack: ['React', 'Node.js', 'MySQL', 'Redis', 'Docker', 'AWS'],
      category: 'Telecommunications',
      cover: { image: '/projects/telkomsel.webp', background: '#a80f1c', text: '#ffffff' },
    },
    {
      name: 'CVForge AI',
      description:
        'ATS resume builder with a live preview, an ATS score and PDF export. AI helps rewrite bullet points and match a CV to a job description.',
      url: 'https://cvforge-builder.cloud.run',
      stack: ['React', 'Python', 'FastAPI', 'Gemini', 'GCP'],
      category: 'AI Tools',
      cover: { image: '/projects/cvforge.webp', background: '#c3d6ff', text: '#0b1f4d' },
    },
    {
      name: 'WebBook Cloud',
      description:
        'Reading platform for e-books and webbooks, with progress tracking and bookmarks.',
      url: 'https://webbook.cloud/',
      stack: ['React', 'Python', 'GCP', 'PostgreSQL'],
      category: 'E-Book Platform',
      cover: { image: '/projects/webbook.webp', background: '#f6d9b8', text: '#2a1a0a' },
    },
    {
      name: 'Taalif Cloud',
      description:
        'Publishing platform where authors write, manage and distribute their work online.',
      url: 'https://taalif.cloud/',
      stack: ['React', 'Python', 'GCP', 'PostgreSQL'],
      category: 'Publishing',
      cover: { image: '/projects/taalif.webp', background: '#0b3b3a', text: '#e9fbf7' },
    },
    {
      name: 'Bawsala',
      description:
        'KPI tracking for organisations, with real-time dashboards and automated reports.',
      url: 'https://bawsala.cloud/',
      stack: ['React', 'Python', 'GCP', 'PostgreSQL'],
      category: 'Analytics',
      cover: { image: '/projects/bawsala.webp', background: '#d9c6ea', text: '#26103a' },
    },
    {
      name: 'Altaif Tech',
      description:
        'Company website for Altaif Technology, presenting its services and solutions.',
      url: 'https://altaiftech.com/',
      stack: ['React', 'Python', 'GCP', 'SQLite'],
      category: 'Corporate',
      cover: { image: '/projects/altaif.webp', background: '#1c1f4a', text: '#eef0ff' },
    },
    {
      name: 'Norito',
      description:
        'Movie streaming app where viewers unlock titles with coins.',
      url: 'https://norito.kr/',
      stack: ['React', 'Python', 'GCP', 'PostgreSQL'],
      category: 'Streaming',
    },
    {
      name: 'Easim Global',
      description:
        'App for buying and installing eSIMs, launched on the Apple App Store and Google Play Store.',
      stack: ['React Native', 'Laravel', 'PHP', 'MySQL', 'Payment Gateway'],
      category: 'Fintech / Telecom',
    },
    {
      name: 'Unisys',
      description:
        'University management system covering courses, graduate modules and student administration.',
      url: 'https://unisys.online/landing-page',
      stack: ['React', 'Python', 'GCP', 'PostgreSQL'],
      category: 'Education',
    },
  ],

  education: [
    {
      degree: "Bachelor's Degree",
      field: 'Information System',
      institution: 'Bina Nusantara University',
      short: 'BINUS',
      duration: 'Mar 2021 – Jul 2023',
    },
    {
      degree: "Associate's Degree (Diploma)",
      field: 'Computer Engineering',
      institution: 'IPB University',
      short: 'IPB',
      duration: 'Feb 2015 – Oct 2018',
    },
  ],

  languages: [
    { lang: 'Bahasa Indonesia', level: 'Native' },
    { lang: 'English', level: 'Professional working proficiency' },
  ],
}
