export type ProjectCategory =
  | 'All'
  | 'AI & Full-Stack'
  | 'Cyber Security & Crypto'
  | 'Civic & Campus'
  | 'Systems & Labs';

export interface ProjectItem {
  id: string;
  title: string;
  subtitle: string;
  category: Exclude<ProjectCategory, 'All'>;
  secondaryCategory?: Exclude<ProjectCategory, 'All'>;
  timeframe: string;
  role: string;
  summary: string;
  problem: string;
  architecture: string;
  highlights: string[];
  metrics: { label: string; value: string }[];
  techStack: string[];
  liveUrl?: string;
  alternateLiveUrl?: string;
  repoUrl?: string;
  featured?: boolean;
}

export interface EducationItem {
  id: string;
  status: 'Pursuing' | 'Completed';
  degree: string;
  institution: string;
  affiliation: string;
  period: string;
  highlights: string[];
  coursework: string[];
}

export interface CertificationItem {
  id: string;
  title: string;
  issuer: string;
  date: string;
  credentialId?: string;
  details: string;
  tags: string[];
}

export interface AchievementItem {
  id: string;
  title: string;
  context: string;
  year: string;
  description: string;
  tag: string;
}

export interface CodingProfile {
  platform: string;
  handle: string;
  url?: string;
  primaryStat: string;
  breakdown: string;
  focus: string;
}

export interface SkillGroup {
  title: string;
  subtitle: string;
  items: string[];
}

export const PROFILE = {
  name: 'Harsh Sharma',
  monogram: 'HS',
  handle: 'Harshsharma-ui',
  headline: 'Cyber Security Student & Full-Stack Systems Builder',
  tagline:
    'Building security-conscious web platforms, AI-assisted clinical and financial tools, and hands-on cryptographic labs.',
  bio:
    'Diploma graduate in Computer Science & Engineering now pursuing a Lateral Entry B.Tech in CSE (Cyber Security) at Acropolis Institute of Technology & Research, Indore. Across academic capstones, 24-hour hackathons, and independent builds, I ship end-to-end TypeScript, React, Next.js, and Python/Flask applications backed by practical security engineering.',
  location: 'Indore, Madhya Pradesh, India',
  email: 'harshsharma81857@gmail.com',
  githubUrl: 'https://github.com/Harshsharma-ui',
  hackerrankUrl: 'https://www.hackerrank.com/profile/weilhaters',
  codechefUrl: 'https://www.codechef.com/users/nifty_olive_01',
  pursuingFocus: [
    'B.Tech CSE (Cyber Security) — Lateral Entry (2026–2029)',
    'Application Security, Cryptography & Penetration Testing',
    'AI-Integrated Full-Stack Architecture (TypeScript & Python)',
    'Data Structures & Competitive Algorithms in C++',
  ],
  heroStats: [
    { label: 'Live Vercel Apps', value: '6+' },
    { label: 'GitHub Repos', value: '13' },
    { label: 'DSA Problems', value: '41' },
    { label: 'Cisco NetAcad Certs', value: '2' },
  ],
};

