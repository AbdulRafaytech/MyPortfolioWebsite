// data/knowledge.js - Verified Single Source of Truth for Abdul Rafay's Portfolio

export const KNOWLEDGE_BASE = {
  profile: {
    name: "Abdul Rafay",
    role: "Computer Science Undergraduate & Aspiring Full-Stack Developer",
    status: "Open for Software Engineering Internships & Projects (Remote & On-site)",
    location: "Lahore, Pakistan",
    email: "rafaydev7@gmail.com",
    linkedin: "https://www.linkedin.com/in/abdulrafaytech",
    github: "https://github.com/AbdulRafaytech",
    bio: "Computer Science undergraduate with a strong focus on backend systems, clean architecture, and modern full-stack development. Experienced in Java OOP, Python automation, Node.js backend services, and modern client interfaces built with React. Passionate about AI-assisted development workflows to accelerate system delivery with rigorous quality.",
    seniorityLevel: "Student / Intern level (not senior or lead; possesses strong engineering fundamentals, high learnability, and hands-on project delivery)",
  },

  education: {
    degree: "Bachelor of Science in Computer Science (BSCS)",
    institution: "National University of Modern Languages (NUML), Lahore",
    timeline: "2024 – 2028 (Undergraduate, In Progress)",
    cgpa: "3.38 / 4.00",
    coreCurriculum: [
      {
        domain: "Algorithms & Data Structures",
        topics: ["Abstract Data Types", "Big-O Asymptotic Analysis", "Graph Traversals", "Dynamic Programming"],
      },
      {
        domain: "Object-Oriented Architecture",
        topics: ["Java OOP", "SOLID Principles", "Design Patterns", "Clean Abstraction"],
      },
      {
        domain: "Database Management Systems",
        topics: ["Relational SQL", "Schema Normalization", "Indexing", "ACID Transactions"],
      },
      {
        domain: "Web Engineering & Networks",
        topics: ["RESTful API Architecture", "Client-Server Protocols", "OS Concurrency", "TCP/IP"],
      },
    ],
  },

  internships: [
    {
      company: "FlyRank AI",
      role: "Backend AI Engineering Intern",
      period: "Aug 2026 – Present",
      location: "Remote",
      tag: "Backend & AI Systems",
      status: "Industry Track · Verified Remote Internship",
      summary: "Engineered high-performance backend pipelines and automated AI development workflows. Integrated Python automation scripts, implemented server-side logic, and supported real-time system performance and API optimization.",
      highlights: [
        "Automated backend pipelines with Python scripts to accelerate turnaround.",
        "Engineered server-side workflows handling complex data processing tasks.",
        "Collaborated on system architecture, code reviews, and structured REST API endpoints.",
      ],
      skills: ["Python Automation", "AI Workflows", "Backend Systems", "API Integration", "Data Processing"],
      url: "https://flyrank.ai",
    },
    {
      company: "InternGrow",
      role: "Frontend Developer Intern",
      period: "Aug 2026 – Oct 2026",
      location: "Remote",
      tag: "SaaS Client Architecture",
      status: "SaaS Track · Verified Remote Internship",
      summary: "Developed production-grade user interfaces for SaaS web applications using React. Implemented complete authentication systems, state management, responsive UI components, and real-time dashboard analytics.",
      highlights: [
        "Architected RTech SaaS Authentication system with OTP verification and protected routing.",
        "Built dynamic RTech HR management dashboard with interactive analytics and metrics.",
        "Ensured cross-browser responsiveness and deployed live builds on Vercel.",
      ],
      skills: ["React 19", "JavaScript (ES6+)", "SaaS UI Architecture", "State Management", "Vercel Deployment"],
      url: "https://interngrow.com",
    },
    {
      company: "CodeAlpha",
      role: "Back End Developer Intern",
      period: "Aug 2026 – Present",
      location: "Remote",
      tag: "Backend Architecture",
      status: "Verified Remote Internship",
      summary: "Built modular server-side services, RESTful endpoint workflows, and relational data handling for full-stack web applications.",
      skills: ["Java Backend", "Node.js", "RESTful APIs", "SQL"],
    },
    {
      company: "CodeAlpha",
      role: "Frontend Developer Intern",
      period: "Aug 2026 – Present",
      location: "Remote",
      tag: "Frontend Engineering",
      status: "Verified Remote Internship",
      summary: "Developed responsive frontend components including the RTech Store interactive media archive with real-time category filtering.",
      skills: ["React", "JavaScript", "Component Architecture", "Responsive UI"],
    },
    {
      company: "HexSoftwares",
      role: "Web Development Intern",
      period: "Aug 2026 – Present",
      location: "Remote",
      tag: "Web Engineering",
      status: "Verified Remote Internship",
      summary: "Engineered responsive client interfaces and standard web components with cross-browser compatibility.",
      skills: ["HTML5", "CSS3", "JavaScript", "Responsive Design"],
    },
  ],

  projects: [
    {
      id: "ai-parking",
      title: "AI Smart Parking System",
      category: "ai",
      categoryLabel: "AI & Computer Vision",
      stack: ["Python", "OpenCV", "Deep Learning", "EasyOCR", "Flask API", "Streamlit", "SQLite3"],
      description: "Intelligent real-time vehicle license plate detection and parking bay allocation using multi-stage deep learning scanners and IP camera streams.",
      problemSolved: "Automates parking facility monitoring, eliminating manual paper ticketing and reducing vehicle wait times through automated plate scanning.",
      features: [
        "Real-time license plate detection and optical character recognition (OCR)",
        "Automated parking bay occupancy tracking and allocation",
        "Streamlit monitoring interface and Flask REST endpoints for telemetry",
        "SQLite3 storage for parking timestamps and vehicle records",
      ],
      githubUrl: "https://github.com/AbdulRafaytech/AI-Powered-Smart-Parking-Management-System/tree/main/AI-Powered%20Smart%20Parking%20Management%20System",
      liveUrl: null,
      thumbnail: "/project-ai-parking.png",
      badge: "Deep Learning / Vision",
    },
    {
      id: "b2b-courier",
      title: "B2B Courier Dispatch & Fleet Settlement System",
      category: "backend",
      categoryLabel: "Java Enterprise Backend",
      stack: ["Java OOP", "MySQL", "SQLite", "Fleet Routing", "COD Settlements", "Maven"],
      description: "Enterprise logistics management desktop engine for parcel assignment, fleet settlement reconciliation, rider tracking, and COD revenue auditing.",
      problemSolved: "Streamlines parcel lifecycle management and prevents cash leakage in multi-rider COD logistics operations with ACID transaction guarantees.",
      features: [
        "Cash-on-Delivery (COD) financial reconciliation and balance auditing",
        "Multi-rider assignment engine and parcel dispatch tracking",
        "Clean OOP domain model applying SOLID architectural principles",
        "Relational schema handling riders, parcels, waybills, and reconciliations",
      ],
      githubUrl: "https://github.com/AbdulRafaytech/courier-dispatch-fleet-settlement",
      liveUrl: null,
      thumbnail: "/project-b2b-courier.png",
      badge: "Java Enterprise System",
    },
    {
      id: "saas-auth",
      title: "SaaS Authentication Module",
      category: "fullstack",
      categoryLabel: "Full-Stack Security & Auth",
      stack: ["React", "JavaScript", "JWT Session Logic", "Protected Routes", "Tailwind CSS", "Vercel"],
      description: "Production-ready authentication system engineered at InternGrow with secure login, OTP verification, protected routes, and session timeout safeguards.",
      problemSolved: "Provides a hardened, modular authentication foundation for multi-tenant SaaS applications with zero trust routing.",
      features: [
        "One-Time Password (OTP) verification modal with timed resend countdown",
        "Role-based protected route wrappers preventing unauthorized navigation",
        "Session timeout warnings and client state cleanup",
        "Mobile-first responsive styling deployed to Vercel",
      ],
      githubUrl: "https://github.com/AbdulRafaytech/InternGrow_RTechAuthenticationSystem",
      liveUrl: "https://intern-grow-r-tech-authentication-s.vercel.app",
      thumbnail: "/project-saas-auth.png",
      badge: "Security & Auth",
    },
    {
      id: "rtech-hr",
      title: "RTech HR Analytics Dashboard",
      category: "fullstack",
      categoryLabel: "Enterprise Analytics Portal",
      stack: ["React", "JavaScript", "Data Visualization", "State Management", "Vercel"],
      description: "Modern enterprise workforce portal featuring interactive attendance trend graphs, department analytics, employee lifecycle, and HR metrics.",
      problemSolved: "Centralizes workforce attendance, department performance, and headcount metrics into an actionable real-time portal.",
      features: [
        "Interactive employee headcount and department distribution analytics",
        "Attendance trend visualization with dynamic date filters",
        "Employee records management with search and status indicators",
        "Fluid modern dark interface optimized for desktop and mobile",
      ],
      githubUrl: "https://github.com/AbdulRafaytech/InternGrow_RTechHR_Dashboard",
      liveUrl: "https://intern-grow-r-tech-hr-dashboard.vercel.app/",
      thumbnail: "/project-rtech-hr.png",
      badge: "Enterprise Analytics",
    },
    {
      id: "rtech-store",
      title: "RTech Store Image Archive",
      category: "frontend",
      categoryLabel: "E-Commerce & Digital Archive",
      stack: ["React", "JavaScript", "Responsive UI", "CSS Grid", "Vercel"],
      description: "Curated technology image archive and e-commerce showcase featuring category filtering, modular gallery cards, and high-performance client rendering.",
      problemSolved: "Demonstrates high-performance client-side gallery rendering, responsive image masonry, and instant category switching.",
      features: [
        "Instant category filtering (Hardware, Systems, AI, Mobile)",
        "Lightbox preview modal with high-res zoom capabilities",
        "Responsive grid adapting seamlessly from 320px mobile to 1920px desktop",
        "Zero layout shifts during image loading",
      ],
      githubUrl: "https://github.com/AbdulRafaytech/CodeAlpha_ImageGallery",
      liveUrl: "https://rtech-store-lovat.vercel.app/",
      thumbnail: "/project-rtech-store.png",
      badge: "E-Commerce / Gallery",
    },
  ],

  skills: {
    proficient: [
      { name: "Java", domain: "Languages", note: "Enterprise OOP, Design Patterns, SOLID Principles, Maven" },
      { name: "JavaScript (ES6+)", domain: "Languages", note: "Async/Await, Modern ECMAScript, DOM, Modular Architecture" },
      { name: "Python", domain: "Languages", note: "Automation Scripts, OpenCV Vision pipelines, Flask APIs" },
      { name: "SQL", domain: "Languages", note: "Relational Queries, Normalization, Indexing, MySQL & SQLite" },
      { name: "C++", domain: "Languages", note: "Data Structures, Asymptotic Analysis, Theoretical Foundations" },
      { name: "React 19", domain: "Frontend", note: "Hooks, Functional Components, State Logic, Performance" },
      { name: "Tailwind CSS v4", domain: "Frontend", note: "Modern Design Systems, Responsive Grids, Flexbox" },
      { name: "Node.js", domain: "Backend", note: "Asynchronous runtime, RESTful routing, backend endpoints" },
      { name: "RESTful APIs", domain: "Backend", note: "Clean API contract design, status codes, payload structuring" },
      { name: "MySQL & SQLite", domain: "Databases", note: "ACID transactions, relational schemas, foreign keys" },
      { name: "Git & GitHub", domain: "Tools & DevOps", note: "Version control, branching, PR workflows" },
      { name: "Vercel", domain: "Tools & DevOps", note: "Continuous deployment, serverless functions, production builds" },
      { name: "AI-Assisted Engineering", domain: "Tools & DevOps", note: "Accelerating design, test coverage, and documentation" },
    ],
    activelyLearning: [
      {
        name: "Express.js",
        status: "Currently Learning & Deepening",
        detail: "Rafay understands core Node.js and basic routing; he is actively expanding his expertise in advanced Express.js middleware, error-handling architectures, and production scaling.",
      },
      {
        name: "MongoDB",
        status: "Currently Learning & Deepening",
        detail: "Rafay has strong relational SQL experience (MySQL, SQLite) and is currently learning NoSQL document modeling, schema design, and aggregation pipelines in MongoDB.",
      },
    ],
  },

  certifications: [
    {
      title: "AI Fluency: Framework & Foundations",
      issuer: "Anthropic Academy",
      year: "2026",
      status: "Verified Credential",
      description: "Foundational mastery of modern AI systems, prompting methodologies, and model capabilities.",
    },
    {
      title: "ReactJS for Beginners",
      issuer: "Simplilearn",
      id: "Code: 10636877",
      year: "2026",
      status: "Verified Course",
      description: "Core React fundamentals, component lifecycle, JSX, props, and modern hook state architecture.",
    },
    {
      title: "JavaScript for Beginners",
      issuer: "Simplilearn",
      id: "ID: 10629332",
      year: "2026",
      status: "Verified Course",
      description: "ES6+ syntax, asynchronous programming, event handling, and functional paradigms.",
    },
    {
      title: "Introduction to Front End Development",
      issuer: "Simplilearn",
      id: "ID: 10619336",
      year: "2026",
      status: "Verified Course",
      description: "Responsive layouts, semantic HTML5, modern CSS styling, and client-side web development.",
    },
    {
      title: "OOPs in Java",
      issuer: "Simplilearn",
      id: "Code: 10635523",
      year: "2026",
      status: "Verified Course",
      description: "Encapsulation, inheritance, polymorphism, abstraction, and clean class modeling.",
    },
    {
      title: "Learn Apache Maven Course",
      issuer: "Simplilearn",
      id: "Code: 10636904",
      year: "2026",
      status: "Verified Course",
      description: "Java build automation, dependency management, and lifecycle packaging for enterprise applications.",
    },
    {
      title: "Introduction to Generative AI",
      issuer: "Google Cloud & Simplilearn",
      id: "Code: 10624150",
      year: "2026",
      status: "Course Completion Certificate",
      description: "Official course completion for Google Cloud curriculum hosted on Simplilearn (Note: Course completion certificate, not an official Google Cloud certification exam).",
    },
    {
      title: "Grow Together Soft Skills Bootcamp",
      issuer: "Grow Together Organization",
      year: "2026",
      status: "Verified Training",
      description: "Professional communication, team collaboration, agile methodologies, and presentation skills.",
    },
  ],

  contact: {
    email: "rafaydev7@gmail.com",
    whatsapp: "+92 307 5468990",
    phoneDisplay: "+92 307 5468990 (Guide visitor to Contact section for direct WhatsApp/Phone call)",
    linkedin: "https://www.linkedin.com/in/abdulrafaytech",
    github: "https://github.com/AbdulRafaytech",
    location: "Lahore, Pakistan (Open to Remote & On-site roles)",
    endpoint: "https://formsubmit.co/ajax/rafaydev7@gmail.com",
  },
};

