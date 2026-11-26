import { useMemo, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { ExternalLink, FolderCode, Layers } from "lucide-react";
import {
  PROJECT_CATEGORIES,
  PROJECTS,
  type ProjectCategory,
} from "../../data/projects";
import { GlassCard } from "../ui/GlassCard";
import { SectionHeader } from "../ui/SectionHeader";
import { GitHubIcon } from "../ui/SocialIcons";

export function ProjectsSection() {
  const [activeCategory, setActiveCategory] = useState<ProjectCategory>("All");

  const filteredProjects = useMemo(() => {
    if (activeCategory === "All") return PROJECTS;
    return PROJECTS.filter((project) =>
      project.categories.includes(activeCategory)
    );
  }, [activeCategory]);

  return (
    <section
      id="projects"
      aria-labelledby="projects-heading"
      className="scroll-mt-6 py-16 sm:py-24"
    >
      <div className="mx-auto max-w-6xl">
        <div id="projects-heading">
          <SectionHeader
            eyebrow="PORTFOLIO SHOWCASE"
            title="MY PROJECTS"
            subtitle="Verified engineering work across Python backends, FastAPI, PostgreSQL/pgvector, NLP, and applied machine learning pipelines."
          />
        </div>

        {/* Category Filter Bar */}
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.4 }}
          role="tablist"
          aria-label="Filter projects by category"
          className="mb-10 flex flex-wrap items-center justify-center gap-1.5 sm:gap-2.5"
        >
          {PROJECT_CATEGORIES.map((category) => {
            const isActive = activeCategory === category;
            return (
              <button
                key={category}
                type="button"
                role="tab"
                aria-selected={isActive}
                onClick={() => setActiveCategory(category)}
                className={`relative rounded-full px-3 py-1.5 font-mono text-xs font-semibold transition duration-200 sm:px-4 sm:py-2 ${
                  isActive
                    ? "text-white shadow-neon-sm"
                    : "border border-neon-pink/25 bg-maroon-900/65 text-rose-200/80 hover:border-neon-pink/55 hover:text-white"
                }`}
              >
                {isActive && (
                  <motion.span
                    layoutId="active-project-filter"
                    transition={{ type: "spring", stiffness: 360, damping: 28 }}
                    className="absolute inset-0 -z-10 rounded-full bg-gradient-to-r from-neon-pink to-neon-red shadow-neon-md"
                  />
                )}
                {category}
              </button>
            );
          })}
        </motion.div>

        {/* 3-col desktop, 2-col tablet, 1-col mobile grid */}
        <motion.div
          layout
          className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3"
        >
          <AnimatePresence mode="popLayout">
            {filteredProjects.map((project, idx) => (
              <motion.article
                key={project.id}
                layout
                initial={{ opacity: 0, y: 22, scale: 0.97 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                exit={{ opacity: 0, scale: 0.95 }}
                transition={{ duration: 0.35, delay: idx * 0.05 }}
                className="flex"
              >
                <GlassCard className="group relative flex w-full flex-col overflow-hidden p-4 sm:p-5">
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-x-8 top-0 h-px bg-gradient-to-r from-transparent via-neon-pink/70 to-transparent opacity-0 transition duration-300 group-hover:opacity-100"
                  />
                  {/* Top Project Screenshot / Thumbnail */}
                  <div className="relative overflow-hidden rounded-xl border border-neon-pink/25 bg-maroon-950">
                    <img
                      src={project.image}
                      alt={`${project.title} preview`}
                      width={800}
                      height={500}
                      loading="lazy"
                      decoding="async"
                      className="aspect-[16/10] w-full object-cover transition duration-500 ease-out group-hover:scale-105"
                    />
                    <div
                      aria-hidden="true"
                      className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#120308]/55 via-transparent to-transparent opacity-80 transition group-hover:opacity-50"
                    />
                    {project.editableNote && (
                      <span className="absolute bottom-2.5 left-2.5 rounded-full border border-neon-pink/35 bg-maroon-950/85 px-2.5 py-0.5 font-mono text-[10px] text-rose-100 backdrop-blur-sm">
                        {project.editableNote}
                      </span>
                    )}
                  </div>

                  {/* Card Body */}
                  <div className="mt-5 flex flex-1 flex-col">
                    <div className="mb-2 flex flex-wrap gap-1.5">
                      {project.categories
                        .filter((cat) => cat !== "Python")
                        .map((cat) => (
                          <span
                            key={cat}
                            className="inline-flex items-center gap-1 font-mono text-[10px] font-semibold uppercase tracking-wider text-neon-rose"
                          >
                            <Layers className="h-2.5 w-2.5" aria-hidden="true" />
                            {cat}
                          </span>
                        ))}
                    </div>

                    <h3 className="text-lg font-bold leading-snug tracking-tight text-white">
                      {project.title}
                    </h3>

                    <p className="mt-2.5 flex-1 text-sm leading-relaxed text-rose-200/80">
                      {project.description}
                    </p>

                    {/* Technology Badges */}
                    <div className="mt-4 flex flex-wrap gap-1.5">
                      {project.technologies.map((tech) => (
                        <span
                          key={tech}
                          className="rounded-full border border-neon-pink/25 bg-maroon-800/75 px-2.5 py-1 font-mono text-[11px] font-medium text-rose-100 transition group-hover:border-neon-pink/40"
                        >
                          {tech}
                        </span>
                      ))}
                    </div>

                    {/* Action Buttons */}
                    <div className="mt-5 flex flex-wrap items-center gap-2.5 border-t border-neon-pink/15 pt-4">
                      {project.githubUrl ? (
                        <a
                          href={project.githubUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-1.5 rounded-full bg-gradient-to-r from-neon-pink to-neon-red px-4 py-2 text-xs font-semibold text-white shadow-neon-sm transition hover:scale-[1.03] hover:shadow-neon-md"
                        >
                          <GitHubIcon className="h-3.5 w-3.5" />
                          GitHub
                        </a>
                      ) : (
                        <span
                          title="Editable placeholder in src/data/projects.ts"
                          className="inline-flex items-center gap-1.5 rounded-full border border-dashed border-neon-pink/40 bg-maroon-900/70 px-3.5 py-2 font-mono text-[11px] text-rose-200/80"
                        >
                          <FolderCode className="h-3.5 w-3.5 text-neon-rose" aria-hidden="true" />
                          {project.githubPlaceholder || "TODO: Add GitHub URL"}
                        </span>
                      )}

                      {project.liveUrl && (
                        <a
                          href={project.liveUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-1.5 rounded-full border border-neon-pink/40 bg-maroon-900/75 px-4 py-2 text-xs font-semibold text-rose-100 transition hover:border-neon-pink hover:bg-neon-pink/15 hover:text-white hover:shadow-neon-sm"
                        >
                          <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
                          Live Demo
                        </a>
                      )}
                    </div>
                  </div>
                </GlassCard>
              </motion.article>
            ))}
          </AnimatePresence>
        </motion.div>
      </div>
    </section>
  );
}
