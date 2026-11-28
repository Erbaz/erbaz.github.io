"use client";

import { motion } from "motion/react";
import { FaGithub } from "react-icons/fa";
import { ExternalLink } from "lucide-react";
import Carousel from "@/components/carousel";
import GlowingText from "@/components/glowing-text";
import SectionHeading from "@/components/section-heading";

const PROJECTS: {
  title: string;
  description: string;
  language: string;
  url: string;
}[] = [
  {
    title: "LDIFY",
    description:
      "A GUI LangChain agent that can use Windows UI Automation tools — it can use your desktop and go on autopilot to complete a desired task.",
    language: "Python",
    url: "https://github.com/Erbaz/LDIFY",
  },
  {
    title: "agentic-cloudbeaver",
    description:
      "Cloud Database Manager integrated with agentic capabilities — query and manage databases through an AI agent.",
    language: "TypeScript",
    url: "https://github.com/Erbaz/agentic-cloudbeaver",
  },
  {
    title: "kg-query-agent",
    description:
      "A FastAPI REST server using a LlamaIndex ReAct agent for database querying with KAG and NLSQL.",
    language: "Python",
    url: "https://github.com/Erbaz/kg-query-agent",
  },
  {
    title: "code_doc_vector_store",
    description:
      "Create and store vector embeddings of source code chunks using LlamaIndex and Milvus.",
    language: "Python",
    url: "https://github.com/Erbaz/code_doc_vector_store",
  },
  {
    title: "alpha-vantage-risk-reward-calculator",
    description:
      "Uses the Alpha Vantage API to obtain market data and analyze risk/reward ratios with Pandas. Server built on FastAPI.",
    language: "Python",
    url: "https://github.com/Erbaz/alpha-vantage-risk-reward-calculator",
  },
  {
    title: "orm-benchmarking-nodejs",
    description:
      "A simple project comparing different ORM libraries in Node.js by performance.",
    language: "JavaScript",
    url: "https://github.com/Erbaz/orm-benchmarking-nodejs",
  },
];

interface BuiltProps {
  visible?: boolean;
}

function ProjectCard({
  project,
  delay = 0,
  visible = true,
  animate = true,
}: {
  project: (typeof PROJECTS)[number];
  delay?: number;
  visible?: boolean;
  /** Set false when a parent wrapper owns the motion (e.g. the mobile carousel). */
  animate?: boolean;
}) {
  return (
    <motion.a
      href={project.url}
      target="_blank"
      rel="noreferrer"
      initial={animate ? { opacity: 0, y: 16 } : false}
      animate={
        animate
          ? visible
            ? { opacity: 1, y: 0 }
            : { opacity: 0, y: 16 }
          : undefined
      }
      transition={
        animate ? { duration: 0.5, delay, ease: "easeOut" } : undefined
      }
      className="group flex h-full min-h-[170px] flex-col rounded-sm border border-amber-400/45 bg-amber-400/5 p-4 backdrop-blur-sm transition-colors hover:border-amber-400/80 hover:bg-amber-400/10"
    >
      <div className="mb-2 flex items-center justify-between gap-2">
        <h3 className="font-geist-pixel text-base tracking-wide text-amber-200 sm:text-lg">
          {project.title}
        </h3>
        <GlowingText as="span" variant="icon" intensity="soft">
          <ExternalLink className="h-4 w-4 shrink-0 text-amber-300/60 transition-colors group-hover:text-amber-200" />
        </GlowingText>
      </div>

      <GlowingText
        as="p"
        intensity="soft"
        className="flex-1 text-sm leading-relaxed text-amber-100/75"
      >
        {project.description}
      </GlowingText>

      <div className="mt-4 flex items-center justify-between border-t border-amber-400/30 pt-3">
        <span className="font-geist-pixel rounded-sm border border-amber-400/30 bg-amber-400/10 px-2 py-0.5 text-xs tracking-wide text-amber-200/80">
          {project.language}
        </span>
        <span className="flex items-center gap-1.5 text-xs text-amber-300/60 transition-colors group-hover:text-amber-200">
          <GlowingText as="span" variant="icon" intensity="soft">
            <FaGithub className="h-3.5 w-3.5" />
          </GlowingText>
          View
        </span>
      </div>
    </motion.a>
  );
}

export default function Built({ visible = true }: BuiltProps) {
  return (
    <div className="flex w-full max-w-5xl flex-col items-center">
      <SectionHeading text={"What I\nHave Built"} visible={visible} />

      {/* Desktop grid */}
      <div className="mt-8 hidden w-full grid-cols-1 gap-3 sm:grid sm:grid-cols-2 lg:grid-cols-3">
        {PROJECTS.map((project, i) => (
          <ProjectCard
            key={project.title}
            project={project}
            delay={i * 0.08}
            visible={visible}
          />
        ))}
      </div>

      {/* Mobile carousel */}
      <motion.div
        initial={{ opacity: 0, y: 16 }}
        animate={visible ? { opacity: 1, y: 0 } : { opacity: 0, y: 16 }}
        transition={{ duration: 0.5, ease: "easeOut" }}
        className="mt-8 w-full sm:hidden"
      >
        <Carousel>
          {PROJECTS.map((project) => (
            <ProjectCard
              key={project.title}
              project={project}
              animate={false}
            />
          ))}
        </Carousel>
      </motion.div>
    </div>
  );
}
