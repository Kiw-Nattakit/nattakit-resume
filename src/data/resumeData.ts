/**
 * =============================================================================
 * Resume Data — Single Source of Truth (Git-Driven Static Content)
 * =============================================================================
 * แก้ไขข้อมูลทั้งหมดของ Landing Page ที่ไฟล์นี้เท่านั้น
 * UI ทุกส่วนจะ Render ตามข้อมูลในไฟล์นี้อัตโนมัติ (ไม่ต้องแก้โค้ด Component)
 * เมื่อแก้ไขเสร็จให้ commit + push ขึ้น GitHub เพื่อ Auto-Deploy ขึ้น Cloudflare Pages
 * =============================================================================
 */

export type MetricIconKey = 'experience' | 'stack' | 'systems';

export interface PersonalInfo {
  brandLogoText: string;
  fullName: string;
  role: string;
  tagline: string;
  location: string;
  phone: string;
  email: string;
  resumePdfPath: string;
  githubUrl: string;
  /** ไม่บังคับ: ถ้าไม่ระบุ จะไม่แสดงลิงก์ LinkedIn บนหน้าเว็บ */
  linkedinUrl?: string;
}

export interface HighlightMetric {
  icon: MetricIconKey;
  label: string;
  description: string;
}

export interface SkillCategory {
  category: string;
  /** ระบุว่าเป็นกลุ่มที่กำลังศึกษา / คุ้นเคย (แสดงผลต่างจากกลุ่มหลัก) */
  isExploring?: boolean;
  skills: string[];
}

export interface ExperienceResponsibility {
  text: string;
  tags: string[];
}

export interface ExperienceItem {
  id: string;
  position: string;
  company: string;
  location: string;
  period: string;
  responsibilities: ExperienceResponsibility[];
}

export interface ProjectItem {
  id: string;
  name: string;
  description: string;
  tags: string[];
  isConfidential: boolean;
  /** ไม่บังคับ: ขนาดทีม / ลักษณะการทำงาน เช่น "Team of 2", "Solo Developer" */
  teamSize?: string;
  /** ไม่บังคับ: path รูปโปรเจกต์ (relative กับ BASE_URL หรือ URL เต็ม) — ถ้าไม่ระบุจะแสดง Placeholder */
  image?: string;
}

export interface EducationItem {
  id: string;
  degree: string;
  institution: string;
  graduated: string;
  gpa: string;
}

export interface CertificateItem {
  id: string;
  title: string;
  issuer: string;
  issueDate: string;
  credentialUrl?: string;
  skills?: string[];
}

export interface NavItem {
  key: string;
  label: string;
  href: string;
}

export interface ResumeData {
  personal: PersonalInfo;
  metrics: HighlightMetric[];
  summary: string;
  coreTechTags: string[];
  skills: SkillCategory[];
  experiences: ExperienceItem[];
  projects: ProjectItem[];
  education: EducationItem[];
  /** Read-only: แสดง Empty State อัตโนมัติเมื่อ Array ว่าง และ Render เป็น Grid เมื่อมีข้อมูล */
  certificates: CertificateItem[];
  navItems: NavItem[];
}

