"use client";

import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import { ChevronUp, ChevronDown } from "lucide-react";

const GLOW = "drop-shadow(0 0 10px rgba(255, 191, 0, 0.7)) drop-shadow(0 0 4px rgba(255, 191, 0, 0.9))";

export default function SectionChevron() {
  const [index, setIndex] = useState(0);
  const [total, setTotal] = useState(1);

  useEffect(() => {
    const onChange = (e: Event) => {
      const detail = (e as CustomEvent).detail as { index: number; total: number };
      if (detail) {
        setIndex(detail.index);
        setTotal(detail.total);
      }
    };
    window.addEventListener("sectionchange", onChange);
    return () => window.removeEventListener("sectionchange", onChange);
  }, []);

  const navigate = (direction: 1 | -1) => {
    window.dispatchEvent(
      new KeyboardEvent("keydown", {
        key: direction > 0 ? "ArrowDown" : "ArrowUp",
      })
    );
  };

  const canGoUp = index > 0;
  const canGoDown = index < total - 1;

  return (
    <>
      <AnimatePresence>
        {canGoUp && (
          <motion.button
            key="chevron-up"
            type="button"
            aria-label="Previous section"
            onClick={() => navigate(-1)}
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ duration: 0.3, ease: "easeOut" }}
            className="pointer-events-auto fixed left-1/2 top-4 z-20 -translate-x-1/2 text-amber-400 transition-colors hover:text-amber-300"
            style={{ filter: GLOW }}
          >
            <motion.div
              animate={{ y: [0, -4, 0] }}
              transition={{ duration: 1.6, repeat: Infinity, ease: "easeInOut" }}
            >
              <ChevronUp className="h-8 w-8" strokeWidth={2.5} />
            </motion.div>
          </motion.button>
        )}
      </AnimatePresence>

      <AnimatePresence>
        {canGoDown && (
          <motion.button
            key="chevron-down"
            type="button"
            aria-label="Next section"
            onClick={() => navigate(1)}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 10 }}
            transition={{ duration: 0.3, ease: "easeOut" }}
            className="pointer-events-auto fixed bottom-4 left-1/2 z-20 -translate-x-1/2 text-amber-400 transition-colors hover:text-amber-300"
            style={{ filter: GLOW }}
          >
            <motion.div
              animate={{ y: [0, 4, 0] }}
              transition={{ duration: 1.6, repeat: Infinity, ease: "easeInOut" }}
            >
              <ChevronDown className="h-8 w-8" strokeWidth={2.5} />
            </motion.div>
          </motion.button>
        )}
      </AnimatePresence>
    </>
  );
}
