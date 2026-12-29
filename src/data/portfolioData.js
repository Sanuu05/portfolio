import savvyImg from '../components/img/savvy.webp';
import threejsImg from '../components/img/3d.webp';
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
    { num: 4, suffix: '+', label: 'Years Coding', accent: 'orange' },
    { num: 3, suffix: '+', label: 'Yrs Corporate', accent: 'cyan' },
    { num: 40, suffix: '%', label: 'Faster Load Times', accent: 'orange' },
    { text: 'iOS & Web', label: 'Store & Cloud Shipped', accent: 'cyan' },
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
    metric: { value: '-40%', label: 'App startup & load time reduction' },
    summary:
      'Engineered cross-platform iOS & Android applications, resolved deep native dependency conflicts, and owned App Store & Play Store production releases.',
    highlights: [
      'Cut mobile application load times by 40% via bundle splitting, memoization, and network optimization.',
      'Resolved complex native & JS package version conflicts across iOS Xcode and Android Gradle pipelines.',
      'Shipped compliant production releases to both the Apple App Store and Google Play Store.',
      'Built RESTful APIs with Node.js, Express.js, and MongoDB alongside React.js + Redux web portals.',
    ],
    stack: ['React Native', 'React.js', 'Redux', 'Node.js', 'Express.js', 'MongoDB', 'App Store', 'Play Store'],
  },
  {
    id: 'freelance',
    shortName: 'Freelance MERN',
    period: 'Nov 2021 – Mar 2023',
    badge: '1.5 Years',
    role: 'MERN Stack Developer',
    company: 'Independent Consulting',
    location: 'Remote',
    metric: { value: 'SOLID + AWS', label: 'Clean schemas & cloud deploys' },
    summary:
      'Architected and deployed full-stack client applications with normalized MongoDB schemas, SOLID-refactored TypeScript/JavaScript codebases, and AWS hosting.',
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
    title: 'Commerce & Interactive Experiences',
    description:
      'High-conversion storefronts, prescription portals, Razorpay/Stripe checkout flows, React Query server-state sync, and Three.js 3D configurators.',
    highlights: ['React Query', 'Razorpay & Stripe', 'Three.js 3D UI'],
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
      'Multi-tenant warehouse, inventory, and fulfillment SaaS platform built with Next.js 16, NestJS 11, Prisma ORM, and PostgreSQL — featuring organization-scoped RBAC, stock movement ledgers, suppliers, purchase orders, and full order lifecycles.',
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
    id: 'club-milli',
    title: 'Club Milli App',
    subtitle: 'On-Demand Laundry & Tracking',
    category: 'Mobile Apps',
    filterGroup: 'mobile',
    featured: true,
    accent: 'purple',
    mockupType: 'clubmilli',
    metricBadge: 'Live Order Tracking',
    summary:
      'Led React Native mobile development for a laundry service booking app with real-time order tracking and Node.js/Express/MongoDB API integration.',
    role: 'Lead React Native Developer',
    impact: [
      'Led mobile architecture for service scheduling, cart checkout, and real-time order status tracking.',
      'Integrated Node.js, Express, and MongoDB APIs cleanly with backend engineers.',
      'Improved customer visibility and pickup/delivery coordination across iOS and Android.',
    ],
    highlights: ['Led Mobile Dev', 'Live Order Tracking', 'MERN API Integration', 'iOS & Android'],
    skills: ['React Native', 'JavaScript', 'Redux', 'Node.js', 'Express.js', 'MongoDB'],
  },
  {
    id: 'pharmacy-web',
    title: 'Pharmacy E-Commerce & Rx Platform',
    subtitle: 'Healthcare Web Application',
    category: 'Full-Stack Web',
    filterGroup: 'web',
    featured: true,
    accent: 'cyan',
    mockupType: 'pharmacy',
    metricBadge: 'Next.js + React Query',
    summary:
      'Responsive e-commerce and prescription management platform built with Next.js and React Query for fast catalog search, cached server state, and secure ordering.',
    role: 'Frontend / Full-Stack Developer',
    impact: [
      'Used React Query for instant cached medicine search, background revalidation, and cart mutations.',
      'Implemented prescription upload & verification flows supporting secure checkout transactions.',
      'Optimized mobile responsiveness and page performance across pharmaceutical workflows.',
    ],
    highlights: ['Prescription Management', 'React Query Caching', 'SSR / SEO Ready', 'Secure Checkout'],
    skills: ['Next.js', 'React Query', 'TypeScript', 'Tailwind CSS', 'REST APIs'],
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
    subtitle: 'E-Commerce Jewelry Platform',
    category: 'Full-Stack Web',
    filterGroup: 'web',
    featured: false,
    accent: 'orange',
    image: savvyImg,
    liveUrl: 'https://savvysutra.shantanusaha.in',
    metricBadge: 'Full-Stack Build',
    summary:
      'Full-stack e-commerce jewelry storefront featuring authentication, Razorpay checkout, AWS Lambda/S3 media delivery, and an inventory admin dashboard.',
    role: 'Full-Stack Developer',
    impact: [
      'Integrated Razorpay payment verification, order lifecycle tracking, and admin inventory controls.',
      'Combined Next.js + Redux with AWS S3 & Lambda for fast asset delivery and serverless functions.',
    ],
    highlights: ['Razorpay Payments', 'Admin Dashboard', 'AWS S3 & Lambda'],
    skills: ['Next.js', 'Material UI', 'Redux', 'Node.js', 'Express.js', 'MongoDB', 'AWS Lambda', 'Razorpay'],
  },
  {
    id: 'shoe-3d',
    title: '3D Shoe Customization Studio',
    subtitle: 'Interactive Three.js Web App',
    category: '3D & Interactive',
    filterGroup: 'web',
    featured: false,
    accent: 'purple',
    image: threejsImg,
    liveUrl: 'https://shoecustomized.shantanusaha.in',
    githubUrl: 'https://github.com/Sanuu05/3D-Shoe-Customisation',
    metricBadge: 'Real-Time WebGL',
    summary:
      'Interactive 3D footwear configurator built with Three.js and React, enabling real-time color & material zone customization with smooth camera orbit controls.',
    role: 'Creator & Frontend Engineer',
    impact: [
      'Built real-time 3D mesh material switching and interactive camera orbit controls.',
      'Packaged with Vite + React + Material UI for fast loading and responsive controls.',
    ],
    highlights: ['Real-Time 3D', 'Mesh Material Switching', 'Open Source', 'Interactive UX'],
    skills: ['React.js', 'Three.js', 'Vite', 'Material UI'],
  },
];

