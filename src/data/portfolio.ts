export type ProjectCategory = "AI & Agents" | "EdTech & Campus" | "Full-Stack Systems";

export interface ProjectItem {
  id: string;
  title: string;
  tagline: string;
  description: string;
  category: ProjectCategory;
  stack: string[];
  liveUrl?: string;
  repoUrl?: string;
  domainLabel: string;
  featured?: boolean;
  status: "Live" | "Open Source";
}

export const PROFILE = {
  name: "Karthik C M",
  shortName: "KARTHIK",
  role: "Computer Science & Engineering Student · AI & App Developer",
  headlineRole: "Software, Mobile & AI Systems Developer",
  location: "Chikkabanavara, Bengaluru - 560090, Karnataka, India",
  shortLocation: "Bengaluru, India",
  phone: "+91 7411490271",
  email: "Achark659@gmail.com",
  linkedin: "https://www.linkedin.com/in/karthik-c-m-8735893a0",
  linkedinHandle: "karthik-c-m-8735893a0",
  github: "https://github.com/karthikachar56",
  githubHandle: "karthikachar56",
  website: "https://karthik-portfolio-rosy.vercel.app",
  summary:
    "Results-driven and detail-oriented Computer Science and Engineering student (9.0 CGPA) with hands-on experience building AI-driven web and mobile applications, RESTful APIs, and cloud database systems.",
  aboutBio: [
    "I am a Bachelor of Technology (B.Tech) Computer Science and Engineering student at Sapthagiri NPS University, Bengaluru (CGPA: 9.0), with hands-on experience building AI-driven web and mobile applications.",
    "Across Python, C, Java, Kotlin, TypeScript, Next.js, FastAPI, and Gemini AI APIs, I design and deploy responsive full-stack platforms, RESTful backends, and cloud-backed student tools across Vercel, Google Play Store, and Apple App Store. I am seeking an entry-level role to contribute to innovative software development, system architecture, or IT solutions.",
  ],
};

export const EDUCATION = [
  {
    institution: "Sapthagiri NPS University",
    location: "Bengaluru, Karnataka",
    degree: "Bachelor of Technology (B.Tech) in Computer Science & Engineering",
    period: "August 2025 – Present (Pursuing)",
    score: "9.0 CGPA",
    highlights: [
      "Core focus on Data Structures & Algorithms, RESTful APIs, UI/UX Design, and Responsive App Development.",
      "Built and deployed campus-oriented web platforms including Student Attendance Management (SAMS), Result Management (SRMS), and SkillBridge.",
    ],
  },
];

export const SKILL_GROUPS = [
  {
    title: "Programming Languages",
    items: ["Python", "C", "Java", "Kotlin", "TypeScript", "JavaScript"],
  },
  {
    title: "AI, Backend & Databases",
    items: ["Gemini API & Live", "RESTful APIs", "Next.js", "FastAPI", "Node.js", "MongoDB", "Supabase"],
  },
  {
    title: "Hosting & App Distribution",
    items: ["Vercel", "Google Play Store", "Apple App Store", "Docker"],
  },
  {
    title: "Tools & Methodologies",
    items: [
      "Data Structures & Algorithms",
      "UI/UX & Responsive Design",
      "Antigravity & Windsurf",
      "VS Code",
      "Git & GitHub",
      "MS Office (Excel, Word)",
      "Digital Productivity with AI",
    ],
  },
];

