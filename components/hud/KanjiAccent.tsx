import { cn } from "@/lib/cn";
import type { ReactNode } from "react";

type Props = {
  children: ReactNode;
  className?: string;
  color?: "magenta" | "cyan" | "ink" | "ink-2";
};

const colorMap: Record<NonNullable<Props["color"]>, string> = {
  magenta: "text-magenta",
  cyan: "text-cyan",
  ink: "text-ink",
  "ink-2": "text-ink-2",
};

/** Wrapper for decorative Japanese accents using Noto Sans JP. */
export function KanjiAccent({
  children,
  className = "",
  color = "magenta",
}: Props) {
  return (
    <span
      className={cn(
        "font-jp tracking-[0.04em] leading-none",
        colorMap[color],
        className
      )}
    >
      {children}
    </span>
  );
}
