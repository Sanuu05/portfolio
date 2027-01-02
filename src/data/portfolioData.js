import savvyImg from '../components/img/savvy.webp';
import vaultflowImg from '../components/img/vaultflow.jpg';

export const PROFILE = {
  name: 'Shantanu Saha',
  role: 'Full-Stack & React Native Developer',
  currentCompany: 'Trellisys.Net Pvt. Ltd. / Antz Systems',
  location: 'Yelahanka, Bengaluru, India',
  email: 'shantanusaha.work@gmail.com',
  website: 'https://shantanusaha.in',
  phone: '+91 7001729996',
  resumePath: '/Shantanu_Saha_Resume.pdf',
  socials: {
    whatsapp: 'https://api.whatsapp.com/send/?phone=917047416015&text&app_absent=0',
    linkedin: 'https://www.linkedin.com/in/shantanu-saha-developer/',
    github: 'https://github.com/Sanuu05',
    telegram: 'https://t.me/sanuu_mern',
  },
  stats: [
    { num: 3, suffix: '+', label: 'Years Professional Experience', accent: 'orange' },
    { text: 'iOS & Android', label: 'Apps Shipped to Stores', accent: 'orange' },
  ],
};

export const EXPERIENCE = [
  {
    id: 'trellisys',
    shortName: 'Trellisys.Net / Antz',
    period: 'Dec 2025 – Present',
    badge: 'Current Role',
    role: 'Software Engineer & Full-Stack Developer',
    company: 'Trellisys.Net Pvt. Ltd. / Antz Systems',
    location: 'Yelahanka, Bengaluru',
    metric: { value: 'Mobile → SaaS', label: 'End-to-end module ownership' },
    summary:
      'Joined as a React Native Developer on the Vantara Zoo Management App and transitioned into Full-Stack feature development on an enterprise SaaS platform.',
    highlights: [
      'Own end-to-end delivery of new SaaS modules — from data modeling and APIs through responsive UI.',
      'Built clinical & facility workflows for the Antz Systems / Vantara mobile ecosystem across iOS and Android.',
      'Profile and optimize rendering, memory usage, and network calls to keep interactions snappy at scale.',
      'Mentor junior engineers through code reviews, pair programming, and TypeScript best practices.',
    ],
    stack: ['React Native', 'Next.js', 'TypeScript', 'NestJS', 'GraphQL', 'Prisma', 'PostgreSQL', 'Redux Toolkit'],
  },
  {
    id: 'desun',
    shortName: 'Desun Technology',
    period: 'May 2023 – Nov 2025',
    badge: '2.5 Years',
    role: 'React Native Developer',
    company: 'Desun Technology Pvt. Ltd.',
    location: 'India',
    metric: { value: 'iOS & Android', label: 'Production store releases' },
    summary:
      'Engineered cross-platform iOS & Android applications, resolved deep native dependency conflicts, and owned App Store & Play Store production releases.',
    highlights: [
      'Improved mobile startup and load performance via bundle splitting, memoization, and network optimization.',
      'Resolved complex native & JS package version conflicts across iOS Xcode and Android Gradle pipelines.',
      'Shipped compliant production releases to both the Apple App Store and Google Play Store.',
      'Built RESTful APIs with Node.js, Express.js, and MongoDB alongside React.js + Redux web portals.',
    ],
    stack: ['React Native', 'React.js', 'Redux', 'Node.js', 'Express.js', 'MongoDB', 'App Store', 'Play Store'],
  },
  {
    id: 'mern',
    shortName: 'MERN Development',
    period: 'Nov 2021 – Mar 2023',
    badge: '1.5 Years',
    role: 'MERN Stack Developer',
    company: 'Full-Stack Project Work',
    location: 'Remote',
    metric: { value: 'SOLID + AWS', label: 'Clean schemas & cloud deploys' },
    summary:
      'Architected and deployed full-stack applications with normalized MongoDB schemas, SOLID-refactored TypeScript/JavaScript codebases, and AWS hosting.',
    highlights: [
      'Designed indexed MongoDB schemas tailored for fast aggregation and predictable query performance.',
      'Refactored legacy JS/TS codebases using SOLID principles to improve testability and maintainability.',
      'Built scalable REST APIs with Node.js & Express and deployed production builds on AWS.',
      'Delivered responsive, cross-browser interfaces using React, HTML5, CSS3, SASS, and Bootstrap.',
    ],
    stack: ['MongoDB', 'Express.js', 'React.js', 'Node.js', 'TypeScript', 'AWS', 'SASS'],
  },
  {
    id: 'education',
    shortName: 'B.E. Degree',
    period: 'Graduated 2020',
    badge: 'Distinction',
    role: 'Bachelor of Engineering (B.E.)',
    company: 'Sathyabama Institute of Science & Technology',
    location: 'Chennai, Tamil Nadu',
    metric: { value: 'First Class', label: 'With Distinction · 2020' },
    summary:
      'Completed Bachelor of Engineering with First Class with Distinction, building strong analytical, systems thinking, and problem-solving foundations.',
    highlights: [
      'Graduated in 2020 with First Class with Distinction honors.',
      'Built core foundations in algorithms, software systems, and engineering mathematics.',
      'Transitioned immediately into full-stack JavaScript, TypeScript, and mobile product engineering.',
    ],
    stack: ['Engineering Foundations', 'Systems Thinking', 'Algorithms', 'Problem Solving'],
  },
];