// Generates an executive recruiter summary string
export function getRecruiterSummary() {
  const p = KNOWLEDGE_BASE.profile;
  const e = KNOWLEDGE_BASE.education;
  return `### Recruiter Executive Brief — Abdul Rafay

**Current Status:** ${p.role}
**Academics:** ${e.degree} at ${e.institution} (${e.timeline}) — **CGPA: ${e.cgpa}**
**Location:** ${p.location} (Available for Remote & Hybrid Internships)

#### Key Internships:
- **FlyRank AI** — Backend AI Engineering Intern (Python automation, API optimization, data workflows)
- **InternGrow** — Frontend Developer Intern (React 19, SaaS Authentication with OTP, HR Analytics Portal)

#### Core Technical Stack:
- **Languages:** Java (OOP / SOLID), JavaScript (ES6+), Python, SQL, C++
- **Frontend & Web:** React 19, Tailwind CSS v4, HTML5/CSS3, Responsive UI
- **Backend & Data:** Node.js, RESTful APIs, MySQL, SQLite, Maven
- **In-Progress Learning:** Express.js & MongoDB

#### Featured Projects (with Live Demos & Code):
1. **SaaS Authentication Module** (React, OTP verification, Vercel) — [Live Demo](https://intern-grow-r-tech-authentication-s.vercel.app) · [GitHub](https://github.com/AbdulRafaytech/InternGrow_RTechAuthenticationSystem)
2. **RTech HR Analytics Dashboard** (React, Real-time Charts, Vercel) — [Live Demo](https://intern-grow-r-tech-hr-dashboard.vercel.app/) · [GitHub](https://github.com/AbdulRafaytech/InternGrow_RTechHR_Dashboard)
3. **AI Smart Parking System** (Python, Computer Vision, Flask) — [GitHub](https://github.com/AbdulRafaytech/AI-Powered-Smart-Parking-Management-System/tree/main/AI-Powered%20Smart%20Parking%20Management%20System)
4. **B2B Courier Dispatch Engine** (Java OOP, SQLite/MySQL, Routing) — [GitHub](https://github.com/AbdulRafaytech/courier-dispatch-fleet-settlement)

#### Contact Coordinates:
- Email: [${p.email}](mailto:${p.email})
- LinkedIn: [linkedin.com/in/abdulrafaytech](${p.linkedin})
- GitHub: [github.com/AbdulRafaytech](${p.github})
`;
}
