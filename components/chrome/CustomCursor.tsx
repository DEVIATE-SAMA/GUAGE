"use client";

import { useEffect, useRef, useState } from "react";

export function CustomCursor() {
  const cursorRef = useRef<HTMLDivElement | null>(null);
  const trailRef = useRef<HTMLDivElement | null>(null);
  const [enabled, setEnabled] = useState(false);
  const [hover, setHover] = useState(false);

  useEffect(() => {
    if (typeof window === "undefined") return;
    if (window.matchMedia("(pointer: coarse)").matches) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    setEnabled(true);

    let mouseX = -100;
    let mouseY = -100;
    let trailX = -100;
    let trailY = -100;
    let rafId = 0;

    const onMove = (e: MouseEvent) => {
      mouseX = e.clientX;
      mouseY = e.clientY;
      const t = e.target as HTMLElement | null;
      if (!t) return;
      const interactive = !!t.closest(
        "a, button, [role='button'], input, textarea, select, [data-cursor='hover']"
      );
      setHover((prev) => (prev === interactive ? prev : interactive));
    };

    const tick = () => {
      if (cursorRef.current) {
        cursorRef.current.style.transform = `translate3d(${mouseX}px, ${mouseY}px, 0) translate(-50%, -50%)`;
      }
      // Trail lerps toward mouse with delay
      trailX += (mouseX - trailX) * 0.25;
      trailY += (mouseY - trailY) * 0.25;
      if (trailRef.current) {
        trailRef.current.style.transform = `translate3d(${trailX}px, ${trailY}px, 0) translate(-50%, -50%)`;
      }
      rafId = requestAnimationFrame(tick);
    };

    window.addEventListener("mousemove", onMove, { passive: true });
    rafId = requestAnimationFrame(tick);

    return () => {
      window.removeEventListener("mousemove", onMove);
      cancelAnimationFrame(rafId);
    };
  }, []);

  if (!enabled) return null;

  return (
    <>
      {/* Motion trail (renders behind, lags) */}
      <div
        ref={trailRef}
        aria-hidden
        className="fixed top-0 left-0 pointer-events-none z-[10000]"
        style={{
          width: hover ? 32 : 12,
          height: hover ? 32 : 12,
          border: "1px solid var(--color-cyan)",
          opacity: 0.35,
          transition: "width 180ms, height 180ms, opacity 180ms",
        }}
      />
      {/* Main cursor */}
      <div
        ref={cursorRef}
        aria-hidden
        className="fixed top-0 left-0 pointer-events-none z-[10001]"
        style={{
          width: hover ? 32 : 12,
          height: hover ? 32 : 12,
          border: "1px solid var(--color-cyan)",
          background: hover ? "rgba(255, 45, 135, 0.2)" : "transparent",
          mixBlendMode: "difference",
          transition: "width 180ms, height 180ms, background 180ms",
        }}
      />
    </>
  );
}
