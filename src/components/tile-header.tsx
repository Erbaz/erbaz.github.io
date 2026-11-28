"use client";

import { motion } from "motion/react";
import { mapTextToTileLines } from "@/lib/tile-text";

// Adjustable animation & styling constants
const MIN_DURATION = 1.0; // Fastest oscillation cycle in seconds
const DURATION_VARIANCE = 1.5; // Extra random duration added per tile in seconds
const MAX_DELAY = 2.0; // Max staggered oscillation offset in seconds
const FADE_IN_MIN_DURATION = 0.4; // Fastest initial tile fade-in in seconds
const FADE_IN_DURATION_VARIANCE = 0.6; // Extra random fade-in duration per tile
const FADE_IN_MAX_DELAY = 1.0; // Max staggered initial fade-in delay per tile
// Exit mirrors the entrance: same per-tile random ordering (a tile that appears
// first also leaves first), scaled down so a full dissolve finishes quickly
// enough for the deck to swap sections.
const EXIT_MAX_DELAY = 0.4; // Max staggered fade-out delay per tile
const EXIT_MIN_DURATION = 0.25; // Fastest tile fade-out in seconds
const EXIT_DURATION_VARIANCE = 0.35; // Extra random fade-out duration per tile
export const TILE_EXIT_SECONDS =
  EXIT_MAX_DELAY + EXIT_MIN_DURATION + EXIT_DURATION_VARIANCE;
const TILE_COLOR_RGB = "255, 191, 0"; // Amber RGB matching background.tsx
// Tiles breathe between their base amber and a brighter, fully opaque amber.
const TILE_BASE_COLOR = `rgba(${TILE_COLOR_RGB}, 0.55)`;
const TILE_BRIGHT_COLOR = `rgba(${TILE_COLOR_RGB}, 1)`;

const DEFAULT_TILE_SIZE = "h-1.5 w-1.5 sm:h-2 sm:w-2 md:h-2.5 md:w-2.5";
const DEFAULT_GAP = "gap-[2px] sm:gap-[3px]";

type GlowLevel = "none" | "soft" | "strong";

const GLOW_SHADOW: Record<GlowLevel, string> = {
  none: `inset 0 0 0 1px rgba(${TILE_COLOR_RGB}, 0.85)`,
  soft: `inset 0 0 0 1px rgba(${TILE_COLOR_RGB}, 0.85), 0 0 6px rgba(${TILE_COLOR_RGB}, 0.25)`,
  strong: `inset 0 0 0 1px rgba(${TILE_COLOR_RGB}, 0.9), 0 0 10px rgba(${TILE_COLOR_RGB}, 0.4), 0 0 22px rgba(${TILE_COLOR_RGB}, 0.18)`,
};

interface TileHeaderProps {
  text: string;
  className?: string;
  tileSizeClass?: string;
  gapClass?: string;
  glow?: GlowLevel;
  /** Set to `false` to dissolve the tiles out with the entrance's stagger. */
  visible?: boolean;
}

/** Renders any text (supports "\n" for multi-line) as an animated amber tile-art header. */
export default function TileHeader({
  text,
  className = "",
  tileSizeClass = DEFAULT_TILE_SIZE,
  gapClass = DEFAULT_GAP,
  glow = "strong",
  visible = true,
}: TileHeaderProps) {
  const lines = mapTextToTileLines(text);

  return (
    <div
      className={`flex max-w-full flex-col items-center gap-4 sm:gap-6 ${className}`}
      aria-label={text.replace(/\n/g, " ")}
    >
      {lines.map((grid, lineIdx) => {
        const cols = grid[0]?.length ?? 0;
        const rowOffset = lineIdx * 6;

        return (
          <div
            key={`line-${lineIdx}`}
            className={`grid ${gapClass}`}
            style={{
              gridTemplateColumns: `repeat(${cols}, auto)`,
            }}
          >
            {grid.flatMap((rowCells, r) =>
              rowCells.map((isLit, c) => {
                const globalRow = r + rowOffset;

                if (!isLit) {
                  return (
                    <div
                      key={`${lineIdx}-${r}-${c}`}
                      className={tileSizeClass}
                    />
                  );
                }

                const fadeHash =
                  Math.sin(c * 78.233 + globalRow * 12.9898) * 43758.5453;
                const fadeRandom = fadeHash - Math.floor(fadeHash);
                const fadeDuration =
                  FADE_IN_MIN_DURATION + fadeRandom * FADE_IN_DURATION_VARIANCE;
                const fadeDelay = fadeRandom * FADE_IN_MAX_DELAY;

                const exitDuration =
                  EXIT_MIN_DURATION + fadeRandom * EXIT_DURATION_VARIANCE;
                const exitDelay = fadeRandom * EXIT_MAX_DELAY;

                const oscHash =
                  Math.sin(c * 12.9898 + globalRow * 78.233) * 43758.5453;
                const oscRandom = oscHash - Math.floor(oscHash);
                const duration = MIN_DURATION + oscRandom * DURATION_VARIANCE;
                const delay = oscRandom * MAX_DELAY;

                return (
                  <motion.div
                    key={`${lineIdx}-${r}-${c}`}
                    initial={{ opacity: 0 }}
                    animate={{ opacity: visible ? 1 : 0 }}
                    transition={
                      visible
                        ? {
                            duration: fadeDuration,
                            delay: fadeDelay,
                            ease: "easeOut",
                          }
                        : {
                            duration: exitDuration,
                            delay: exitDelay,
                            ease: "easeIn",
                          }
                    }
                    className={tileSizeClass}
                  >
                    <motion.div
                      initial={{ backgroundColor: TILE_BASE_COLOR }}
                      animate={{ backgroundColor: TILE_BRIGHT_COLOR }}
                      transition={{
                        duration,
                        delay,
                        ease: "easeInOut",
                        repeat: Infinity,
                        repeatType: "reverse",
                      }}
                      className="h-full w-full"
                      style={{
                        boxShadow: GLOW_SHADOW[glow],
                      }}
                    />
                  </motion.div>
                );
              })
            )}
          </div>
        );
      })}
    </div>
  );
}
