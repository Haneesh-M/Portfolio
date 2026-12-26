import avatarImg from '../images/Navbar-Haneesh.jpg';
import smartinternzLogo from '../images/smartinternz.png';
import taskLedgerImg from '../images/Split Ledger.png';
import expenseScreenshot from '../images/Expense Sharing.png';
import socialAppScreenshot from '../images/Social-App.png';
import floraDistImg from '../images/Flora Distribution.png';
import droneImg from '../images/Drone.png';
import helmetDetImg from '../images/helmet detection.jpg';
import arvrImg from '../images/ARVR.png';
import hotelMgmtImg from '../images/Hotel management.png';

export const PROFILE = {
  name: 'Markapudi Haneesh',
  shortName: 'Haneesh',
  role: 'Software Engineer',
  subrole: 'Backend & Full-Stack Systems',
  company: 'Credresolve',
  location: 'Gurugram, India',
  headline:
    'I engineer reliable backend microservices, event-driven Kafka pipelines, real-time WebSocket systems, and clean React/Next.js interfaces—primarily with Java 21, Spring Boot 3, PostgreSQL, and Redis.',
  email: 'haneeshmarkapudi4@gmail.com',
  resumeUrl: '/resume.pdf',
  githubUrl: 'https://github.com/Haneesh-M',
  linkedinUrl: 'https://www.linkedin.com/in/haneesh-markapudi-933b25287/',
  avatar: avatarImg,
};

export const IMPACT_METRICS = [
  { value: '400+', label: 'Production Commits', detail: 'Non-merge commits across 5 services' },
  { value: '5', label: 'Microservices', detail: 'Java 21 / Spring Boot 3 & Next.js' },
  { value: '100+', label: 'Unit Test Files', detail: 'JUnit 5 & Mockito test suites' },
  { value: '49+', label: 'DB Migrations', detail: 'Flyway & PostgreSQL schema tuning' },
];

export const TERMINAL_TABS = [
  {
    id: 'profile',
    filename: 'engineer.json',
    lines: [
      { key: '"name"', value: '"Markapudi Haneesh"' },
      { key: '"role"', value: '"Software Engineer (Backend & Full-Stack)"' },
      { key: '"company"', value: '"Credresolve · Gurugram"' },
      { key: '"education"', value: '"B.Tech CSE, Amrita (2026) · 7.7 CGPA"' },
      { key: '"core_stack"', value: '["Java 21", "Spring Boot 3", "Kafka", "PostgreSQL", "Redis", "Next.js"]' },
    ],
  },
  {
    id: 'systems',
    filename: 'architecture.yml',
    lines: [
      { key: 'gateway', value: 'Spring Cloud Gateway (WebFlux + JWT WebSocket)' },
      { key: 'streaming', value: 'Apache Kafka (Bulk CSV + Call Completion)' },
      { key: 'storage', value: 'PostgreSQL + Redis + ClickHouse MVs + AWS S3' },
      { key: 'integrations', value: '10+ CPaaS, Telephony & AI Voice Providers' },
      { key: 'observability', value: 'Prometheus · Grafana · OpenTelemetry' },
    ],
  },
  {
    id: 'metrics',
    filename: 'impact.log',
    lines: [
      { key: '[prod]', value: '400+ non-merge commits across 5 microservices' },
      { key: '[tests]', value: '100+ JUnit/Mockito unit test files authored' },
      { key: '[schema]', value: '49+ Flyway migrations & composite index tuning' },
      { key: '[apis]', value: '60+ REST endpoints & config-driven webhooks' },
      { key: '[status]', value: '200 OK · Production systems active' },
    ],
  },
];

