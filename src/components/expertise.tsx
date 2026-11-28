"use client";

import { useEffect, useRef, useState } from "react";
import { motion, useAnimationFrame, useMotionValue, wrap } from "motion/react";
import {
  SiReact,
  SiNextdotjs,
  SiVuedotjs,
  SiTypescript,
  SiJavascript,
  SiPython,
  SiNodedotjs,
  SiExpress,
  SiFastapi,
  SiSpringboot,
  SiPostgresql,
  SiRedis,
  SiDocker,
  SiGit,
  SiGooglecloud,
  SiGooglebigquery,
  SiJira,
  SiLangchain,
  SiLanggraph,
  SiN8N,
  SiSnowflake,
  SiDotnet,
  SiMui,
  SiAntdesign,
  SiFlutter,
  SiAuth0,
  SiGrafana,
  SiPytorch,
} from "react-icons/si";
import { Activity } from "lucide-react";
import GlowingText from "@/components/glowing-text";
import SectionHeading from "@/components/section-heading";
import LlamaIndexIcon from "@/components/icons/llama-index";
import LangSmithIcon from "@/components/icons/langsmith";
import McpIcon from "@/components/icons/mcp";
import VertexAiIcon from "@/components/icons/vertex-ai";

/** Sub-text shown under the expertise tile header. */
const SUB_TEXT =
  "I work across the full stack — from responsive React and Next.js frontends to FastAPI and Node.js backends, cloud infrastructure on GCP, and AI agents built with LangChain and LlamaIndex.";

/** Deterministic 0–1 pseudo-random value from an integer seed (matches hero). */
function rand(seed: number) {
  const x = Math.sin(seed * 12.9898 + 78.233) * 43758.5453;
  return x - Math.floor(x);
}

const TECH: { name: string; Icon: React.ComponentType<{ className?: string }> }[] = [
  { name: "React", Icon: SiReact },
  { name: "Next.js", Icon: SiNextdotjs },
  { name: "Vue", Icon: SiVuedotjs },
  { name: "TypeScript", Icon: SiTypescript },
  { name: "JavaScript", Icon: SiJavascript },
  { name: "Python", Icon: SiPython },
  { name: "Node.js", Icon: SiNodedotjs },
  { name: "Express", Icon: SiExpress },
  { name: "FastAPI", Icon: SiFastapi },
  { name: "Spring Boot", Icon: SiSpringboot },
  { name: "PostgreSQL", Icon: SiPostgresql },
  { name: "Redis", Icon: SiRedis },
  { name: "Google Cloud", Icon: SiGooglecloud },
  { name: "Vertex AI", Icon: VertexAiIcon },
  { name: "BigQuery", Icon: SiGooglebigquery },
  { name: "LlamaIndex", Icon: LlamaIndexIcon },
  { name: "LangChain", Icon: SiLangchain },
  { name: "LangSmith", Icon: LangSmithIcon },
  { name: "n8n", Icon: SiN8N },
  { name: "Observe Inc", Icon: Activity },
  { name: ".NET", Icon: SiDotnet },
  { name: "MCP", Icon: McpIcon },
  { name: "MUI", Icon: SiMui },
  { name: "Ant Design", Icon: SiAntdesign },
  { name: "Flutter", Icon: SiFlutter },
  { name: "Auth0", Icon: SiAuth0 },
  { name: "Grafana", Icon: SiGrafana },
  { name: "PyTorch", Icon: SiPytorch },
  { name: "Snowflake", Icon: SiSnowflake },
  { name: "LangGraph", Icon: SiLanggraph },
  { name: "Docker", Icon: SiDocker },
  { name: "Git", Icon: SiGit },
  { name: "Jira", Icon: SiJira },
];

// Split into 3 rows
const ROWS = [
  TECH.slice(0, 9),
  TECH.slice(9, 18),
  TECH.slice(18),
];

interface ExpertiseProps {
  visible?: boolean;
}

