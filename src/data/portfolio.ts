export {
  PROJECTS,
  PROJECT_CATEGORIES,
  type ProjectCategory,
  type ProjectItem,
} from "./projects";

export interface ServiceItem {
  id: string;
  title: string;
  description: string;
  highlights: string[];
  iconName:
    | "server"
    | "plug"
    | "brain"
    | "sparkles"
    | "layers"
    | "database";
}

export const PROFILE = {
  name: "Syed Munshir",
  handle: "@syedmunshir",
  role: "Software Engineer | Python Backend Developer",
  heroTitle: "Python Backend Developer",
  availability: "Open to Backend & AI Roles",
  location: "Bengaluru, India",
  availabilityStatus: "Available Now",
  email: "munsheer333@gmail.com",
  phone: "+91 9398825735",
  avatar: "/profile.png",
  resumeUrl: "/Syed_Munshir_Resume.pdf",
  intro:
    "I engineer reliable Python backends, production REST APIs, and private GenAI systems powered by FastAPI, PostgreSQL/pgvector, and RAG pipelines.",
  social: {
    github: "https://github.com/Munsheer333",
    linkedin: "https://www.linkedin.com/in/syed-munshir/",
    email: "mailto:munsheer333@gmail.com",
  },
} as const;

export interface SkillCategory {
  category: string;
  items: string[];
}

export interface InterestItem {
  title: string;
  description: string;
}

export interface ExperienceItem {
  id: string;
  role: string;
  company: string;
  period: string;
  type: string;
  bullets: string[];
  technologies: string[];
}

export const SKILL_CATEGORIES: SkillCategory[] = [
  {
    category: "Backend",
    items: ["Python", "FastAPI", "REST APIs"],
  },
  {
    category: "Database",
    items: ["SQL", "PostgreSQL", "pgvector"],
  },
  {
    category: "AI & Machine Learning",
    items: ["Machine Learning", "NLP", "BERT", "LLMs", "RAG"],
  },
  {
    category: "AI Frameworks",
    items: ["LangChain", "LangGraph", "AI Agents"],
  },
  {
    category: "Data Science",
    items: ["NumPy", "Pandas", "Matplotlib", "Seaborn"],
  },
  {
    category: "Other",
    items: ["Streamlit"],
  },
];

export const TECHNICAL_SKILLS: string[] = SKILL_CATEGORIES.flatMap(
  (group) => group.items
);

export const ABOUT_CONTENT = {
  heading: "ABOUT ME",
  intro:
    "I'm Syed Munshir, a Software Engineer focused on Python backend development and AI-driven applications. I enjoy building backend systems, working with data, and exploring intelligent applications using modern AI technologies.",
  approach:
    "My engineering approach focuses on clean modular Python, strict schema validation, reliable REST APIs, and observable data pipelines designed for production workloads.",
  interests: [
    {
      title: "Scalable Python Backends & APIs",
      description:
        "Designing type-safe FastAPI microservices, clean database access layers, and resilient RESTful interfaces.",
    },
    {
      title: "Private RAG & LLM Applications",
      description:
        "Building schema-grounded NL2SQL, semantic retrieval over pgvector, and agentic workflows with LangChain & LangGraph.",
    },
    {
      title: "Data Engineering & Applied ML",
      description:
        "Transforming raw datasets with Pandas and NumPy, and integrating NLP/BERT models into interactive applications.",
    },
  ] satisfies InterestItem[],
} as const;

export const CONTACT_CONTENT = {
  heading: "GET IN TOUCH",
  message:
    "Open to Python Backend Developer, Software Engineer, and AI-driven application roles. Reach out to discuss backend architectures, APIs, or collaboration opportunities.",
  emailDisplay: "munsheer333@gmail.com",
} as const;