export const EXPERIENCES = [
  {
    id: 'credresolve',
    company: 'Credresolve',
    role: 'Software Engineer — Backend & Full Stack',
    location: 'Gurugram, India',
    duration: 'Feb 2026 — Present',
    badge: 'Current',
    logo: null,
    summary:
      'Building a multi-tenant CPaaS, cloud dialer, and CRM platform across 5 Java 21 / Spring Boot 3 and Next.js / TypeScript microservices.',
    highlights: [
      {
        domain: 'Real-Time & Kafka',
        title: 'Two-Way WhatsApp Live Chat (WebSockets)',
        detail:
          'Built end-to-end across Spring Boot, Spring Cloud Gateway (WebFlux), and Next.js with secured upgrade auth (JWT subprotocol + query fallback), cursor pagination, 24-hour care window enforcement, and a multi-vendor Factory/Strategy abstraction.',
      },
      {
        domain: 'Real-Time & Kafka',
        title: 'Async Kafka Bulk Template Pipeline',
        detail:
          'Engineered an asynchronous Kafka bulk template upload pipeline using CSV streaming and JdbcTemplate batch inserts, paired with a Next.js history dashboard and CSV error export.',
      },
      {
        domain: 'Integrations & Cloud',
        title: '10+ Omnichannel CPaaS & AI Voice Providers',
        detail:
          'Integrated providers across WhatsApp, SMS, RCS, Email, IVR, VoiceBot, and Cloud Dialers with multi-account tenant routing and normalized webhook ingestion.',
      },
      {
        domain: 'Integrations & Cloud',
        title: 'Config-Driven Webhooks, SFTP & AWS S3',
        detail:
          'Refactored client webhook delivery into a Strategy + Factory framework with dynamic payload rendering and pluggable auth (API Key, Bearer, Dynamic Token, NoAuth), plus Kafka-driven SFTP transfers (JSch / PEM) and unified S3 presigned recording uploads.',
      },
      {
        domain: 'Analytics & Testing',
        title: 'ClickHouse Analytics & Redis Session Tracking',
        detail:
          'Built dialer & agent analytics using ClickHouse Materialized Views (with PostgreSQL staging fallback), Redis-backed live session/beacon logout tracking, automated Kafka call-completion schedulers, and Prometheus/Grafana observability.',
      },
      {
        domain: 'Analytics & Testing',
        title: '100+ Unit Test Files & 49+ Flyway Migrations',
        detail:
          'Authored 100+ JUnit/Mockito unit test files and 49+ Flyway/SQL migrations across core services, tuning composite indexes and cursor-based pagination.',
      },
    ],
    tech: ['Java 21', 'Spring Boot 3', 'Kafka', 'WebSockets', 'PostgreSQL', 'Redis', 'ClickHouse', 'AWS S3', 'Next.js'],
  },
  {
    id: 'smartinternz',
    company: 'SmartInternz',
    role: 'Full Stack Developer Intern',
    location: 'Remote',
    duration: 'May — Jul 2025',
    badge: 'Completed',
    logo: smartinternzLogo,
    summary:
      'Engineered a full-stack MERN social platform with real-time Socket.io messaging and GridFS media storage.',
    highlights: [
      {
        domain: 'Full-Stack',
        title: 'MERN Social Platform',
        detail:
          'Built profiles, media uploads, stories, and a dynamic feed using React.js, Node.js, Express.js, and MongoDB.',
      },
      {
        domain: 'Real-Time & Auth',
        title: 'JWT Security & Socket.io Messaging',
        detail:
          'Implemented JWT authentication, bidirectional real-time chat with Socket.io, and media pipelines via Multer and GridFS.',
      },
    ],
    tech: ['React.js', 'Node.js', 'Express.js', 'MongoDB', 'Socket.io', 'JWT'],
  },
];

