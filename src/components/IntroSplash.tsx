import { useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Code2, Cpu, Database, Sparkles, Terminal, User } from "lucide-react";

interface IntroSplashProps {
  visible: boolean;
  onFinish: () => void;
}

export function IntroSplash({ visible, onFinish }: IntroSplashProps) {
  useEffect(() => {
    if (!visible) return;
    const timer = window.setTimeout(() => {
      onFinish();
    }, 2000);
    return () => window.clearTimeout(timer);
  }, [visible, onFinish]);

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          initial={{ opacity: 1 }}
          exit={{ opacity: 0, scale: 1.02 }}
          transition={{ duration: 0.45, ease: "easeInOut" }}
          className="fixed inset-0 z-50 flex items-center justify-center bg-[#120308]/95 px-4 backdrop-blur-xl"
        >
          <div className="glass-panel neon-card-border relative w-full max-w-4xl overflow-hidden rounded-3xl p-6 sm:p-10">
            {/* Top status pills */}
            <div className="mb-8 flex flex-wrap items-center justify-between gap-3">
              <div className="flex flex-wrap items-center gap-2.5 font-mono text-[11px] text-rose-200/80">
                <span className="inline-flex items-center gap-1.5 rounded-full border border-neon-pink/35 bg-neon-pink/10 px-3 py-1 text-rose-100">
                  <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-neon-pink" />
                  SYSTEM READY
                </span>
                <span className="rounded-full border border-rose-300/15 bg-maroon-900/70 px-3 py-1">
                  PORTFOLIO 2026
                </span>
                <span className="inline-flex items-center gap-1.5 rounded-full border border-rose-300/15 bg-maroon-900/70 px-3 py-1">
                  <Terminal className="h-3 w-3 text-neon-rose" />
                  LOADING
                </span>
              </div>

              <button
                type="button"
                onClick={onFinish}
                className="rounded-full border border-neon-pink/30 bg-maroon-800/70 px-3.5 py-1 font-mono text-[11px] text-rose-100 transition hover:border-neon-pink hover:shadow-neon-sm"
              >
                Skip Intro →
              </button>
            </div>

            <div className="grid items-center gap-8 md:grid-cols-[1.1fr_0.9fr]">
              <div>
                <h2 className="text-3xl font-bold leading-tight tracking-tight text-white sm:text-4xl">
                  Welcome to
                  <br />
                  <span className="bg-gradient-to-r from-rose-100 via-pink-200 to-neon-rose bg-clip-text text-transparent">
                    my Portfolio Website
                  </span>
                </h2>
                <p className="mt-4 max-w-md text-sm leading-relaxed text-rose-200/75">
                  Building reliable Python backends, production REST APIs, and
                  private GenAI architectures with clean engineering.
                </p>

                <div className="mt-6">
                  <span className="font-mono text-[10px] uppercase tracking-[0.2em] text-rose-300/65">
                    LIVE STATUS
                  </span>
                  <div className="mt-2.5 flex flex-wrap gap-2.5 font-mono text-xs">
                    <span className="inline-flex items-center gap-1.5 rounded-full border border-neon-pink/30 bg-maroon-900/80 px-3 py-1.5 text-rose-100">
                      <Code2 className="h-3.5 w-3.5 text-neon-pink" />
                      CODE
                    </span>
                    <span className="inline-flex items-center gap-1.5 rounded-full border border-neon-pink/30 bg-maroon-900/80 px-3 py-1.5 text-rose-100">
                      <User className="h-3.5 w-3.5 text-neon-pink" />
                      PROFILE
                    </span>
                    <span className="inline-flex items-center gap-1.5 rounded-full border border-neon-pink/30 bg-maroon-900/80 px-3 py-1.5 text-rose-100">
                      <Database className="h-3.5 w-3.5 text-neon-pink" />
                      BACKEND
                    </span>
                  </div>
                </div>
              </div>

              {/* Right Core Radar Panel */}
              <div className="rounded-2xl border border-neon-pink/25 bg-maroon-950/80 p-5 shadow-neon-sm">
                <div className="flex items-center justify-between font-mono text-[10px] uppercase tracking-widest text-rose-200/70">
                  <span>CORE BACKEND</span>
                  <span className="text-emerald-400">ONLINE</span>
                </div>

                <div className="relative my-6 flex h-44 items-center justify-center">
                  <motion.div
                    animate={{ rotate: 360 }}
                    transition={{ duration: 10, repeat: Infinity, ease: "linear" }}
                    className="absolute h-36 w-36 rounded-full border border-neon-pink/30"
                  >
                    <span className="absolute -top-2.5 left-1/2 -translate-x-1/2 rounded-full border border-neon-pink/40 bg-maroon-900 p-1.5 text-neon-rose shadow-neon-sm">
                      <Cpu className="h-3 w-3" />
                    </span>
                    <span className="absolute -bottom-2.5 left-1/2 -translate-x-1/2 rounded-full border border-neon-pink/40 bg-maroon-900 p-1.5 text-neon-rose shadow-neon-sm">
                      <Sparkles className="h-3 w-3" />
                    </span>
                  </motion.div>

                  <div className="h-24 w-24 rounded-full border border-neon-pink/20 bg-[radial-gradient(circle,rgba(255,46,110,0.28)_0%,transparent_72%)]" />
                  <span className="absolute rounded-full border border-neon-pink/50 bg-maroon-800/90 px-4 py-1.5 font-mono text-xs font-semibold tracking-widest text-white shadow-neon-md">
                    WELCOME
                  </span>
                </div>

                <div className="grid grid-cols-2 gap-3">
                  <div className="rounded-xl border border-rose-200/10 bg-maroon-900/60 px-3 py-2.5">
                    <div className="text-lg font-bold text-white">19</div>
                    <div className="font-mono text-[10px] text-rose-200/65">
                      Skills Loaded
                    </div>
                  </div>
                  <div className="rounded-xl border border-rose-200/10 bg-maroon-900/60 px-3 py-2.5">
                    <div className="text-lg font-bold text-white">FastAPI</div>
                    <div className="font-mono text-[10px] text-rose-200/65">
                      Core Stack
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
