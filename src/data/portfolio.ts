export const data = {
  name: 'Abimanyu Bhamakerti',
  email: 'abimanyu.bhamakerti@gmail.com',
  phone: '+62 812-9898-8735',
  github: 'github.com/AbimanyuB',
  githubUrl: 'https://github.com/AbimanyuB',
  cvFile: '/cv/CV_Abimanyu_Bhamakerti_2026.pdf',
  tagline: 'Tech lead and senior fullstack developer in Bogor, Indonesia.',
  intro:
    'I build systems that carry heavy traffic: MyTelkomsel, an omnichannel CRM, and now hospital finance at Aido Health.',

  skillCategories: [
    {
      category: 'Frontend',
      skills: [
        { name: 'React JS', level: 'Expert' },
        { name: 'Next JS', level: 'Expert' },
        { name: 'TypeScript', level: 'Expert' },
        { name: 'Redux / Saga', level: 'Expert' },
      ],
    },
    {
      category: 'Backend',
      skills: [
        { name: 'Node JS', level: 'Expert' },
        { name: 'Nest JS', level: 'Expert' },
        { name: 'Golang', level: 'Intermediate' },
        { name: 'Laravel', level: 'Advanced' },
      ],
    },
    {
      category: 'Mobile',
      skills: [
        { name: 'React Native', level: 'Advanced' },
        { name: 'Android / Java', level: 'Advanced' },
        { name: 'Flutter', level: 'Advanced' },
      ],
    },
    {
      category: 'Database',
      skills: [
        { name: 'PostgreSQL', level: 'Expert' },
        { name: 'MySQL', level: 'Expert' },
        { name: 'MongoDB', level: 'Expert' },
        { name: 'Redis', level: 'Expert' },
      ],
    },
    {
      category: 'Cloud & DevOps',
      skills: [
        { name: 'AWS', level: 'Advanced' },
        { name: 'GCP', level: 'Advanced' },
        { name: 'Docker', level: 'Expert' },
        { name: 'Jenkins', level: 'Advanced' },
      ],
    },
    {
      category: 'Real-time & Messaging',
      skills: [
        { name: 'RabbitMQ', level: 'Expert' },
        { name: 'Apache Kafka', level: 'Advanced' },
        { name: 'Socket.IO', level: 'Expert' },
        { name: 'WebRTC', level: 'Intermediate' },
      ],
    },
  ],

  experience: [
    {
      role: 'Senior Fullstack Developer',
      company: 'Aido Health',
      duration: 'Jul 2025 – Present',
      type: 'Healthcare',
      project: 'AIDO – Hospital Integration System (Financial Module)',
      stack: ['Node.js', 'Express.js', 'React.js', 'PostgreSQL', 'Redis', 'RabbitMQ', 'AWS'],
      highlights: [
        'Architected comprehensive financial system for complex hospital transactions and billing workflows',
        'Built scalable backend services ensuring high performance and reliability for financial data processing',
        'Implemented RabbitMQ task queuing for high-volume transaction processing and system integrations',
        'Leveraged Redis for distributed caching and state management improving system performance',
        'Managed AWS infrastructure and deployment pipelines ensuring 99.9% uptime',
      ],
    },
    {
      role: 'Tech Lead, Business Analyst & Fullstack Developer',
      company: 'PT. Phincon',
      duration: 'Dec 2021 – Jul 2025',
      type: 'Telecommunications & CRM',
      project: 'Web MyTelkomsel & Raisecall Omnichannel CRM',
      stack: ['Next.js', 'Nest.js', 'TypeScript', 'MySQL', 'Redis', 'Docker', 'AWS', 'Kafka', 'RabbitMQ', 'Socket.IO', 'WebRTC'],
      highlights: [
        "Led and mentored development team at MyTelkomsel — Indonesia's top telecommunications web platform",
        'Designed omnichannel CRM (RaiseCall) integrating Twitter, Facebook, WhatsApp, Telegram & voice',
        'Architected real-time communication features using Socket.IO and WebRTC',
        'Implemented event-driven architecture with RabbitMQ and Apache Kafka',
        'Acted as Business Analyst: requirement analysis, UML diagrams, YAML API specs, database design',
      ],
    },
    {
      role: 'Fullstack Developer',
      company: 'Norito',
      duration: 'Dec 2024 – Apr 2025',
      type: 'Streaming',
      project: 'Norito – Movie Streaming with Coin-Based Access',
      stack: ['Flutter', 'Node.js', 'Express.js', 'TypeScript', 'PostgreSQL', 'AWS'],
      highlights: [
        'Built Netflix-like streaming mobile application with a unique coin-based content access system',
        'Developed cross-platform Flutter frontend delivering smooth UX across iOS and Android',
        'Built backend services managing authentication, movie catalogs, coin transactions & playback',
        'Deployed and maintained infrastructure on AWS enabling high availability',
      ],
    },
    {
      role: 'Laravel & React Native Developer',
      company: 'Easim Global',
      duration: 'Nov 2023 – Mar 2024',
      type: 'Fintech / Telecom',
      project: 'eSIM Purchase & Installation App',
      stack: ['Laravel', 'React Native', 'MySQL', 'Payment Gateway'],
      highlights: [
        'Developed cross-platform mobile app enabling users to purchase eSIMs in multiple countries',
        'Built web admin panel using Laravel for managing eSIM products, users, and transactions',
        'Integrated secure international payment gateways for reliable transaction processing',
        'Published on both Apple App Store and Google Play Store',
      ],
    },
    {
      role: 'Frontend Developer',
      company: 'Unisys',
      duration: 'Mar 2023 – Nov 2023',
      type: 'Education',
      project: 'University Management SaaS Platform',
      stack: ['React.js', 'Python', 'Django', 'PostgreSQL', 'GCP', 'NGINX'],
      highlights: [
        'Built SaaS platform for universities enabling management of academic operations and course creation',
        'Developed responsive and interactive frontend interfaces using React.js',
        'Deployed application on GCP using NGINX as reverse proxy and Gunicorn as WSGI server',
      ],
    },
    {
      role: 'Fullstack Developer',
      company: 'PT. Mitracom Ekasarana',
      duration: 'Dec 2020 – Dec 2021',
      type: 'Telecommunications',
      project: 'Web MyTelkomsel',
      stack: ['Node.js', 'React.js', 'Redux-Saga', 'Docker', 'MySQL', 'Redis', 'Jenkins'],
      highlights: [
        'Developed and maintained features for MyTelkomsel web application at large-scale telco platform',
        'Built and optimized RESTful APIs using Node.js for customer services',
        'Containerized applications with Docker and automated CI/CD pipelines with Jenkins',
      ],
    },
    {
      role: 'Fullstack & Mobile Developer',
      company: 'PT. Lawencon',
      duration: 'Dec 2018 – Dec 2020',
      type: 'Telecommunications & Banking',
      project: 'MyTelkomsel Web & App + Bank Mandiri CRM',
      stack: ['Node.js', 'React.js', 'Redux-Saga', 'MySQL', 'Redis', 'Jenkins', 'Android', 'Java'],
      highlights: [
        'Developed MyTelkomsel Web and native Android app using Java',
        'Designed and developed internal CRM mobile application for Bank Mandiri',
        "Implemented key features: user login, contact management, real-time task updates",
        'Automated CI/CD pipelines with Jenkins for efficient testing and deployment',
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
        'Customer portal for Telkomsel, used by millions of people to manage accounts, subscribe to services, pay bills and get support.',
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
      degree: 'Diploma',
      field: 'Computer Engineering',
      institution: 'IPB University',
      short: 'IPB',
      duration: 'Feb 2015 – Oct 2018',
    },
  ],

  languages: [
    { lang: 'Bahasa Indonesia', level: 'Fluent' },
    { lang: 'English', level: 'Intermediate' },
  ],
}
