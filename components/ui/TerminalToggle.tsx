"use client";

import { cn } from "@/lib/cn";

type Props = {
  checked: boolean;
  onChange: (next: boolean) => void;
  label: string;
  count?: number;
  className?: string;
};

export function TerminalToggle({
  checked,
  onChange,
  label,
  count,
  className,
}: Props) {
  return (
    <button
      type="button"
      onClick={() => onChange(!checked)}
      className={cn(
        "group flex items-center gap-3 w-full text-left",
        "font-mono uppercase text-[12px] tracking-[0.12em]",
        "py-1.5 px-1",
        "transition-colors",
        checked ? "text-cyan" : "text-ink-2 hover:text-ink",
        className
      )}
    >
      <span
        aria-hidden
        className={cn(
          "inline-flex items-center justify-center w-5 h-5 border",
          checked ? "border-cyan" : "border-ink-3 group-hover:border-ink-2"
        )}
      >
        <span className={cn("text-[12px] leading-none", checked ? "text-cyan" : "text-transparent")}>
          ×
        </span>
      </span>
      <span className="flex-1">{label}</span>
      {typeof count === "number" && (
        <span className="text-ink-3 group-hover:text-ink-2">{count}</span>
      )}
    </button>
  );
}
