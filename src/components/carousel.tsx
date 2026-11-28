"use client";

import { useEffect, useRef, useState } from "react";
import { motion } from "motion/react";
import { ChevronLeft, ChevronRight } from "lucide-react";

interface CarouselProps {
  children: React.ReactNode;
  className?: string;
}

/**
 * A small, reusable swipeable carousel. Renders its children as full-width
 * slides with drag, prev/next buttons and dot indicators. Use on mobile
 * layouts; pair with a grid for larger screens.
 */
export default function Carousel({ children, className }: CarouselProps) {
  const slides = Array.isArray(children) ? children : [children];
  const [index, setIndex] = useState(0);
  const containerRef = useRef<HTMLDivElement>(null);
  const [width, setWidth] = useState(0);

  useEffect(() => {
    const measure = () => {
      if (containerRef.current) setWidth(containerRef.current.offsetWidth);
    };
    measure();
    window.addEventListener("resize", measure);
    return () => window.removeEventListener("resize", measure);
  }, []);

  const go = (delta: number) =>
    setIndex((i) => Math.max(0, Math.min(slides.length - 1, i + delta)));

  return (
    <div className={`relative w-full ${className ?? ""}`}>
      <div ref={containerRef} className="overflow-hidden">
        <motion.div
          className="flex cursor-grab active:cursor-grabbing"
          drag="x"
          dragConstraints={{ left: -(slides.length - 1) * width, right: 0 }}
          dragElastic={0.15}
          animate={{ x: -index * width }}
          transition={{ type: "spring", stiffness: 320, damping: 32 }}
          onDragEnd={(_, info) => {
            if (info.offset.x < -60) go(1);
            else if (info.offset.x > 60) go(-1);
          }}
        >
          {slides.map((slide, i) => (
            <div key={i} className="w-full shrink-0 px-1">
              {slide}
            </div>
          ))}
        </motion.div>
      </div>

      <div className="mt-4 flex items-center justify-center gap-4">
        <button
          type="button"
          onClick={() => go(-1)}
          disabled={index === 0}
          aria-label="Previous slide"
          className="flex h-8 w-8 items-center justify-center rounded-sm border border-amber-400/50 text-amber-300/80 transition-colors hover:border-amber-400/80 hover:text-amber-200 disabled:opacity-30"
        >
          <ChevronLeft className="h-4 w-4" />
        </button>

        <div className="flex items-center gap-2">
          {slides.map((_, i) => (
            <button
              key={i}
              type="button"
              onClick={() => setIndex(i)}
              aria-label={`Go to slide ${i + 1}`}
              className={`h-1.5 rounded-full transition-all ${
                i === index ? "w-5 bg-amber-400" : "w-1.5 bg-amber-400/30"
              }`}
            />
          ))}
        </div>

        <button
          type="button"
          onClick={() => go(1)}
          disabled={index === slides.length - 1}
          aria-label="Next slide"
          className="flex h-8 w-8 items-center justify-center rounded-sm border border-amber-400/50 text-amber-300/80 transition-colors hover:border-amber-400/80 hover:text-amber-200 disabled:opacity-30"
        >
          <ChevronRight className="h-4 w-4" />
        </button>
      </div>
    </div>
  );
}