export const PROJECTS: ProjectItem[] = [
  {
    id: 'ddi-cds',
    title: 'DDI-CDS',
    subtitle: 'AI-Powered Clinical Decision Support System',
    category: 'AI & Full-Stack',
    timeframe: '2025 – 2026',
    role: 'Diploma Major Project · Team Contributor',
    featured: true,
    liveUrl: 'https://ddi-clinic-app.vercel.app/',
    repoUrl: 'https://github.com/Harshsharma-ui/ddi_clinic-app',
    summary:
      'Clinical safety platform analyzing patient profiles, prescriptions, and medical histories in real time to flag severe drug-drug interactions, contraindications, and polypharmacy risk scores.',
    problem:
      'Polypharmacy and handwritten prescriptions frequently create overlooked drug-to-drug or drug-to-condition conflicts during clinical intake.',
    architecture:
      'Built a deterministic bidirectional O(N²) interaction engine paired with Gemini Vision OCR, camera-fallback capture, and brand-to-generic resolution across a structured pharmacological dataset.',
    highlights: [
      'Structured pharmacological knowledge base covering 110 medications and 25 medical conditions with safer alternative suggestions.',
      'Bidirectional pairwise interaction engine using alphabetical sorted hash keys in a Set to guarantee zero duplicate conflict alerts.',
      'Smart Prescription OCR supporting both live device camera capture (with automatic laptop/mobile fallback) and image upload.',
    ],
    metrics: [
      { label: 'Medications Indexed', value: '110' },
      { label: 'Medical Conditions', value: '25' },
      { label: 'Deployment', value: 'Vercel Live' },
    ],
    techStack: ['React 19', 'TypeScript', 'Vite 6', 'Tailwind CSS v4', 'Motion', 'Gemini Vision API'],
  },
  {
    id: 'budget-advisor-suite',
    title: 'Monthly Budget & Savings Advisor',
    subtitle: 'Personal Finance Platform + Interconnected Admin Backend',
    category: 'AI & Full-Stack',
    secondaryCategory: 'Cyber Security & Crypto',
    timeframe: 'Dec 2026',
    role: 'Full-Stack Architecture, Auth Security & UI Lead (Group 3)',
    featured: true,
    liveUrl: 'https://library-management-system-python-taupe.vercel.app/',
    repoUrl: 'https://github.com/Harshsharma-ui/library-management-system-python',
    summary:
      'Zero-bank-credential personal finance advisor and AI spending coach written in Python/Flask, interconnected with a separate private multi-admin analytics microservice via HMAC-signed telemetry.',
    problem:
      'Users need practical expense coaching and budget alerts without handing over sensitive banking credentials, while maintainers need secure cross-deployment telemetry on serverless hosting.',
    architecture:
      'Engineered a pure-Python FinanceDataFrame engine and encrypted Vercel Blob + HMAC-signed HTTP-only cookie state sync, communicating with an isolated companion admin service over signed REST ingestion.',
    highlights: [
      'Hardened user authentication using salted PBKDF2-SHA256 (600,000 iterations), 5-attempt brute-force lockout, CSRF protection, and XSS sanitization.',
      'Custom FinanceDataFrame supporting .filter(), .where(), .groupby_sum(), and sanitized CSV exports alongside a 50/30/20 AI Spending Advisor.',
      'Interconnected private companion admin service (monthly-advisor-admin) enforcing strict main-admin vs co-admin RBAC (403 checks) and HMAC telemetry verification.',
    ],
    metrics: [
      { label: 'Hash Iterations', value: '600k PBKDF2' },
      { label: 'Architecture', value: 'Dual-Repo Sync' },
      { label: 'Test Suite', value: 'Pytest Verified' },
    ],
    techStack: ['Python', 'Flask', 'PBKDF2-SHA256', 'HMAC Telemetry', 'Vercel Blob', 'Pytest'],
  },
  {
    id: 'citizen-connect',
    title: 'CitizenConnect (WD-02)',
    subtitle: 'Municipal Grievance Tracker & Geospatial Heatmap',
    category: 'Civic & Campus',
    timeframe: '2026',
    role: '24-Hour Hackathon MVP Builder',
    featured: true,
    liveUrl: 'https://citizen-grievance-tracker-new-rep.vercel.app/',
    repoUrl: 'https://github.com/Harshsharma-ui/Citizen-Grievance-Tracker-new-rep',
    summary:
      'Mobile-first municipal issue reporting portal with strict Citizen, Officer, and Admin RBAC, live Leaflet density heatmaps, and automated grievance lifecycle tracking.',
    problem:
      'Civic reporting systems often lack visual hotspot prioritization and role-isolated workflows between citizens submitting evidence and officers resolving tickets.',
    architecture:
      'Implemented a Supabase PostgreSQL schema with Row-Level Security (RLS) and realtime updates, coupled with Leaflet.heat density overlays and client-side Canvas media encoding.',
    highlights: [
      'Weighted real-time Leaflet.heat municipal density map highlighting civic issue severity and location clusters.',
      'Automated state-machine lifecycle (DRAFT -> SUBMITTED -> ASSIGNED -> IN_PROGRESS -> RESOLVED / REJECTED).',
      'Mobile-first responsive UX with 44px touch targets, dark mode, and cross-platform Windows/Vercel build optimizations.',
    ],
    metrics: [
      { label: 'RBAC Roles', value: '3 Portals' },
      { label: 'Backend', value: 'Supabase RLS' },
      { label: 'Build', value: '24h Hackathon' },
    ],
    techStack: ['React 19', 'TypeScript', 'Supabase', 'Leaflet.js', 'Tailwind CSS 4', 'Framer Motion'],
  },
  {
    id: 'campus-connect',
    title: 'CampusConnect',
    subtitle: 'Real-Time Smart College Notice Board (WD-E01)',
    category: 'Civic & Campus',
    timeframe: '2026',
    role: 'Hack-A-Sprint Developer',
    featured: true,
    liveUrl: 'https://campusconnect-final.vercel.app/',
    alternateLiveUrl: 'https://campconnect-smoky.vercel.app/',
    repoUrl: 'https://github.com/Harshsharma-ui/campusconnect_final',
    summary:
      'Real-time institutional notice board built for colleges, featuring Firestore live listeners, Firebase Auth admin controls, pinned alerts, and category-based filtering.',
    problem:
      'Important academic, exam, and placement announcements get buried across fragmented chat groups without urgency tagging or searchable archives.',
    architecture:
      'Connected React 19 UI portals with Firebase Firestore onSnapshot listeners for instant sync, Firebase Auth for admin publishing, and scheduled notice expiration.',
    highlights: [
      'Real-time Firestore onSnapshot synchronization pushes new or pinned notices to connected clients without page reloads.',
      'Multi-category filtering across Academic, Placement, Events, Scholarships, Sports, Hostel, and General tags.',
      'React Portal modal rendering, dark/light theme toggle, and browser alert notifications for urgent campus updates.',
    ],
    metrics: [
      { label: 'Sync Latency', value: 'Real-Time' },
      { label: 'Deployments', value: '2 Live Builds' },
      { label: 'Track', value: 'WD-E01' },
    ],
    techStack: ['React 19', 'TypeScript', 'Firebase Firestore', 'Firebase Auth', 'Tailwind CSS', 'Motion'],
  },
  {
    id: 'attendease',
    title: 'AttendEase',
    subtitle: 'Privacy-First QR Check-In & AI Event Suggester',
    category: 'AI & Full-Stack',
    timeframe: '2026',
    role: 'Full-Stack Developer',
    featured: true,
    liveUrl: 'https://attendease-mu.vercel.app/',
    repoUrl: 'https://github.com/Harshsharma-ui/studio',
    summary:
      'Next.js event check-in platform supporting up to 5,000 single-use lifetime QR passes and personalized AI event discovery powered by Google Genkit.',
    problem:
      'Event entry workflows frequently store unnecessary attendee PII or struggle to prevent QR pass reuse across multi-session campus events.',
    architecture:
      'Built Next.js App Router workflows combining jsQR camera scanning, bulk QR generation with JSZip export, one-time token invalidation, and Genkit AI recommendation flows.',
    highlights: [
      'Supports batch pre-generation and ZIP export of up to 5,000 lifetime single-use QR codes.',
      'Privacy-focused check-in validation invalidates scanned passes immediately to prevent duplicate entry without persisting sensitive PII.',
      'Integrated Google Genkit AI flow for personalized event filtering and Radix UI accessible components.',
    ],
    metrics: [
      { label: 'QR Batch Limit', value: '5,000 Codes' },
      { label: 'AI Engine', value: 'Google Genkit' },
      { label: 'Framework', value: 'Next.js' },
    ],
    techStack: ['Next.js', 'TypeScript', 'Google Genkit', 'Radix UI', 'jsQR', 'JSZip'],
  },
  {
    id: 'granthify-securelib',
    title: 'Granthify (SecureLib)',
    subtitle: 'Secure Library Management System',
    category: 'Cyber Security & Crypto',
    timeframe: 'Nov – Dec 2026',
    role: 'Full-Stack & Security Architect',
    repoUrl: 'https://github.com/Harshsharma-ui/library-management-system-python',
    summary:
      'Role-based library management platform built in Python/Flask with bcrypt hashing, QR member passes, multi-admin provisioning, and a 28-book interactive preview reader.',
    problem:
      'Academic library prototypes often overlook password hashing, SQL injection resistance, role isolation, and serverless WSGI sub-route preservation.',
    architecture:
      'Designed custom VercelPathFixer WSGI middleware for Flask serverless routing alongside bcrypt auth, SQLite/SQLAlchemy models, and a 3-theme responsive interface.',
    highlights: [
      'Implemented bcrypt password hashing, Admin vs Student RBAC, activity logging, and late-return fine calculation.',
      'Built a 28-book catalog featuring Index and Chapter 1 sample reading previews, command palette navigation, and QR passes.',
      'Preserved full Git commit history (2ab8890–ad93cff) before evolving the repository for Group 3 evaluation.',
    ],
    metrics: [
      { label: 'Catalog Size', value: '28 Books' },
      { label: 'Themes', value: '3 Modes' },
      { label: 'Security', value: 'bcrypt + RBAC' },
    ],
    techStack: ['Python', 'Flask', 'SQLite', 'bcrypt', 'WSGI Middleware', 'Bootstrap'],
  },
  {
    id: 'cryptovault',
    title: 'CryptoVault',
    subtitle: '9-Algorithm Classical Cryptography Lab',
    category: 'Cyber Security & Crypto',
    timeframe: '2026',
    role: 'Creator · Cyber Security Coursework',
    summary:
      'Interactive single-file cryptography laboratory implementing nine classical substitution, transposition, and matrix ciphers in a clean browser workspace.',
    problem:
      'Understanding classical cryptanalysis requires testing how different cipher families transform identical plaintexts under varying keys.',
    architecture:
      'Engineered zero-dependency client-side cipher implementations packaged as a self-contained HTML5 laboratory.',
    highlights: [
      'Implements Caesar, Monoalphabetic, Playfair, Vigenère, Vernam, Rail Fence, Hill Cipher, Block Cipher, and Atbash.',
      'Provides interactive plaintext input, cipher selection, and immediate encryption/decryption output.',
    ],
    metrics: [
      { label: 'Ciphers Built', value: '9 Algorithms' },
      { label: 'Runtime', value: 'Zero-Backend' },
    ],
    techStack: ['HTML5', 'CSS3', 'Vanilla JavaScript', 'Classical Cryptography'],
  },
  {
    id: 'encryption-forger',
    title: 'The Encryption Forger',
    subtitle: 'Symmetric Cryptography Workbench (AES · DES · RC4)',
    category: 'Cyber Security & Crypto',
    timeframe: 'Oct 2026',
    role: 'Creator · Cryptography Assignment',
    summary:
      'Client-side symmetric cipher studio encrypting and decrypting both raw text and binary files using AES, DES, and RC4 with SHA-256 key hardening.',
    problem:
      'Standard block ciphers fail or truncate keys inconsistently when users provide variable-length passphrases or upload non-ASCII files.',
    architecture:
      'Routes every user secret key through SHA-256 normalization (256-bit fixed digest) and reads uploaded files as Base64 Data URLs for lossless binary Uint8Array export.',
    highlights: [
      'SHA-256 passphrase normalization prevents short-key or block-size exceptions across AES, DES, and RC4.',
      'Supports both text payloads and lossless binary file encryption/decryption (.txt, .csv, and arbitrary files) via FileReader API.',
      'Handles invalid-key and corrupted-ciphertext negative test cases cleanly without leaking partial output.',
    ],
    metrics: [
      { label: 'Ciphers', value: 'AES · DES · RC4' },
      { label: 'Key Derivation', value: 'SHA-256' },
    ],
    techStack: ['JavaScript', 'CryptoJS', 'SHA-256', 'FileReader API', 'HTML5 / CSS3'],
  },
  {
    id: 'dsa-and-cpp-labs',
    title: 'Visual Array Simulator & EOI C++ Lab Suite',
    subtitle: 'Data Structures Visualizer + 50-Program Automated Harness',
    category: 'Systems & Labs',
    timeframe: 'Oct – Nov 2026',
    role: 'Developer & Automation Author',
    summary:
      'VS Code-themed interactive Array Operations Simulator paired with a Python + Playwright automation pipeline that compiles and captures 50 C++ lab programs.',
    problem:
      'Data structure beginners struggle to visualize contiguous memory address math, while printing 50 individual lab outputs wastes paper and manual effort.',
    architecture:
      'Combined step-by-step CSS transition tracing (800ms intervals) and mobile-safe horizontal layouts with a Playwright browser-rendering script generating 4-per-page A4 print sheets.',
    highlights: [
      'Array Simulator visualizes Insertion, Deletion, Replacement, Linear Search, and auto-sorted Binary Search with Base + Index × 4 hover tooltips.',
      'EOI Practical System compiles 50 C++ programs, captures terminal screenshots, builds an HTML viewer, and generates ink-saver A4 print PDFs.',
    ],
    metrics: [
      { label: 'C++ Programs', value: '50 Automated' },
      { label: 'Operations', value: '5 DSA Flows' },
    ],
    techStack: ['C++', 'Python', 'Playwright', 'HTML5', 'CSS3', 'Vanilla JavaScript'],
  },
];

