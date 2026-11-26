import { ArrowUp, Mail } from "lucide-react";
import { PROFILE } from "../data/portfolio";
import { GitHubIcon, LinkedInIcon } from "./ui/SocialIcons";

export function Footer() {
  return (
    <footer className="border-t border-neon-pink/20 bg-maroon-950/50 py-8 backdrop-blur-md">
      <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-5 px-4 text-xs text-rose-200/70 sm:px-6 md:flex-row lg:px-8">
        <p className="text-center font-mono md:text-left">
          © {new Date().getFullYear()} {PROFILE.name} — {PROFILE.heroTitle}
        </p>

        <nav
          aria-label="Footer navigation"
          className="flex flex-wrap items-center justify-center gap-4 font-mono sm:gap-5"
        >
          <a href="#home" className="transition hover:text-neon-rose">
            Home
          </a>
          <a href="#about" className="transition hover:text-neon-rose">
            About
          </a>
          <a href="#experience" className="transition hover:text-neon-rose">
            Experience
          </a>
          <a href="#projects" className="transition hover:text-neon-rose">
            Projects
          </a>
          <a href="#services" className="transition hover:text-neon-rose">
            Services
          </a>
          <a href="#contact" className="transition hover:text-neon-rose">
            Contact
          </a>
        </nav>

        <div className="flex items-center gap-2.5">
          <a
            href={PROFILE.social.github}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="GitHub"
            className="flex h-8 w-8 items-center justify-center rounded-full border border-neon-pink/25 bg-maroon-900/70 text-rose-100 transition hover:border-neon-pink hover:text-neon-pink"
          >
            <GitHubIcon className="h-3.5 w-3.5" />
          </a>
          <a
            href={PROFILE.social.linkedin}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="LinkedIn"
            className="flex h-8 w-8 items-center justify-center rounded-full border border-neon-pink/25 bg-maroon-900/70 text-rose-100 transition hover:border-neon-pink hover:text-neon-pink"
          >
            <LinkedInIcon className="h-3.5 w-3.5" />
          </a>
          <a
            href={PROFILE.social.email}
            aria-label="Email"
            className="flex h-8 w-8 items-center justify-center rounded-full border border-neon-pink/25 bg-maroon-900/70 text-rose-100 transition hover:border-neon-pink hover:text-neon-pink"
          >
            <Mail className="h-3.5 w-3.5" />
          </a>
          <a
            href="#home"
            aria-label="Back to top"
            className="ml-1 flex h-8 w-8 items-center justify-center rounded-full border border-neon-pink/30 bg-neon-pink/15 text-neon-rose transition hover:bg-neon-pink hover:text-white"
          >
            <ArrowUp className="h-3.5 w-3.5" />
          </a>
        </div>
      </div>
    </footer>
  );
}
