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
  image: string;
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
  metricBadge: string;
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
    'Diploma graduate in CSE now pursuing a Lateral Entry B.Tech in CSE (Cyber Security) at AITR, Indore. I build end-to-end TypeScript, React, Next.js, Python/Flask, and C++/IoT applications focused on clean architecture and practical security.',
  location: 'Indore, Madhya Pradesh, India',
  phone: '9340905977',
  phoneIntl: '+91 9340905977',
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
    { label: 'Apps & Labs Built', value: '12' },
    { label: 'GitHub Repos', value: '14' },
    { label: 'DSA Problems', value: '41' },
    { label: 'Cisco NetAcad Certs', value: '2' },
  ],
};

export const PROJECTS: ProjectItem[] = [
  {
    id: 'ddi-cds',
    title: 'DDI-CDS',
    subtitle: 'AI Clinical Decision Support',
    image: '/previews/ddi-cds.jpg',
    category: 'AI & Full-Stack',
    timeframe: '2025 – 2026',
    role: 'Diploma Major Project · Team Contributor',
    featured: true,
    liveUrl: 'https://ddi-clinic-app.vercel.app/',
    repoUrl: 'https://github.com/Harshsharma-ui/ddi_clinic-app',
    summary:
      'Flags drug-drug interactions, contraindications, and polypharmacy risk across 110 medications and 25 conditions with Gemini Vision OCR.',
    problem:
      'Polypharmacy and handwritten prescriptions frequently create overlooked drug-to-drug or drug-to-condition conflicts during clinical intake.',
    architecture:
      'Built a deterministic bidirectional O(N²) interaction engine paired with Gemini Vision OCR, camera-fallback capture, and brand-to-generic resolution.',
    highlights: [
      'Structured pharmacological knowledge base covering 110 medications and 25 medical conditions with safer alternative suggestions.',
      'Bidirectional pairwise interaction engine using alphabetical sorted hash keys in a Set to guarantee zero duplicate conflict alerts.',
      'Smart Prescription OCR supporting live device camera capture (with automatic laptop/mobile fallback) and image upload.',
    ],
    metrics: [
      { label: 'Medications', value: '110' },
      { label: 'Conditions', value: '25' },
      { label: 'Status', value: 'Vercel Live' },
    ],
    techStack: ['React 19', 'TypeScript', 'Vite 6', 'Tailwind CSS v4', 'Motion', 'Gemini Vision API'],
  },
  {
    id: 'budget-advisor-suite',
    title: 'Budget & Savings Advisor',
    subtitle: 'Personal Finance & AI Coach',
    image: '/previews/budget-advisor.jpg',
    category: 'AI & Full-Stack',
    secondaryCategory: 'Cyber Security & Crypto',
    timeframe: 'Dec 2026',
    role: 'Full-Stack Architecture, Auth Security & UI Lead (Group 3)',
    featured: true,
    liveUrl: 'https://library-management-system-python-taupe.vercel.app/',
    alternateLiveUrl: 'https://library-management-system-python-fc.vercel.app/',
    repoUrl: 'https://github.com/Harshsharma-ui/library-management-system-python',
    summary:
      'Flask personal finance tracker & AI coach with 600k-iteration PBKDF2-SHA256 auth, custom DataFrame analytics, and encrypted Vercel Blob sync.',
    problem:
      'Everyday users need practical expense coaching and budget alerts without handing over banking credentials or facing serverless state loss.',
    architecture:
      'Engineered a pure-Python FinanceDataFrame engine paired with encrypted Vercel Blob + HMAC-signed HTTP-only cookie persistence.',
    highlights: [
      'Hardened authentication using salted PBKDF2-SHA256 (600,000 iterations), 5-attempt brute-force lockout, CSRF protection, and XSS sanitization.',
      'Custom pure-Python FinanceDataFrame supporting .filter(), .where(), .groupby_sum(), 50/30/20 AI recommendations, and CSV exports.',
      'Optional 1-click Sample Data Demo alongside completely clean-slate (₹0) private user workspaces and 3 light/dark themes.',
    ],
    metrics: [
      { label: 'Auth Hash', value: '600k PBKDF2' },
      { label: 'Storage', value: 'Vercel Blob' },
      { label: 'Tests', value: 'Pytest' },
    ],
    techStack: ['Python', 'Flask', 'PBKDF2-SHA256', 'HMAC Telemetry', 'Vercel Blob', 'Pytest'],
  },
  {
    id: 'monthly-advisor-admin',
    title: 'Monthly Advisor Admin',
    subtitle: 'Private Multi-Admin Telemetry Portal',
    image: '/previews/monthly-advisor-admin.svg',
    category: 'Cyber Security & Crypto',
    secondaryCategory: 'AI & Full-Stack',
    timeframe: 'Dec 2026',
    role: 'System Architect & Backend Developer',
    summary:
      'Isolated private Flask management backend receiving HMAC-signed live telemetry with strict Main-Admin vs Co-Admin RBAC (403 checks).',
    problem:
      'User telemetry, savings analytics, and multi-admin governance must stay strictly isolated from the public-facing finance app.',
    architecture:
      'Built an independent Flask control plane receiving real-time HMAC-signed telemetry (POST /api/ingest) and shared encrypted Vercel Blob persistence.',
    highlights: [
      'Strict Logged-In Users Only visibility tracking savings rate, AI recommended caps, and 1–5 star app ratings.',
      'Role-based multi-admin provisioning enforcing HTTP 403 against Co-Admin privilege escalation.',
      'Zero public links or demo bypasses; isolated deployment separate from the user-facing app.',
    ],
    metrics: [
      { label: 'Security', value: 'HMAC + RBAC' },
      { label: 'Visibility', value: 'Private Backend' },
    ],
    techStack: ['Python', 'Flask', 'HMAC-SHA256', 'RBAC', 'Vercel Blob', 'Pytest'],
  },
  {
    id: 'citizen-connect',
    title: 'CitizenConnect (WD-02)',
    subtitle: 'Municipal Grievance & Heatmap',
    image: '/previews/citizen-connect.jpg',
    category: 'Civic & Campus',
    timeframe: '2026',
    role: '24-Hour Hackathon MVP Builder',
    featured: true,
    liveUrl: 'https://citizen-grievance-tracker-new-rep.vercel.app/',
    alternateLiveUrl: 'https://citizen-grievance-tracker-8qnh.vercel.app/',
    repoUrl: 'https://github.com/Harshsharma-ui/Citizen-Grievance-Tracker-new-rep',
    summary:
      'Civic issue reporting portal with Citizen, Officer & Admin RBAC, live Leaflet.heat density maps, and Supabase Row-Level Security.',
    problem:
      'Civic reporting systems often lack visual hotspot prioritization and role-isolated workflows between citizens and municipal officers.',
    architecture:
      'Implemented Supabase PostgreSQL Row-Level Security (RLS) and realtime updates, coupled with Leaflet.heat density overlays.',
    highlights: [
      'Weighted real-time Leaflet.heat municipal density map highlighting civic issue severity and location clusters.',
      'Automated state-machine lifecycle (DRAFT → SUBMITTED → ASSIGNED → IN_PROGRESS → RESOLVED).',
      'Mobile-first responsive UX with 44px touch targets, dark mode, and Canvas image compression.',
    ],
    metrics: [
      { label: 'Portals', value: '3 RBAC Roles' },
      { label: 'Backend', value: 'Supabase RLS' },
    ],
    techStack: ['React 19', 'TypeScript', 'Supabase', 'Leaflet.js', 'Tailwind CSS 4', 'Framer Motion'],
  },
  {
    id: 'campus-connect',
    title: 'CampusConnect',
    subtitle: 'Smart College Notice Board',
    image: '/previews/campus-connect.jpg',
    category: 'Civic & Campus',
    timeframe: '2026',
    role: 'Hack-A-Sprint Developer',
    featured: true,
    liveUrl: 'https://campconnect-smoky.vercel.app/',
    alternateLiveUrl: 'https://campconnectexp.vercel.app/',
    repoUrl: 'https://github.com/Harshsharma-ui/campconnect',
    summary:
      'Real-time college notice board powered by Firebase Firestore live listeners, Firebase Auth admin controls, pinned alerts, and category filters.',
    problem:
      'Academic, exam, and placement announcements get buried across fragmented chat groups without urgency tagging or archives.',
    architecture:
      'Connected React 19 UI portals with Firebase Firestore onSnapshot listeners and Firebase Auth for protected admin publishing.',
    highlights: [
      'Real-time Firestore onSnapshot synchronization pushes new or pinned notices without page reloads.',
      'Multi-category filtering across Academic, Placement, Events, Scholarships, Sports, Hostel, and General tags.',
      'React Portal modal layering, dark/light theme support, and browser alert notifications.',
    ],
    metrics: [
      { label: 'Sync', value: 'Real-Time' },
      { label: 'Track', value: 'WD-E01' },
    ],
    techStack: ['React 19', 'TypeScript', 'Firebase Firestore', 'Firebase Auth', 'Tailwind CSS', 'Motion'],
  },
  {
    id: 'attendease',
    title: 'AttendEase',
    subtitle: 'QR Check-In & AI Discovery',
    image: '/previews/attendease.jpg',
    category: 'AI & Full-Stack',
    timeframe: '2026',
    role: 'Full-Stack Developer',
    featured: true,
    liveUrl: 'https://attendense.vercel.app/',
    alternateLiveUrl: 'https://easeattend.vercel.app/',
    repoUrl: 'https://github.com/Harshsharma-ui/studio',
    summary:
      'Privacy-first Next.js check-in app supporting 5,000 single-use lifetime QR passes with jsQR scanning and Google Genkit event suggestions.',
    problem:
      'Event entry systems frequently retain unnecessary attendee PII or struggle to prevent QR pass reuse.',
    architecture:
      'Built Next.js App Router workflows combining jsQR scanning, bulk JSZip QR export, one-time invalidation, and Genkit AI flows.',
    highlights: [
      'Batch pre-generation and ZIP export of up to 5,000 lifetime single-use QR codes with manual Member ID fallback.',
      'One-time check-in invalidates scanned passes immediately without persisting sensitive attendee PII.',
      'Integrated Google Genkit AI flow for personalized event filtering and Radix UI components.',
    ],
    metrics: [
      { label: 'QR Limit', value: '5,000 Passes' },
      { label: 'AI Engine', value: 'Genkit' },
    ],
    techStack: ['Next.js', 'TypeScript', 'Google Genkit', 'Radix UI', 'jsQR', 'JSZip'],
  },
  {
    id: 'granthify-securelib',
    title: 'Granthify (SecureLib)',
    subtitle: 'Secure Library Management',
    image: '/previews/granthify.svg',
    category: 'Cyber Security & Crypto',
    timeframe: 'Nov – Dec 2026',
    role: 'Full-Stack & Security Architect',
    repoUrl: 'https://github.com/Harshsharma-ui/library-management-system-python',
    summary:
      'Python/Flask library platform featuring bcrypt hashing, multi-admin RBAC, QR member passes, and a 28-book Index & Chapter 1 sample reader.',
    problem:
      'Academic library prototypes often overlook password hashing, role isolation, and serverless WSGI sub-route preservation.',
    architecture:
      'Designed custom VercelPathFixer WSGI middleware for Flask serverless routing alongside bcrypt auth and SQLite models.',
    highlights: [
      'Implemented bcrypt password hashing, Admin vs Student RBAC, activity logging, and late-return fine calculation.',
      'Built a 28-book catalog featuring Index & Chapter 1 sample reading previews, command palette, and QR passes.',
      'Preserved full Git commit history (2ab8890–ad93cff) before evolving the repo for Group 3 evaluation.',
    ],
    metrics: [
      { label: 'Catalog', value: '28 Books' },
      { label: 'Security', value: 'bcrypt + RBAC' },
    ],
    techStack: ['Python', 'Flask', 'SQLite', 'bcrypt', 'WSGI Middleware', 'Bootstrap'],
  },
  {
    id: 'cryptovault',
    title: 'CryptoVault',
    subtitle: '9-Algorithm Classical Cipher Lab',
    image: '/previews/cryptovault.jpg',
    category: 'Cyber Security & Crypto',
    timeframe: '2026',
    role: 'Creator · Cyber Security Coursework',
    summary:
      'Interactive single-file browser cryptography lab implementing Caesar, Playfair, Vigenère, Vernam, Rail Fence, Hill, Atbash, and Block ciphers.',
    problem:
      'Learning classical cryptanalysis requires comparing how different cipher families transform identical plaintexts.',
    architecture:
      'Engineered nine zero-dependency client-side cipher implementations inside a self-contained HTML5 laboratory.',
    highlights: [
      'Implements Caesar, Monoalphabetic, Playfair, Vigenère, Vernam, Rail Fence, Hill Cipher, Block Cipher, and Atbash.',
      'Provides interactive plaintext input, cipher selection, and instant encryption/decryption output.',
    ],
    metrics: [
      { label: 'Algorithms', value: '9 Ciphers' },
      { label: 'Runtime', value: 'Zero-Backend' },
    ],
    techStack: ['HTML5', 'CSS3', 'Vanilla JavaScript', 'Classical Cryptography'],
  },
  {
    id: 'encryption-forger',
    title: 'The Encryption Forger',
    subtitle: 'Symmetric Cipher Workbench',
    image: '/previews/encryption-forger.jpg',
    category: 'Cyber Security & Crypto',
    timeframe: 'Oct 2026',
    role: 'Creator · Cryptography Assignment',
    summary:
      'Client-side symmetric cipher tool for raw text and binary files using AES, DES, and RC4 with SHA-256 key hardening.',
    problem:
      'Block ciphers fail or truncate keys inconsistently when users provide variable-length passphrases or non-ASCII files.',
    architecture:
      'Normalizes secret keys via SHA-256 (256-bit digest) and processes files as Base64 Data URLs for lossless binary Uint8Array export.',
    highlights: [
      'SHA-256 passphrase normalization prevents short-key or block-size exceptions across AES, DES, and RC4.',
      'Supports text payloads and lossless binary file encryption/decryption (.txt, .csv, and arbitrary files).',
      'Handles wrong-key and corrupted-ciphertext negative test cases cleanly without partial leakage.',
    ],
    metrics: [
      { label: 'Ciphers', value: 'AES · DES · RC4' },
      { label: 'Key Hash', value: 'SHA-256' },
    ],
    techStack: ['JavaScript', 'CryptoJS', 'SHA-256', 'FileReader API', 'HTML5 / CSS3'],
  },
  {
    id: 'array-simulator',
    title: 'Array Operations Simulator',
    subtitle: 'VS Code IDE DSA Visualizer',
    image: '/previews/array-simulator.jpg',
    category: 'Systems & Labs',
    timeframe: 'Oct 2026',
    role: 'Developer · Data Structures Lab',
    summary:
      'Dark-IDE Data Structures visualizer animating Insertion, Deletion, Replacement, Linear Search, and Binary Search with memory tooltips.',
    problem:
      'Data structure learners struggle to visualize contiguous memory shifts and index-to-address math during search and mutation steps.',
    architecture:
      'Implemented step-by-step CSS transition tracing (800ms intervals), customizable base memory addresses, and real-time console logs.',
    highlights: [
      'Simulates Insertion, Deletion, Index Replacement, Linear Search, and auto-sorted Binary Search in a 10-slot array.',
      'Displays live Base + (Index × 4) memory address tooltips on hover with configurable base addresses.',
      'Engineered to prevent loop timeouts and keep horizontal tray scrolling responsive on mobile WebViews.',
    ],
    metrics: [
      { label: 'Operations', value: '5 DSA Flows' },
      { label: 'Trace', value: '800ms Step' },
    ],
    techStack: ['HTML5', 'CSS3', 'Vanilla JavaScript', 'Data Structures'],
  },
  {
    id: 'eoi-cpp-suite',
    title: 'EOI 50 C++ Lab Suite',
    subtitle: 'Automated Build & Print Pipeline',
    image: '/previews/eoi-cpp.jpg',
    category: 'Systems & Labs',
    timeframe: 'Nov 2026',
    role: 'Automation Author',
    summary:
      'Python + Playwright automation compiling 50 C++ lab programs into terminal captures, an interactive web gallery, and 4-up A4 print PDFs.',
    problem:
      'Preparing 50 verified C++ practical outputs for college lab files manually wastes hours and creates bloated printouts.',
    architecture:
      'Built a Python + Playwright browser pipeline generating individual output PNGs, a web gallery, and paginated A4 print sheets.',
    highlights: [
      'Automated I/O verification and high-resolution terminal capture across all 50 C++ practical programs.',
      'Generates dark-console and ink-saver light 4-per-page A4 PDF sheets with cut guides plus an HTML viewer.',
    ],
    metrics: [
      { label: 'Programs', value: '50 C++ Files' },
      { label: 'Output', value: '4-Up A4 PDF' },
    ],
    techStack: ['Python', 'C++', 'Playwright', 'HTML5', 'CSS3'],
  },
  {
    id: 'iot-auth-prototypes',
    title: 'Arduino Door & Auth Labs',
    subtitle: 'Embedded IoT & Auth Validators',
    image: '/previews/iot-auth.svg',
    category: 'Systems & Labs',
    secondaryCategory: 'Cyber Security & Crypto',
    timeframe: '2024 – 2026',
    role: 'Hardware & Systems Builder',
    summary:
      'HC-SR04 ultrasonic + smooth Servo automatic door controller alongside standalone C++ and Flask/Werkzeug password validation labs.',
    problem:
      'Practical systems engineering spans physical sensor actuation as well as strict input validation and password hashing.',
    architecture:
      'Interfaced HC-SR04 ultrasonic ranging with interpolated servo actuation in Arduino C++, alongside regex/entropy validators in C++ and Flask.',
    highlights: [
      'Arduino sketch reads HC-SR04 echo timing and smoothly actuates a servo door to 90° when proximity <= 30 cm.',
      'Built standalone C++ and Python/Flask login validators enforcing complexity and regex rules.',
    ],
    metrics: [
      { label: 'Range', value: '≤ 30 cm' },
      { label: 'Scope', value: 'IoT + AppSec' },
    ],
    techStack: ['Arduino C++', 'Servo / HC-SR04', 'C++ Regex', 'Python', 'Flask', 'Werkzeug'],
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
      'Authored academic research paper on digital forensics technical reporting and ISO/IEC 27037 admissibility.',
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
      'Penetration-testing curriculum and CTF capstone covering pre-engagement scoping, SQL injection, web directory exploitation, Samba shares, and Wireshark forensics.',
    tags: ['Penetration Testing', 'SQLi', 'Wireshark', 'CTF Capstone'],
  },
  {
    id: 'cisco-python-1',
    title: 'Python Essentials 1',
    issuer: 'Cisco Networking Academy',
    date: '15 Nov 2026',
    credentialId: 'afc3cdde-ffe1-4508-8a58-31f38070fe7e',
    details:
      'Mastered core Python syntax, data structures, control flow, modular functions, and exception handling applied across Flask backends and automation.',
    tags: ['Python 3', 'Algorithms', 'Data Structures'],
  },
  {
    id: 'diploma-certs',
    title: 'Technical Foundations Suite',
    issuer: 'Diploma Academic Certifications',
    date: '2023 – 2026',
    details:
      'Completed foundational coursework certifications in Java Programming, Python Programming, Web Designing, and 3D Animation.',
    tags: ['Java', 'Python', 'Web Design', '3D Animation'],
  },
];

