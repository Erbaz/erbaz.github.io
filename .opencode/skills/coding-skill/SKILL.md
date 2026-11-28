---
name: coding-skill
description: Best practices for coding in this Next.js portfolio project. Load this skill before starting any coding work. Covers Next.js conventions, separation of concerns, molecular/atomic design, avoiding premature optimization, and the rule that commits/pushes require explicit user permission.
---

# Coding Skill — Best Practices

Load this skill before starting any coding work in this repository.

## 1. Permission Before Committing (HARD RULE)

- **Never run `git commit` or `git push` unless the user explicitly asks.**
- Verify changes locally (lint, typecheck, browser) before even suggesting a commit.
- Do not stage files speculatively. Only commit when the user says "commit" / "push".
- If unsure whether the user wants a commit, ask.

## 2. Next.js (App Router) Conventions

- This is Next.js 16 with the App Router. Read `node_modules/next/dist/docs/` before using any API — conventions differ from older versions.
- Prefer Server Components by default; add `"use client"` only when needed (state, effects, browser APIs, event handlers).
- Colocate components under `src/components/`, routes under `src/app/`.
- Use `next/font` for fonts when possible; external `<link>` fonts are acceptable but prefer self-hosting.
- Static export (`output: "export"`) is used for GitHub Pages — avoid server-only features (API routes, middleware, dynamic rendering) unless necessary.
- Keep `images.unoptimized: true` for static export compatibility.
- Metadata via the `metadata` export in `layout.tsx` / pages; update the boilerplate title/description when relevant.

## 3. Separation of Concerns

- One responsibility per component. Split large components into smaller, focused ones.
- Keep data (constants, content) separate from presentation (JSX) and logic (hooks).
- Extract reusable pieces: shared UI (e.g., `GlowingText`, `Carousel`, `TileHeader`) into their own files under `src/components/`.
- Keep side effects (timers, listeners, observers) in `useEffect` with proper cleanup.
- Don't mix business logic into presentational components; lift state up or use context.

## 4. Molecular / Atomic Design

- **Atoms**: tiny primitives (buttons, icons, labels) — e.g., `GlowingText`.
- **Molecules**: small composites (cards, inputs) — e.g., `ExpertiseCard`, `ProjectCard`.
- **Organisms**: sections — e.g., `Hero`, `Expertise`, `Built`.
- **Templates/Pages**: layout wrappers — e.g., `SectionTray`, `SectionDeck`.
- Promote a component one level up only when it's reused in 2+ places.
- Keep each component's props minimal and well-typed (TypeScript interfaces).

## 5. Avoid Premature Optimization

- Don't optimize before measuring. Profile first (React DevTools, browser perf).
- Avoid micro-optimizations (memoization, useMemo/useCallback) unless there's a measured problem.
- Don't split components prematurely for "performance" — split for clarity first.
- Defer complex abstractions until a pattern repeats 3+ times.
- Prefer readable, correct code over clever code.

## 6. Styling (Tailwind v4)

- Use Tailwind utility classes; avoid inline styles except for dynamic values.
- Keep the amber/gold theme consistent (`amber-400`, `rgba(255,191,0,...)`).
- Responsive: mobile-first (`sm:`, `md:`, `lg:`).
- Reuse the `.font-geist-pixel` utility for the pixel font.

## 7. Animation (Motion)

- Use `motion/react` (motion.dev). Keep animations purposeful and accessible.
- Respect `prefers-reduced-motion` where possible.
- Avoid animating too many nodes simultaneously (perf).

## 8. Code Quality

- Run `npx tsc --noEmit` and `npx eslint src --max-warnings 0` before finishing.
- No unused imports/variables.
- Keep components small and readable.
- Update `status_sheet.md` each turn (living document).

## 9. Git

- See rule #1. Only commit/push on explicit user request.
- Write clear, concise commit messages.
