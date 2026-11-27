"use client";

import type { ReactNode } from "react";
import { motion } from "motion/react";

/** Fade duration for one tray, in seconds. */
export const TRAY_FADE_SECONDS = 0.35;

interface SectionTrayProps {
  children: ReactNode;
  className?: string;
}

/**
 * Full-height section layer above the fixed <Background />. It fades in on
 * mount; the content it holds owns its own exit animation.
 */
export default function SectionTray({
  children,
  className = "",
}: SectionTrayProps) {
  return (
    <motion.section
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: TRAY_FADE_SECONDS, ease: "easeOut" }}
      className={`relative flex min-h-screen w-full items-center justify-center px-4 ${className}`}
    >
      {children}
    </motion.section>
  );
}