export const OTHER_BUILDS = [
  'POS Web Apps',
  'Gym Management Systems',
  'Car Rental Platforms',
  'Custom E-Commerce Builds',
];

export const SKILL_GROUPS = [
  {
    id: 'Mobile',
    label: 'Mobile',
    tagline: 'Production iOS & Android engineering',
    items: [
      { name: 'React Native', level: 'Core', iconKey: 'reactnative' },
      { name: 'iOS App Store', level: 'Shipped', iconKey: 'apple' },
      { name: 'Google Play Store', level: 'Shipped', iconKey: 'android' },
      { name: 'Google Maps SDK', level: 'SDK', iconKey: 'maps' },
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
      { name: 'JavaScript (ES6+)', level: 'Core', iconKey: 'javascript' },
      { name: 'Redux / RTK', level: 'State', iconKey: 'redux' },
      { name: 'React Query', level: 'Data', iconKey: 'reactquery' },
      { name: 'Tailwind CSS', level: 'Styling', iconKey: 'tailwind' },
      { name: 'Material UI', level: 'UI Kit', iconKey: 'mui' },
      { name: 'Bootstrap', level: 'UI Kit', iconKey: 'bootstrap' },
      { name: 'HTML5 / CSS3 / SASS', level: 'Core', iconKey: 'sass' },
    ],
  },
  {
    id: 'Backend',
    label: 'Backend & APIs',
    tagline: 'Clean, scalable APIs & schemas',
    items: [
      { name: 'Node.js', level: 'Core', iconKey: 'nodejs' },
      { name: 'Express.js', level: 'Core', iconKey: 'express' },
      { name: 'NestJS', level: 'Framework', iconKey: 'nestjs' },
      { name: 'RESTful APIs', level: 'Architecture', iconKey: 'rest' },
      { name: 'GraphQL', level: 'API', iconKey: 'graphql' },
      { name: 'Prisma ORM', level: 'ORM', iconKey: 'prisma' },
    ],
  },
  {
    id: 'Databases',
    label: 'Databases & Caching',
    tagline: 'Relational, NoSQL & in-memory caching',
    items: [
      { name: 'MongoDB Atlas', level: 'NoSQL', iconKey: 'mongodb' },
      { name: 'PostgreSQL', level: 'SQL', iconKey: 'postgresql' },
      { name: 'Firebase', level: 'Realtime', iconKey: 'firebase' },
      { name: 'Redis', level: 'Caching', iconKey: 'redis' },
    ],
  },
  {
    id: 'Cloud',
    label: 'Cloud, DevOps & Tools',
    tagline: 'Deployment, containers & workflows',
    items: [
      { name: 'AWS', level: 'Cloud', iconKey: 'aws' },
      { name: 'Docker', level: 'Containers', iconKey: 'docker' },
      { name: 'Git & GitHub', level: 'VCS', iconKey: 'git' },
      { name: 'Postman', level: 'API QA', iconKey: 'postman' },
      { name: 'Netlify', level: 'Deploy', iconKey: 'netlify' },
    ],
  },
];