export const SERVICES = [
  {
    id: 'saas',
    num: '01',
    title: 'Enterprise SaaS & Full-Stack Web',
    description:
      'Multi-tenant web platforms engineered with Next.js, React, TypeScript, NestJS, GraphQL, and Prisma — typed end-to-end from schema to UI.',
    highlights: ['Next.js & TypeScript', 'NestJS & GraphQL', 'Prisma & PostgreSQL'],
  },
  {
    id: 'mobile',
    num: '02',
    title: 'Production React Native Apps',
    description:
      'Cross-platform iOS & Android apps shipped to the Apple App Store and Google Play Store — featuring Google Maps SDKs and profiled for rapid startup.',
    highlights: ['App Store & Play Store', 'Google Maps SDK', 'Performance Profiling'],
  },
  {
    id: 'apis',
    num: '03',
    title: 'APIs, Caching & Cloud Infra',
    description:
      'Resilient REST & GraphQL services backed by Node.js, Express, MongoDB, PostgreSQL, Redis caching, Docker containers, and AWS deployments.',
    highlights: ['REST & GraphQL', 'Redis Caching', 'AWS & Docker'],
  },
  {
    id: 'commerce',
    num: '04',
    title: 'Commerce Platforms',
    description:
      'Storefronts with Razorpay/Stripe checkout flows, order tracking, and React Query server-state sync.',
    highlights: ['React Query', 'Razorpay & Stripe', 'Order Tracking'],
  },
];

