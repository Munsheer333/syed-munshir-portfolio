import { motion } from "framer-motion";
import {
  ArrowRight,
  CheckCircle2,
  Download,
  Mail,
  MapPin,
} from "lucide-react";
import { PROFILE } from "../../data/portfolio";
import { GitHubIcon, LinkedInIcon } from "../ui/SocialIcons";

export function HeroSection() {
  return (
    <section
      id="home"
      aria-labelledby="hero-heading"
      className="relative flex min-h-[calc(100vh-1rem)] items-center pb-16 pt-24 sm:pb-20 sm:pt-32"
    >
      <div className="grid w-full items-center gap-10 lg:grid-cols-[1.15fr_0.85fr] lg:gap-12">
        {/* Left Content */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, ease: "easeOut" }}
        >
          <div className="mb-5 inline-flex items-center gap-2 rounded-full border border-neon-pink/35 bg-maroon-800/75 px-3.5 py-1.5 text-xs font-medium text-rose-100 shadow-neon-sm">
            <span className="h-2 w-2 animate-pulse rounded-full bg-neon-pink" />
            <span>{PROFILE.role}</span>
          </div>

          <h1
            id="hero-heading"
            className="text-3xl font-extrabold tracking-tight text-white sm:text-5xl lg:text-6xl lg:leading-[1.08]"
          >
            Hi, I&apos;m{" "}
            <span className="bg-gradient-to-r from-white via-rose-200 to-neon-pink bg-clip-text text-transparent">
              {PROFILE.name}.
            </span>
          </h1>

          <p className="mt-3 text-lg font-semibold tracking-tight text-rose-100 sm:text-2xl">
            {PROFILE.heroTitle}
          </p>

          <p className="mt-4 max-w-xl text-sm leading-relaxed text-rose-200/80 sm:text-base">
            {PROFILE.intro}
          </p>

          <div className="mt-5 flex flex-wrap items-center gap-4 font-mono text-xs text-rose-200/75">
            <span className="inline-flex items-center gap-1.5">
              <MapPin className="h-3.5 w-3.5 text-neon-pink" aria-hidden="true" />
              Based in {PROFILE.location}
            </span>
            <span className="inline-flex items-center gap-1.5">
              <CheckCircle2
                className="h-3.5 w-3.5 text-emerald-400"
                aria-hidden="true"
              />
              {PROFILE.availabilityStatus}
            </span>
          </div>

          {/* Primary CTAs */}
          <div className="mt-7 flex flex-wrap items-center gap-3">
            <a
              href="#projects"
              className="inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-neon-pink to-neon-red px-5 py-2.5 text-sm font-semibold text-white shadow-neon-md transition duration-200 hover:scale-[1.02] hover:shadow-neon-lg sm:px-6 sm:py-3"
            >
              View My Projects
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </a>

            <a
              href={PROFILE.resumeUrl}
              download="Syed_Munshir_Resume.pdf"
              className="glass-panel neon-card-border inline-flex items-center gap-2 rounded-full px-5 py-2.5 text-sm font-semibold text-rose-50 transition duration-200 hover:scale-[1.02] hover:text-white sm:px-6 sm:py-3"
            >
              <Download className="h-4 w-4 text-neon-rose" aria-hidden="true" />
              Download Resume
            </a>
          </div>

          {/* Social Links */}
          <div className="mt-7 flex items-center gap-3">
            <span className="font-mono text-xs text-rose-200/70">Follow me:</span>
            <a
              href={PROFILE.social.github}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="GitHub"
              className="glass-panel neon-card-border flex h-9 w-9 items-center justify-center rounded-full text-rose-100 transition hover:scale-110 hover:text-neon-pink"
            >
              <GitHubIcon className="h-4 w-4" />
            </a>
            <a
              href={PROFILE.social.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="LinkedIn"
              className="glass-panel neon-card-border flex h-9 w-9 items-center justify-center rounded-full text-rose-100 transition hover:scale-110 hover:text-neon-pink"
            >
              <LinkedInIcon className="h-4 w-4" />
            </a>
            <a
              href={PROFILE.social.email}
              aria-label="Email"
              className="glass-panel neon-card-border flex h-9 w-9 items-center justify-center rounded-full text-rose-100 transition hover:scale-110 hover:text-neon-pink"
            >
              <Mail className="h-4 w-4" />
            </a>
          </div>
        </motion.div>

        {/* Right Portrait matching reference video */}
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.55, delay: 0.08, ease: "easeOut" }}
          className="relative mx-auto w-full max-w-[260px] sm:max-w-[320px] lg:ml-auto lg:max-w-[380px]"
        >
          {/* Ambient Neon Halo */}
          <div
            aria-hidden="true"
            className="absolute -inset-4 rounded-[2rem] bg-gradient-to-tr from-neon-pink/30 via-neon-red/15 to-rose-400/20 blur-2xl"
          />

          <div className="glass-panel neon-card-border relative overflow-hidden rounded-3xl p-2 sm:p-2.5">
            <div className="relative aspect-square overflow-hidden rounded-2xl bg-maroon-950">
              <img
                src={PROFILE.avatar}
                alt={`${PROFILE.name} — ${PROFILE.heroTitle}`}
                width={800}
                height={800}
                fetchPriority="high"
                decoding="async"
                className="h-full w-full object-cover object-top transition duration-500 hover:scale-[1.03]"
              />
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-x-0 bottom-0 h-20 bg-gradient-to-t from-[#120308]/75 to-transparent"
              />
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
