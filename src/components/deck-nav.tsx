"use client";

interface DeckNavProps {
  index: number;
  total: number;
  onPrevious: () => void;
  onNext: () => void;
}

// Cyan is the complementary accent to the amber tile field, so the controls
// read as UI chrome instead of blending into the background grid.
const BUTTON_CLASS =
  "flex h-11 w-11 items-center justify-center rounded-sm " +
  "bg-[#000d08]/85 text-cyan-200 " +
  "shadow-[inset_0_0_0_1px_rgba(103,232,249,0.55),0_0_18px_rgba(103,232,249,0.18)] " +
  "transition-colors duration-200 " +
  "hover:bg-cyan-400/15 hover:text-cyan-100 " +
  "hover:shadow-[inset_0_0_0_1px_rgba(103,232,249,0.95),0_0_22px_rgba(103,232,249,0.4)] " +
  "disabled:pointer-events-none disabled:opacity-20";

function Chevron({ direction }: { direction: "up" | "down" }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={2}
      strokeLinecap="square"
      className="h-5 w-5"
      aria-hidden="true"
    >
      <path d={direction === "up" ? "M6 15l6-6 6 6" : "M6 9l6 6 6-6"} />
    </svg>
  );
}

/** Fixed up/down tray controls pinned to the bottom of the viewport. */
export default function DeckNav({
  index,
  total,
  onPrevious,
  onNext,
}: DeckNavProps) {
  if (total < 2) return null;

  return (
    <div
      role="group"
      aria-label="Section navigation"
      className="fixed inset-x-0 bottom-8 z-20 flex items-center justify-center gap-3"
    >
      <button
        type="button"
        onClick={onPrevious}
        disabled={index === 0}
        aria-label="Previous section"
        className={BUTTON_CLASS}
      >
        <Chevron direction="up" />
      </button>

      <button
        type="button"
        onClick={onNext}
        disabled={index === total - 1}
        aria-label="Next section"
        className={BUTTON_CLASS}
      >
        <Chevron direction="down" />
      </button>
    </div>
  );
}
