import expenseScreenshot from '../images/Expense Sharing.png';
import splitLedgerScreenshot from '../images/Split Ledger.png';
import socialAppScreenshot from '../images/Social-App.png';
import avatarImg from '../images/Navbar-Haneesh.jpg';

export const PROFILE = {
  name: 'Markapudi Haneesh',
  shortName: 'Haneesh',
  role: 'Software Engineer (SDE) — Backend & Full-Stack',
  tagline:
    'Building production Java 21, Spring Boot, Kafka, and PostgreSQL microservices—plus React and Next.js interfaces—focused on reliability and clean code.',
  availability: 'Open to SDE-1 / Backend roles · 15-day notice',
  location: 'Gurugram, Haryana · Open to Hyderabad, Chennai, Bengaluru & Remote',
  email: 'haneeshmarkapudi4@gmail.com',
  phone: '+91-9110735314',
  phoneHref: 'tel:+919110735314',
  resumeUrl: '/resume.pdf',
  githubUrl: 'https://github.com/Haneesh-M',
  linkedinUrl: 'https://www.linkedin.com/in/haneesh-markapudi-933b25287/',
  avatar: avatarImg,
};

export const HIGHLIGHTS = [
  { label: 'Core Stack', value: 'Java 21 · Spring Boot · React' },
  { label: 'Production Experience', value: 'Credresolve (Feb 2026 – Present)' },
  { label: 'Notice Period', value: '15 Days · Open to Relocate' },
];

export const EXPERIENCES = [
  {
    company: 'Credresolve',
    role: 'Software Engineer (Backend & Full Stack)',
    location: 'Gurugram, Haryana',
    duration: 'Feb 2026 – Present',
    status: 'Current',
    summary:
      'Building multi-tenant communication, workflow orchestration, and identity services across voice (IVR), WhatsApp, SMS, and voicebot channels.',
    bullets: [
      'Build and maintain Spring Boot microservices exposing 600+ REST APIs with OpenAPI documentation and a 200+ file JUnit/Mockito test suite.',
      'Developed Apache Kafka pipelines (40+ consumers, up to 20 concurrent threads) for campaign execution, callbacks, bulk lead ingestion, and vendor webhooks with retries and failure queues.',
      'Implemented a Redis token-bucket rate limiter with backoff and Spring Retry (5 retries) to enforce a 700 calls/min vendor limit and protect telecom providers during peak dispatch.',
      'Designed schema-per-tenant PostgreSQL with Flyway migrations, JSONB payloads, Hibernate batching, tuned HikariCP pools, and Caffeine + Redis caching with jittered TTLs.',
      'Built an analytics routing layer across PostgreSQL and ClickHouse (Strategy pattern) protected by Resilience4j circuit breakers, plus Next.js/React/TypeScript UI features (WebRTC softphone, workflow builder, AG Grid).',
    ],
    tech: ['Java 21', 'Spring Boot', 'Apache Kafka', 'PostgreSQL', 'Redis', 'Next.js', 'Docker'],
  },
  {
    company: 'SmartInternz',
    role: 'Full Stack Developer Intern',
    location: 'Remote',
    duration: 'May 2025 – July 2025',
    status: 'Completed',
    summary:
      'Developed a full-stack MERN social networking platform with secure authentication, media handling, and real-time messaging.',
    bullets: [
      'Built user profiles, media uploads, stories, and a dynamic feed using React.js, Node.js, Express.js, and MongoDB.',
      'Implemented JWT authentication, real-time messaging with Socket.io, and media storage using Multer and GridFS.',
    ],
    tech: ['React.js', 'Node.js', 'Express.js', 'MongoDB', 'Socket.io', 'JWT'],
  },
];

