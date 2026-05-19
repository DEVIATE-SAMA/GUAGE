"use client";

import { cn } from "@/lib/cn";
import {
  forwardRef,
  type ButtonHTMLAttributes,
  type ReactNode,
} from "react";

type Variant = "primary" | "ghost" | "destructive" | "success";
type Size = "sm" | "md" | "lg";

type Props = ButtonHTMLAttributes<HTMLButtonElement> & {
  variant?: Variant;
  size?: Size;
  loading?: boolean;
  children: ReactNode;
};

const variantClasses: Record<Variant, string> = {
  primary: "border-cyan text-cyan hover:bg-cyan hover:text-void",
  ghost: "border-ink-3 text-ink hover:border-cyan hover:text-cyan",
  destructive: "border-magenta text-magenta hover:bg-magenta hover:text-void",
  success: "border-green text-green hover:bg-green hover:text-void",
};

const sizeClasses: Record<Size, string> = {
  sm: "h-8 px-3 text-[11px]",
  md: "h-12 px-6 text-xs",
  lg: "h-14 px-8 text-sm",
};

export const TerminalButton = forwardRef<HTMLButtonElement, Props>(
  function TerminalButton(
    { variant = "primary", size = "md", className, children, loading, ...rest },
    ref
  ) {
    return (
      <button
        ref={ref}
        {...rest}
        className={cn(
          "relative inline-flex items-center justify-center gap-2",
          "font-mono uppercase tracking-[0.12em]",
          "border bg-transparent",
          "transition-colors duration-150",
          "disabled:opacity-40 disabled:pointer-events-none",
          variantClasses[variant],
          sizeClasses[size],
          className
        )}
      >
        {loading ? (
          <span className="font-mono">// TRANSMITTING…</span>
        ) : (
          children
        )}
      </button>
    );
  }
);
