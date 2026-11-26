import { motion } from "framer-motion";
import { Briefcase, Building2, Calendar, CheckCircle2 } from "lucide-react";
import { EXPERIENCES } from "../../data/portfolio";
import { GlassCard } from "../ui/GlassCard";
import { SectionHeader } from "../ui/SectionHeader";

export function ExperienceSection() {
  return (
    <section
      id="experience"
      aria-labelledby="experience-heading"
      className="scroll-mt-6 py-16 sm:py-24"
    >
      <div className="mx-auto max-w-6xl">
        <div id="experience-heading">
          <SectionHeader
            eyebrow="CAREER TIMELINE"
            title="EXPERIENCE"
            subtitle="Professional experience across Python backend & local GenAI systems, industrial IoT API testing, and applied data science."
          />
        </div>

        <div className="relative mx-auto max-w-4xl">
          {/* Glowing vertical timeline spine */}
          <div
            aria-hidden="true"
            className="absolute bottom-4 left-4 top-4 w-px bg-gradient-to-b from-neon-pink via-neon-red/60 to-maroon-700/20 sm:left-6"
          />

          <div className="space-y-6">
            {EXPERIENCES.map((exp, index) => (
              <motion.article
                key={exp.id}
                initial={{ opacity: 0, y: 22 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.15 }}
                transition={{ duration: 0.45, delay: index * 0.08 }}
                className="relative pl-11 sm:pl-16"
              >
                {/* Timeline node */}
                <span
                  aria-hidden="true"
                  className="absolute left-0 top-6 flex h-8 w-8 items-center justify-center rounded-full border border-neon-pink/60 bg-maroon-900 text-neon-pink shadow-neon-sm sm:left-2 sm:h-9 sm:w-9"
                >
                  <Briefcase className="h-4 w-4" />
                </span>

                <GlassCard className="p-5 sm:p-7">
                  <div className="flex flex-col justify-between gap-3 border-b border-neon-pink/15 pb-4 sm:flex-row sm:items-start">
                    <div>
                      <div className="flex flex-wrap items-center gap-2">
                        <h3 className="text-lg font-bold tracking-tight text-white sm:text-xl">
                          {exp.role}
                        </h3>
                        <span className="rounded-full border border-neon-pink/35 bg-neon-pink/15 px-2.5 py-0.5 font-mono text-[10px] font-semibold uppercase tracking-wider text-neon-rose">
                          {exp.type}
                        </span>
                      </div>

                      <p className="mt-1.5 flex items-center gap-2 text-sm font-medium text-rose-100/90">
                        <Building2
                          className="h-3.5 w-3.5 shrink-0 text-neon-pink"
                          aria-hidden="true"
                        />
                        {exp.company}
                      </p>
                    </div>

                    <span className="inline-flex w-fit shrink-0 items-center gap-1.5 rounded-full border border-neon-pink/25 bg-maroon-900/80 px-3 py-1 font-mono text-xs text-rose-100">
                      <Calendar
                        className="h-3.5 w-3.5 text-neon-pink"
                        aria-hidden="true"
                      />
                      {exp.period}
                    </span>
                  </div>

                  <ul className="mt-4 space-y-2.5">
                    {exp.bullets.map((bullet, bIdx) => (
                      <li
                        key={bIdx}
                        className="flex items-start gap-2.5 text-sm leading-relaxed text-rose-200/85"
                      >
                        <CheckCircle2
                          className="mt-1 h-3.5 w-3.5 shrink-0 text-neon-rose"
                          aria-hidden="true"
                        />
                        <span>{bullet}</span>
                      </li>
                    ))}
                  </ul>

                  <div className="mt-5 flex flex-wrap gap-2 pt-1">
                    {exp.technologies.map((tech) => (
                      <span
                        key={tech}
                        className="rounded-full border border-neon-pink/25 bg-maroon-800/75 px-3 py-1 font-mono text-[11px] font-medium text-rose-100"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                </GlassCard>
              </motion.article>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
