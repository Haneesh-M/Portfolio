import expenseScreenshot from '../images/Expense Sharing.png';
import socialAppScreenshot from '../images/social-app-preview.jpg';
import avatarImg from '../images/Navbar-Haneesh.jpg';

export const PROFILE = {
  name: 'Markapudi Haneesh',
  role: 'Software Engineer',
  subrole: 'Backend & Full-Stack Systems',
  headline:
    'I build reliable backend services, event-driven pipelines, and clean web interfaces—primarily with Java, Spring Boot, Kafka, PostgreSQL, and React.',
  location: 'India',
  email: 'haneeshmarkapudi4@gmail.com',
  resumeUrl: '/resume.pdf',
  githubUrl: 'https://github.com/Haneesh-M',
  linkedinUrl: 'https://www.linkedin.com/in/haneesh-markapudi-933b25287/',
  avatar: avatarImg,
};

export const ABOUT_PARAGRAPHS = [
  'I am a Computer Science graduate (B.Tech, Amrita School of Engineering, 2026) focused on designing dependable backend systems and end-to-end web software. My work centers on clear API contracts, fault-tolerant asynchronous processing, relational data modeling, and thorough automated testing.',
  'Currently at Credresolve, I engineer multi-tenant Spring Boot microservices, Apache Kafka pipelines, Redis-backed rate limiting, and React/Next.js interfaces powering high-throughput voice, WhatsApp, and SMS communication workflows.',
];

export const EXPERIENCES = [
  {
    company: 'Credresolve',
    role: 'Software Engineer — Backend & Full Stack',
    location: 'Gurugram, India',
    duration: 'Feb 2026 — Present',
    bullets: [
      'Build and maintain Spring Boot microservices (communication, workflow orchestration, identity) for a multi-tenant platform spanning IVR, WhatsApp, SMS, and voicebot channels—600+ REST APIs with OpenAPI docs and a 200+ file JUnit/Mockito test suite.',
      'Engineered Kafka pipelines (40+ consumers, up to 20 concurrent threads) for campaign execution, callbacks, bulk lead ingestion, and vendor webhooks with retries and failure queues.',
      'Implemented a Redis token-bucket rate limiter with backoff and Spring Retry (5 retries) enforcing a 700 calls/min vendor cap to protect telecom providers during peak dispatch.',
      'Designed schema-per-tenant PostgreSQL with Flyway migrations, JSONB payloads, Hibernate batching, tuned HikariCP pools, and Caffeine + Redis caching with jittered TTLs.',
      'Built an analytics routing layer across PostgreSQL and ClickHouse (Strategy pattern) protected by Resilience4j circuit breakers, alongside Next.js/React/TypeScript features (WebRTC softphone, workflow builder, AG Grid).',
    ],
    tech: ['Java 21', 'Spring Boot', 'Kafka', 'PostgreSQL', 'Redis', 'Next.js', 'Docker'],
  },
  {
    company: 'SmartInternz',
    role: 'Full Stack Developer Intern',
    location: 'Remote',
    duration: 'May — Jul 2025',
    bullets: [
      'Built a full-stack social media platform with profiles, media uploads, stories, and a dynamic feed using React.js, Node.js, Express.js, and MongoDB.',
      'Implemented JWT authentication, real-time messaging with Socket.io, and media storage via Multer and GridFS.',
    ],
    tech: ['React.js', 'Node.js', 'Express.js', 'MongoDB', 'Socket.io', 'JWT'],
  },
];