export const EDUCATION: EducationItem[] = [
  {
    id: 'btech-cyber',
    status: 'Pursuing',
    degree: 'B.Tech in Computer Science & Engineering (Cyber Security)',
    institution: 'Acropolis Institute of Technology & Research (AITR), Indore',
    affiliation: 'RGPV, Bhopal · Lateral Entry (2nd Year / Batch 2025–2029)',
    period: '2026 – 2029 (Expected)',
    highlights: [
      'Admitted via Polytechnic Lateral Entry directly into Second Year CSE (Cyber Security, Section CY-3).',
      'Applying classroom theory directly into security-focused Python/TypeScript web platforms and cryptography labs.',
      'Published internal academic research paper on digital forensics technical reporting and ISO/IEC 27037 admissibility.',
    ],
    coursework: [
      'Object-Oriented Programming & Methodology (C++)',
      'Data Structures & Algorithms',
      'Symmetric & Classical Cryptography',
      'Digital Forensics & Cybercrime Reporting',
      'Technical Communication',
    ],
  },
  {
    id: 'diploma-cse',
    status: 'Completed',
    degree: 'Diploma in Computer Science & Engineering (3-Year)',
    institution: 'Shri Vaishnav Polytechnic College, Indore',
    affiliation: 'RGPV Polytechnic Wing, Bhopal · Enrollment 23019C04020',
    period: '2023 – May 2026',
    highlights: [
      'Graduated in May 2026 with 6th Semester SGPA 7.96 (Overall CGPA 6.31) and Strong Practical/Project Distinction.',
      'Earned Grade A in Major Project (DDI-CDS AI Clinical Decision Support System) and A+ in Seminar & Mobile Computing Practical.',
      'Entered via MP DTE Polytechnic Counseling 2023 with Common Merit Rank 2740.',
    ],
    coursework: [
      'Major Project (DDI-CDS)',
      'Artificial Intelligence',
      'Mobile Computing',
      'Free & Open Source Software (FOSS)',
      'Project Management',
      'Entrepreneurship & Start-ups',
    ],
  },
];

