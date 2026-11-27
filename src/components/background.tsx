"use client";

import { useEffect, useState } from "react";
import { motion } from "motion/react";

const TILE_SIZE = 40; // 40px tiles
const HIGHLIGHT_RADIUS = 3; // Radius in tiles from cursor

interface TileCoordinate {
  row: number;
  col: number;
}

export default function Background() {
  const [dimensions, setDimensions] = useState({ cols: 0, rows: 0 });
  const [activeTile, setActiveTile] = useState<TileCoordinate | null>(null);

  useEffect(() => {
    // 1. Safe window dimension measurement
    const updateDimensions = () => {
      setDimensions({
        cols: Math.ceil(window.innerWidth / TILE_SIZE),
        rows: Math.ceil(window.innerHeight / TILE_SIZE),
      });
    };

    updateDimensions();

    // 2. Track which tile the cursor is over
    const handleMouseMove = (e: MouseEvent) => {
      const col = Math.floor(e.clientX / TILE_SIZE);
      const row = Math.floor(e.clientY / TILE_SIZE);

      setActiveTile((prev) => {
        if (prev?.row === row && prev?.col === col) return prev;
        return { row, col };
      });
    };

    window.addEventListener("resize", updateDimensions);
    window.addEventListener("mousemove", handleMouseMove);

    return () => {
      window.removeEventListener("resize", updateDimensions);
      window.removeEventListener("mousemove", handleMouseMove);
    };
  }, []);

  const totalTiles = dimensions.cols * dimensions.rows;

  return (
    <div className="fixed inset-0 -z-10 pointer-events-none overflow-hidden bg-[#000d08]">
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
            const targetOpacity = 0.05 + rowProgress * 0.45;

            // 2. 2D Spatial noise (pure random twinkle, breaks all diagonal lines)
            const hash = Math.sin(col * 12.9898 + row * 78.233) * 43758.5453;
            const randomVal = hash - Math.floor(hash); // 0.0 to 1.0

            const duration = 1.0 + randomVal * 1.5; // Varied breathing duration
            const delay = randomVal * 2.0; // Scattered starting offsets

            // 3. Binary hover radius check
            const dist = activeTile
              ? Math.hypot(row - activeTile.row, col - activeTile.col)
              : Infinity;

            const isHighlighted = dist <= HIGHLIGHT_RADIUS;

            // Unified Amber palette: simply boost border opacity to 0.85 when inside radius
            const borderOpacity = isHighlighted ? 1 : targetOpacity;
            const shadowColor = `rgba(255, 191, 0, ${borderOpacity})`;

            return (
              <motion.div
                key={`tile-${index}`}
                initial={{ opacity: 0 }}
                animate={{ opacity: targetOpacity }}
                transition={{
                  duration,
                  ease: "easeInOut",
                  delay,
                  repeat: Infinity,
                  repeatType: "reverse",
                }}
                className={`w-full h-full transition-colors duration-150 ${isHighlighted ? "bg-amber-400/[0.04]" : "bg-transparent"
                  }`}
                style={{
                  boxShadow: `inset 0 0 0 1px ${shadowColor}`,
                }}
              />
            );
          })}
      </div>
    </div>
  );
}