export const PROJECTS = [
  {
    id: 'vaultflow',
    title: 'VaultFlow — Multi-Tenant Inventory & Order SaaS',
    subtitle: 'Full-Stack SaaS · Next.js + NestJS + Prisma',
    category: 'Enterprise SaaS',
    filterGroup: 'enterprise',
    featured: true,
    accent: 'cyan',
    image: vaultflowImg,
    liveUrl: 'https://vaultflow-client-alpha.vercel.app',
    githubUrl: 'https://github.com/Sanuu05/vault-flow',
    secondaryGithubUrl: 'https://github.com/Sanuu05/vaultflow-client',
    metricBadge: 'Multi-Tenant SaaS · Demo on request',
    demoNote: 'The live app is login-protected. Ask me for a guided demo — screenshots and the case study below show the dashboard.',
    summary:
      'Warehouse teams lose track of stock across locations and orders. VaultFlow gives each organization one workspace for inventory, suppliers, purchase orders and order fulfilment — with role-based access and a full stock-movement audit trail. Built with Next.js, NestJS, Prisma and PostgreSQL.',
    problem:
      'Warehouse teams lose track of stock across locations, suppliers and orders, and need to know who changed what.',
    architecture:
      'Next.js + TypeScript dashboard → modular NestJS REST API (Passport JWT, RBAC) → Prisma → PostgreSQL, containerized with Docker. Each organization is an isolated tenant workspace.',
    challenges: [
      'Keeping reserved vs available stock correct across warehouses and order states.',
      'Enforcing tenant isolation and role permissions (OWNER, ADMIN, WAREHOUSE_STAFF) on every operation.',
      'Recording a stock-movement audit trail without slowing everyday inventory updates.',
    ],
    role: 'Full-Stack Creator & Architect',
    impact: [
      'Architected a multi-tenant PostgreSQL schema in Prisma tracking organizations, warehouses, reserved inventory, stock movement audit trails, suppliers, and purchase orders.',
      'Built a modular NestJS REST backend with Passport JWT authentication and role-based access control (OWNER, ADMIN, WAREHOUSE_STAFF) containerized with Docker.',
      'Engineered a typed Next.js + TypeScript dashboard with React Hook Form + Zod validation covering inventory, orders (Pending → Shipped), products, warehouses, and team management.',
    ],
    highlights: ['Multi-Tenant RBAC', 'Stock Audit Ledger', 'Order Lifecycle', 'Dockerized NestJS + Prisma'],
    skills: ['Next.js', 'TypeScript', 'NestJS', 'Prisma', 'PostgreSQL', 'JWT / RBAC', 'Zod', 'Docker'],
  },
  {
    id: 'vantara',
    title: 'Vantara Zoo Management App',
    subtitle: 'Reliance Vantara Initiative',
    category: 'Mobile Apps',
    filterGroup: 'enterprise',
    featured: true,
    accent: 'cyan',
    mockupType: 'vantara',
    metricBadge: '3,000-Acre Wildlife Center',
    summary:
      'Advanced wildlife care and facility management mobile platform serving Reliance Vantara’s rescue and rehabilitation center in Jamnagar, covering clinical workflows, asset tracking, and performance optimization.',
    problem:
      'Field and clinical teams at a large wildlife rescue centre need reliable mobile workflows for animal care, enclosures and assets, on both iOS and Android.',
    architecture:
      'React Native + TypeScript app with Redux Toolkit state, REST API integration, and shared cross-platform release pipelines for iOS and Android.',
    challenges: [
      'Keeping clinical and asset workflows fast and reliable in field conditions.',
      'Profiling render and network performance across two mobile platforms.',
      'Shipping stable releases with product, design and backend teams.',
    ],
    role: 'React Native Developer · Trellisys.Net / Antz Systems & Desun Technology',
    impact: [
      'Engineered clinical care workflows, animal health records, and field team protocols for daily operations.',
      'Implemented enclosure & asset management UI alongside render/network profiling across iOS and Android.',
      'Partnered with product, design, and backend teams to ship stable cross-platform mobile releases.',
    ],
    highlights: ['Clinical Workflows', 'Asset Management', 'Offline Reliability', 'Cross-Platform'],
    skills: ['React Native', 'TypeScript', 'Redux Toolkit', 'REST APIs', 'iOS & Android'],
  },
  {
    id: 'saas-platform',
    title: 'Enterprise SaaS Platform',
    subtitle: 'Trellisys.Net / Antz Systems',
    category: 'Enterprise SaaS',
    filterGroup: 'enterprise',
    featured: true,
    accent: 'orange',
    mockupType: 'saas',
    metricBadge: 'Full-Stack Module Ownership',
    summary:
      'Full-stack feature development for an enterprise SaaS platform — owning architecture, GraphQL/REST APIs, relational data models, and responsive React/Next.js workspaces.',
    problem:
      'Enterprise workflow modules need typed, maintainable full-stack delivery — from relational data models to responsive workspaces — without slowing the product team down.',
    architecture:
      'Next.js + TypeScript frontend, NestJS services, GraphQL/REST APIs, Prisma data layer on PostgreSQL, Redis where caching helps.',
    challenges: [
      'Owning a module end to end: schema, API contract, UI and production behaviour.',
      'Keeping GraphQL/REST contracts and frontend state clean as modules grow.',
      'Reviewing and mentoring while still delivering feature work.',
    ],
    role: 'Full-Stack Developer · Trellisys.Net Pvt. Ltd.',
    impact: [
      'Owned end-to-end delivery of enterprise workflow modules from database schema through production UI.',
      'Collaborated with backend & product leads while mentoring junior developers via code reviews.',
      'Improved dashboard responsiveness with clean state architecture and optimized query patterns.',
    ],
    highlights: ['End-to-End Ownership', 'Enterprise Workflows', 'Typed Full-Stack', 'Mentorship'],
    skills: ['Next.js', 'TypeScript', 'NestJS', 'GraphQL', 'Prisma', 'PostgreSQL', 'Redis'],
  },
  {
    id: 'auth-rbac-starter',
    title: 'Auth + RBAC Starter',
    subtitle: 'Backend API · Express + TypeScript',
    category: 'Backend & APIs',
    filterGroup: 'enterprise',
    featured: false,
    accent: 'cyan',
    mockupType: 'auth',
    liveUrl: 'https://auth.shantanusaha.in',
    githubUrl: 'https://github.com/Sanuu05/auth-rbac-starter',
    metricBadge: 'JWT Rotation · RBAC',
    summary:
      'Production-style authentication and role-based access control for Node.js APIs — short-lived JWT access tokens, refresh-token rotation with reuse detection, and admin / manager / user guards, built the way a SaaS auth layer should be.',
    problem:
      'Most SaaS auth layers get token rotation and 401-vs-403 semantics wrong, which creates real security holes.',
    architecture:
      'Express + TypeScript API: short-lived JWT access tokens, rotating refresh tokens stored as SHA-256 hashes, requireAuth/requireRole middleware, PostgreSQL schema behind a swappable store interface.',
    challenges: [
      'Detecting refresh-token reuse and revoking all sessions when it happens.',
      'Separating authentication (401) from authorization (403) consistently.',
      'Hardening every input with Zod, bcrypt, rate limiting and Helmet.',
    ],
    role: 'Creator & Backend Engineer',
    impact: [
      'Implemented JWT access tokens (15 min) with refresh-token rotation — refresh tokens stored only as SHA-256 hashes, and reuse of a rotated token revokes all sessions.',
      'Separated authentication from authorization with requireAuth (401) and requireRole (403) middleware for admin, manager, and user roles, with correct status codes throughout (400 / 401 / 403 / 404 / 409).',
      'Hardened the API with bcrypt password hashing, Zod validation on every input, rate limiting on auth endpoints, and Helmet headers — backed by a PostgreSQL schema.sql behind a swappable store interface.',
    ],
    highlights: ['Refresh-Token Rotation', 'Admin / Manager / User RBAC', '401 vs 403 Done Right', 'Rate Limiting + Zod'],
    skills: ['Node.js', 'Express.js', 'TypeScript', 'JWT', 'RBAC', 'Zod', 'PostgreSQL', 'bcrypt'],
  },
  {
    id: 'order-queue-service',
    title: 'Order Queue Service',
    subtitle: 'Microservices · Node.js + TypeScript',
    category: 'Backend & APIs',
    filterGroup: 'enterprise',
    featured: false,
    accent: 'orange',
    mockupType: 'queue',
    githubUrl: 'https://github.com/Sanuu05/order-queue-service',
    liveUrl: 'https://queue.shantanusaha.in',
    metricBadge: 'BullMQ · Redis · DLQ',
    summary:
      'Microservice-style order processing: an API service accepts orders instantly with 202 while worker services process them asynchronously from a Redis queue — with retries, exponential backoff, a dead-letter queue, and idempotency keys.',
    problem:
      'Order intake should stay fast even when processing is slow or fails; synchronous processing couples the two and loses work on failure.',
    architecture:
      'API service validates and enqueues, returns 202; BullMQ + Redis queue; worker services process with configurable concurrency. Docker Compose runs Redis + API + workers; in-memory driver for tests/demo.',
    challenges: [
      'Retries with exponential backoff and a dead-letter queue for exhausted jobs.',
      'Idempotency keys so duplicate requests never create a second job.',
      'Health, metrics and per-order status/event history for observability.',
    ],
    role: 'Creator & Backend Engineer',
    impact: [
      'Split order intake from processing — the API validates, checks the idempotency key, enqueues, and returns 202 immediately; workers pull jobs with configurable concurrency and scale by adding replicas.',
      'Built reliability patterns end to end: retry with exponential backoff (max 3 attempts), dead-letter queue for exhausted jobs, and duplicate Idempotency-Key requests returning the existing order with no second job.',
      'Ran the same queue interface on BullMQ + Redis in production mode (Docker Compose: Redis + API + 2 workers) and an in-memory driver for tests and the free demo, with /health, /metrics, and per-order status + event history.',
    ],
    highlights: ['Async 202 Processing', 'Retry + Dead-Letter Queue', 'Idempotency Keys', 'API + Worker Split'],
    skills: ['Node.js', 'TypeScript', 'BullMQ', 'Redis', 'Express.js', 'Docker', 'Microservices'],
  },
  {
    id: 'savvy-sutra',
    title: 'Savvy Sutra',
    subtitle: 'Live E-Commerce Jewellery Store',
    category: 'Full-Stack Web',
    filterGroup: 'web',
    featured: false,
    accent: 'orange',
    image: savvyImg,
    liveUrl: 'https://savvysutra.shantanusaha.in',
    metricBadge: 'Live Store · Production Fix Jan 2027',
    summary:
      'Live jewellery storefront with Razorpay checkout and a serverless AWS backend (React frontend, Lambda API). In Jan 2027 I diagnosed a production outage — a dead API domain in the frontend config plus CORS — and restored categories and products end to end.',
    problem:
      'A live jewellery store needs catalogue, checkout and orders working end to end — and when production broke, categories silently went blank.',
    architecture:
      'React + Redux storefront on Netlify, serverless AWS Lambda + API Gateway backend, Razorpay checkout and payment verification, admin inventory controls.',
    challenges: [
      'Diagnosing the Jan 2027 outage: a dead API domain in the real frontend config plus CORS, not the obvious config file.',
      'Restoring categories/products and verifying the live store end to end.',
      'Payment verification and order lifecycle tracking with Razorpay.',
    ],
    role: 'Full-Stack Developer',
    impact: [
      'Traced blank categories to the frontend calling a dead API domain from an unused-looking config file, fixed the config and CORS, and verified the live store end to end.',
      'Integrated Razorpay payment verification, order lifecycle tracking, and admin inventory controls.',
      'React + Redux frontend on Netlify with a serverless AWS Lambda / API Gateway backend.',
    ],
    highlights: ['Razorpay Payments', 'Admin Dashboard', 'AWS S3 & Lambda'],
    skills: ['React.js', 'Redux', 'Material UI', 'AWS Lambda', 'API Gateway', 'Razorpay'],
  },
];