export const FEATURED_PROJECTS = [
  {
    id: 'task-ledger',
    index: '01',
    title: 'Task Ledger',
    category: 'Backend & Full-Stack',
    tagline: 'Productivity & Task-Linked Expense Platform',
    problem:
      'Tracking project execution and task-linked expenses in separate tools obscures project budgets and slows delivery reviews.',
    engineering:
      'Architected a full-stack platform with React 18, TypeScript, and Spring Boot 3.x following a Controller–Service–Repository layout across 5+ REST API modules. Added JWT auth with BCrypt hashing, DTO validation, password reset, and Dockerized backend packaging.',
    outcome: 'Modular, containerized Spring Boot + PostgreSQL service paired with a live deployed frontend.',
    tech: ['React 18', 'TypeScript', 'Spring Boot 3', 'PostgreSQL', 'JWT', 'Docker'],
    image: taskLedgerImg,
    demoUrl: 'https://task-ledger485.vercel.app/login',
    demoLabel: 'Live Demo',
    codeUrl: 'https://github.com/Haneesh-M/Task-Ledger',
  },
  {
    id: 'expense-sharing',
    index: '02',
    title: 'Expense Sharing Application',
    category: 'Backend & Full-Stack',
    tagline: 'ACID Ledger & Graph Debt Simplification',
    problem:
      'Group expense trackers suffer from floating-point rounding drift and generate excessive peer-to-peer repayments.',
    engineering:
      'Built a React, Node.js, Express.js, and SQLite application supporting 3 split strategies across 6+ REST endpoints. Enforced integer arithmetic inside ACID transactions and implemented a graph-based debt simplification algorithm.',
    outcome: 'Zero floating-point rounding errors and minimized total settlement transfers per group.',
    tech: ['React.js', 'Node.js', 'Express.js', 'SQLite', 'Graph Algorithms'],
    image: expenseScreenshot,
    demoUrl: 'https://expense-sharing-application-two.vercel.app/',
    demoLabel: 'Live Demo',
    codeUrl: 'https://github.com/Haneesh-M/Expense-Sharing-Application',
  },
  {
    id: 'social-media-app',
    index: '03',
    title: 'Social Media App',
    category: 'Backend & Full-Stack',
    tagline: 'Real-Time Community Feed & Socket.io Chat',
    problem:
      'Building a responsive community app that combines authenticated content feeds, media uploads, and low-latency chat.',
    engineering:
      'Developed on the MERN stack during the SmartInternz internship with JWT-secured APIs, Multer and GridFS media storage, dynamic posts and stories, and bidirectional Socket.io messaging.',
    outcome: 'End-to-end authenticated feed, media pipeline, and real-time messaging shipped cleanly.',
    tech: ['React.js', 'Node.js', 'Express.js', 'MongoDB', 'Socket.io', 'JWT'],
    image: socialAppScreenshot,
    demoUrl: 'https://drive.google.com/file/d/1NAJUWKlISWn1HISJHt1iStsJ0IJCkwZ7/view?usp=drive_link',
    demoLabel: 'Demo Video',
    codeUrl: 'https://github.com/Haneesh-M/Social-Media-App',
  },
  {
    id: 'flora-distribution',
    index: '04',
    title: 'Flora Distribution System',
    category: 'Databases & Algorithms',
    tagline: '3NF Relational Schema & SQL Query Tuning',
    problem:
      'Unnormalized flat records for 1,000+ Himalayan plant species caused duplication and sluggish multi-criteria queries.',
    engineering:
      'Modeled a 3NF normalized MySQL schema with foreign-key constraints and composite indexes, paired with PHP CRUD workflows, and refactored slow JOINs and aggregations.',
    outcome: 'Tracks 1,000+ structured records while reducing query execution time by ~40%.',
    tech: ['MySQL', '3NF Schema', 'SQL Optimization', 'PHP'],
    image: floraDistImg,
    demoUrl: null,
    demoLabel: null,
    codeUrl: 'https://github.com/Haneesh-M/Flora-Distribition',
  },
];

