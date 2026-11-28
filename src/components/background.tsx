"use client";

import { useEffect, useState } from "react";
import { motion } from "motion/react";
import SectionChevron from "@/components/section-chevron";

const TILE_SIZE = 40; // 40px tiles

export default function Background() {
  const [dimensions, setDimensions] = useState({ cols: 0, rows: 0 });

  useEffect(() => {
    // Safe window dimension measurement
    const updateDimensions = () => {
      setDimensions({
        cols: Math.ceil(window.innerWidth / TILE_SIZE),
        rows: Math.ceil(window.innerHeight / TILE_SIZE),
      });
    };

    updateDimensions();
    window.addEventListener("resize", updateDimensions);

    return () => {
      window.removeEventListener("resize", updateDimensions);
    };
  }, []);

  const totalTiles = dimensions.cols * dimensions.rows;

  return (
    <>
      <div className="fixed inset-0 -z-10 pointer-events-none overflow-hidden bg-black">
        <div
          className="grid w-full h-full bg-linear-to-b from-amber-500/0 to-amber-500/10"
          style={{
            gridTemplateColumns: `repeat(${dimensions.cols}, minmax(0, 1fr))`,
            gridTemplateRows: `repeat(${dimensions.rows}, minmax(0, 1fr))`,
          }}
        >
          {totalTiles > 0 &&
            Array.from({ length: totalTiles }).map((_, index) => {
              const row = Math.floor(index / dimensions.cols);
              const col = index % dimensions.cols;

              // 1. Row-level increase in opacity (vertical gradient)
              const rowProgress = (row + 1) / dimensions.rows;
              const targetOpacity = 0.05 + rowProgress * 0.25;

              // 2. 2D Spatial noise (pure random twinkle, breaks all diagonal lines)
              const hash = Math.sin(col * 12.9898 + row * 78.233) * 43758.5453;
              const randomVal = hash - Math.floor(hash); // 0.0 to 1.0

              const duration = 1.0 + randomVal * 1.5; // Varied breathing duration
              const delay = randomVal * 2.0; // Scattered starting offsets

              return (
                <motion.div
                  key={`tile-${index}`}
                  initial={{
                    boxShadow: "inset 0 0 0 1px rgba(255, 191, 0, 0)",
                  }}
                  animate={{
                    boxShadow: `inset 0 0 0 1px rgba(255, 191, 0, ${targetOpacity})`,
                  }}
                  transition={{
                    duration,
                    ease: "easeInOut",
                    delay,
                    repeat: Infinity,
                    repeatType: "reverse",
                  }}
                  className="w-full h-full"
                  style={{
                    backgroundColor: "rgba(15, 13, 8, 0.9)",
                  }}
                />
              );
            })}
        </div>
      </div>

      <SectionChevron />
    </>
  );
}
