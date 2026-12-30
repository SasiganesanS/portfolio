export const profile = {
  name: 'Sasiganesan S',
  role: 'Software Development Engineer — Backend',
  location: 'Erode, Tamil Nadu, India',
  email: 'Sasiganesh7421@gmail.com',
  phone: '+91 934-430-5986',
  github: 'https://github.com/SasiganesanS',
  linkedin: 'https://www.linkedin.com/in/sasiganesan-s', // Update with your exact LinkedIn slug if different
  companyUrl: 'https://prasklatechnology.com/en/about',
  summary:
    'Backend Software Development Engineer and Final-Year Integrated M.Tech (CSE) student (8.24 CGPA) with 6+ months of production experience at Praskla Technology, progressing from Backend Trainee to Core Developer. Proven track record architecting and delivering 6+ scalable backend systems across healthcare staffing, team project management, retail operations, and serverless e-commerce.',
}

export const experience = [
  {
    company: 'Praskla Technology',
    companyUrl: 'https://prasklatechnology.com/en/about',
    role: 'Software Development Engineer — Backend',
    subRole: 'Joined as Backend Trainee (6-Month Stipendiary Internship) → Promoted to Core Developer',
    period: 'July 2026 – Present',
    highlights: [
      'Selected as a core Software Development Engineer (featured on prasklatechnology.com/en/about), contributing to 6+ production projects.',
      'Selma Health (NestJS, Prisma, PostgreSQL, AWS): Built candidate-first nurse/agency matching, shift qualification and hourly-rate filtering, real-time SSE shift sync, and cross-platform auth guards blocking deleted-user logins across web and mobile.',
      'Devlane (Go, TypeScript, PostgreSQL, MinIO, Docker): Engineered bidirectional Atlas/ERPNext project sync, role-based project/search permissions, GitHub repo file-tagging in discussions, assignment notifications, and local disk fallback when MinIO is unavailable.',
      'Client & Business Platforms (Node.js, Spring Boot, Nodemailer, Cloudflare): Developed RESTful APIs, RBAC, and pre-signed Cloudflare R2 upload pipelines across retail (SalesApp) and serverless e-commerce (Sibling), plus automated Nodemailer SMTP workflows and Cloudflare Workers deployments (Ärzteportal Süd).',
    ],
  },
]

export const education = {
  institution: 'Erode Sengunthar Engineering College',
  degree: 'M.Tech Computer Science & Engineering (5-Year Integrated)',
  period: 'Sep 2022 – Present (10th Semester)',
  cgpa: '8.24 / 10 (up to 8th sem)',
}

export const companyCaseStudies = [
  {
    title: 'Selma Health',
    subtitle: 'Enterprise Healthcare Staffing & Verification Platform',
    badge: 'Production · Private Repo',
    summary:
      'Healthcare staffing platform connecting hospitals, nursing agencies, and nurses with real-time shift coordination and strict multi-platform access control.',
    architecture: [
      'Real-time Server-Sent Events (SSE) shift status synchronization (cancelled / dispatched)',
      'Candidate-first short profiles & agency-grouped nurse selection logic',
      'Shift matching filters: distance cleanup, weekend/holiday flags, secondary qualifications, min hourly rate',
      'Cross-platform auth guards blocking deleted-user logins across web and mobile',
    ],
    stack: ['NestJS', 'TypeScript', 'Next.js', 'Prisma ORM', 'PostgreSQL', 'AWS', 'Docker'],
  },
  {
    title: 'Devlane',
    subtitle: 'Team Issue Tracking & Project Management Platform',
    badge: 'Production · Private Repo',
    summary:
      'Collaborative engineering workspace for organizing issues, cycles, and modules with external ERP synchronization and resilient file storage.',
    architecture: [
      'Bidirectional Atlas & ERPNext project sync with manual trigger endpoints & lead-role mapping',
      'Role-based project/search permissions and member UI gating with assignment notifications',
      'MinIO object storage integration with automatic local disk fallback when MinIO is unavailable',
      'GitHub repository file-tagging and line-range previews inside issue discussions',
    ],
    stack: ['Go', 'TypeScript', 'Next.js', 'PostgreSQL', 'Redis', 'MinIO', 'Docker'],
  },
  {
    title: 'Ärzteportal Süd',
    subtitle: 'Healthcare & Doctor Recruitment Portal',
    badge: 'Production · Cloudflare Workers',
    summary:
      'German medical recruitment portal enabling verified doctor and staffing placement applications with automated dual-email SMTP pipelines.',
    architecture: [
      'Nodemailer SMTP integration with dual-email templates for applicants and admins',
      'Validated multi-step doctor & staffing forms with date constraints',
      'Next.js 16 App Router deployment on Cloudflare Workers via @opennextjs/cloudflare',
    ],
    stack: ['Next.js 16', 'TypeScript', 'Nodemailer', 'Cloudflare Workers', 'Wrangler'],
  },
]

