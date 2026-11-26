import React from "react";
import { motion } from "framer-motion";

interface GlassCardProps {
  children: React.ReactNode;
  className?: string;
  hoverLift?: boolean;
}

export function GlassCard({
  children,
  className = "",
  hoverLift = true,
}: GlassCardProps) {
  return (
    <motion.div
      whileHover={hoverLift ? { y: -4, transition: { duration: 0.22 } } : undefined}
      className={`glass-panel neon-card-border rounded-2xl transition-all duration-300 ${className}`}
    >
      {children}
    </motion.div>
  );
}
