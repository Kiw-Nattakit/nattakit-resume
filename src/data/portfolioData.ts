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
      'Full-Stack Developer with 3+ years of experience delivering enterprise systems — from React + Vite (TypeScript) frontends to Rust DDD APIs (REST & GraphQL) backed by PostgreSQL. Below are the projects I have worked on, written up as case studies.',
    focusAreas: ['Enterprise Systems', 'Rust DDD APIs', 'Full-Stack Delivery'],
  },

  caseStudies: [
    {
      id: 'cs-hicrew',
      title: 'HiCrew — Satellite Internet Service Platform',
      subtitle: 'Satellite internet platform — React + Vite frontend and Rust DDD REST API',
      role: 'Full-Stack Developer (React · Rust DDD)',
      teamSize: 'Team of 2',
      period: '2023 — Present',
      confidential: true,
      summary:
        'Contributed to a specialized platform delivering satellite internet connectivity to corporate clients and mass-market users at sea, building the React + Vite (TypeScript) frontend and Rust RESTful APIs with Domain-Driven Design (DDD).',
      problem:
        'Deliver connectivity services to corporate clients and mass-market users at sea through a platform whose frontend and backend must stay modular and maintainable as business rules grow.',
      approach: [
        'Built frontend features with React + Vite (TypeScript) for corporate and mass-market user flows.',
        'Implemented backend RESTful APIs in Rust following Domain-Driven Design (DDD) principles.',
        'Separated core business rules from frameworks and infrastructure, and modeled domain entities, value objects and repository contracts.',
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
        'React + Vite (TypeScript) frontend consuming the Rust REST API.',
        'Domain layer — entities, value objects, domain errors, and repository traits (pure Rust).',
        'Application layer — use cases orchestrating workflows with input/output DTOs.',
        'Infrastructure layer — PostgreSQL persistence behind repository trait implementations and schema migrations.',
        'Presentation layer — Rust REST handlers with consistent domain-error to HTTP status mapping.',
      ],
      architectureLayers: [
        { name: 'Presentation', detail: 'React + Vite (TypeScript) frontend + Rust REST handlers' },
        { name: 'Application', detail: 'Use cases and input/output DTOs' },
        { name: 'Domain', detail: 'Entities, value objects, domain errors, repository traits (pure Rust)' },
        { name: 'Infrastructure', detail: 'PostgreSQL persistence, repository impls, migrations' },
      ],
      techStack: ['React + Vite (TypeScript)', 'Rust (DDD, RESTful API)', 'PostgreSQL'],
      results: [
        'Modular and maintainable full-stack platform — React + Vite (TypeScript) frontend, Rust DDD REST API and PostgreSQL.',
        'Clear separation of concerns between domain rules, use cases, and infrastructure.',
        'Services supporting both corporate and mass-market user flows.',
      ],
    },
    {
      id: 'cs-erp-be',
      title: 'ERP Central — Enterprise ERP System',
      subtitle: 'React + Vite frontend and Rust DDD REST API for enterprise ERP modules',
      role: 'Solo Full-Stack Developer',
      teamSize: 'Solo Developer',
      period: '2026 — Present',
      confidential: false,
      status: 'in-progress',
      repoUrl: 'https://github.com/Kiw-Nattakit/erp-be',
      summary:
        'Full-stack ERP platform currently in active development — React + Vite (TypeScript) frontend with a modular Rust REST backend applying Domain-Driven Design on PostgreSQL. Rebuilds ERP modules originally implemented with PHP (CodeIgniter 4).',
      problem:
        'ERP modules originally built with PHP (CodeIgniter 4) needed a modern, maintainable foundation where frontend and backend business rules stay independent of frameworks, HTTP handlers and database details as the system grows.',
      approach: [
        'Built the React + Vite (TypeScript) frontend for the ERP modules (Inventory, Warehouse, SKU, Supplier, Purchase, Transfer, Service Job, Data Center, HRM, Users).',
        'Structured the backend as a Rust Cargo workspace with one crate per ERP module plus a shared common crate.',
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
      title: 'ERP Old — Enterprise ERP System',
      subtitle: 'Inventory, Job Order & HRM modules built with PHP (CodeIgniter 4) and MySQL (MariaDB)',
      role: 'Solo Full-Stack Developer',
      teamSize: 'Solo Developer',
      period: '2023 — Present',
      confidential: true,
      summary:
        'Delivered full-stack features across core modules — Inventory Tracking, Job Order management, and Human Resource Management (HRM) — using PHP (CodeIgniter 4) and MySQL (MariaDB).',
      problem:
        'Core business operations — inventory tracking, job orders, and human resources — needed to live in one coherent system with reliable data flows.',
      approach: [
        'Delivered full-stack features across three core modules: Inventory Tracking, Job Order management, and Human Resource Management (HRM).',
        'Designed the MySQL (MariaDB) data model and APIs supporting inventory, job order, and HR workflows.',
        'Built backend administration panels and APIs using PHP (CodeIgniter 4).',
        'Standardized local development and production with Docker and Git.',
      ],
      challenges: [
        {
          challenge:
            'Three distinct business domains (Inventory, Job Orders, HR) had to live in one coherent system.',
          solution:
            'Modeled a shared relational MySQL (MariaDB) schema and delivered full-stack features module by module.',
        },
        {
          challenge:
            'Solo end-to-end ownership across backend, APIs, database, and deployment.',
          solution:
            'Built consistent application features in PHP (CodeIgniter 4) backed by a shared MySQL (MariaDB) schema.',
        },
        {
          challenge:
            'Keeping development and production environments consistent.',
          solution:
            'Containerized the stack with Docker and tracked changes with Git.',
        },
      ],
      architecture: [
        'PHP (CodeIgniter 4) application, admin panels and APIs.',
        'MySQL (MariaDB) relational schema modeled around inventory, job order, and HR entities.',
        'Dockerized environments for consistent development and deployment.',
      ],
      architectureLayers: [
        { name: 'Presentation', detail: 'PHP (CodeIgniter 4) pages, admin panels and controllers' },
        { name: 'Application', detail: 'Inventory, Job Order and HRM business workflows' },
        { name: 'Data', detail: 'MySQL (MariaDB) relational schema' },
        { name: 'Platform', detail: 'Dockerized environments + Git version control' },
      ],
      techStack: ['PHP (CodeIgniter 4)', 'MySQL (MariaDB)'],
      results: [
        'Three core ERP modules delivered end-to-end as a solo developer.',
        'Unified workflows for inventory, job orders, and human resources in one system.',
        'Consistent environments from local development to production.',
      ],
    },
    {
      id: 'cs-crm',
      title: 'Enterprise CRM System',
      subtitle: 'React + Vite frontend with a Rust DDD GraphQL backend',
      role: 'Full-Stack Developer & Business Analyst',
      teamSize: 'Team of 2',
      period: '2023 — Present',
      confidential: true,
      summary:
        'Spearheaded business requirements analysis and frontend implementation on React + Vite (TypeScript), collaborating on a Rust GraphQL backend built with Domain-Driven Design (DDD).',
      problem:
        'Business requirements from stakeholders had to be translated into clear CRM workflows and delivered as a usable enterprise frontend.',
      approach: [
        'Spearheaded business requirements analysis and translated stakeholder needs into application workflows.',
        'Built frontend features using React + Vite with TypeScript.',
        'Collaborated with the team on a Rust GraphQL API following Domain-Driven Design (DDD) and backed by PostgreSQL.',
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
            'Built reusable React + Vite (TypeScript) components and collaborated closely on the Rust GraphQL API integration.',
        },
        {
          challenge:
            'Keeping UI behavior aligned with backend data flows.',
          solution:
            'Coordinated frontend data requirements with GraphQL queries and a PostgreSQL-backed data model.',
        },
      ],
      architecture: [
        'React + Vite (TypeScript) single-page application with reusable business components.',
        'Rust GraphQL API following Domain-Driven Design (DDD) principles.',
        'PostgreSQL-backed data flows supporting CRM entities.',
      ],
      architectureLayers: [
        { name: 'Presentation', detail: 'React + Vite (TypeScript) SPA with reusable business components' },
        { name: 'API', detail: 'Rust GraphQL API (Domain-Driven Design)' },
        { name: 'Domain', detail: 'CRM entities, value objects, repository traits' },
        { name: 'Infrastructure', detail: 'PostgreSQL persistence and repositories' },
      ],
      techStack: ['React + Vite (TypeScript)', 'Rust (DDD, GraphQL)', 'PostgreSQL'],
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
