import { motion, type Variants } from "framer-motion";
import {
  BarChart3,
  Bot,
  BrainCircuit,
  Compass,
  Cpu,
  Database,
  Layers,
  MapPin,
  Server,
  Sparkles,
  Terminal,
  UserCheck,
} from "lucide-react";
import {
  ABOUT_CONTENT,
  PROFILE,
  SKILL_CATEGORIES,
} from "../../data/portfolio";
import { GlassCard } from "../ui/GlassCard";

const CATEGORY_ICONS: Record<string, React.ElementType> = {
  Backend: Server,
  Database: Database,
  "AI & Machine Learning": BrainCircuit,
  "AI Frameworks": Bot,
  "Data Science": BarChart3,
  Other: Layers,
};

const containerVariants: Variants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.12,
    },
  },
};

const itemVariants: Variants = {
  hidden: { opacity: 0, y: 24 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.5, ease: "easeOut" },
  },
};

const badgeContainerVariants: Variants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.06,
    },
  },
};

const badgeItemVariants: Variants = {
  hidden: { opacity: 0, scale: 0.92, y: 10 },
  visible: {
    opacity: 1,
    scale: 1,
    y: 0,
    transition: { duration: 0.35, ease: "easeOut" },
  },
};

export function AboutSection() {
  return (
    <section
      id="about"
      aria-labelledby="about-heading"
      className="relative scroll-mt-6 py-16 sm:py-24"
    >
      <motion.div
        variants={containerVariants}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, amount: 0.12 }}
        className="mx-auto max-w-6xl space-y-8"
      >
        {/* Section Heading */}
        <motion.div
          variants={itemVariants}
          className="flex flex-col items-start justify-between gap-4 border-b border-neon-pink/20 pb-6 sm:flex-row sm:items-end"
        >
          <div>
            <span className="inline-flex items-center gap-2 font-mono text-xs font-semibold uppercase tracking-[0.24em] text-neon-rose">
              <Sparkles className="h-3.5 w-3.5 text-neon-pink" aria-hidden="true" />
              Profile &amp; Capabilities
            </span>
            <h2
              id="about-heading"
              className="mt-2 bg-gradient-to-r from-white via-rose-100 to-neon-rose bg-clip-text text-3xl font-extrabold tracking-tight text-transparent sm:text-4xl"
            >
              {ABOUT_CONTENT.heading}
            </h2>
          </div>

          <div className="flex items-center gap-3 rounded-full border border-neon-pink/30 bg-maroon-900/75 px-4 py-2 backdrop-blur-md shadow-neon-sm">
            <img
              src={PROFILE.avatar}
              alt={PROFILE.name}
              width={32}
              height={32}
              loading="lazy"
              decoding="async"
              className="h-8 w-8 rounded-full border border-neon-pink/50 object-cover object-top"
            />
            <div>
              <p className="font-mono text-xs font-semibold text-white">
                {PROFILE.handle}
              </p>
              <p className="text-[11px] text-rose-200/75">Software Engineer</p>
            </div>
          </div>
        </motion.div>

        {/* Visual Area 1: Professional Introduction + Portrait */}
        <motion.div
          variants={itemVariants}
          className="grid items-stretch gap-6 lg:grid-cols-[1.35fr_0.65fr]"
        >
          <GlassCard className="relative flex flex-col justify-between overflow-hidden p-6 sm:p-8">
            {/* Ambient corner glow */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute -right-16 -top-16 h-48 w-48 rounded-full bg-neon-pink/15 blur-3xl"
            />

            <div>
              <div className="mb-5 flex items-center justify-between gap-3">
                <span className="inline-flex items-center gap-2 rounded-full border border-neon-pink/35 bg-neon-pink/10 px-3.5 py-1 font-mono text-xs font-semibold text-neon-rose">
                  <UserCheck className="h-3.5 w-3.5 text-neon-pink" aria-hidden="true" />
                  01 · Professional Introduction
                </span>
                <span className="hidden items-center gap-1.5 font-mono text-[11px] text-rose-200/60 sm:inline-flex">
                  <Terminal className="h-3.5 w-3.5 text-neon-pink" aria-hidden="true" />
                  backend_profile.py
                </span>
              </div>

              <p className="text-base font-medium leading-relaxed text-white sm:text-lg sm:leading-relaxed">
                {ABOUT_CONTENT.intro}
              </p>

              <p className="mt-4 text-sm leading-relaxed text-rose-200/80 sm:text-base">
                {ABOUT_CONTENT.approach}
              </p>
            </div>

            <div className="mt-7 flex flex-wrap items-center gap-3 border-t border-neon-pink/15 pt-5 font-mono text-xs text-rose-200/80">
              <span className="inline-flex items-center gap-1.5 rounded-full border border-neon-pink/25 bg-maroon-900/70 px-3 py-1">
                <MapPin className="h-3.5 w-3.5 text-neon-pink" aria-hidden="true" />
                {PROFILE.location}
              </span>
              <span className="inline-flex items-center gap-1.5 rounded-full border border-neon-pink/25 bg-maroon-900/70 px-3 py-1">
                <Cpu className="h-3.5 w-3.5 text-neon-pink" aria-hidden="true" />
                Python &amp; AI Engineering
              </span>
              <span className="inline-flex items-center gap-1.5 rounded-full border border-emerald-400/30 bg-emerald-500/10 px-3 py-1 text-emerald-300">
                <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-emerald-400" />
                {PROFILE.availabilityStatus}
              </span>
            </div>
          </GlassCard>

          <GlassCard className="flex flex-col justify-between overflow-hidden p-3">
            <div className="relative aspect-[4/3.6] overflow-hidden rounded-xl bg-maroon-950 lg:h-full">
              <img
                src={PROFILE.avatar}
                alt={`${PROFILE.name} — ${PROFILE.role}`}
                width={800}
                height={800}
                loading="lazy"
                decoding="async"
                className="h-full w-full object-cover object-top transition duration-500 hover:scale-[1.03]"
              />
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-x-0 bottom-0 h-28 bg-gradient-to-t from-[#120308] via-[#120308]/55 to-transparent"
              />
              <div className="absolute bottom-3 left-3 right-3 rounded-xl border border-neon-pink/30 bg-maroon-900/85 px-3.5 py-2.5 backdrop-blur-md">
                <p className="text-xs font-semibold text-white">{PROFILE.name}</p>
                <p className="font-mono text-[11px] text-rose-200/75">
                  {PROFILE.role}
                </p>
              </div>
            </div>
          </GlassCard>
        </motion.div>

        {/* Visual Area 2: Technical Expertise (Categorized Glowing Badges) */}
        <motion.div variants={itemVariants}>
          <GlassCard hoverLift={false} className="p-6 sm:p-8">
            <div className="mb-6 flex flex-wrap items-center justify-between gap-3">
              <div>
                <span className="inline-flex items-center gap-2 rounded-full border border-neon-pink/35 bg-neon-pink/10 px-3.5 py-1 font-mono text-xs font-semibold text-neon-rose">
                  <BrainCircuit className="h-3.5 w-3.5 text-neon-pink" aria-hidden="true" />
                  02 · Technical Expertise
                </span>
                <h3 className="mt-3 text-xl font-bold text-white sm:text-2xl">
                  Core Stack &amp; Categorized Skills
                </h3>
              </div>
              <span className="font-mono text-xs text-rose-200/65">
                6 domains · 19 technologies
              </span>
            </div>

            <motion.div
              variants={badgeContainerVariants}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, amount: 0.15 }}
              className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3"
            >
              {SKILL_CATEGORIES.map((group) => {
                const Icon = CATEGORY_ICONS[group.category] ?? Sparkles;
                return (
                  <motion.div
                    key={group.category}
                    variants={badgeItemVariants}
                    className="group rounded-2xl border border-neon-pink/25 bg-maroon-950/65 p-5 transition duration-300 hover:border-neon-pink/60 hover:bg-maroon-900/75 hover:shadow-neon-sm"
                  >
                    <div className="mb-4 flex items-center gap-2.5">
                      <span className="flex h-8 w-8 items-center justify-center rounded-lg border border-neon-pink/35 bg-gradient-to-br from-neon-pink/25 to-neon-red/20 text-neon-rose shadow-neon-sm transition group-hover:scale-105 group-hover:text-white">
                        <Icon className="h-4 w-4" aria-hidden="true" />
                      </span>
                      <h4 className="font-mono text-xs font-bold uppercase tracking-wider text-rose-100">
                        {group.category}
                      </h4>
                    </div>

                    <div className="flex flex-wrap gap-2">
                      {group.items.map((skill) => (
                        <span
                          key={skill}
                          className="rounded-full border border-neon-pink/30 bg-maroon-800/75 px-3 py-1 font-mono text-xs font-medium text-rose-50 shadow-[0_0_12px_rgba(255,46,110,0.12)] transition duration-200 hover:-translate-y-0.5 hover:border-neon-pink hover:bg-neon-pink/25 hover:text-white hover:shadow-neon-sm"
                        >
                          {skill}
                        </span>
                      ))}
                    </div>
                  </motion.div>
                );
              })}
            </motion.div>
          </GlassCard>
        </motion.div>

        {/* Visual Area 3: My Development Interests */}
        <motion.div variants={itemVariants}>
          <GlassCard hoverLift={false} className="p-6 sm:p-8">
            <div className="mb-6">
              <span className="inline-flex items-center gap-2 rounded-full border border-neon-pink/35 bg-neon-pink/10 px-3.5 py-1 font-mono text-xs font-semibold text-neon-rose">
                <Compass className="h-3.5 w-3.5 text-neon-pink" aria-hidden="true" />
                03 · My Development Interests
              </span>
              <h3 className="mt-3 text-xl font-bold text-white sm:text-2xl">
                Where I Focus My Engineering Energy
              </h3>
            </div>

            <div className="grid gap-4 md:grid-cols-3">
              {ABOUT_CONTENT.interests.map((interest, idx) => (
                <motion.div
                  key={interest.title}
                  initial={{ opacity: 0, y: 16 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.2 }}
                  transition={{ duration: 0.4, delay: idx * 0.08 }}
                  className="rounded-2xl border border-neon-pink/25 bg-maroon-950/60 p-5 transition duration-300 hover:-translate-y-1 hover:border-neon-pink/55 hover:shadow-neon-sm"
                >
                  <div className="mb-3 flex items-center justify-between">
                    <span className="font-mono text-xs font-bold text-neon-pink">
                      0{idx + 1}
                    </span>
                    <span className="h-2 w-2 rounded-full bg-neon-pink shadow-neon-sm" />
                  </div>
                  <h4 className="text-base font-bold text-white">
                    {interest.title}
                  </h4>
                  <p className="mt-2 text-sm leading-relaxed text-rose-200/75">
                    {interest.description}
                  </p>
                </motion.div>
              ))}
            </div>
          </GlassCard>
        </motion.div>
      </motion.div>
    </section>
  );
}