export const FEATURED_PROJECTS = [
  {
    index: '01',
    title: 'Task Ledger',
    category: 'Full-Stack · Java / Spring Boot',
    problem:
      'Tracking project execution and task-linked expenses in separate tools obscures project budgets and slows delivery reviews.',
    engineering:
      'Architected a full-stack platform with React 18, TypeScript, and Spring Boot 3.x following a Controller–Service–Repository layout across 5+ REST API modules. Added JWT auth with BCrypt hashing, DTO validation, password reset, and Dockerized backend packaging.',
    outcome:
      'Modular, containerized Spring Boot + PostgreSQL service paired with a live deployed frontend.',
    tech: ['React 18', 'TypeScript', 'Spring Boot', 'PostgreSQL', 'JWT', 'Docker'],
    image: null,
    schematic: {
      title: 'REQUEST FLOW · SPRING BOOT 3.x',
      nodes: [
        { k: '01 CLIENT', v: 'React 18 + TS' },
        { k: '02 AUTH', v: 'JWT · BCrypt · DTO' },
        { k: '03 SERVICE', v: '5+ REST Modules' },
        { k: '04 DATA', v: 'PostgreSQL · Docker' },
      ],
      note: 'Architecture schematic — live demo opens on sign-in screen.',
    },
    demoUrl: 'https://task-ledger485.vercel.app/login',
    demoLabel: 'Live Demo',
    codeUrl: 'https://github.com/Haneesh-M/Task-Ledger',
  },
  {
    index: '02',
    title: 'Expense Sharing Application',
    category: 'Full-Stack · Algorithms & ACID',
    problem:
      'Group expense trackers suffer from floating-point rounding drift and generate excessive peer-to-peer repayments.',
    engineering:
      'Built a React, Node.js, Express.js, and SQLite application supporting 3 split strategies across 6+ REST endpoints. Enforced integer arithmetic inside ACID transactions and implemented a graph-based debt simplification algorithm.',
    outcome:
      'Zero floating-point rounding errors and minimized total settlement transfers per group.',
    tech: ['React.js', 'Node.js', 'Express.js', 'SQLite', 'Algorithms'],
    image: expenseScreenshot,
    imageAlt: 'Expense Sharing Application group ledger interface',
    demoUrl: 'https://expense-sharing-application-two.vercel.app/',
    demoLabel: 'Live Demo',
    codeUrl: 'https://github.com/Haneesh-M/Expense-Sharing-Application',
  },
  {
    index: '03',
    title: 'Social Media App',
    category: 'Full-Stack · Real-Time Systems',
    problem:
      'Building a responsive community app that combines authenticated content feeds, media uploads, and low-latency chat.',
    engineering:
      'Developed on the MERN stack during the SmartInternz internship with JWT-secured APIs, Multer and GridFS media storage, dynamic posts and stories, and bidirectional Socket.io messaging.',
    outcome:
      'End-to-end authenticated feed, media pipeline, and real-time messaging shipped cleanly.',
    tech: ['React.js', 'Node.js', 'Express.js', 'MongoDB', 'Socket.io', 'JWT'],
    image: socialAppScreenshot,
    imageAlt: 'Social Media App feed and user profile screenshot',
    demoUrl: 'https://drive.google.com/file/d/1NAJUWKlISWn1HISJHt1iStsJ0IJCkwZ7/view?usp=drive_link',
    demoLabel: 'Demo Video',
    codeUrl: 'https://github.com/Haneesh-M/Social-Media-App',
  },
  {
    index: '04',
    title: 'Flora Distribution System',
    category: 'Database Engineering · SQL Tuning',
    problem:
      'Unnormalized flat records for 1,000+ Himalayan plant species caused duplication and sluggish multi-criteria queries.',
    engineering:
      'Modeled a 3NF normalized MySQL schema with foreign-key constraints and composite indexes, paired with PHP CRUD workflows, and refactored slow JOINs and aggregations.',
    outcome:
      'Tracks 1,000+ structured records while reducing query execution time by ~40%.',
    tech: ['MySQL', '3NF Schema', 'SQL Optimization', 'PHP'],
    image: null,
    schematic: {
      title: 'NORMALIZED SCHEMA · MYSQL (3NF)',
      nodes: [
        { k: 'ENTITY A', v: 'Species (PK · Taxa)' },
        { k: 'ENTITY B', v: 'Habitats & Elevation' },
        { k: 'JOIN TABLE', v: 'Indexed Distribution' },
        { k: 'BENCHMARK', v: '1000+ rows · ~40% faster' },
      ],
      note: 'Schema overview diagram.',
    },
    demoUrl: null,
    demoLabel: null,
    codeUrl: 'https://github.com/Haneesh-M/Flora-Distribition',
  },
];

export const ARCHIVE_PROJECTS = [
  {
    title: 'Drone Pathfinding Simulation',
    stack: 'Python · Dijkstra · 3D',
    url: 'https://github.com/Haneesh-M/Drone-Simulation',
  },
  {
    title: 'Hotel Management System',
    stack: 'HTML · CSS · JavaScript',
    url: 'https://github.com/Haneesh-M/Hotel-Management-System',
  },
];

export const SKILL_ROWS = [
  {
    label: 'Languages',
    items: ['Java (Java 21)', 'SQL', 'TypeScript', 'JavaScript', 'Python', 'C++'],
  },
  {
    label: 'Backend & Messaging',
    items: ['Spring Boot', 'Spring Security', 'REST APIs', 'JPA / Hibernate', 'Apache Kafka', 'Node.js', 'Express.js'],
  },
  {
    label: 'Data & Caching',
    items: ['PostgreSQL', 'Redis', 'MySQL', 'MongoDB', 'SQLite', 'Flyway'],
  },
  {
    label: 'Frontend & Tooling',
    items: ['React.js', 'Next.js', 'Tailwind CSS', 'Docker', 'GitHub Actions', 'JUnit', 'Mockito', 'Git'],
  },
];

export const EXPOSURE_NOTE =
  'Additional production exposure: ClickHouse, Resilience4j, Spring Retry, Caffeine, WebFlux, Quartz, Micrometer / Prometheus, HashiCorp Vault, TanStack Query, AG Grid, SIP.js.';

export const EDUCATION = {
  school: 'Amrita School of Engineering, Coimbatore',
  degree: 'B.Tech — Computer Science and Engineering',
  duration: '2022 — 2026',
  location: 'Ettimadai, Tamil Nadu',
  cgpa: '7.68 CGPA',
  coursework: 'DSA · Operating Systems · Computer Networks · OOP · DBMS · Computer Architecture',
};

export const CERTIFICATIONS = [
  {
    title: 'Machine Learning',
    issuer: 'Coursera',
    url: 'https://drive.google.com/file/d/1aSBJ47z9SZ-3OmevucEnKxX0mw8NoPkn/view?usp=sharing',
  },
  {
    title: 'Full Stack (MERN)',
    issuer: 'SmartInternz',
    url: 'https://drive.google.com/file/d/1KfpkNv-8QnjM9Kj8-wdwvnEfOMgmbtxY/view?usp=sharing',
  },
  {
    title: 'Web Development Bootcamp',
    issuer: 'Udemy',
    url: 'https://drive.google.com/file/d/1_Umz2sUMcO6CkfZQli4825balUtjHgia/view?usp=sharing',
  },
];
