# Project Status Sheet

## 🎯 Project Goal
Build a personal portfolio website while learning `motion.dev` hands-on.

## 🤝 Working Agreement
- **Guidance first**: You write the code and build understanding; I provide architectural guidance, Motion concepts, code patterns, and debugging help.
- **Simple & iterative**: Tackle one concept and section at a time.
- **Living document**: This file is updated every turn to reflect recent progress and next steps.
- **No auto-commits**: Never commit or push unless the user explicitly asks. Verify changes locally first.
- **TileHeader sizing**: Tiles now size dynamically to container width (capped at 12px) via ResizeObserver; no scroll.

---

## ✅ What is Done
- [x] Initialized clean Next.js 16 (App Router, TypeScript, Tailwind CSS v4).
- [x] Installed `motion` (`motion.dev`).
- [x] Verified clean build and minimal boilerplate.
- [x] Created `status_sheet.md` and keep it updated.
- [x] Mounted `Background` in `src/app/layout.tsx` and built the interactive amber tile matrix in `src/components/background.tsx`.
- [x] Extracted a full A–Z / 0–9 / punctuation bitmap utility in `src/lib/tile-text.ts` (`LETTER_MAP`, `mapTextToTileGrid`, `mapTextToTileLines`).
- [x] Built reusable `<TileHeader text={...} />` in `src/components/tile-header.tsx` with per-tile randomized fade-in + oscillation and adjustable constants.
- [x] Extracted `src/components/section-tray.tsx` — the shared full-height `<motion.section>` wrapper, now driven by a `visible` prop.
- [x] Reworked `src/components/expertise.tsx` cards: replaced bulleted lists with a short paragraph per group, added a row of technology logos (react-icons + lucide) at the bottom of each card, laid out all 5 cards in one row on desktop (5 columns), added a draggable mobile carousel (motion, with prev/next + dot controls) for small screens, and increased card border contrast.
- [x] Added reusable `src/components/glowing-text.tsx` and applied gold text-glow to hero label, hero tagline, expertise and built card descriptions; strengthened TileHeader gold border/glow.
- [x] Added `src/components/built.tsx` (`"What I\nHave Built"`) listing 6 recent GitHub projects as cards with descriptions, language badges, and links.
- [x] Centralised the tile scale in `TileHeader` (`TILE_SIZE_CLASS`); the `tileSizeClass` prop is gone, so every header renders at the same size.
- [x] Built `src/components/section-deck.tsx` — a one-section-at-a-time deck: tray fades out → content swaps while invisible → next tray fades in, replaying its on-mount tile animation.
- [x] Deck input: wheel (with gesture/momentum guard), `↑`/`↓` + `PageUp`/`PageDown`, touch swipe, and glowing amber chevrons (top/bottom) that appear based on section index.
- [x] Extracted the chevrons into `src/components/section-chevron.tsx`, rendered from `src/components/background.tsx`; the old `deck-nav.tsx` is removed.
- [x] Tile-header exit now mirrors its entrance: on leave, every lit tile dissolves with its own random delay/duration, driven by the same hash that ordered the fade-in, so tiles leave in the order they arrived. The tray swap waits for that dissolve.
- [x] Disabled page scroll (`globals.css`); the page is a fixed stage, not a document.
- [x] Removed the cursor proximity lens from `Background` and restored the default pointer (`cursor: none` dropped from `globals.css` and `layout.tsx`).
- [x] Verified in the browser (localhost:3001): 350ms out + 350ms in, no dead frame, no console errors, boundaries disable the correct arrow, a wheel burst advances exactly one section.
- [x] Added the `Geist Pixel` font via Google Fonts `<link>`s in `src/app/layout.tsx`, plus a `.font-geist-pixel` utility in `globals.css` (smoothing disabled for crisp bitmap rendering).
- [x] Added `src/components/hero-intro.tsx`: a tagline + GitHub/LinkedIn/Email icon links (react-icons + lucide) below the tile header, with a random word-by-word fade-in via `motion.span` (sine-hash delays), fading as a block on exit. Tagline scales up at `lg` (text-xl). Wired into `src/components/hero.tsx`.
- [x] Replaced the About section with **My Achievements** (Certifications + Credly link, Experience `Apr 2021 - Present`, Education), placed after Expertise. `SECTIONS` order: Hero → Expertise → My Achievements → What I Have Built.
- [x] Rebuilt `src/components/expertise.tsx` as a 3-row infinite tech-tag marquee (33 technologies) using Motion's jitter-free pattern: `useAnimationFrame` + `useMotionValue` + `wrap`. Item sets are **tripled** and measured via fractional `getBoundingClientRect` (`children[items.length].left - container.left`) so the wrap boundary stays off-screen — no snap or ghost gap.
- [x] Gold side borders on each marquee row: 1px amber line + `drop-shadow` glow, plus a soft inward gradient fade.
- [x] Added custom monochrome icons in `src/components/icons/`: `vertex-ai.tsx`, `mcp.tsx`, `llama-index.tsx`, `langsmith.tsx` (official glyphs, `fill="currentColor"`).
- [x] Expertise sub-text: `font-geist-pixel`, amber-tinted, animated word-by-word exactly like the hero tagline (same `rand` sine-hash delays).
- [x] Replaced `TileHeader` with the reusable `src/components/section-heading.tsx` in **every section except Hero**: bare gold (`text-amber-300`) `Press Start 2P` text (no plaque/box) wrapped in `GlowingText intensity="strong"` for a 3-layer text-shadow glow, fading in/out with `visible`. Hero keeps its tile-art header.
- [x] Added `Press Start 2P` to the Google Fonts link in `layout.tsx` and a crisp `.font-press-start` utility in `globals.css`. (Turbopack served stale globals.css until `.next` was wiped and the dev server restarted.)
- [x] Section heading sizing: **30px from mobile up**, **45px at `lg` (≥1024px)**. Originally used `text-sm sm:text-[30px] md:text-[30px] lg:text-[45px]`, which left widths below 640px at 14px — `sm:` is a *min-width* breakpoint, not "small screens". Fixed by making 30px the base size.
- [x] Built section mobile carousel now fades in/out as one unit: the `<Carousel>` is wrapped in a `motion.div` (opacity + `y`) driven by `visible`, so the prev/next buttons and slide tracker animate with the cards instead of popping in. Inner `ProjectCard`s pass `animate={false}` so the wrapper owns the motion (no double fade).
- [x] `TileHeader` tiles now use `rgba(255, 191, 0, 0.55)` as their base fill and oscillate that `backgroundColor` to `rgba(255, 191, 0, 1)` (brighter, fully opaque amber) with the existing per-tile random loop duration/delay (`duration`/`delay` sine-hash values, `repeat: Infinity`, `repeatType: "reverse"`). Removed the old `MIN_OPACITY`/`MAX_OPACITY` opacity oscillation; the enter/exit fade on the outer wrapper is unchanged. Glow stays amber-400 (`TILE_COLOR_RGB` restored to `255, 191, 0`).