export const OFFERS = [
  {
    id: 'saas-portal',
    title: 'SaaS Platform / Client Portal',
    description:
      'Multi-tenant dashboards, admin panels, user roles, reports and secure authentication for your customers and team — Next.js, NestJS and PostgreSQL.',
    startingAt: 'Projects from \u20B950,000',
  },
  {
    id: 'react-native-app',
    title: 'React Native Mobile App',
    description:
      'iOS & Android apps for your product, store, service or operations team — connected to your APIs and shipped to both app stores.',
    startingAt: 'Scoped with your project',
  },
  {
    id: 'warehouse-dashboard',
    title: 'Warehouse / Inventory Dashboard',
    description:
      'A speciality area: stock visibility, dispatch tracking, client-wise reports and role-based logins for warehouse and logistics teams — built like VaultFlow.',
    startingAt: 'Projects from \u20B950,000',
  },
];

export const PROCESS_STEPS = [
  { id: 'discover', num: '01', title: 'Discover', description: 'A short call to understand your users, workflow and must-have features — then a clear scope and quote.' },
  { id: 'build', num: '02', title: 'Build', description: 'Weekly progress you can click through, not just status updates. Clean, typed, production-ready code.' },
  { id: 'launch', num: '03', title: 'Launch', description: 'Deployment, app-store submission and handover with documentation your team can actually use.' },
  { id: 'support', num: '04', title: 'Support', description: 'Fixes, small improvements and new features after launch, so the product keeps moving.' },
];

export const FAQS = [
  {
    q: 'What kind of projects do you take?',
    a: 'SaaS platforms, dashboards, client portals, mobile apps and e-commerce builds. Warehouse and inventory systems are a speciality, not the only thing I build.',
  },
  {
    q: 'How much does a project cost?',
    a: 'Projects start from \u20B950,000. The final quote depends on scope and is fixed after a short scoping call — no surprise charges later.',
  },
  {
    q: 'Can you work with our existing system?',
    a: 'Yes. I can build on your current APIs, database or design, or take a product from idea to launch end to end.',
  },
  {
    q: 'How fast will you reply?',
    a: 'I usually reply within one business day. Tell me what you are building and your timeline, and I will tell you honestly if I am the right fit.',
  },
];
