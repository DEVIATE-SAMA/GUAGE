"use client";

import dynamic from "next/dynamic";
import { useEffect, useState } from "react";

const HeroCanvas = dynamic(
  () => import("./HeroCanvas").then((m) => m.HeroCanvas),
  { ssr: false }
);

/**
 * Wraps HeroCanvas: only renders on viewports ≥ 768px to preserve battery
 * and FPS on mobile. Otherwise renders a static poster.
 */
export function HeroCanvasMount() {
  const [allow3D, setAllow3D] = useState(false);

  useEffect(() => {
    const mq = window.matchMedia("(min-width: 768px) and (prefers-reduced-motion: no-preference)");
    const update = () => setAllow3D(mq.matches);
    update();
    mq.addEventListener("change", update);
    return () => mq.removeEventListener("change", update);
  }, []);

  if (allow3D) return <HeroCanvas />;

  return (
    <div
      aria-hidden
      className="absolute inset-0 bg-void"
      style={{
        backgroundImage:
          "linear-gradient(to top, rgba(255,38,65,0.18) 0%, transparent 35%), linear-gradient(to right, rgba(0,240,255,0.16) 1px, transparent 1px), linear-gradient(to bottom, rgba(0,240,255,0.16) 1px, transparent 1px)",
        backgroundSize: "auto, 64px 64px, 64px 64px",
        backgroundPosition: "center, center, center",
      }}
    >
      <div
        className="absolute inset-x-0 bottom-0 h-1/2 pointer-events-none"
        style={{
          background:
            "linear-gradient(to top, rgba(0,240,255,0.18) 0%, transparent 70%)",
        }}
      />
    </div>
  );
}