---

## 🗂️ File Map

| File | Responsibility |
| --- | --- |
| `src/app/layout.tsx` | Root shell; mounts the fixed `<Background />` behind everything. |
| `src/app/page.tsx` | Renders `<SectionDeck />`. |
| `src/app/globals.css` | Tailwind import and scroll lock. |
| `src/components/background.tsx` | Full-viewport breathing tile grid; no pointer interaction. |
| `src/components/tile-header.tsx` | Renders any text as animated amber tile-art (base `rgba(255,191,0,0.55)` ↔ bright opaque amber), with staggered enter **and** exit. |
| `src/lib/tile-text.ts` | 5×5 bitmap font + text→grid mappers. |
| `src/components/section-tray.tsx` | Full-height tray wrapper; fades in on mount, content owns its own exit. |
| `src/components/section-deck.tsx` | Section index, fade cycle, and all input handling. |
| `src/components/section-chevron.tsx` | Glowing amber top/bottom chevrons driven by `sectionchange` events. |
| `src/components/section-heading.tsx` | Bare gold Press Start 2P section heading with text glow (non-hero sections). Sizes: 30px base, 45px at `lg` (≥1024px). |
| `src/components/hero.tsx` | Hero content: "Hi! I am," label (md/lg scaled) + tile header + `<HeroIntro />`. |
| `src/components/hero-intro.tsx` | Two-paragraph tagline + social icon links; random word-by-word fade-in. |
| `src/components/expertise.tsx` | Expertise: `SectionHeading` + Geist Pixel sub-text (word-by-word) + 3-row infinite tech marquee (gold side borders). |
| `src/components/built.tsx` | "What I Have Built" content: 6 recent GitHub project cards. |
| `src/components/achievements.tsx` | "My Achievements": certifications, experience, education cards. |
| `src/components/carousel.tsx` | Reusable swipeable carousel (prev/next + dots) for mobile card rows. |
| `src/components/glowing-text.tsx` | Reusable gold text/icon glow wrapper (`variant`, `intensity`). |
| `src/components/icons/*` | Custom monochrome SVG icons: Vertex AI, MCP, LlamaIndex, LangSmith. |
| `src/lib/tile-size.ts` | Shared tile-size helpers. |
| `.opencode/skills/coding-skill/` | Project coding skill (incl. the no-commit-without-permission rule). |

---