export const SKILL_GROUPS = [
  {
    id: 'Mobile',
    label: 'Mobile',
    tagline: 'Production iOS & Android engineering',
    items: [
      { name: 'React Native', level: 'Core', iconKey: 'reactnative' },
      { name: 'App Store & Play Store', level: 'Shipped', iconKey: 'apple' },
    ],
  },
  {
    id: 'Frontend',
    label: 'Frontend',
    tagline: 'Modern typed UI & state architecture',
    items: [
      { name: 'React.js', level: 'Core', iconKey: 'react' },
      { name: 'Next.js', level: 'Core', iconKey: 'nextjs' },
      { name: 'TypeScript', level: 'Core', iconKey: 'typescript' },
      { name: 'Redux / RTK', level: 'State', iconKey: 'redux' },
    ],
  },
  {
    id: 'Backend',
    label: 'Backend',
    tagline: 'Clean, scalable APIs & schemas',
    items: [
      { name: 'Node.js', level: 'Core', iconKey: 'nodejs' },
      { name: 'Express.js', level: 'Core', iconKey: 'express' },
      { name: 'NestJS', level: 'Framework', iconKey: 'nestjs' },
      { name: 'GraphQL', level: 'API', iconKey: 'graphql' },
      { name: 'Prisma ORM', level: 'ORM', iconKey: 'prisma' },
    ],
  },
  {
    id: 'Databases',
    label: 'Database',
    tagline: 'Relational, NoSQL & in-memory caching',
    items: [
      { name: 'MongoDB Atlas', level: 'NoSQL', iconKey: 'mongodb' },
      { name: 'PostgreSQL', level: 'SQL', iconKey: 'postgresql' },
      { name: 'Redis', level: 'Caching', iconKey: 'redis' },
    ],
  },
  {
    id: 'Cloud',
    label: 'DevOps',
    tagline: 'Deployment, containers & workflows',
    items: [
      { name: 'AWS', level: 'Cloud', iconKey: 'aws' },
      { name: 'Docker', level: 'Containers', iconKey: 'docker' },
    ],
  },
];

