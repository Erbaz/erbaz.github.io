"use client";

import { motion } from "motion/react";
import GlowingText from "@/components/glowing-text";
import TileHeader from "@/components/tile-header";

const HIGHLIGHTS = [
  "Led engineering teams to ship end-to-end products with a product mindset.",
  "Built scalable web applications across SaaS, AI/ML agents, and cloud infra.",
  "Applied AI agents (LangChain, LlamaIndex, MCP) to automate real workflows.",
  "Google Cloud Professional ML Engineer certified.",
];

/** Deterministic 0–1 pseudo-random value from an integer seed (matches hero). */
function rand(seed: number) {
  const x = Math.sin(seed * 12.9898 + 78.233) * 43758.5453;
  return x - Math.floor(x);
}

interface AboutProps {
  visible?: boolean;
}

export default function About({ visible = true }: AboutProps) {
  const bio =
    "Senior software engineer with 5+ years of experience building and shipping products across web/SaaS, AI/ML agents, and cloud infrastructure. I lead teams end-to-end with a product engineering mindset, combining hands-on architecture with AI-driven development to scale delivery. Outside of work I hike, explore historical landmarks, and read philosophy and high-fantasy novels.";

  const bioWords = bio.split(" ");

  return (
    <div className="flex w-full max-w-5xl flex-col items-center md:flex-row md:items-start md:gap-10">
      {/* Left: tile header */}
      <div className="flex shrink-0 flex-col items-center md:items-start">
        <TileHeader text={"About\nMe"} visible={visible} />
      </div>

      {/* Divider (vertical on md+, horizontal on mobile) */}
      <div className="my-6 h-px w-full bg-amber-400/20 md:my-0 md:h-auto md:w-px md:self-stretch" />

      {/* Right: bio + highlights */}
      <div className="flex-1">
        <GlowingText
          as="p"
          intensity="soft"
          className="text-sm leading-relaxed text-amber-100/80 sm:text-base"
        >
          {bioWords.map((word, i) => (
            <motion.span
              key={`${word}-${i}`}
              initial={{ opacity: 0, y: 8 }}
              animate={visible ? { opacity: 1, y: 0 } : { opacity: 0, y: -8 }}
              transition={{
                duration: 0.5,
                delay: 0.15 + rand(i) * 0.9,
                ease: "easeOut",
              }}
              className="inline-block"
            >
              {word}&nbsp;
            </motion.span>
          ))}
        </GlowingText>

        <div className="mt-6 border-t border-amber-400/20 pt-4">
          <GlowingText
            as="p"
            intensity="soft"
            className="mb-3 font-geist-pixel text-xs tracking-widest text-amber-300/70"
          >
            Highlights
          </GlowingText>
          <ul className="space-y-2">
            {HIGHLIGHTS.map((h, i) => (
              <motion.li
                key={h}
                initial={{ opacity: 0, x: -8 }}
                animate={visible ? { opacity: 1, x: 0 } : { opacity: 0, x: -8 }}
                transition={{ duration: 0.4, delay: 0.4 + i * 0.08, ease: "easeOut" }}
                className="flex items-start gap-2 text-sm text-amber-100/75"
              >
                <span className="mt-1.5 h-1 w-1 shrink-0 rounded-full bg-amber-400/70" />
                <GlowingText as="span" intensity="soft">
                  {h}
                </GlowingText>
              </motion.li>
            ))}
          </ul>
        </div>
      </div>
    </div>
  );
}
