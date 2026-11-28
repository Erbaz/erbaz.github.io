"use client";

import { motion } from "motion/react";
import { FaGithub, FaLinkedin } from "react-icons/fa";
import { Mail } from "lucide-react";
import GlowingText from "@/components/glowing-text";

// Sub-text shown under the hero tile header.
const TAGLINE =
  "I am a senior software engineer with product engineering skills. I build scalable web applications across SaaS, AI/ML agents, and cloud infrastructure, using AI agents efficiently and effectively.\nLet's connect!";

interface HeroIntroProps {
  visible?: boolean;
}

/** Deterministic 0–1 pseudo-random value from an integer seed. */
function rand(seed: number) {
  const x = Math.sin(seed * 12.9898 + 78.233) * 43758.5453;
  return x - Math.floor(x);
}

export default function HeroIntro({ visible = true }: HeroIntroProps) {
  const lines = TAGLINE.split("\n");

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: visible ? 1 : 0 }}
      transition={{ duration: 0.3, ease: "easeOut" }}
      className="mt-10 flex flex-col items-center gap-3"
    >
      {lines.map((line, li) => {
        const words = line.split(" ").filter(Boolean);
        const offset = lines
          .slice(0, li)
          .reduce((n, l) => n + l.split(" ").filter(Boolean).length, 0);
        return (
          <GlowingText
            key={li}
            as="p"
            intensity="soft"
            className="font-geist-pixel max-w-xl text-center text-base leading-relaxed text-amber-200/80 lg:max-w-2xl lg:text-xl"
          >
            {words.map((word, wi) => {
              const i = offset + wi;
              return (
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
              );
            })}
          </GlowingText>
        );
      })}

      <motion.nav
        initial={{ opacity: 0 }}
        animate={{ opacity: visible ? 1 : 0 }}
        transition={{ duration: 0.4, delay: 1.1, ease: "easeOut" }}
        className="flex flex-wrap items-center justify-center gap-5 text-amber-300/60"
        aria-label="Social links"
      >
        <a
          href="https://github.com/Erbaz"
          target="_blank"
          rel="noreferrer"
          aria-label="GitHub"
          className="transition-colors hover:text-amber-200"
        >
          <GlowingText as="span" variant="icon" intensity="soft">
            <FaGithub className="h-5 w-5 lg:h-6 lg:w-6" />
          </GlowingText>
        </a>
        <a
          href="https://linkedin.com/in/erbaz"
          target="_blank"
          rel="noreferrer"
          aria-label="LinkedIn"
          className="transition-colors hover:text-amber-200"
        >
          <GlowingText as="span" variant="icon" intensity="soft">
            <FaLinkedin className="h-5 w-5 lg:h-6 lg:w-6" />
          </GlowingText>
        </a>
        <a
          href="mailto:erbazkamran@gmail.com"
          aria-label="Email"
          className="transition-colors hover:text-amber-200"
        >
          <GlowingText as="span" variant="icon" intensity="soft">
            <Mail className="h-5 w-5 lg:h-6 lg:w-6" />
          </GlowingText>
        </a>
      </motion.nav>
    </motion.div>
  );
}
