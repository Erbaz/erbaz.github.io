"use client";

import { useEffect, useState } from "react";
import type { ComponentType } from "react";
import { AnimatePresence, motion } from "motion/react";
import {
  SiReact,
  SiNextdotjs,
  SiTypescript,
  SiTailwindcss,
  SiNodedotjs,
  SiFastapi,
  SiPython,
  SiPostgresql,
  SiGooglecloud,
  SiGooglebigquery,
  SiLangchain,
  SiOllama,
  SiAnthropic,
  SiPandas,
  SiMilvus,
} from "react-icons/si";
import { Bot, Database } from "lucide-react";
import Carousel from "@/components/carousel";
import GlowingText from "@/components/glowing-text";
import TileHeader from "@/components/tile-header";

// Delay (seconds) before the expertise panel reveals itself — matches the
// TileHeader fade-in's worst-case completion time.
const REVEAL_DELAY = 1.2;

type Logo = { Icon: ComponentType<{ className?: string }>; label: string };

const GROUPS: {
  title: string;
  description: string;
  logos: Logo[];
}[] = [
  {
    title: "Frontend",
    description:
      "Building responsive, accessible interfaces with modern React and Next.js, styled with Tailwind CSS and fully typed in TypeScript.",
    logos: [
      { Icon: SiReact, label: "React" },
      { Icon: SiNextdotjs, label: "Next.js" },
      { Icon: SiTypescript, label: "TypeScript" },
      { Icon: SiTailwindcss, label: "Tailwind CSS" },
    ],
  },
  {
    title: "Backend",
    description:
      "Designing REST APIs and services in Python and Node.js, backed by PostgreSQL and FastAPI for fast, reliable data layers.",
    logos: [
      { Icon: SiPython, label: "Python" },
      { Icon: SiNodedotjs, label: "Node.js" },
      { Icon: SiFastapi, label: "FastAPI" },
      { Icon: SiPostgresql, label: "PostgreSQL" },
    ],
  },
  {
    title: "Google Cloud",
    description:
      "Deploying and scaling ML workloads on GCP — Vertex AI, Cloud Run, and BigQuery — backed by a Professional ML Engineer certification.",
    logos: [
      { Icon: SiGooglecloud, label: "Google Cloud" },
      { Icon: SiGooglebigquery, label: "BigQuery" },
    ],
  },
  {
    title: "Agentic Engineering",
    description:
      "Building LLM agents with LangChain and LlamaIndex — RAG pipelines, tool use, and MCP servers that automate real workflows.",
    logos: [
      { Icon: SiLangchain, label: "LangChain" },
      { Icon: SiOllama, label: "LlamaIndex" },
      { Icon: SiAnthropic, label: "Anthropic" },
      { Icon: Bot, label: "MCP / RAG" },
    ],
  },
  {
    title: "Data Analysis",
    description:
      "Analyzing and vectorizing data with Pandas and SQL, storing embeddings in Milvus for semantic search and retrieval.",
    logos: [
      { Icon: SiPandas, label: "Pandas" },
      { Icon: SiPostgresql, label: "SQL" },
      { Icon: SiMilvus, label: "Milvus" },
      { Icon: Database, label: "Vector DB" },
    ],
  },
];

interface ExpertiseProps {
  visible?: boolean;
}

function ExpertiseCard({ group }: { group: (typeof GROUPS)[number] }) {
  return (
    <div className="flex h-full min-h-[190px] flex-col rounded-sm border border-amber-400/45 bg-amber-400/5 p-4 backdrop-blur-sm transition-colors hover:border-amber-400/80 hover:bg-amber-400/10">
      <h3 className="font-geist-pixel mb-2 text-sm tracking-wide text-amber-300">
        {group.title}
      </h3>
      <GlowingText
        as="p"
        intensity="soft"
        className="flex-1 text-sm leading-relaxed text-amber-100/75"
      >
        {group.description}
      </GlowingText>
      <div className="mt-4 flex flex-wrap items-center gap-3 border-t border-amber-400/30 pt-3">
        {group.logos.map(({ Icon, label }) => (
          <GlowingText
            key={label}
            as="span"
            variant="icon"
            intensity="soft"
            title={label}
            aria-label={label}
            className="text-amber-300/70 transition-colors hover:text-amber-200"
          >
            <Icon className="h-5 w-5" />
          </GlowingText>
        ))}
      </div>
    </div>
  );
}

export default function Expertise({ visible = true }: ExpertiseProps) {
  const [revealed, setRevealed] = useState(false);

  useEffect(() => {
    if (!visible) {
      const t = window.setTimeout(() => setRevealed(false), 0);
      return () => window.clearTimeout(t);
    }
    const reset = window.setTimeout(() => setRevealed(false), 0);
    const reveal = window.setTimeout(() => setRevealed(true), REVEAL_DELAY * 1000);
    return () => {
      window.clearTimeout(reset);
      window.clearTimeout(reveal);
    };
  }, [visible]);

  const show = revealed && visible;

  return (
    <div className="flex w-full max-w-4xl flex-col items-center">
      <motion.div
        animate={{ y: show ? -20 : 0 }}
        transition={{ duration: 0.6, ease: "easeOut" }}
      >
        <TileHeader text={"My\nExpertise"} visible={visible} />
      </motion.div>

      <AnimatePresence>
        {show && (
          <motion.div
            key="expertise-panel"
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.6, ease: "easeOut" }}
            className="w-full overflow-hidden"
          >
            {/* Desktop grid */}
            <div className="hidden pt-6 sm:grid sm:grid-cols-3 sm:gap-3 lg:grid-cols-5">
              {GROUPS.map((group, i) => (
                <motion.div
                  key={group.title}
                  initial={{ opacity: 0, y: 12 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: 12 }}
                  transition={{ duration: 0.4, delay: i * 0.06, ease: "easeOut" }}
                >
                  <ExpertiseCard group={group} />
                </motion.div>
              ))}
            </div>

            {/* Mobile carousel */}
            <div className="pt-6 sm:hidden">
              <Carousel>
                {GROUPS.map((group) => (
                  <ExpertiseCard key={group.title} group={group} />
                ))}
              </Carousel>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