export const CERTIFICATIONS: CertificationItem[] = [
  {
    id: 'cisco-ethical-hacker',
    title: 'Ethical Hacker',
    issuer: 'Cisco Networking Academy',
    date: '23 Nov 2026',
    credentialId: 'b060c92a-c325-48c7-b80b-86dc8d5184e2',
    details:
      'Completed penetration-testing curriculum and final CTF capstone covering pre-engagement scoping, SQL injection, web directory exploitation, open Samba share analysis, and Wireshark packet forensics.',
    tags: ['Penetration Testing', 'SQLi', 'Wireshark', 'CTF Capstone'],
  },
  {
    id: 'cisco-python-1',
    title: 'Python Essentials 1',
    issuer: 'Cisco Networking Academy',
    date: '15 Nov 2026',
    credentialId: 'afc3cdde-ffe1-4508-8a58-31f38070fe7e',
    details:
      'Mastered core Python syntax, data structures, control flow, modular functions, and exception handling applied across Flask web backends and automation tooling.',
    tags: ['Python 3', 'Algorithms', 'Data Structures'],
  },
  {
    id: 'diploma-certs',
    title: 'Technical Foundations Suite',
    issuer: 'Diploma Academic & Skill Certifications',
    date: '2023 – 2026',
    details:
      'Completed foundational coursework certifications in Java Programming, Python Programming, Web Designing, and 3D Animation during Diploma CSE.',
    tags: ['Java', 'Python', 'Web Design', '3D Animation'],
  },
];

