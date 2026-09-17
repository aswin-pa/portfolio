// ============================================================================
// PORTFOLIO CONTENT — single source of truth
// Every fact here is drawn directly from Aswin P A's resume.
// Update this file to change site content; no other file should hold copy.
// ============================================================================

export const personal = {
  name: "Aswin P A",
  title: "FullStack Developer | AI/ML Enthusiast",
  subtitle: "MCA Graduate · Exploring AI/ML & LLM Integrations",
  location: "Wayanad, Kerala, India",
  email: "aswinpaanil@gmail.com",
  phone: "+91 9656820872",
  github: "https://github.com/aswin-pa",
  githubHandle: "github.com/aswin-pa",
  linkedin: "https://linkedin.com/in/aswin-p-a-3a22151bb",
  linkedinHandle: "linkedin.com/in/aswin-p-a-3a22151bb",
  resumeUrl: "/resume.pdf",
  status: "Open to Work",
  intro:
    "I build responsive, well-structured web applications and I'm actively extending that into AI/ML — from data workflows to LLM and RAG-based integrations.",
};

export const about = {
  paragraphs: [
    "I'm an MCA graduate with hands-on experience building responsive web applications, backed by a working foundation in Python, Java, and JavaScript. My frontend training runs from component architecture through state management, and I pair it with a working knowledge of databases and REST APIs to reason about a system end to end.",
    "I enjoy the problems that sit at the edge of frontend and data — building interfaces that stay clear under real usage, and wiring them to services that actually hold up. That curiosity is what's pulled me toward AI/ML lately: I've been exploring large language models and retrieval-augmented generation, and looking for ways to bring that into practical, scalable applications.",
    "I work comfortably in Git-based, Agile/Scrum team environments, and I'm looking for a frontend or full-stack role where I can keep building production-grade interfaces while growing into AI-enabled infrastructure.",
  ],
  highlights: [
    { label: "Degree", value: "MCA, Muthoot Institute of Technology and Science" },
    { label: "Based in", value: "Wayanad, Kerala" },
    { label: "Focus", value: "Frontend development, AI/ML & LLM integrations" },
  ],
};

export type SkillCategory = {
  category: string;
  skills: string[];
};

export const skills: SkillCategory[] = [
  {
    category: "Languages",
    skills: ["Python", "Java", "C++", "JavaScript"],
  },
  {
    category: "Frontend",
    skills: ["HTML", "CSS", "JavaScript", "React.js", "Tailwind CSS"],
  },
  {
    category: "Backend & Data",
    skills: ["Node.js", "Express.js", "MongoDB", "MySQL", "REST APIs"],
  },
  {
    category: "AI / ML",
    skills: ["Pandas", "NumPy", "Matplotlib", "Scikit-learn", "LLM", "RAG", "AI-enabled infrastructure"],
  },
  {
    category: "Tools & Platforms",
    skills: ["Git", "GitHub", "Linux", "VS Code", "Postman"],
  },
  {
    category: "Concepts",
    skills: [
      "Object-Oriented Programming",
      "Data Structures & Algorithms",
      "SDLC",
      "Agile / Scrum",
    ],
  },
];

export type Project = {
  slug: string;
  name: string;
  description: string;
  problem: string;
  solution: string;
  features: string[];
  tech: string[];
  github?: string;
  demo?: string;
};