export const ACHIEVEMENTS: AchievementItem[] = [
  {
    id: 'hack-a-sprint',
    title: 'Hack-A-Sprint 2026 Builder',
    context: 'Cognoise × Opportunity Summit · Sri Aurobindo Group, Indore',
    year: '2026',
    description:
      'Built and deployed full-stack prototypes (CitizenConnect & CampusConnect) tailored for 24-hour hackathon judging rubrics.',
    tag: 'Hackathon',
    metricBadge: '24-Hour Build',
  },
  {
    id: 'cyber-forensics-paper',
    title: 'Cybercrime Forensics Technical Paper',
    context: 'AITR CSE (Cyber Security) · Academic Research',
    year: '2026',
    description:
      'Authored "The Importance of Technical Reports in Cybercrime Investigation", analyzing ISO/IEC 27037 evidentiary integrity and volatile memory artifacts.',
    tag: 'Research',
    metricBadge: 'ISO/IEC 27037',
  },
  {
    id: 'offensive-sec-decks',
    title: 'Security Briefings: HIBP & Feroxbuster',
    context: 'Cyber Security Presentations (20 Slides)',
    year: 'Dec 2026',
    description:
      'Created visual technical walkthroughs on Have I Been Pwned k-Anonymity breach architecture and Feroxbuster recursive content discovery.',
    tag: 'Security Deck',
    metricBadge: '20 Slides',
  },
  {
    id: 'production-ship-record',
    title: 'Full-Stack Production Ship Record',
    context: 'GitHub (@Harshsharma-ui) & Vercel Cloud',
    year: '2026',
    description:
      'Shipped live React, Next.js, and Python/Flask applications across healthcare AI, civic-tech, finance, QR check-in, and campus infrastructure.',
    tag: 'Production',
    metricBadge: '12 Apps & Labs',
  },
];