export const publicProjects = [
  {
    title: 'Sibling E-Commerce Backend',
    subtitle: 'Serverless E-Commerce Architecture',
    category: 'Node.js / AWS',
    repo: 'https://github.com/SasiganesanS/sibling-shoe-BE',
    summary:
      'Production-grade serverless e-commerce backend built across 11 modular AWS Lambda handlers with single-table DynamoDB design and Cloudflare R2 media uploads.',
    highlights: [
      '11 handler modules: auth, products, categories, cart, orders, payments, coupons, occasions, carousels, uploads, audit',
      'AWS Cognito JWT authentication with group-based admin RBAC and strict user data isolation',
      'Pre-signed URL uploads to Cloudflare R2 (S3-compatible) and comprehensive audit logging',
    ],
    stack: ['Node.js 20', 'AWS Lambda', 'API Gateway', 'DynamoDB', 'Cognito', 'Cloudflare R2', 'Jest'],
  },
  {
    title: 'SalesApp Backend',
    subtitle: 'Retail & Inventory Management API',
    category: 'Node.js / AWS',
    repo: 'https://github.com/SasiganesanS/SalseApp',
    summary:
      'Modular NestJS backend powering retail sales, barcode scanning, inventory tracking, PDF invoicing, and analytics dashboards.',
    highlights: [
      '13 domain modules: auth, users, products, categories, inventory, barcode, transactions, invoice, reports, dashboard, notifications, audit, health',
      'Prisma ORM with MySQL, rate limiting (@nestjs/throttler), Helmet security, and Swagger API docs',
      'PDF invoice generation (PDFKit), Firebase notifications, Winston/CloudWatch logging, Docker + Nginx + PM2',
    ],
    stack: ['NestJS 10', 'TypeScript', 'Prisma ORM', 'MySQL', 'Docker', 'Nginx', 'Swagger', 'PDFKit'],
  },
  {
    title: 'SecureXam',
    subtitle: 'Containerized Online Examination System',
    category: 'Java / Spring Boot',
    repo: 'https://github.com/SasiganesanS/SecureXam',
    summary:
      'Full-stack secure online examination backend featuring JWT authentication, role-based access control, timed exam lifecycles, and result analytics.',
    highlights: [
      'Spring Security + JJWT stateless authentication and role-based access control',
      'Spring Data JPA with MySQL & PostgreSQL support and bean validation',
      'OpenAPI/Swagger UI (springdoc) and multi-service Docker Compose setup',
    ],
    stack: ['Java 17', 'Spring Boot', 'Spring Security', 'JWT', 'JPA', 'MySQL', 'PostgreSQL', 'Docker'],
  },
  {
    title: 'Revive Holidays',
    subtitle: 'Travel Booking Management System',
    category: 'Java / Spring Boot',
    repo: 'https://github.com/SasiganesanS/revive-holidays-backend1',
    summary:
      'Travel booking management system where customers submit travel enquiries and package bookings while admins manage statuses, export reports, and receive automated SMTP emails.',
    highlights: [
      'RESTful booking and enquiry management APIs built with Spring Boot',
      'Automated SMTP email notifications for customer enquiries and admin alerts',
    ],
    stack: ['Java', 'Spring Boot', 'REST APIs', 'SMTP'],
  },
]

export const skillGroups = [
  {
    title: 'Languages',
    items: ['Java (17+)', 'TypeScript', 'JavaScript (Node.js)', 'Go', 'Python', 'SQL'],
  },
  {
    title: 'Frameworks',
    items: ['NestJS', 'Spring Boot', 'Serverless Framework (AWS Lambda, API Gateway)', 'Spring Security', 'React', 'Flutter'],
  },
  {
    title: 'Databases & Storage',
    items: ['PostgreSQL', 'MySQL', 'AWS DynamoDB', 'Redis', 'Prisma ORM', 'MinIO', 'Cloudflare R2 / AWS S3'],
  },
  {
    title: 'Cloud, Auth & DevOps',
    items: ['JWT', 'AWS Cognito', 'RBAC', 'Docker', 'Cloudflare Workers', 'Swagger / OpenAPI', 'Postman', 'Git & GitHub', 'IntelliJ IDEA', 'VS Code'],
  },
]