function TechTag({
  name,
  Icon,
}: {
  name: string;
  Icon: React.ComponentType<{ className?: string }>;
}) {
  return (
    <span className="flex shrink-0 items-center gap-2 rounded-sm border border-amber-400/30 bg-amber-400/5 px-3 py-1.5 text-xs text-amber-100/80 backdrop-blur-sm transition-colors hover:border-amber-400/60">
      <Icon className="h-4 w-4 text-amber-300/80" />
      <span className="whitespace-nowrap">{name}</span>
    </span>
  );
}

function TechRow({
  items,
  direction,
  visible,
}: {
  items: typeof TECH;
  direction: "left" | "right";
  visible: boolean;
}) {
  const containerRef = useRef<HTMLDivElement>(null);
  const x = useMotionValue(0);
  const [contentWidth, setContentWidth] = useState(0);

  useEffect(() => {
    const measure = () => {
      if (containerRef.current && containerRef.current.children.length >= items.length + 1) {
        // Use fractional (getBoundingClientRect) positions instead of offsetLeft
        // (which is integer-rounded) to avoid sub-pixel ghost gaps at the wrap.
        const containerRect = containerRef.current.getBoundingClientRect();
        const secondSetFirst = containerRef.current.children[items.length] as HTMLElement;
        const secondRect = secondSetFirst.getBoundingClientRect();
        setContentWidth(secondRect.left - containerRect.left);
      }
    };
    measure();
    window.addEventListener("resize", measure);
    return () => window.removeEventListener("resize", measure);
  }, [items]);

  useAnimationFrame((_, delta) => {
    if (contentWidth === 0) return;
    const speed = 40; // px/s
    const move = (direction === "left" ? -speed : speed) * (delta / 1000);
    const next = wrap(-contentWidth, 0, x.get() + move);
    x.set(next);
  });

  // Triple the set so the wrap boundary always stays off-screen (no ghost gap).
  const tripled = [...items, ...items, ...items];

  return (
    <motion.div
      className="relative w-full overflow-hidden"
      initial={{ opacity: 0 }}
      animate={{ opacity: visible ? 1 : 0 }}
      transition={{ duration: 0.4, ease: "easeOut" }}
    >
      {/* Gold side borders with glow */}
      <div className="pointer-events-none absolute inset-y-0 left-0 z-10 w-8 bg-gradient-to-r from-amber-400/25 to-transparent" />
      <div className="pointer-events-none absolute inset-y-0 left-0 z-10 w-px bg-amber-400/60 shadow-[0_0_8px_1px_rgba(255,191,0,0.5)]" />
      <div className="pointer-events-none absolute inset-y-0 right-0 z-10 w-8 bg-gradient-to-l from-amber-400/25 to-transparent" />
      <div className="pointer-events-none absolute inset-y-0 right-0 z-10 w-px bg-amber-400/60 shadow-[0_0_8px_1px_rgba(255,191,0,0.5)]" />

      <motion.div ref={containerRef} className="flex gap-3" style={{ x }}>
        {tripled.map((t, i) => (
          <TechTag key={`${t.name}-${i}`} name={t.name} Icon={t.Icon} />
        ))}
      </motion.div>
    </motion.div>
  );
}

export default function Expertise({ visible = true }: ExpertiseProps) {
  return (
    <div className="flex w-full max-w-5xl flex-col items-center">
      <SectionHeading text={"My\nExpertise"} visible={visible} />

      <GlowingText
        as="p"
        intensity="soft"
        className="font-geist-pixel mt-6 max-w-2xl text-center text-sm leading-relaxed text-amber-200/80 sm:text-base"
      >
        {SUB_TEXT.split(" ")
          .filter(Boolean)
          .map((word, i) => (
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
              {word} 
            </motion.span>
          ))}
      </GlowingText>

      <div className="mt-8 flex w-full flex-col gap-4">
        <TechRow items={ROWS[0]} direction="left" visible={visible} />
        <TechRow items={ROWS[1]} direction="right" visible={visible} />
        <TechRow items={ROWS[2]} direction="left" visible={visible} />
      </div>
    </div>
  );
}
