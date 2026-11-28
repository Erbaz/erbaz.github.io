"use client";

import { motion } from "motion/react";
import { FaGraduationCap } from "react-icons/fa";
import { Award, Briefcase } from "lucide-react";
import GlowingText from "@/components/glowing-text";
import TileHeader from "@/components/tile-header";

const ITEMS = [
  {
    icon: Award,
    title: "Certifications",
    lines: [
      "Google Cloud Professional Machine Learning Engineer (Aug 2025)",
      "Datacamp Associate SQL Analyst",
    ],
    link: {
      label: "Verify on Credly",
      url: "https://www.credly.com/badges/38be0abb-ff2b-4efb-8262-82fad0a0e5d2",
    },
  },
  {
    icon: Briefcase,
    title: "Experience",
    lines: [
      "Software Engineer at Nisum (Apr 2021 - Present)",
      "Led teams to ship full-stack products end-to-end",
      "CI/CD, Docker, observability (Grafana, Dynatrace)",
      "Mentored junior engineers across multiple accounts",
    ],
    link: null,
  },
  {
    icon: FaGraduationCap,
    title: "Education",
    lines: [
      "Bachelors of Telecommunications Engineering",
      "Graduated from NED University in 2023 with a CGPA of ~3.3",
      "Thesis: Telco Roaming Fraud Prevention via Blockchain",
    ],
    link: null,
  },
];

interface AchievementsProps {
  visible?: boolean;
}

export default function Achievements({ visible = true }: AchievementsProps) {
  return (
    <div className="flex w-full max-w-5xl flex-col items-center">
      <TileHeader
        text={"My\nAchievements"}
        visible={visible}
        tileSizeClass="h-[2.5px] w-[2.5px] sm:h-0.5 sm:w-0.5 md:h-2.5 md:w-2.5"
        glow="soft"
      />

      <div className="mt-8 grid w-full grid-cols-1 gap-3 md:grid-cols-2 lg:grid-cols-3">
        {ITEMS.map((item, i) => {
          const Icon = item.icon;
          return (
            <motion.div
              key={item.title}
              initial={{ opacity: 0, y: 16 }}
              animate={visible ? { opacity: 1, y: 0 } : { opacity: 0, y: 16 }}
              transition={{ duration: 0.5, delay: i * 0.1, ease: "easeOut" }}
              className="flex h-full min-h-[150px] flex-col rounded-sm border border-amber-400/45 bg-amber-400/5 p-3 backdrop-blur-sm transition-colors hover:border-amber-400/80 hover:bg-amber-400/10 sm:min-h-[170px] sm:p-4"
            >
              <div className="mb-3 flex items-center gap-2">
                <Icon className="h-5 w-5 text-amber-300" />
                <GlowingText
                  as="h3"
                  intensity="soft"
                  className="font-geist-pixel text-base tracking-wide text-amber-200 sm:text-lg"
                >
                  {item.title}
                </GlowingText>
              </div>

              <ul className="flex-1 space-y-1.5">
                {item.lines.map((line) => (
                  <li
                    key={line}
                    className="flex items-start gap-2 text-xs leading-relaxed text-amber-100/75"
                  >
                    <span className="mt-2 h-1 w-1 shrink-0 bg-amber-400/70" />
                    <GlowingText as="span" intensity="soft">
                      {line}
                    </GlowingText>
                  </li>
                ))}
              </ul>

              {item.link && (
                <a
                  href={item.link.url}
                  target="_blank"
                  rel="noreferrer"
                  className="mt-4 inline-flex items-center gap-1.5 text-xs text-amber-300/70 transition-colors hover:text-amber-200"
                >
                  <GlowingText as="span" variant="icon" intensity="soft">
                    <Award className="h-3.5 w-3.5" />
                  </GlowingText>
                  {item.link.label}
                </a>
              )}
            </motion.div>
          );
        })}
      </div>
    </div>
  );
}
