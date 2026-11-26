export const PROJECT_CATEGORIES = [
  "All",
  "Python",
  "AI/ML",
  "Backend",
  "NLP",
] as const;

export type ProjectCategory = (typeof PROJECT_CATEGORIES)[number];

export interface ProjectItem {
  /** Unique slug/identifier for React key and filtering */
  id: string;
  /** Project name displayed on the card */
  title: string;
  /** Concise project summary */
  description: string;
  /** Path to thumbnail screenshot in public/ (e.g. "/projects/my-app.png") */
  image: string;
  /** Filter categories matching PROJECT_CATEGORIES (excluding "All") */
  categories: Exclude<ProjectCategory, "All">[];
  /** Technology stack badges */
  technologies: string[];
  /** Public GitHub repository URL; leave "" if private/pending */
  githubUrl: string;
  /** Optional editable placeholder label shown when githubUrl is empty */
  githubPlaceholder?: string;
  /** Optional live deployment URL */
  liveUrl?: string;
  /** Optional editable note/context badge (e.g. internship deliverable) */
  editableNote?: string;
}

/**
 * Editable portfolio project entries.
 * Add new objects to this array or update existing fields (e.g. githubUrl, liveUrl, image).
 * Only verified projects from Syed Munshir's resume/portfolio are listed below.
 */
export const PROJECTS: ProjectItem[] = [
  {
    id: "offline-nl2sql",
    title: "Offline SQL Query Generator (NL2SQL)",
    description:
      "Zero-egress natural language to PostgreSQL query engine powered by a local Qwen LLM, pgvector semantic schema retrieval, and AST-level SQL validation with an automated error-recovery loop.",
    image: "/projects/nl2sql-preview.svg",
    categories: ["Python", "AI/ML", "Backend", "NLP"],
    technologies: [
      "Python",
      "FastAPI",
      "PostgreSQL",
      "pgvector",
      "RAG",
      "Qwen LLM",
    ],
    githubUrl: "https://github.com/Munsheer333/sales_offline_sql",
    // Local offline system; add liveUrl here if a hosted demo becomes available
    liveUrl: "",
  },
  {
    id: "emotion-movie-recommender",
    title: "Emotion-Based Movie Recommendation System",
    description:
      "Emotion-aware recommender that applies NLP sentiment analysis on free-text prompts and ranks films using a hybrid TF-IDF, SVD, and KNN pipeline deployed with Streamlit and Flask.",
    image: "/projects/emotion-recommender-preview.svg",
    categories: ["Python", "AI/ML", "NLP"],
    technologies: [
      "Python",
      "NLP",
      "TF-IDF",
      "SVD",
      "KNN",
      "Streamlit",
      "Flask",
    ],
    // TODO: Add GitHub repository URL once public
    githubUrl: "",
    githubPlaceholder: "TODO: Add GitHub URL",
    liveUrl:
      "https://movie-recommendations-jkvwuzjhnpavqyfkxuux6v.streamlit.app/",
  },
  {
    id: "data-reporting-pipeline",
    title: "50,000+ Record Cleaning & Automated Reporting Pipeline",
    description:
      "End-to-end Python data preparation and automated reporting workflow built during my Data Science internship to standardize raw datasets for modeling and reduce manual reporting overhead by 30%.",
    image: "/projects/data-pipeline-preview.svg",
    categories: ["Python", "AI/ML"],
    technologies: ["Python", "Pandas", "NumPy", "Matplotlib", "Seaborn"],
    // TODO: Add GitHub repository URL if open-sourced
    githubUrl: "",
    githubPlaceholder: "TODO: Add GitHub URL",
    liveUrl: "",
    editableNote: "Internship Deliverable · The Sun Technologies",
  },
];
