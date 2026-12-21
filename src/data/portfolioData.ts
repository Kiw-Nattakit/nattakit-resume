/**
 * =============================================================================
 * Portfolio Data — Single Source of Truth for /portfolio
 * =============================================================================
 * ข้อมูล Portfolio (Case Studies + Open Source) ทั้งหมดแก้ที่ไฟล์นี้
 * Component จะ Render ตามข้อมูลในไฟล์นี้อัตโนมัติ
 * =============================================================================
 */

import type { NavItem } from './resumeData';

export interface PortfolioProfile {
  eyebrow: string;
  headline: string;
  intro: string;
  focusAreas: string[];
}

export interface CaseStudyChallenge {
  challenge: string;
  solution: string;
}

export interface ArchitectureLayer {
  name: string;
  detail: string;
}

export interface CaseStudy {
  id: string;
  title: string;
  subtitle: string;
  role: string;
  teamSize: string;
  period: string;
  confidential: boolean;
  /** ไม่ระบุ = completed; ระบุ 'in-progress' เพื่อแสดง badge และหัวข้อ Current Progress */
  status?: 'completed' | 'in-progress';
  /** ลิงก์ repo สาธารณะ (ถ้ามี) */
  repoUrl?: string;
  summary: string;
  problem: string;
  approach: string[];
  challenges: CaseStudyChallenge[];
  architecture: string[];
  architectureLayers: ArchitectureLayer[];
  techStack: string[];
  results: string[];
}

export interface OpenSourceProject {
  id: string;
  name: string;
  description: string;
  repoUrl: string;
  highlights: string[];
  techStack: string[];
}

export interface PortfolioData {
  profile: PortfolioProfile;
  caseStudies: CaseStudy[];
  openSource: OpenSourceProject[];
  navItems: NavItem[];
}