export const ACHIEVEMENTS: AchievementItem[] = [
  {
    id: 'hack-a-sprint',
    title: 'Hack-A-Sprint 2026 Builder',
    context: 'Cognoise × Opportunity Summit · Sri Aurobindo Group of Institutions, Indore',
    year: '2026',
    description:
      'Built and deployed functional full-stack prototypes (CitizenConnect & CampusConnect) tailored for 24-hour hackathon judging rubrics.',
    tag: 'Hackathon',
  },
  {
    id: 'cyber-forensics-paper',
    title: 'Cybercrime Forensics Technical Paper',
    context: 'AITR CSE (Cyber Security) · Academic Research',
    year: '2026',
    description:
      'Authored "The Importance of Technical Reports in Cybercrime Investigation", analyzing ISO/IEC 27037 evidentiary integrity, volatile memory capture, and judicial translation of technical artifacts.',
    tag: 'Research',
  },
  {
    id: 'offensive-sec-decks',
    title: 'Security Tooling Briefings: HIBP & Feroxbuster',
    context: 'Cyber Security Technical Presentations (20 Slides)',
    year: 'Dec 2026',
    description:
      'Created visual technical walkthrough decks covering Have I Been Pwned k-Anonymity breach architecture and Feroxbuster Rust-based recursive content discovery.',
    tag: 'Security Briefing',
  },
  {
    id: 'production-ship-record',
    title: '6+ Live Vercel Production Deployments',
    context: 'GitHub (@Harshsharma-ui) & Vercel Cloud',
    year: '2026',
    description:
      'Shipped full-stack React, Next.js, and Python/Flask applications across healthcare AI, civic-tech, personal finance, event QR security, and campus infrastructure.',
    tag: 'Shipping',
  },
];

