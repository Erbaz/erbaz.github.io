"use client";

import { useCallback, useEffect, useRef, useState } from "react";

import Achievements from "@/components/achievements";
import Built from "@/components/built";

import Expertise from "@/components/expertise";
import Hero from "@/components/hero";
import SectionTray, { TRAY_FADE_SECONDS } from "@/components/section-tray";
import { TILE_EXIT_SECONDS } from "@/components/tile-header";

const SECTIONS = [
  { id: "hero", Component: Hero, trayClassName: "" },
  { id: "expertise", Component: Expertise, trayClassName: "flex-col gap-10" },
  { id: "achievements", Component: Achievements, trayClassName: "flex-col gap-10" },
  { id: "built", Component: Built, trayClassName: "flex-col gap-10" },
];

const TILE_EXIT_MS = TILE_EXIT_SECONDS * 1000;
// After the swap, give the incoming tray a moment before accepting input again.
const SETTLE_MS = TRAY_FADE_SECONDS * 1000 + 100;
// Minimum wheel delta that counts as a deliberate scroll.
const WHEEL_THRESHOLD = 20;
// Gap between wheel events that separates one gesture (or its momentum) from the next.
const WHEEL_GESTURE_GAP_MS = 150;
// Minimum vertical drag distance that counts as a swipe.
const SWIPE_THRESHOLD = 50;

/**
 * Shows one full-height tray at a time. Advancing dissolves the current tile
 * header out with its staggered exit, swaps the content, then lets the next
 * section replay its on-mount fade-in.
 */
export default function SectionDeck() {
  const [index, setIndex] = useState(0);
  const [isExiting, setIsExiting] = useState(false);

  // Refs keep the listeners (bound once) reading current values.
  const indexRef = useRef(0);
  const lockedRef = useRef(false);
  const lastWheelRef = useRef(0);
  const swapTimerRef = useRef<number | null>(null);
  const unlockTimerRef = useRef<number | null>(null);

  const go = useCallback((direction: 1 | -1) => {
    if (lockedRef.current) return;

    const next = indexRef.current + direction;
    if (next < 0 || next >= SECTIONS.length) return;

    lockedRef.current = true;
    setIsExiting(true); // tiles dissolve with their own staggered exit

    swapTimerRef.current = window.setTimeout(() => {
      indexRef.current = next;
      setIndex(next);
      setIsExiting(false); // new section mounts and fades in

      unlockTimerRef.current = window.setTimeout(() => {
        lockedRef.current = false;
      }, SETTLE_MS);
    }, TILE_EXIT_MS);
  }, []);

  useEffect(() => {
    const handleWheel = (event: WheelEvent) => {
      const now = performance.now();
      const isNewGesture = now - lastWheelRef.current > WHEEL_GESTURE_GAP_MS;
      lastWheelRef.current = now;

      // Ignore the rest of a continuous gesture (including trackpad momentum).
      if (!isNewGesture) return;
      if (Math.abs(event.deltaY) < WHEEL_THRESHOLD) return;

      go(event.deltaY > 0 ? 1 : -1);
    };

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "ArrowDown" || event.key === "PageDown") {
        event.preventDefault();
        go(1);
      } else if (event.key === "ArrowUp" || event.key === "PageUp") {
        event.preventDefault();
        go(-1);
      }
    };

    let touchStartY = 0;
    const handleTouchStart = (event: TouchEvent) => {
      touchStartY = event.touches[0].clientY;
    };

    const handleTouchEnd = (event: TouchEvent) => {
      const distance = touchStartY - event.changedTouches[0].clientY;
      if (Math.abs(distance) < SWIPE_THRESHOLD) return;
      go(distance > 0 ? 1 : -1);
    };

    window.addEventListener("wheel", handleWheel, { passive: true });
    window.addEventListener("keydown", handleKeyDown);
    window.addEventListener("touchstart", handleTouchStart, { passive: true });
    window.addEventListener("touchend", handleTouchEnd, { passive: true });

    return () => {
      window.removeEventListener("wheel", handleWheel);
      window.removeEventListener("keydown", handleKeyDown);
      window.removeEventListener("touchstart", handleTouchStart);
      window.removeEventListener("touchend", handleTouchEnd);
    };
  }, [go]);

  useEffect(() => {
    return () => {
      if (swapTimerRef.current) window.clearTimeout(swapTimerRef.current);
      if (unlockTimerRef.current) window.clearTimeout(unlockTimerRef.current);
    };
  }, []);

  // Notify the global chevron overlay of the current section.
  useEffect(() => {
    window.dispatchEvent(
      new CustomEvent("sectionchange", {
        detail: { index, total: SECTIONS.length },
      })
    );
  }, [index]);

  const activeSection = SECTIONS[index];
  const ActiveContent = activeSection.Component;

  return (
    <>
      <SectionTray className={activeSection.trayClassName}>
        <ActiveContent visible={!isExiting} />
      </SectionTray>
    </>
  );
}
