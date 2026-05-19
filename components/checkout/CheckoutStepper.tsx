"use client";

import { cn } from "@/lib/cn";

export type CheckoutStep = 0 | 1 | 2 | 3;

const STEPS = [
  { label: "INFORMATION" },
  { label: "SHIPPING" },
  { label: "PAYMENT" },
  { label: "CONFIRM" },
];

export function CheckoutStepper({ current }: { current: CheckoutStep }) {
  return (
    <ol className="grid grid-cols-4 gap-2 mb-12">
      {STEPS.map((s, i) => {
        const status =
          i < current ? "done" : i === current ? "current" : "future";
        return (
          <li key={s.label} className="flex flex-col gap-2">
            <div
              className={cn(
                "h-[3px]",
                status === "done"
                  ? "bg-green"
                  : status === "current"
                  ? "bg-cyan"
                  : "bg-ink-3/30"
              )}
            />
            <div
              className={cn(
                "flex items-center justify-between font-mono text-[10px] tracking-[0.16em] uppercase",
                status === "done"
                  ? "text-green"
                  : status === "current"
                  ? "text-cyan"
                  : "text-ink-3"
              )}
            >
              <span>
                {String(i + 1).padStart(2, "0")} / {s.label}
              </span>
              {status === "done" && <span>[OK]</span>}
              {status === "current" && (
                <span className="cw-cursor-blink">_</span>
              )}
            </div>
          </li>
        );
      })}
    </ol>
  );
}