export const resumeData: ResumeData = {
  personal: {
    brandLogoText: '> NATTAKIT.DEV',
    fullName: 'NATTAKIT CHOTIWILAIWAN',
    role: 'Full-Stack Developer',
    tagline: 'Specializing in Scalable Web & Rust DDD',
    location: 'Nong Khai / Bangkok, Thailand',
    phone: '095-669-5752',
    email: 'ppzzaaqqzzaa@gmail.com',
    resumePdfPath: '/Nattakit_Chotiwilaiwan_Resume.pdf',
    githubUrl: 'https://github.com/Kiw-Nattakit',
  },

  metrics: [
    {
      icon: 'experience',
      label: '3+ Years Exp',
      description: 'Full-Stack Web & Enterprise Delivery',
    },
    {
      icon: 'stack',
      label: 'Full-Stack & DDD',
      description: 'React, TypeScript, Node.js, PHP & Rust',
    },
    {
      icon: 'systems',
      label: '3 Enterprise Systems',
      description: 'CRM, Satellite Platform & ERP Modules',
    },
  ],

  summary:
    'Results-driven Full-Stack Developer with over 3 years of professional experience specializing in scalable web applications, business analysis, and end-to-end software delivery. Proven track record in developing enterprise solutions including CRM platforms, satellite internet management systems, and comprehensive ERP modules (Inventory, Job Order, and HRM). Strong command of React, TypeScript, Node.js, PHP (CodeIgniter 4), and Rust (RESTful APIs & DDD architecture), combined with solid database design, containerization, and cross-functional workflow optimization.',

  coreTechTags: [
    'React',
    'TypeScript',
    'Node.js',
    'PHP (CodeIgniter 4)',
    'Rust',
    'PostgreSQL',
    'Docker',
  ],

  skills: [
    {
      category: 'Frontend',
      skills: ['JavaScript (ES6+)', 'TypeScript', 'React', 'HTML5', 'CSS3'],
    },
    {
      category: 'Backend',
      skills: ['Node.js', 'Express', 'PHP (CodeIgniter 4)', 'Rust (RESTful APIs & DDD)'],
    },
    {
      category: 'Architecture',
      skills: ['Domain-Driven Design (DDD)', 'Clean Architecture', 'Microservices'],
    },
    {
      category: 'API & Security',
      skills: ['REST API Design', 'GraphQL', 'Authentication (JWT / OAuth)'],
    },
    {
      category: 'Databases',
      skills: ['PostgreSQL', 'MySQL', 'Database Design', 'Indexing', 'Query Optimization'],
    },
    {
      category: 'Testing',
      skills: ['Unit Testing', 'Jest / Vitest', 'Rust (cargo test)'],
    },
    {
      category: 'DevOps & Tools',
      skills: ['Docker', 'Git', 'GitHub', 'Postman', 'Railway', 'AWS (Basic)'],
    },
    {
      category: 'Process & Collaboration',
      skills: ['Agile', 'Git Flow', 'Code Review', 'System Analysis', 'Requirement Gathering'],
    },
    {
      category: 'Familiarity / Exploring',
      isExploring: true,
      skills: ['Python', 'Go'],
    },
  ],

  experiences: [
    {
      id: 'exp-innostellar',
      position: 'Junior Full-Stack Developer',
      company: 'INNOSTELLAR COMPANY LIMITED',
      location: 'Bangkok, Thailand',
      period: 'August 2023 - Present (3+ years)',
      responsibilities: [
        {
          text: 'Designed, developed, and deployed robust business web features using React, TypeScript, and Node.js, backed by PostgreSQL.',
          tags: ['React', 'TypeScript', 'Node.js', 'PostgreSQL'],
        },
        {
          text: 'Architected and developed high-performance RESTful APIs using Rust adhering to Domain-Driven Design (DDD) principles to ensure modular, maintainable, and scalable enterprise backend logic.',
          tags: ['Rust', 'DDD', 'RESTful API'],
        },
        {
          text: 'Bridged business requirements and technical execution by translating stakeholder needs into streamlined application workflows.',
          tags: ['System Analysis', 'Workflow Optimization'],
        },
        {
          text: 'Developed and maintained backend administration panels and APIs using PHP (CodeIgniter 4) to support internal data management.',
          tags: ['PHP', 'CodeIgniter 4'],
        },
        {
          text: 'Streamlined local development and production deployments using Docker and Git version control for environment consistency.',
          tags: ['Docker', 'Git'],
        },
      ],
    },
  ],

  projects: [
    {
      id: 'proj-crm',
      name: 'Enterprise CRM System',
      description:
        'Spearheaded business requirements analysis and frontend implementation while collaborating on a Rust GraphQL backend service.',
      tags: ['React + Vite (TypeScript)', 'Rust (DDD, GraphQL)', 'PostgreSQL'],
      isConfidential: true,
      teamSize: 'Team of 2',
    },
    {
      id: 'proj-hicrew',
      name: 'HiCrew - Satellite Internet Service Platform',
      description:
        'Contributed to a specialized platform delivering satellite internet connectivity to corporate clients and mass-market users at sea, building the React + Vite (TypeScript) frontend and Rust RESTful APIs with Domain-Driven Design (DDD).',
      tags: ['React + Vite (TypeScript)', 'Rust (DDD, RESTful API)', 'PostgreSQL'],
      isConfidential: true,
      teamSize: 'Team of 2',
    },
    {
      id: 'proj-erp',
      name: 'Enterprise ERP System (Inventory, Job Order & HRM Modules)',
      description:
        'Delivered full-stack features across core modules using PHP (CodeIgniter 4) and MySQL (MariaDB): Inventory Tracking, Job Order management, and Human Resource Management (HRM).',
      tags: ['PHP (CodeIgniter 4)', 'MySQL (MariaDB)'],
      isConfidential: true,
      teamSize: 'Solo Developer',
    },
  ],

  education: [
    {
      id: 'edu-bachelor',
      degree: 'Bachelor of Engineering in Computer and Communication Engineering',
      institution: 'Rajabhat University, Udon Thani',
      graduated: 'January 2022',
      gpa: '3.02 / 4.00',
    },
    {
      id: 'edu-highschool',
      degree: 'High School - Science-Mathematics Program',
      institution: 'Pathumthep Witthayakarn School, Nong Khai',
      graduated: 'January 2018',
      gpa: '3.06 / 4.00',
    },
  ],

  // Read-only: เพิ่ม Certificate ใหม่ได้ตาม Schema ด้านล่าง แล้ว UI จะ Render เป็น Grid ทันที
  // { id: string, title: string, issuer: string, issueDate: string, credentialUrl?: string, skills?: string[] }
  certificates: [],

  navItems: [
    { key: 'about', label: 'About', href: '#about' },
    { key: 'experience', label: 'Experience', href: '#experience' },
    { key: 'certificates', label: 'Certificates', href: '#certificates' },
  ],
};

export default resumeData;