## 📍 Where We Are Right Now
- **Phase 2 Complete / Phase 3 In Progress**: two trays (`Hero`, `Expertise`) swap in place over the fixed, breathing background. Nothing scrolls; `SectionDeck` owns which tray is mounted.

---

## 🧭 Next Up
1. **Deck progress indicator** — e.g. `01 / 04` in tile style, if the deck needs orientation cues.
2. **Metadata + README** — still `"Create Next App"` boilerplate.
3. **GitHub Pages** — workflow pushed; repo Settings → Pages source must be set to **GitHub Actions**.

---

## ⚠️ Known Gaps / Debt
- **~1000 concurrently animated nodes** (~726 background tiles + ~152 header tiles × 2 layers). The app measured ~1 fps in the in-app (software-rendered) browser during verification, while a blank tab ran at 62 fps — needs a check on real hardware and is the main Phase 5 perf target.
- **Tile headers use fixed tile sizes** (one shared 16px scale at `md`), so the widest line (`EXPERTISE`, ~1004px at a 1425px viewport) overflows below ~1024px — verify and consider a fluid/clamped tile size.
- **`TileHeader` line spacing** comes from the flex `gap`; `rowOffset` only feeds the hash.
- **Nav buttons show the browser default cursor** (`default` on `<button>`), not a pointer — add `cursor-pointer` if that feels wrong.
- **Exit timing is compressed** relative to the entrance (`TILE_EXIT_SECONDS` ≈ 1.0s vs a possible ~2.0s fade-in) so the swap doesn't stall — tune `EXIT_*` constants in `tile-header.tsx` to match exactly.

### 🧪 Note: why the deck doesn't use `AnimatePresence`
`AnimatePresence mode="wait"` was tried first. Because `TileHeader` renders hundreds of nested `motion` elements, the presence tree waited on all of them to signal exit completion, leaving a ~0.7–1s blank gap between trays (reproduced with infinite oscillation disabled too). Driving the fade explicitly with a `visible` prop gives the same visual result with exact timing. Revisit `AnimatePresence` for smaller subtrees rather than a whole tray.

---

## 🧠 Motion Concepts Learned So Far
- `initial` / `animate` / `exit` / `transition`, easing, and `repeat` + `repeatType: "reverse"`.
- Deterministic pseudo-randomness (a sine hash) to scatter per-tile timing without visible patterns.
- Nested animated elements and how presence/exit propagates through them (the `AnimatePresence` pitfall above).
- Replaying an on-mount animation by remounting a subtree, rather than hand-resetting values.
- Input-driven transitions: gesture guards, transition locks, and keeping listeners bound once via refs.
- Mirroring an entrance with an exit: reusing the same per-tile hash so the stagger order is symmetric.
- Random word-by-word stagger: splitting a string into `motion.span`s with per-word hashed delays.
- Delayed reveal: driving a panel's appearance off a `setTimeout`-backed state flag (deferred resets avoid the `set-state-in-effect` lint rule) + `AnimatePresence` for height/opacity transitions on small subtrees.
- Frame-loop marquee: `useAnimationFrame` + `useMotionValue` + `wrap` instead of a looping keyframe animation — position updates bypass React's render cycle, and tripling the content set hides the wrap boundary.

---

## 🗺️ Suggested Learning & Building Roadmap

### Phase 1: Background & Foundations (Completed ✅)
- Motion fundamentals: `initial`, `animate`, `transition`.
- High-entropy spatial noise vs moiré aliasing.
- Normalized gradient opacity mapping.
- Cursor proximity lens (built, then removed in favour of the default pointer).

### Phase 2: Hero Section & Typography Entrance (Completed ✅)
- Bitmap tile-mapper + spatial-noise fade-in for `"Erbaz Kamran"`.
- Orchestrated animations with `variants` and `staggerChildren`.
- Reusable `SectionTray` + one shared tile scale for every header.

### Phase 3: Section Tray Transitions & Layout Magic (In Progress 🚀)
- One-section-at-a-time deck with an explicit fade (`SectionTray` `visible` prop).
- Input handling: wheel gesture detection, keyboard, touch swipe, arrow buttons.
- Shared element transitions (`layout`, `layoutId`) for nav tabs or expandable cards.

### Phase 4: Wheel- & Viewport-Driven Motion
- Page scroll is disabled, so this is no longer about `useScroll` on the document.
- `whileInView` / `viewport={{ once: true }}` for content entering inside a tray.
- `useTransform` + `useSpring` for cursor-follow and parallax-style depth.
- Optional: map wheel progress to a value with `useMotionValue`.

### Phase 5: Polish, Accessibility & Deployment
- `useReducedMotion` support for all tile animation.
- Performance audit (start with `Background`'s per-tile re-render).
- Metadata, favicon, Open Graph, README.
- Final deployment.