export const portfolioData: PortfolioData = {
  profile: {
    eyebrow: 'PORTFOLIO // SELECTED WORK',
    headline: 'I build scalable web systems with clean architecture.',
    intro:
      'Full-Stack Developer with 3+ years of experience delivering enterprise systems — from React + TypeScript frontends to Rust REST APIs designed with Domain-Driven Design. Below are the projects I have worked on, written up as case studies.',
    focusAreas: ['Enterprise Systems', 'Rust DDD APIs', 'Full-Stack Delivery'],
  },

  caseStudies: [
    {
      id: 'cs-hicrew',
      title: 'HiCrew — Satellite Internet Service Platform',
      subtitle: 'Backend REST APIs for maritime connectivity',
      role: 'Backend Developer (Rust · DDD)',
      teamSize: 'Team of 2',
      period: '2023 — Present',
      confidential: true,
      summary:
        'Contributed to a specialized platform delivering satellite internet connectivity to corporate clients and mass-market users at sea, implementing backend RESTful APIs with Domain-Driven Design (DDD).',
      problem:
        'Deliver connectivity services to corporate clients and mass-market users at sea through a platform whose backend must stay modular and maintainable as business rules grow.',
      approach: [
        'Implemented backend RESTful APIs in Rust following Domain-Driven Design (DDD) principles.',
        'Separated core business rules from frameworks and infrastructure so logic stays modular and testable.',
        'Modeled domain entities and value objects, defined repository contracts, and exposed use cases through HTTP handlers.',
      ],
      challenges: [
        {
          challenge:
            'Business rules for maritime connectivity services needed to stay maintainable as requirements evolved.',
          solution:
            'Structured the backend in 4 DDD layers so domain logic remains independent of HTTP handlers, Rust frameworks, and database details.',
        },
        {
          challenge:
            'API behavior had to stay consistent for corporate clients and mass-market user flows alike.',
          solution:
            'Organized workflows as explicit use cases with consistent domain-error to HTTP status mapping.',
        },
        {
          challenge:
            'Delivering backend features continuously within a small 2-person team.',
          solution:
            'Kept modules cohesive and boundaries clear between domain, application, and infrastructure layers.',
        },
      ],
      architecture: [
        'Domain layer — entities, value objects, domain errors, and repository traits (pure Rust).',
        'Application layer — use cases orchestrating workflows with input/output DTOs.',
        'Infrastructure layer — PostgreSQL persistence behind repository trait implementations and schema migrations.',
        'Presentation layer — REST handlers with consistent domain-error to HTTP status mapping.',
      ],
      architectureLayers: [
        { name: 'Presentation', detail: 'REST handlers, routing, HTTP error mapping' },
        { name: 'Application', detail: 'Use cases and input/output DTOs' },
        { name: 'Domain', detail: 'Entities, value objects, domain errors, repository traits (pure Rust)' },
        { name: 'Infrastructure', detail: 'PostgreSQL persistence, repository impls, migrations' },
      ],
      techStack: ['Rust', 'RESTful API', 'Domain-Driven Design', 'PostgreSQL', 'Docker', 'Git'],
      results: [
        'Modular and maintainable enterprise backend logic built for evolving requirements.',
        'Clear separation of concerns between domain rules, use cases, and infrastructure.',
        'Backend services supporting both corporate and mass-market user flows.',
      ],
    },
    {
      id: 'cs-erp-be',
      title: 'ERP Central API — Rust DDD Backend',
      subtitle: 'Modular Domain-Driven Design rewrite of an enterprise ERP backend',
      role: 'Solo Backend Developer',
      teamSize: 'Solo Developer',
      period: '2026 — Present',
      confidential: false,
      status: 'in-progress',
      repoUrl: 'https://github.com/Kiw-Nattakit/erp-be',
      summary:
        'Public Rust backend for an enterprise ERP system, currently in active development. Rebuilds ERP modules — originally implemented with PHP (CodeIgniter) — as a modular Rust workspace applying Domain-Driven Design, Axum, SeaORM and PostgreSQL.',
      problem:
        'ERP modules originally built with PHP (CodeIgniter) needed a modern, maintainable backend foundation where business rules stay independent of frameworks, HTTP handlers and database details as the system grows.',
      approach: [
        'Structured the backend as a Rust Cargo workspace with one crate per ERP module (Inventory, Warehouse, SKU, Supplier, Purchase, Transfer, Service Job, Data Center, HRM, Users) plus a shared common crate.',
        'Applied 4-layer DDD inside each module: domain, application, infrastructure and presentation.',
        'Exposed the modules through a single Axum REST API with an OpenAPI contract (openapi.yaml) and consistent error handling.',
        'Persisted data with SeaORM on PostgreSQL and versioned schema changes with 30+ migrations applied automatically on startup.',
        'Secured the API with JWT authentication, PBKDF2-HMAC-SHA256 password hashing and role-based module access.',
        'Added Docker Compose (PostgreSQL 16 + API) and GitHub Actions CI (fmt, clippy -D warnings, tests, migration boot and smoke tests).',
      ],
      challenges: [
        {
          challenge:
            'The ERP domain spans many bounded contexts (inventory, purchasing, service job orders, HRM, users) that must evolve independently.',
          solution:
            'Split the backend into a multi-crate Cargo workspace so each module owns its own domain, application, infrastructure and presentation layers.',
        },
        {
          challenge:
            'Keeping the database schema consistent while business rules matured across modules.',
          solution:
            'Versioned every schema change with SeaORM migrations (30+ files) and added CI that boots the API against fresh PostgreSQL 16 to verify migrations plus smoke flows.',
        },
        {
          challenge:
            'Building a secure multi-module enterprise API while still in active development.',
          solution:
            'Introduced JWT auth, PBKDF2 password hashing and role-based module permissions early so new modules plug into the same security model.',
        },
      ],
      architecture: [
        'Cargo workspace — one crate per bounded context plus a shared common crate.',
        'Domain layer — entities, value objects, domain errors, repository traits (pure Rust per module).',
        'Application layer — services/use cases and DTOs orchestrating business workflows.',
        'Infrastructure layer — SeaORM entities, PostgreSQL repositories, and versioned migrations.',
        'Presentation layer — Axum REST handlers and routing, documented with an OpenAPI contract.',
      ],
      architectureLayers: [
        { name: 'Presentation', detail: 'Axum REST handlers, routing, OpenAPI contract' },
        { name: 'Application', detail: 'Module services/use cases and DTOs' },
        { name: 'Domain', detail: 'Entities, value objects, domain errors, repository traits (pure Rust)' },
        { name: 'Infrastructure', detail: 'SeaORM entities/repositories, PostgreSQL, 30+ migrations' },
      ],
      techStack: [
        'Rust',
        'Axum',
        'SeaORM',
        'PostgreSQL',
        'JWT Auth',
        'OpenAPI',
        'Docker',
        'GitHub Actions',
      ],
      results: [
        'Public Cargo workspace with 10 domain modules + shared common crate in active development.',
        '30+ versioned migrations covering inventory, warehouse, purchasing, transfer, service job orders, HRM and users.',
        'REST API with JWT authentication, role-based module access and an OpenAPI contract.',
        'Docker Compose stack (PostgreSQL 16 + API) and GitHub Actions pipeline for fmt, clippy, tests, migration boot and smoke tests.',
      ],
    },
    {
      id: 'cs-erp',
      title: 'Enterprise ERP System',
      subtitle: 'Inventory, Job Order & HRM modules delivered end-to-end',
      role: 'Solo Full-Stack Developer',
      teamSize: 'Solo Developer',
      period: '2023 — Present',
      confidential: true,
      summary:
        'Delivered full-stack features across core modules: Inventory Tracking, Job Order management, and Human Resource Management (HRM).',
      problem:
        'Core business operations — inventory tracking, job orders, and human resources — needed to live in one coherent system with reliable data flows.',
      approach: [
        'Delivered full-stack features across three core modules: Inventory Tracking, Job Order management, and Human Resource Management (HRM).',
        'Designed the PostgreSQL data model and APIs supporting inventory, job order, and HR workflows.',
        'Built backend administration panels and APIs using PHP (CodeIgniter 4) and Node.js.',
        'Standardized local development and production with Docker and Git.',
      ],
      challenges: [
        {
          challenge:
            'Three distinct business domains (Inventory, Job Orders, HR) had to live in one coherent system.',
          solution:
            'Modeled a shared relational PostgreSQL schema and delivered full-stack features module by module.',
        },
        {
          challenge:
            'Solo end-to-end ownership across frontend, APIs, database, and deployment.',
          solution:
            'Reused business components in React + TypeScript and kept API layers consistent across Node.js and PHP (CodeIgniter 4).',
        },
        {
          challenge:
            'Keeping development and production environments consistent.',
          solution:
            'Containerized the stack with Docker and tracked changes with Git.',
        },
      ],
      architecture: [
        'React + TypeScript frontend organized into reusable business features.',
        'Node.js and PHP (CodeIgniter 4) services exposing REST endpoints.',
        'PostgreSQL relational schema modeled around inventory, job order, and HR entities.',
        'Dockerized environments for consistent development and deployment.',
      ],
      architectureLayers: [
        { name: 'Presentation', detail: 'React + TypeScript admin interface' },
        { name: 'Backend', detail: 'Node.js & PHP (CodeIgniter 4) REST APIs and admin panels' },
        { name: 'Data', detail: 'PostgreSQL schema for inventory, job orders and HR' },
        { name: 'Platform', detail: 'Dockerized environments + Git version control' },
      ],
      techStack: [
        'React',
        'TypeScript',
        'Node.js',
        'PHP (CodeIgniter 4)',
        'PostgreSQL',
        'Docker',
        'Git',
      ],
      results: [
        'Three core ERP modules delivered end-to-end as a solo developer.',
        'Unified workflows for inventory, job orders, and human resources in one system.',
        'Consistent environments from local development to production.',
      ],
    },
    {
      id: 'cs-crm',
      title: 'Enterprise CRM System',
      subtitle: 'From stakeholder requirements to streamlined workflows',
      role: 'Frontend Developer & Business Analyst',
      teamSize: 'Team of 2',
      period: '2023 — Present',
      confidential: true,
      summary:
        'Spearheaded business requirements analysis and frontend implementation while collaborating on backend service integration.',
      problem:
        'Business requirements from stakeholders had to be translated into clear CRM workflows and delivered as a usable enterprise frontend.',
      approach: [
        'Spearheaded business requirements analysis and translated stakeholder needs into application workflows.',
        'Implemented frontend features using React and TypeScript.',
        'Collaborated with the team on backend service integration for end-to-end delivery.',
      ],
      challenges: [
        {
          challenge:
            'Stakeholder requirements were broad and needed to become concrete application behavior.',
          solution:
            'Led requirements analysis and translated needs into streamlined workflows before implementation.',
        },
        {
          challenge:
            'Delivering an enterprise-grade frontend within a 2-person team.',
          solution:
            'Built reusable React + TypeScript components and collaborated closely on backend API integration.',
        },
        {
          challenge:
            'Keeping UI behavior aligned with backend data flows.',
          solution:
            'Coordinated frontend data requirements with REST services and PostgreSQL-backed APIs.',
        },
      ],
      architecture: [
        'React + TypeScript single-page application with reusable business components.',
        'REST integration between the frontend and backend services.',
        'PostgreSQL-backed data flows supporting CRM entities.',
      ],
      architectureLayers: [
        { name: 'Presentation', detail: 'React + TypeScript SPA with reusable business components' },
        { name: 'Integration', detail: 'REST API calls to backend services' },
        { name: 'Backend', detail: 'Business logic for CRM workflows' },
        { name: 'Data', detail: 'PostgreSQL-backed CRM data' },
      ],
      techStack: ['React', 'TypeScript', 'System Analysis', 'REST API', 'PostgreSQL'],
      results: [
        'Stakeholder requirements translated into streamlined end-to-end application workflows.',
        'Enterprise-grade frontend delivered within a 2-person team.',
      ],
    },
  ],

  openSource: [
    {
      id: 'oss-erp-be',
      name: 'erp-be — Enterprise ERP Backend',
      description:
        'Public Rust backend for an enterprise ERP system built with a modular Domain-Driven Design architecture — inventory, warehouse, purchasing, service job orders, HRM, data center and user modules behind one Axum REST API with PostgreSQL.',
      repoUrl: 'https://github.com/Kiw-Nattakit/erp-be',
      highlights: [
        'Rust Cargo workspace with 10 domain modules + shared common crate (Inventory, Warehouse, SKU, Supplier, Purchase, Transfer, Service Job, Data Center, HRM, Users).',
        '4-layer DDD inside each module: domain, application, infrastructure, presentation.',
        'Axum REST API + SeaORM + PostgreSQL with 30+ versioned migrations.',
        'JWT authentication with PBKDF2-HMAC-SHA256 password hashing and role-based module access.',
        'OpenAPI contract (openapi.yaml), design docs, Dockerfile and docker-compose for Postgres 16 + API.',
        'GitHub Actions CI: cargo fmt, clippy -D warnings, workspace tests, migration boot and smoke tests.',
      ],
      techStack: [
        'Rust',
        'Axum',
        'SeaORM',
        'PostgreSQL',
        'JWT Auth',
        'OpenAPI',
        'Docker',
        'GitHub Actions',
      ],
    },
  ],

  navItems: [
    { key: 'overview', label: 'Overview', href: '#overview' },
    { key: 'work', label: 'Case Studies', href: '#work' },
    { key: 'open-source', label: 'Open Source', href: '#open-source' },
    { key: 'contact', label: 'Contact', href: '#contact' },
  ],
};

export default portfolioData;
