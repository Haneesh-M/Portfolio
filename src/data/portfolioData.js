import expenseScreenshot from '../images/Expense Sharing.png';
import socialAppScreenshot from '../images/social-app-preview.jpg';
import avatarImg from '../images/Navbar-Haneesh.jpg';

export const PROFILE = {
  name: 'Markapudi Haneesh',
  role: 'Software Engineer',
  subrole: 'Backend & Full-Stack Systems',
  headline:
    'I build reliable backend microservices, event-driven Kafka pipelines, real-time WebSocket systems, and clean React/Next.js interfaces—primarily with Java 21, Spring Boot 3, PostgreSQL, and Redis.',
  location: 'India',
  email: 'haneeshmarkapudi4@gmail.com',
  resumeUrl: '/resume.pdf',
  githubUrl: 'https://github.com/Haneesh-M',
  linkedinUrl: 'https://www.linkedin.com/in/haneesh-markapudi-933b25287/',
  avatar: avatarImg,
};

export const ABOUT_PARAGRAPHS = [
  'I am a Computer Science graduate (B.Tech, Amrita School of Engineering, 2026) focused on designing dependable backend systems and end-to-end web software. My work centers on clean API contracts, fault-tolerant asynchronous processing, relational & analytical data modeling, and thorough automated testing.',
  'At Credresolve, I work across 8 microservices (Java 21 / Spring Boot 3 & Next.js / TypeScript) powering a multi-tenant CPaaS, cloud dialer, and CRM platform—shipping 700+ non-merge commits, real-time WebSocket chat, Kafka bulk pipelines, ClickHouse analytics, AWS S3 workflows, and 100+ unit test files.',
];

export const EXPERIENCES = [
  {
    company: 'Credresolve',
    role: 'Software Engineer — Backend & Full Stack',
    location: 'Gurugram, India',
    duration: 'Feb 2026 — Present',
    bullets: [
      'Built real-time two-way WhatsApp live chat end-to-end across Spring Boot, Spring Cloud Gateway (WebFlux), and Next.js using WebSockets with secured upgrade auth (JWT subprotocol + query fallback), cursor pagination, 24-hour care window enforcement, and a multi-vendor Factory/Strategy abstraction.',
      'Engineered an asynchronous Kafka bulk template upload pipeline using CSV streaming and JdbcTemplate batch inserts, alongside a Next.js history dashboard with CSV error export.',
      'Integrated 10+ omnichannel CPaaS, telephony, and AI voice providers across WhatsApp, SMS, RCS, Email, IVR, VoiceBot, and Cloud Dialers with multi-account tenant routing and normalized webhook ingestion.',
      'Refactored client webhook delivery into a config-driven callback framework (Strategy + Factory) with dynamic payload rendering and pluggable auth providers (API Key, Bearer, Dynamic Token, NoAuth), plus a Kafka-driven SFTP transfer pipeline (JSch / PEM key auth) and unified AWS S3 recording uploads with presigned URLs.',
      'Built dialer & agent analytics using ClickHouse Materialized Views (with PostgreSQL staging fallback), Redis-backed live session/beacon logout tracking, automated Kafka call-completion schedulers, and Prometheus/Grafana observability.',
      'Authored 100+ new unit test files (JUnit/Mockito) and 49+ Flyway/SQL migrations across core services, tuning composite indexes and cursor-based pagination.',
    ],
    tech: ['Java 21', 'Spring Boot 3', 'Kafka', 'WebSockets', 'PostgreSQL', 'ClickHouse', 'Redis', 'AWS S3', 'Next.js'],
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
    items: ['Java (17/21)', 'TypeScript', 'JavaScript', 'SQL', 'Python', 'C++'],
  },
  {
    label: 'Backend & Messaging',
    items: ['Spring Boot 3', 'REST APIs', 'WebSockets', 'Apache Kafka', 'Spring Cloud Gateway', 'JPA / Hibernate', 'JdbcTemplate', 'Flyway'],
  },
  {
    label: 'Data & Cloud',
    items: ['PostgreSQL', 'ClickHouse', 'Redis', 'AWS S3', 'MySQL', 'MongoDB'],
  },
  {
    label: 'Frontend & Testing',
    items: ['Next.js', 'React', 'Tailwind CSS', 'Docker', 'Prometheus / Grafana', 'JUnit', 'Mockito', 'Git'],
  },
];

export const EXPOSURE_NOTE =
  'Also used in production: Spring Security, Spring Retry, Resilience4j, Caffeine, Quartz, JSch (SFTP), OpenTelemetry / Micrometer, HashiCorp Vault, TanStack Query, React Flow, AG Grid, Metabase.';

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