export const EXPERIENCES: ExperienceItem[] = [
  {
    id: "algofusion",
    role: "Software Engineer",
    company: "Algofusion Technologies India Pvt Ltd",
    period: "Apr 2026 – Nov 2026",
    type: "Full-Time",
    bullets: [
      "HPCL Terminal Automation System (TAS): Validated IoT Gateway functionality on ThingsBoard through API testing, functional testing, and defect troubleshooting across the industrial automation platform.",
      "Identified, documented, and tracked 10 functional and API defects during testing cycles; worked alongside engineering teams on backend workflows, alerting, and real-time monitoring dashboards.",
      "Offline NL2SQL Analytics: Built an internal natural-language-to-SQL service converting user questions into PostgreSQL queries using a local Qwen LLM, FastAPI, and PostgreSQL with zero external API dependencies.",
      "Integrated automated SQL validation and error-recovery workflows into the NL2SQL service to catch failed queries and improve execution reliability for private enterprise analytics.",
    ],
    technologies: [
      "Python",
      "FastAPI",
      "PostgreSQL",
      "Qwen LLM",
      "ThingsBoard",
      "API Testing",
      "IoT",
    ],
  },
  {
    id: "sun-technologies",
    role: "Python Data Science Intern",
    company: "The Sun Technologies",
    period: "May 2025 – Dec 2025",
    type: "Internship",
    bullets: [
      "Cleaned and analyzed 50,000+ records in Python, improving data quality for downstream predictive modeling.",
      "Built interactive dashboards and automated reporting workflows, reducing manual reporting time by 30%.",
    ],
    technologies: ["Python", "Pandas", "NumPy", "Dashboards", "Automation"],
  },
  {
    id: "brainovision",
    role: "Machine Learning Intern",
    company: "BrainOvision Solutions Pvt. Ltd.",
    period: "Dec 2024 – Apr 2025",
    type: "Internship",
    bullets: [
      "Built an AI-powered movie recommendation system using NLP sentiment analysis (Python, Streamlit, NLP).",
      "Implemented hybrid filtering algorithms, improving recommendation accuracy by 20%.",
    ],
    technologies: ["Python", "NLP", "TF-IDF", "SVD", "KNN", "Streamlit"],
  },
];

export const SERVICES: ServiceItem[] = [
  {
    id: "python-backend",
    title: "Python Backend Development",
    description:
      "Architecting clean, modular, and maintainable Python server-side applications built for performance, data integrity, and seamless scalability.",
    highlights: ["Clean Architecture", "Async FastAPI", "Production Ready"],
    iconName: "server",
  },
  {
    id: "rest-api",
    title: "REST API Development",
    description:
      "Designing and documenting type-safe RESTful APIs with FastAPI, Pydantic validation, authentication, structured error handling, and thorough API testing.",
    highlights: ["OpenAPI / Swagger", "Schema Validation", "High Throughput"],
    iconName: "plug",
  },
  {
    id: "ai-ml",
    title: "AI & Machine Learning",
    description:
      "Developing end-to-end machine learning and NLP pipelines using BERT, embeddings, scikit-learn, NumPy, Pandas, and interactive data visualizations.",
    highlights: ["NLP & BERT", "Predictive Models", "Data Pipelines"],
    iconName: "brain",
  },
  {
    id: "llm-apps",
    title: "LLM Application Development",
    description:
      "Building reliable LLM-powered applications and autonomous AI Agents using LangChain, LangGraph, structured prompting, and local or cloud models.",
    highlights: ["LangChain & LangGraph", "AI Agents", "Prompt Engineering"],
    iconName: "sparkles",
  },
  {
    id: "rag-implementation",
    title: "RAG Implementation",
    description:
      "Implementing private Retrieval Augmented Generation systems with vector chunking, semantic search, and grounded context injection to prevent hallucinations.",
    highlights: ["Semantic Retrieval", "Private Data", "Grounded Outputs"],
    iconName: "layers",
  },
  {
    id: "database-dev",
    title: "Database Development",
    description:
      "Modeling relational schemas, optimizing complex SQL queries, and powering hybrid vector + relational search using PostgreSQL and pgvector.",
    highlights: ["PostgreSQL", "pgvector", "Query Optimization"],
    iconName: "database",
  },
];

export const NAV_ITEMS = [
  { id: "home", label: "Home", href: "#home" },
  { id: "about", label: "About", href: "#about" },
  { id: "experience", label: "Experience", href: "#experience" },
  { id: "projects", label: "Projects", href: "#projects" },
  { id: "services", label: "Services", href: "#services" },
  { id: "contact", label: "Contact", href: "#contact" },
] as const;
