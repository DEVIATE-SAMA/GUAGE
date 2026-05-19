"use client";

import { motion, useScroll, useTransform } from "framer-motion";
import { usePathname } from "next/navigation";

/**
 * BackgroundChoreographer
 * Fixed behind all content. The base color and accent layer interpolate
 * with scroll progress on the home page. On non-home routes, renders a
 * single deep-panel base.
 *
 * Home choreography (5 sections):
 *  0   – hero            : void + red glow rising bottom-right
 *  0.25 – latest drops    : cyan wireframe grid receding to horizon
 *  0.50 – manifesto       : pure black + vertical magenta beam
 *  0.75 – collections     : deep navy + horizontal scan line
 *  1   – footer/end      : void
 */
export function BackgroundChoreographer() {
  const pathname = usePathname();
  const isHome = pathname === "/";
  const { scrollYProgress } = useScroll();

  const baseColor = useTransform(
    scrollYProgress,
    [0, 0.2, 0.4, 0.65, 0.9, 1],
    ["#050507", "#050507", "#02050A", "#020205", "#03050E", "#050507"]
  );

  // Red glow opacity (hero only)
  const redGlowOpacity = useTransform(scrollYProgress, [0, 0.18, 0.22], [1, 0.7, 0]);
  const redGlowY = useTransform(scrollYProgress, [0, 0.22], ["0%", "-30%"]);

  // Cyan grid floor (drops section)
  const gridOpacity = useTransform(
    scrollYProgress,
    [0.18, 0.25, 0.4, 0.45],
    [0, 0.9, 0.9, 0]
  );
  const gridY = useTransform(scrollYProgress, [0.18, 0.45], ["20%", "-30%"]);

  // Magenta beam (manifesto)
  const beamOpacity = useTransform(
    scrollYProgress,
    [0.42, 0.5, 0.62, 0.68],
    [0, 1, 1, 0]
  );
  const beamY = useTransform(scrollYProgress, [0.42, 0.68], ["-20%", "30%"]);

  // Horizontal scan line (collections)
  const scanOpacity = useTransform(
    scrollYProgress,
    [0.66, 0.75, 0.86, 0.92],
    [0, 1, 1, 0]
  );
  const scanY = useTransform(scrollYProgress, [0.66, 0.92], ["0%", "100%"]);

  if (!isHome) {
    return (
      <div
        aria-hidden
        className="fixed inset-0 -z-10"
        style={{ background: "var(--color-void)" }}
      />
    );
  }

  return (
    <div aria-hidden className="fixed inset-0 -z-10 overflow-hidden">
      <motion.div className="absolute inset-0" style={{ background: baseColor }} />

      {/* Hero red glow */}
      <motion.div
        className="absolute -bottom-1/3 -right-1/4 w-[80vw] h-[80vw] pointer-events-none"
        style={{
          opacity: redGlowOpacity,
          y: redGlowY,
          background:
            "radial-gradient(circle at center, rgba(255, 38, 65, 0.45) 0%, rgba(255, 38, 65, 0.18) 30%, transparent 60%)",
          filter: "blur(20px)",
        }}
      />

      {/* Cyan wireframe grid floor */}
      <motion.div
        className="absolute inset-x-0 bottom-0 h-[70vh] pointer-events-none"
        style={{
          opacity: gridOpacity,
          y: gridY,
          background:
            "linear-gradient(to top, rgba(0,240,255,0.08) 0%, transparent 70%)",
        }}
      >
        <div
          className="absolute inset-0"
          style={{
            backgroundImage:
              "linear-gradient(to right, rgba(0,240,255,0.18) 1px, transparent 1px), linear-gradient(to bottom, rgba(0,240,255,0.18) 1px, transparent 1px)",
            backgroundSize: "80px 80px",
            transform: "perspective(800px) rotateX(60deg) translateZ(0)",
            transformOrigin: "center bottom",
            maskImage:
              "linear-gradient(to top, black 0%, black 25%, transparent 90%)",
            WebkitMaskImage:
              "linear-gradient(to top, black 0%, black 25%, transparent 90%)",
          }}
        />
      </motion.div>

      {/* Manifesto magenta beam */}
      <motion.div
        className="absolute left-1/2 top-0 w-[4px] h-full pointer-events-none"
        style={{
          opacity: beamOpacity,
          y: beamY,
          background:
            "linear-gradient(to bottom, transparent 0%, var(--color-magenta) 40%, var(--color-magenta) 60%, transparent 100%)",
          filter: "blur(2px)",
          transform: "translateX(-50%)",
        }}
      />

      {/* Collections horizontal scan */}
      <motion.div
        className="absolute inset-x-0 top-0 h-[2px] pointer-events-none"
        style={{
          opacity: scanOpacity,
          top: scanY,
          background:
            "linear-gradient(90deg, transparent 0%, var(--color-cyan) 50%, transparent 100%)",
          boxShadow: "0 0 24px rgba(0,240,255,0.6)",
        }}
      />
    </div>
  );
}