export const CODING_PROFILES: CodingProfile[] = [
  {
    platform: 'LeetCode',
    handle: 'Problem Solving Progress',
    primaryStat: '20 Problems Solved',
    breakdown: '5 Easy · 13 Medium · 2 Hard · 82.8% Acceptance',
    focus: 'Dynamic Programming, Arrays, Backtracking, Binary Search, Tries, Sliding Window',
  },
  {
    platform: 'CodeChef',
    handle: '@nifty_olive_01',
    url: 'https://www.codechef.com/users/nifty_olive_01',
    primaryStat: '21 Problems Solved',
    breakdown: 'Active on Practice C++ Track',
    focus: 'C++ Algorithmic Problem Solving & Data Structures',
  },
  {
    platform: 'HackerRank',
    handle: '@weilhaters',
    url: 'https://www.hackerrank.com/profile/weilhaters',
    primaryStat: 'C++ & Logic Track',
    breakdown: 'Verified Profile · India',
    focus: 'C++ Foundations & Programming Challenges',
  },
];

export const SKILL_GROUPS: SkillGroup[] = [
  {
    title: 'Languages & Core CS',
    subtitle: 'Foundational programming and systems design',
    items: ['Python', 'C++', 'TypeScript', 'JavaScript (ES2022)', 'Java', 'SQL', 'HTML5 & CSS3', 'OOP & DSA'],
  },
  {
    title: 'Full-Stack Frameworks',
    subtitle: 'Modern interfaces and serverless APIs',
    items: ['React 19', 'Next.js', 'Flask', 'Vite 6', 'Tailwind CSS v4', 'Framer Motion', 'Radix UI', 'Express.js'],
  },
  {
    title: 'Security & Cryptography',
    subtitle: 'AppSec primitives and defensive/offensive labs',
    items: [
      'PBKDF2-SHA256 & bcrypt',
      'HMAC Signed Sync',
      'RBAC & Row-Level Security',
      'AES / DES / RC4',
      'Penetration Testing Labs',
      'Wireshark & Feroxbuster',
      'SQLi & Directory Recon',
      'ISO/IEC 27037 Reporting',
    ],
  },
  {
    title: 'Cloud, Databases & AI',
    subtitle: 'Deployment pipelines and vision/LLM integration',
    items: [
      'Vercel Serverless & Blob',
      'Git & GitHub',
      'Supabase (PostgreSQL)',
      'Firebase (Firestore/Auth)',
      'SQLite & SQLAlchemy',
      'Google Gemini Vision',
      'Google Genkit',
      'Leaflet.js & Playwright',
    ],
  },
];