export const projects: Project[] = [
  {
    slug: "rentinsight",
    name: "RentInsight",
    description: "A full-stack apartment rental platform for listing, communication, and agreements.",
    problem:
      "Renters and property owners need a single place to list properties, verify listings, and communicate — most rental workflows scatter this across calls, PDFs, and spreadsheets.",
    solution:
      "Built a full-stack platform covering property listing, admin verification, and digital agreement management, with real-time chat between renters and owners.",
    features: [
      "Property listing with filtering",
      "Admin verification workflow",
      "Image upload for listings",
      "Real-time chat via Socket.IO",
      "Modular, full-stack architecture",
    ],
    tech: ["React.js", "Node.js", "Express.js", "MongoDB", "Socket.IO", "Tailwind CSS", "Multer"],
    github: "https://github.com/aswin-pa/Main-project",
  },
  {
    slug: "sort-x",
    name: "SORT X",
    description: "An AI-powered smart sorting system combining computer vision with IoT automation.",
    problem:
      "Manual sorting of objects is slow and error-prone; automating it requires both accurate detection and physical actuation working in sync.",
    solution:
      "Combined a YOLOv8 object-detection model with an ESP32-driven IoT setup — sensors and a servo motor — to detect, classify, and physically sort objects in real time, reaching over 80% sorting accuracy.",
    features: [
      "Real-time object detection & classification (YOLOv8)",
      "IoT-enabled automation with ESP32",
      "Sensor-driven, servo-actuated sorting",
      "80%+ sorting accuracy",
      "Streamlit interface for monitoring",
    ],
    tech: ["Python", "YOLOv8", "ESP32", "IoT Sensors", "Servo Motor", "Streamlit"],
    github: "https://github.com/aswin-pa/Mini-project",
  },
  {
    slug: "ecommerce-store",
    name: "ECommerce Store",
    description: "A full-stack e-commerce application with dynamic product management.",
    problem:
      "An online store needs responsive product browsing plus reliable backend operations for managing inventory and orders.",
    solution:
      "Built a MERN-stack e-commerce application with REST APIs and CRUD operations, connecting a responsive React frontend to an Express/MongoDB backend.",
    features: [
      "Responsive frontend components",
      "Dynamic product management",
      "REST API-driven CRUD operations",
      "Routing across storefront and admin views",
      "MongoDB-backed data handling",
    ],
    tech: ["React.js", "Node.js", "Express.js", "MongoDB"],
    github: "https://github.com/aswin-pa/ZP-ECOMMERCE-FRONTEND",
  },
];

export type EducationItem = {
  degree: string;
  institution: string;
  dates: string;
  detail?: string;
};

export const education: EducationItem[] = [
  {
    degree: "Master of Computer Applications (MCA)",
    institution: "Muthoot Institute of Technology and Science, Ernakulam, Kerala",
    dates: "Aug 2024 – May 2026",
    detail: "CGPA: 7.0",
  },
  {
    degree: "Bachelor of Science, Computer Science",
    institution: "Mary Matha Arts and Science College, Mananthavady, Kerala",
    dates: "Aug 2019 – Mar 2022",
    detail: "CGPA: 6.96",
  },
];

export type TrainingItem = {
  name: string;
  org: string;
  dates: string;
  points: string[];
};

export const training: TrainingItem[] = [
  {
    name: "Frontend Development using React JS",
    org: "ICT Academy of Kerala",
    dates: "Jan 2023 – Mar 2023",
    points: [
      "Hands-on proficiency in React JS from foundational to intermediate concepts — component architecture, hooks, state management, and routing.",
      "Working knowledge of backend development with Node.js and Express, and database management with MongoDB.",
    ],
  },
];

export type Certification = {
  name: string;
  org: string;
};

export const certifications: Certification[] = [
  { name: "MERN Stack Workshop", org: "Zero Pixels Technologies, Kochi" },
  { name: "Introduction to IoT", org: "NPTEL, IIT Kharagpur" },
];

export const nav = [
  { label: "Home", href: "#home" },
  { label: "About", href: "#about" },
  { label: "Skills", href: "#skills" },
  { label: "Projects", href: "#projects" },
  { label: "Education", href: "#education" },
  { label: "Certifications", href: "#certifications" },
  { label: "Contact", href: "#contact" },
];

export const seo = {
  title: "Aswin P A — Frontend Developer",
  description:
    "Portfolio of Aswin P A, an MCA graduate and frontend developer building responsive web applications and exploring AI/ML & LLM-based integrations.",
  keywords: [
    "Aswin P A",
    "Frontend Developer",
    "React Developer Portfolio",
    "MERN Stack Developer",
    "Wayanad Kerala Developer",
  ],
};
