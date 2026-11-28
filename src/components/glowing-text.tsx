import type { ElementType, ReactNode } from "react";

interface GlowingTextProps {
  children: ReactNode;
  className?: string;
  as?: ElementType;
  /** Glow strength. */
  intensity?: "soft" | "strong";
  /** "text" uses text-shadow; "icon" uses a drop-shadow filter (for SVGs). */
  variant?: "text" | "icon";
}

const TEXT_GLOW: Record<NonNullable<GlowingTextProps["intensity"]>, string> = {
  soft: "0 0 6px rgba(255, 191, 0, 0.35), 0 0 14px rgba(255, 191, 0, 0.15)",
  strong:
    "0 0 8px rgba(255, 191, 0, 0.55), 0 0 18px rgba(255, 191, 0, 0.25), 0 0 32px rgba(255, 191, 0, 0.12)",
};

const ICON_GLOW: Record<NonNullable<GlowingTextProps["intensity"]>, string> = {
  soft: "drop-shadow(0 0 4px rgba(255, 191, 0, 0.45)) drop-shadow(0 0 10px rgba(255, 191, 0, 0.2))",
  strong:
    "drop-shadow(0 0 6px rgba(255, 191, 0, 0.6)) drop-shadow(0 0 14px rgba(255, 191, 0, 0.3))",
};

/**
 * Reusable text wrapper that applies a gold (amber) glow via text-shadow.
 * Use for headings / body copy that should read as luminous on the dark stage.
 */
export default function GlowingText({
  children,
  className = "",
  as: Tag = "span",
  intensity = "soft",
  variant = "text",
  ...rest
}: GlowingTextProps & Record<string, unknown>) {
  const style =
    variant === "icon"
      ? { filter: ICON_GLOW[intensity] }
      : { textShadow: TEXT_GLOW[intensity] };
  return (
    <Tag className={className} style={style} {...rest}>
      {children}
    </Tag>
  );
}
