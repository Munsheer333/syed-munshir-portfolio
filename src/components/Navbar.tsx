import { useEffect, useState } from "react";
import { Briefcase, Code2, FolderGit2, Home, Mail, User } from "lucide-react";
import { NAV_ITEMS } from "../data/portfolio";

const ICON_MAP = {
  home: Home,
  about: User,
  experience: Briefcase,
  projects: FolderGit2,
  services: Code2,
  contact: Mail,
} as const;

export function Navbar() {
  const [activeId, setActiveId] = useState<string>("home");

  useEffect(() => {
    const sections = NAV_ITEMS.map((item) => document.getElementById(item.id)).filter(
      (el): el is HTMLElement => Boolean(el)
    );

    if (sections.length === 0) return;

    const updateActiveSection = () => {
      const triggerY = window.innerHeight * 0.38;
      let currentId = sections[0].id;

      for (const section of sections) {
        const rect = section.getBoundingClientRect();
        if (rect.top <= triggerY) {
          currentId = section.id;
        }
      }

      if (
        window.innerHeight + window.scrollY >=
        document.documentElement.scrollHeight - 24
      ) {
        currentId = sections[sections.length - 1].id;
      }

      setActiveId(currentId);
    };

    updateActiveSection();
    window.addEventListener("scroll", updateActiveSection, { passive: true });
    window.addEventListener("resize", updateActiveSection, { passive: true });
    return () => {
      window.removeEventListener("scroll", updateActiveSection);
      window.removeEventListener("resize", updateActiveSection);
    };
  }, []);

  return (
    <header className="fixed inset-x-0 top-4 z-40 flex justify-center px-3 sm:top-5">
      <nav
        aria-label="Primary navigation"
        className="glass-panel neon-card-border flex items-center gap-1 rounded-full px-2 py-2 sm:gap-1.5 sm:px-3.5"
      >
        {NAV_ITEMS.map((item) => {
          const Icon = ICON_MAP[item.id];
          const isActive = activeId === item.id;
          return (
            <a
              key={item.id}
              href={item.href}
              aria-label={item.label}
              aria-current={isActive ? "page" : undefined}
              title={item.label}
              onClick={() => setActiveId(item.id)}
              className={`group flex items-center gap-1.5 rounded-full px-2 py-1.5 text-xs font-medium transition-all duration-200 sm:px-3 ${
                isActive
                  ? "bg-neon-pink/25 text-white shadow-neon-sm ring-1 ring-neon-pink/40"
                  : "text-rose-200/80 hover:bg-white/5 hover:text-white"
              }`}
            >
              <span
                className={`flex h-7 w-7 items-center justify-center rounded-full transition-all sm:h-6 sm:w-6 ${
                  isActive
                    ? "bg-white text-maroon-900 shadow-neon-sm"
                    : "bg-maroon-800/80 text-rose-200 group-hover:text-neon-rose"
                }`}
              >
                <Icon className="h-3.5 w-3.5" aria-hidden="true" />
              </span>
              <span className="hidden sm:inline">{item.label}</span>
            </a>
          );
        })}
      </nav>
    </header>
  );
}