export const FEATURED_PROJECTS = [
  {
    id: 'task-ledger',
    title: 'Task Ledger',
    category: 'Full-Stack · Java / Spring Boot',
    featuredTag: 'Flagship SDE Project',
    problem:
      'Managing project tasks and task-linked expenses in separate tools makes it hard to track budgets and progress together.',
    whatIDid:
      'Built a full-stack productivity and expense platform using React 18, TypeScript, and Spring Boot 3.x with Controller–Service–Repository architecture across 5+ REST API modules, JWT auth with BCrypt hashing, DTO validation, password reset, and Docker containerization.',
    result:
      'Delivered a modular, containerized Spring Boot + PostgreSQL backend with role-safe auth and a live deployed frontend.',
    tech: ['React 18', 'TypeScript', 'Spring Boot', 'PostgreSQL', 'JWT', 'Docker'],
    image: null,
    diagramTitle: 'Task Ledger — Request Architecture',
    diagramSteps: [
      { label: 'Client', detail: 'React 18 + TS' },
      { label: 'Security', detail: 'JWT + BCrypt' },
      { label: 'Backend', detail: 'Spring Boot (5+ APIs)' },
      { label: 'Storage', detail: 'PostgreSQL · Docker' },
    ],
    diagramNote: 'Architecture diagram shown (live app opens on login screen).',
    demoUrl: 'https://task-ledger485.vercel.app/login',
    demoLabel: 'Live Demo (Login)',
    codeUrl: 'https://github.com/Haneesh-M/Task-Ledger',
  },
  {
    id: 'expense-sharing',
    title: 'Expense Sharing Application',
    category: 'Full-Stack · Backend & Algorithms',
    featuredTag: 'ACID & Graph Algorithms',
    problem:
      'Group expenses often produce rounding drift from floating-point math and unnecessarily tangled peer-to-peer repayments.',
    whatIDid:
      'Built a full-stack expense splitter (React, Node.js, Express.js, SQLite) with 3 split strategies and 6+ REST endpoints. Used integer arithmetic and ACID transactions to avoid precision bugs, plus a graph-based debt simplification algorithm.',
    result:
      'Eliminated floating-point calculation errors and minimized the total number of settlement transactions per group.',
    tech: ['React.js', 'Node.js', 'Express.js', 'SQLite', 'REST APIs'],
    image: expenseScreenshot,
    secondaryImage: splitLedgerScreenshot,
    imageAlt: 'Expense Sharing Application (Pulse Vault / Split Ledger) interface screenshot',
    demoUrl: 'https://expense-sharing-application-two.vercel.app/',
    demoLabel: 'Live Demo',
    codeUrl: 'https://github.com/Haneesh-M/Expense-Sharing-Application',
  },
  {
    id: 'social-media-app',
    title: 'Social Media App',
    category: 'Full-Stack · Real-Time (Internship)',
    featuredTag: 'Socket.io & JWT',
    problem:
      'Needed a cohesive web platform supporting secure accounts, rich media uploads, stories, and instant messaging.',
    whatIDid:
      'Built the MERN stack platform (React.js, Node.js, Express.js, MongoDB) during the SmartInternz internship with JWT authentication, Multer/GridFS media storage, dynamic feed updates, and Socket.io real-time chat.',
    result:
      'Shipped end-to-end real-time messaging, feed, and profile workflows with secure token-based access.',
    tech: ['React.js', 'Node.js', 'Express.js', 'MongoDB', 'Socket.io', 'JWT'],
    image: socialAppScreenshot,
    imageAlt: 'Social Media App feed and profile interface screenshot',
    demoUrl: 'https://drive.google.com/file/d/1NAJUWKlISWn1HISJHt1iStsJ0IJCkwZ7/view?usp=drive_link',
    demoLabel: 'Demo Video',
    codeUrl: 'https://github.com/Haneesh-M/Social-Media-App',
  },
  {
    id: 'flora-distribution',
    title: 'Flora Distribution System',
    category: 'Database Design · SQL Optimization',
    featuredTag: '~40% Faster Queries',
    problem:
      'Unnormalized flat records for 1,000+ Himalayan plant species caused data duplication and slow analytical queries.',
    whatIDid:
      'Designed a 3NF normalized MySQL relational schema with proper foreign-key constraints and indexes, paired with PHP/HTML CRUD workflows, and tuned slow JOIN and aggregation queries.',
    result:
      'Managed 1,000+ structured species records while cutting query execution time by ~40% through indexing and query tuning.',
    tech: ['MySQL', '3NF Schema', 'SQL Optimization', 'PHP'],
    image: null,
    diagramTitle: 'Flora Distribution — 3NF Relational Design',
    diagramSteps: [
      { label: 'Species', detail: 'PK · Family · Habitat' },
      { label: 'Locations', detail: 'PK · Region · Elevation' },
      { label: 'Distribution', detail: 'Indexed JOIN Table' },
      { label: 'Result', detail: '1000+ rows · ~40% faster' },
    ],
    diagramNote: 'Schema summary diagram (replaces earlier AI mockup).',
    demoUrl: null,
    demoLabel: null,
    codeUrl: 'https://github.com/Haneesh-M/Flora-Distribition',
  },
];

export const MORE_PROJECTS = [
  {
    title: 'Drone Pathfinding Simulation',
    tech: 'Python · Dijkstra · 3D',
    desc: 'Computes optimal obstacle-avoiding routes using Dijkstra’s algorithm.',
    url: 'https://github.com/Haneesh-M/Drone-Simulation',
  },
  {
    title: 'Hotel Management System',
    tech: 'HTML · CSS · JavaScript',
    desc: 'Responsive frontend for menu browsing, search, and interactive UI flows.',
    url: 'https://github.com/Haneesh-M/Hotel-Management-System',
  },
];

export const SKILL_GROUPS = [
  {
    title: 'Languages',
    items: ['Java (Java 21)', 'SQL', 'TypeScript', 'JavaScript', 'Python', 'C++'],
  },
  {
    title: 'Backend',
    items: ['Spring Boot', 'Spring Security', 'REST APIs', 'JPA / Hibernate', 'Apache Kafka', 'Node.js', 'Express.js'],
  },
  {
    title: 'Databases & Caching',
    items: ['PostgreSQL', 'Redis', 'MySQL', 'MongoDB', 'SQLite', 'Flyway'],
  },
  {
    title: 'Frontend',
    items: ['React.js', 'Next.js', 'Tailwind CSS', 'HTML5', 'CSS3'],
  },
  {
    title: 'Testing & Tools',
    items: ['Git', 'Docker', 'GitHub Actions', 'JUnit', 'Mockito', 'Maven', 'Postman'],
  },
];

export const ADDITIONAL_EXPOSURE =
  'Also worked with in production: ClickHouse, Resilience4j, Spring Retry, Caffeine, WebFlux, Quartz, Micrometer / Prometheus, HashiCorp Vault, TanStack Query, AG Grid, SIP.js.';

export const EDUCATION = {
  institution: 'Amrita School of Engineering, Coimbatore',
  degree: 'B.Tech — Computer Science and Engineering',
  duration: 'Sept 2022 – June 2026',
  location: 'Ettimadai, Tamil Nadu',
  cgpa: '7.68',
  coursework: ['Data Structures & Algorithms', 'Operating Systems', 'Computer Networks', 'OOP', 'DBMS', 'Computer Architecture'],
};

// Exact verified links from resume.pdf & resume-change.pdf (fixes swapped URLs from previous version)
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
