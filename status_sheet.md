# Project Status Sheet

## 🎯 Project Goal
Build a personal portfolio website while learning `motion.dev` hands-on.

## 🤝 Working Agreement
- **Guidance first**: You write the code and build understanding; I provide architectural guidance, Motion concepts, code patterns, and debugging help.
- **Simple & iterative**: Tackle one concept and section at a time.
- **Living document**: This file is updated every turn to reflect recent progress and next steps.

---

## ✅ What is Done
- [x] Initialized clean Next.js 16 (App Router, TypeScript, Tailwind CSS v4).
- [x] Installed `motion` (`motion.dev`).
- [x] Verified clean build and minimal boilerplate.
- [x] Created `status_sheet.md` and keep it updated.
- [x] Mounted `Background` in `src/app/layout.tsx` and built the interactive amber tile matrix in `src/components/background.tsx`.
- [x] Extracted a full A–Z / 0–9 / punctuation bitmap utility in `src/lib/tile-text.ts` (`LETTER_MAP`, `mapTextToTileGrid`, `mapTextToTileLines`).
- [x] Built reusable `<TileHeader text={...} />` component in `src/components/tile-header.tsx` with per-tile randomized fade-in + oscillation and adjustable constants.
- [x] Simplified `src/components/hero.tsx` to use `<TileHeader text={"Erbaz\nKamran"} />` inside `<motion.section>`.
- [x] Mounted `<Hero />` in `src/app/page.tsx`.

---

## 📍 Where We Are Right Now
- **Phase 2 In Progress**: `"Erbaz Kamran"` renders as an amber tile-art emblem centered in `<motion.section>` over the fixed background.

---

## 🧭 Next Up
- Preview the tile-drawn name in your browser (`http://localhost:3000`).
- Add a subtitle/role or navigation links, and learn how to animate between `<section>` trays (e.g., `AnimatePresence` or scroll-driven transitions) while `<Background />` remains fixed.

---

## 🗺️ Suggested Learning & Building Roadmap

### Phase 1: Background & Foundations (Completed ✅)
- Motion fundamentals: `initial`, `animate`, `transition`.
- High-entropy spatial noise vs moiré aliasing.
- Normalized gradient opacity mapping.
- Unified monochromatic hover brightness lens.

### Phase 2: Hero Section & Typography Entrance (In Progress 🚀)
- Bitmap tile-mapper + spatial-noise fade-in for `"Erbaz Kamran"`.
- Orchestrated animations with `variants` and `staggerChildren`.

### Phase 3: Section Tray Transitions & Layout Magic
- Animating between `<section>` trays with `<AnimatePresence>` or scroll triggers.
- Shared element transitions (`layout`, `layoutId`) for nav tabs or expandable cards.

### Phase 4: Scroll-Driven Animations
- Viewport triggers (`whileInView`, `viewport={{ once: true }}`).
- Scroll progress animations (`useScroll`, `useTransform`, `useSpring`).

### Phase 5: Polish, Accessibility & Deployment
- Accessibility support via `useReducedMotion`.
- Performance audit and final deployment.
