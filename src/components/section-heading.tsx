"use client";

import { motion } from "motion/react";
import GlowingText from "@/components/glowing-text";

interface SectionHeadingProps {
  /** Heading text; `\n` renders a line break. */
  text: string;
  visible?: boolean;
}

/**
 * Reusable pixel-font section heading (Press Start 2P) in gold with a
 * luminous text glow — no plaque or box, just the glowing text.
 * Used by every section except the hero, which keeps its tile-art header.
 */
export default function SectionHeading({
  text,
  visible = true,
}: SectionHeadingProps) {
  return (
    <motion.h2
      initial={{ opacity: 0, y: 8 }}
      animate={visible ? { opacity: 1, y: 0 } : { opacity: 0, y: -8 }}
      transition={{ duration: 0.5, ease: "easeOut" }}
      className="font-press-start text-center text-[30px] leading-relaxed whitespace-pre-line text-amber-300 lg:text-[45px]"
    >
      <GlowingText intensity="strong">{text}</GlowingText>
    </motion.h2>
  );
}