export const CODING_PROFILES: CodingProfile[] = [
  {
    platform: 'LeetCode',
    handle: 'Problem Solving Progress',
    primaryStat: '20 Solved',
    breakdown: '5 Easy · 13 Med · 2 Hard · 82.8% Acceptance',
    focus: 'Dynamic Programming, Arrays, Backtracking, Binary Search, Tries',
  },
  {
    platform: 'CodeChef',
    handle: '@nifty_olive_01',
    url: 'https://www.codechef.com/users/nifty_olive_01',
    primaryStat: '21 Solved',
    breakdown: 'Practice C++ Track',
    focus: 'C++ Algorithmic Problem Solving & Data Structures',
  },
  {
    platform: 'HackerRank',
    handle: '@weilhaters',
    url: 'https://www.hackerrank.com/profile/weilhaters',
    primaryStat: 'C++ Track',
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
    items: ['React 19', 'Next.js', 'Flask', 'Vite 6', 'Tailwind CSS v4', 'Motion', 'Radix UI', 'Express.js'],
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
    title: 'Cloud, Databases, AI & IoT',
    subtitle: 'Deployment pipelines, vision/LLM tools, and hardware',
    items: [
      'Vercel Serverless & Blob',
      'Git & GitHub',
      'Supabase (PostgreSQL)',
      'Firebase (Firestore/Auth)',
      'SQLite & SQLAlchemy',
      'Google Gemini & Genkit',
      'Leaflet.js & Playwright',
      'Arduino & Servo IoT',
    ],
  },
];
