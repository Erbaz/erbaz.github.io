"use client";

import { motion } from "motion/react";
import GlowingText from "@/components/glowing-text";
import TileHeader from "@/components/tile-header";

const HIGHLIGHTS = [
  { label: "Leadership", text: "Led engineering teams to ship end-to-end products." },
  { label: "Scale", text: "Built scalable web apps across SaaS, AI/ML, and cloud." },
  { label: "AI Agents", text: "Applied LangChain, LlamaIndex, and MCP in production." },
  { label: "Cloud", text: "Google Cloud Professional ML Engineer certified." },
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
    "Senior software engineer with 5+ years building and shipping products across web/SaaS, AI/ML agents, and cloud infrastructure. I lead teams end-to-end with a product engineering mindset, combining hands-on architecture with AI-driven development. Outside of work I hike, explore historical landmarks, and read philosophy and high-fantasy novels.";

  const bioWords = bio.split(" ");

  return (
    <div className="flex w-full max-w-5xl flex-col items-center gap-8 md:flex-row md:items-start md:gap-10">
      {/* Left column: identity (auto width, no empty space) */}
      <div className="flex shrink-0 flex-col items-center md:items-start">
        <TileHeader text={"About\nMe"} visible={visible} />
        <GlowingText
          as="p"
          intensity="strong"
          className="font-geist-pixel mt-4 text-base tracking-widest text-amber-200 sm:text-lg"
        >
          Senior Software Engineer
        </GlowingText>
        <GlowingText
          as="p"
          intensity="soft"
          className="font-geist-pixel mt-1 text-xs tracking-wider text-amber-300/60"
        >
          SaaS · AI/ML · Cloud
        </GlowingText>
      </div>

      {/* Divider */}
      <div className="hidden h-auto w-px self-stretch bg-amber-400/15 md:block" />

      {/* Right column: bio + highlights */}
      <div className="flex-1 space-y-6">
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

        <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
          {HIGHLIGHTS.map((h, i) => (
            <motion.div
              key={h.label}
              initial={{ opacity: 0, y: 8 }}
              animate={visible ? { opacity: 1, y: 0 } : { opacity: 0, y: 8 }}
              transition={{ duration: 0.4, delay: 0.4 + i * 0.08, ease: "easeOut" }}
              className="rounded-sm border border-amber-400/25 bg-amber-400/5 p-4 backdrop-blur-sm transition-colors hover:border-amber-400/50"
            >
              <GlowingText
                as="p"
                intensity="soft"
                className="font-geist-pixel text-xs tracking-widest text-amber-300"
              >
                {h.label}
              </GlowingText>
              <GlowingText
                as="p"
                intensity="soft"
                className="mt-1.5 text-xs leading-relaxed text-amber-100/70"
              >
                {h.text}
              </GlowingText>
            </motion.div>
          ))}
        </div>
      </div>
    </div>
  );
}