export const MORE_PROJECTS = [
  {
    id: 'drone-sim',
    title: 'Drone Pathfinding Simulation',
    category: 'Databases & Algorithms',
    description:
      "Python-based 3D drone simulator leveraging graph structures and Dijkstra's algorithm for real-time shortest-path navigation and obstacle avoidance.",
    metric: 'Real-time 3D Dijkstra',
    tech: ['Python', 'Dijkstra', '3D Graphs'],
    image: droneImg,
    codeUrl: 'https://github.com/Haneesh-M/Drone-Simulation',
    demoUrl: null,
  },
  {
    id: 'helmet-detection',
    title: 'Helmet Detection System',
    category: 'ML & 3D',
    description:
      'Two-stage computer vision pipeline trained on 5,000+ workplace images using OpenCV segmentation, edge detection, and classification.',
    metric: '5,000+ images trained',
    tech: ['Python', 'OpenCV', 'ML', 'Streamlit'],
    image: helmetDetImg,
    codeUrl: 'https://github.com/Haneesh-M',
    demoUrl: null,
  },
  {
    id: 'arvr-bowling',
    title: 'AR/VR Bowling Game',
    category: 'ML & 3D',
    description:
      'Immersive Unity & C# VR bowling simulation with physics-driven ball/pin dynamics and interactive lane mechanics.',
    metric: '3D Physics Simulation',
    tech: ['Unity', 'C#', 'VR Physics'],
    image: arvrImg,
    codeUrl: 'https://github.com/Haneesh-M',
    demoUrl: 'https://www.youtube.com/shorts/Rg_eR9xKZS4',
  },
  {
    id: 'hotel-mgmt',
    title: 'Hotel Management System',
    category: 'Backend & Full-Stack',
    description:
      'Responsive booking and customer workflow interface engineered with clean semantic HTML, CSS, and vanilla JavaScript.',
    metric: 'Responsive UI Flows',
    tech: ['HTML5', 'CSS3', 'JavaScript'],
    image: hotelMgmtImg,
    codeUrl: 'https://github.com/Haneesh-M/Hotel-Management-System',
    demoUrl: null,
  },
];

export const SKILL_DOMAINS = [
  {
    title: 'Languages',
    tag: '01',
    items: ['Java (17 / 21)', 'TypeScript', 'JavaScript', 'SQL', 'Python', 'C++'],
  },
  {
    title: 'Backend & Messaging',
    tag: '02',
    items: ['Spring Boot 3', 'Apache Kafka', 'WebSockets', 'Spring Cloud Gateway', 'REST APIs', 'JPA / Hibernate', 'JdbcTemplate', 'Flyway'],
  },
  {
    title: 'Data, Cache & Cloud',
    tag: '03',
    items: ['PostgreSQL', 'Redis', 'ClickHouse', 'AWS S3', 'MySQL', 'MongoDB', 'SQLite'],
  },
  {
    title: 'Frontend, DevOps & Testing',
    tag: '04',
    items: ['Next.js', 'React', 'Tailwind CSS', 'Docker', 'JUnit / Mockito', 'Prometheus / Grafana', 'Git'],
  },
];

export const EXPOSURE_NOTE =
  'Also used in production: Spring Security, Spring Retry, Resilience4j, Caffeine, Quartz, JSch (SFTP), OpenTelemetry / Micrometer, HashiCorp Vault, TanStack Query, React Flow, AG Grid, Metabase.';

export const EDUCATION_LIST = [
  {
    school: 'Amrita School of Engineering, Coimbatore',
    degree: 'B.Tech — Computer Science and Engineering',
    duration: '2022 — 2026',
    location: 'Ettimadai, Tamil Nadu',
    grade: '7.7 CGPA',
    coursework: 'DSA · Operating Systems · Computer Networks · OOP · DBMS · Computer Architecture',
  },
  {
    school: 'Sri Chaitanya Junior College',
    degree: 'MPC — Higher Secondary Education',
    duration: '2020 — 2022',
    location: 'Gudavalli, Andhra Pradesh',
    grade: '96.5%',
  },
  {
    school: 'Viswabharathi High School',
    degree: 'Secondary Education',
    duration: '2019 — 2020',
    location: 'Gudivada, Andhra Pradesh',
    grade: '98.8%',
  },
];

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
  {
    title: 'Data Science',
    issuer: 'Infosys Springboard',
    url: 'https://drive.google.com/file/d/1iw_ypDogcJwdskCwf8NQtygWbE_0FUkX/view?usp=drive_link',
  },
  {
    title: 'Blockchain Technology',
    issuer: 'Anokha (Amrita)',
    url: 'https://drive.google.com/file/d/1qbG8OmuLHOLIoFH5O_dzjgqEvxx02qm_/view?usp=drive_link',
  },
];
