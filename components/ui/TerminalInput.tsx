"use client";

import { cn } from "@/lib/cn";
import { forwardRef, type InputHTMLAttributes, useId } from "react";

type Props = InputHTMLAttributes<HTMLInputElement> & {
  label?: string;
  hint?: string;
  error?: string;
};

export const TerminalInput = forwardRef<HTMLInputElement, Props>(
  function TerminalInput({ label, hint, error, className, id, ...rest }, ref) {
    const autoId = useId();
    const inputId = id ?? autoId;
    return (
      <div className="flex flex-col gap-1.5">
        {label && (
          <label
            htmlFor={inputId}
            className="font-mono uppercase text-[11px] tracking-[0.16em] text-ink-2"
          >
            {label}
          </label>
        )}
        <div className="cw-input">
          <input
            ref={ref}
            id={inputId}
            {...rest}
            className={cn(
              "w-full h-11 px-3 bg-transparent font-mono text-sm text-ink",
              "placeholder:text-ink-3 outline-none",
              className
            )}
          />
        </div>
        {error ? (
          <span className="font-mono text-[11px] text-red uppercase tracking-[0.12em]">
            // {error}
          </span>
        ) : hint ? (
          <span className="font-mono text-[11px] text-ink-3 uppercase tracking-[0.12em]">
            {hint}
          </span>
        ) : null}
      </div>
    );
  }
);