export const PROJECTS: ProjectItem[] = [
  {
    id: "truthlens",
    title: "TruthLens",
    tagline: "AI Multimodal Digital Forensics & Deepfake Detection",
    description:
      "Multi-layer digital forensics platform combining SHA-256 & EXIF metadata checks, OpenCV Error Level Analysis (ELA), Gemini Vision reasoning, caption cross-verification, and downloadable PDF forensic dossiers.",
    category: "AI & Agents",
    stack: ["React 19", "TypeScript", "FastAPI", "OpenCV", "Gemini Vision", "Supabase"],
    liveUrl: "https://truthlens-nu-lovat.vercel.app",
    repoUrl: "https://github.com/karthikachar56/truthlens",
    domainLabel: "truthlens-nu-lovat.vercel.app",
    featured: true,
    status: "Live",
  },
  {
    id: "placement-ai",
    title: "Placement AI Platform",
    tagline: "AI-Powered Career Preparation System",
    description:
      "Smart career preparation platform enabling adaptive mock interviews, resume scanning, and automated candidate readiness feedback loops for students, built for web, Android, and iOS deployment.",
    category: "AI & Agents",
    stack: ["React", "AI APIs", "Antigravity", "Windsurf", "Mobile Ready"],
    liveUrl: "https://placementai.kaurahub.com/",
    domainLabel: "placementai.kaurahub.com",
    featured: true,
    status: "Live",
  },
  {
    id: "kaura-hub",
    title: "KAURA Platform",
    tagline: "Student Digital Ecosystem Platform",
    description:
      "Student digital ecosystem uniting academic resources, digital profiles, custom schedules, and campus information grids across responsive web and mobile source builds.",
    category: "EdTech & Campus",
    stack: ["Full-Stack Web", "Android & iOS Ready", "REST APIs", "Vercel"],
    liveUrl: "https://www.kaurahub.com/",
    domainLabel: "kaurahub.com",
    featured: true,
    status: "Live",
  },
  {
    id: "skillbridge",
    title: "SkillBridge (SSMS)",
    tagline: "Student Skill Discovery & AI Squad Builder",
    description:
      "College-wide talent discovery platform with 4 role portals (Student, Faculty, Recruiter, Admin), faculty certificate verification queue, AI Squad Builder, and Skill Gap Analyzer.",
    category: "Full-Stack Systems",
    stack: ["Python FastAPI", "React 19", "Tailwind v4", "MongoDB"],
    liveUrl: "https://skillmanagement-weld.vercel.app",
    repoUrl: "https://github.com/karthikachar56/skillmanagement",
    domainLabel: "skillmanagement-weld.vercel.app",
    status: "Live",
  },
  {
    id: "voice-khata",
    title: "Voice Khata (Assistance)",
    tagline: "Multilingual AI Voice Ledger for Kirana Stores",
    description:
      "Voice-first digital udhaar ledger built for noisy retail environments using a 3-tier Gemini AI cascade + Gemini Live WebSocket, <20ms deterministic Indic/English number normalization, and AES-256-GCM encryption.",
    category: "AI & Agents",
    stack: ["Python", "FastAPI", "Gemini Live", "React + Vite", "MongoDB"],
    repoUrl: "https://github.com/karthikachar56/assistance",
    domainLabel: "github.com/karthikachar56/assistance",
    status: "Open Source",
  },
  {
    id: "interview-room",
    title: "AI Interview Room",
    tagline: "Technical & Behavioral Mock Interview Engine",
    description:
      "Simulated technical and behavioral interview platform with real-time candidate tracking, Admin Control Room preview sync, Node/Express backend, and MongoDB persistence.",
    category: "AI & Agents",
    stack: ["Node.js", "Express", "MongoDB", "Docker"],
    liveUrl: "https://interview.kaurahub.com",
    repoUrl: "https://github.com/karthikachar56/interview",
    domainLabel: "interview.kaurahub.com",
    status: "Live",
  },
  {
    id: "gyanguru",
    title: "GyanGuru Alerts",
    tagline: "KEA & NEET Verified Seat Allotment Portal",
    description:
      "Automated state-wise KEA & NEET seat allotment verification engine pulling live updates from official portals and pushing verified alerts to students.",
    category: "Full-Stack Systems",
    stack: ["TypeScript", "Vite", "Tailwind CSS", "Vercel"],
    liveUrl: "https://gyanguru.vercel.app",
    repoUrl: "https://github.com/karthikachar56/gyanguru",
    domainLabel: "gyanguru.vercel.app",
    status: "Live",
  },
  {
    id: "ai-resume-builder",
    title: "AI Resume Builder",
    tagline: "ATS-Optimized Resume Synthesizer",
    description:
      "Interactive resume creation platform crafting structured, ATS-friendly developer CVs with live preview and instant export.",
    category: "AI & Agents",
    stack: ["React", "Vite", "JavaScript", "ATS Optimizer"],
    liveUrl: "https://airesume.kaurahub.com",
    repoUrl: "https://github.com/karthikachar56/resume-builder",
    domainLabel: "airesume.kaurahub.com",
    status: "Live",
  },
  {
    id: "certicraft",
    title: "CertiCraft Studio PRO",
    tagline: "WYSIWYG Certificate Designer & Bulk Exporter",
    description:
      "Interactive certificate studio with click-to-edit templates, HTML5 canvas digital signatures, dynamic circular crests, verification QR codes, and bulk multi-page PDF export.",
    category: "Full-Stack Systems",
    stack: ["JavaScript", "HTML5 Canvas", "QR Generation", "PDF Export"],
    liveUrl: "https://certificate-virid-kappa.vercel.app",
    repoUrl: "https://github.com/karthikachar56/certificate",
    domainLabel: "certificate-virid-kappa.vercel.app",
    status: "Live",
  },
  {
    id: "sams",
    title: "SAMS — Attendance Portal",
    tagline: "Sapthagiri NPS University Attendance System",
    description:
      "Campus attendance management system tailored for Sapthagiri NPS University courses, enabling fast student tracking and academic reporting.",
    category: "EdTech & Campus",
    stack: ["Web App", "Database", "Academic Ops", "Vercel"],
    liveUrl: "https://studentattandance.vercel.app",
    domainLabel: "studentattandance.vercel.app",
    status: "Live",
  },
  {
    id: "student-ai-tutor",
    title: "AI Student Tutor",
    tagline: "Personalized AI Learning Assistant",
    description:
      "Conversational AI tutoring web app helping students clarify technical concepts, debug code, and accelerate self-paced learning.",
    category: "AI & Agents",
    stack: ["AI Chatbot", "Auth Portal", "Vercel"],
    liveUrl: "https://studentaichatbot.vercel.app",
    domainLabel: "studentaichatbot.vercel.app",
    status: "Live",
  },
  {
    id: "event-hub",
    title: "Campus Event Hub",
    tagline: "Workshop & Hackathon Scheduler",
    description:
      "Community scheduling, invitation grids, and event coordination hub built for university workshops, bootcamps, and hackathons.",
    category: "EdTech & Campus",
    stack: ["Next.js", "Kotlin", "Cloud DB", "Vercel"],
    liveUrl: "https://social-eetirp.vercel.app",
    repoUrl: "https://github.com/karthikachar56/social",
    domainLabel: "social-eetirp.vercel.app",
    status: "Live",
  },
  {
    id: "srms",
    title: "Result Management (SRMS)",
    tagline: "Fast Academic Grade & Record Query System",
    description:
      "High-speed student result lookup and academic record portal engineered for departmental grading pipelines.",
    category: "Full-Stack Systems",
    stack: ["HTML/JS", "Record Indexing", "Vercel"],
    liveUrl: "https://result-liard.vercel.app/",
    repoUrl: "https://github.com/karthikachar56/srms",
    domainLabel: "result-liard.vercel.app",
    status: "Live",
  },
  {
    id: "mcq-engine",
    title: "MCQ Assessment Engine",
    tagline: "Automated Technical Quiz Platform",
    description:
      "Interactive multiple-choice technical assessment engine for rapid timed skill evaluation and quiz analytics.",
    category: "EdTech & Campus",
    stack: ["JavaScript", "REST API", "Vercel"],
    liveUrl: "https://mcq-seven-chi.vercel.app",
    repoUrl: "https://github.com/karthikachar56/mcq",
    domainLabel: "mcq-seven-chi.vercel.app",
    status: "Live",
  },
];

export const CERTIFICATIONS = [
  {
    title: "Python Programming Specialist",
    subtitle: "Core Syntax, OOP & Automation",
    description:
      "Deep dive into Python core syntax, object-oriented programming concepts, backend logic, and automation scripts.",
    tags: ["Python", "OOP", "Automation"],
  },
  {
    title: "Microsoft Office Specialist (Excel & Word)",
    subtitle: "Data Processing & Documentation",
    description:
      "Professional training in advanced spreadsheets, computational data modeling, executive reporting, and document design.",
    tags: ["Excel", "Word", "Data Modeling"],
  },
  {
    title: "Digital Productivity with AI",
    subtitle: "Generative AI & Workflow Optimization",
    description:
      "Training in leveraging generative AI models and prompt engineering to optimize software development workflows, scripting, and task automation.",
    tags: ["Generative AI", "AI APIs", "Prompt Engineering"],
  },
];
