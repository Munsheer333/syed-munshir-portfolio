import { motion } from "framer-motion";

interface SectionHeaderProps {
  eyebrow: string;
  title: string;
  subtitle?: string;
  align?: "left" | "center";
}

export function SectionHeader({
  eyebrow,
  title,
  subtitle,
  align = "center",
}: SectionHeaderProps) {
  const alignClasses =
    align === "center" ? "text-center mx-auto items-center" : "text-left items-start";

  return (
    <motion.div
      initial={{ opacity: 0, y: 18 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.3 }}
      transition={{ duration: 0.45 }}
      className={`mb-12 flex max-w-2xl flex-col ${alignClasses}`}
    >
      <span className="mb-2 font-mono text-xs font-semibold uppercase tracking-[0.22em] text-neon-rose">
        {eyebrow}
      </span>
      <h2 className="bg-gradient-to-r from-white via-rose-100 to-rose-300 bg-clip-text text-3xl font-bold tracking-tight text-transparent sm:text-4xl">
        {title}
      </h2>
      {subtitle && (
        <p className="mt-3 text-sm leading-relaxed text-rose-200/75 sm:text-base">
          {subtitle}
        </p>
      )}
    </motion.div>
  );
}