export const EXPERTISE_AREAS = [
  {
    id: 'saas-portal',
    title: 'SaaS Platforms & Client Portals',
    description:
      'Multi-tenant dashboards, admin panels, user roles, reports and secure authentication — built end to end with Next.js, NestJS and PostgreSQL.',
    highlight: 'Next.js · NestJS · PostgreSQL',
  },
  {
    id: 'react-native-app',
    title: 'React Native Mobile Apps',
    description:
      'Production iOS & Android apps connected to robust APIs, with native release pipelines for both app stores.',
    highlight: 'iOS · Android · App Store releases',
  },
  {
    id: 'warehouse-dashboard',
    title: 'Warehouse & Inventory Systems',
    description:
      'A speciality area: stock visibility, dispatch tracking, client-wise reports and role-based access for warehouse and logistics operations — like VaultFlow.',
    highlight: 'Inventory · Dispatch · Role-based access',
  },
];


export const FAQS = [
  {
    q: 'What do you build best?',
    a: 'SaaS platforms, dashboards, client portals and mobile apps. Warehouse and inventory systems are a speciality, not the only thing I build.',
  },
  {
    q: 'What is your core stack?',
    a: 'Next.js, NestJS, TypeScript and PostgreSQL on the web; React Native for iOS and Android; Redis, queues and Docker where the system needs them.',
  },
];
