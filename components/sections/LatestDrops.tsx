"use client";

import { useRef } from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import Link from "next/link";
import Image from "next/image";
import { FEATURED } from "@/data/products";
import { formatINR } from "@/lib/format";
import { GlitchText } from "@/components/ui/GlitchText";

export function LatestDrops() {
  const ref = useRef<HTMLDivElement | null>(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start start", "end end"],
  });
  // Translate horizontally as scrollYProgress goes 0 → 1
  const x = useTransform(scrollYProgress, [0, 1], ["0%", "-72%"]);
  const progressW = useTransform(scrollYProgress, [0, 1], ["0%", "100%"]);

  return (
    <section
      ref={ref}
      data-bg-hue="drops"
      className="relative h-[400vh]"
    >
      <div className="sticky top-0 h-screen overflow-hidden flex flex-col">
        {/* Header */}
        <header className="px-8 pt-12 pb-6 flex items-end justify-between border-b border-grid">
          <div>
            <p className="font-mono text-[11px] tracking-[0.18em] uppercase text-magenta mb-3">
              // 002 / LATEST.DROPS
            </p>
            <GlitchText
              as="h2"
              className="font-display font-extrabold text-5xl md:text-7xl leading-none tracking-[-0.04em]"
            >
              ROTATION 07.
            </GlitchText>
          </div>
          <Link
            href="/shop"
            className="font-mono text-[12px] uppercase tracking-[0.16em] text-cyan border-b border-cyan pb-0.5 hover:text-ink hover:border-ink"
          >
            VIEW ALL UNITS →
          </Link>
        </header>

        {/* Horizontal scroll track */}
        <div className="flex-1 relative">
          <motion.div
            style={{ x }}
            className="absolute inset-y-0 left-0 flex items-center gap-10 pl-8 pr-[20vw]"
          >
            {FEATURED.map((p, idx) => (
              <Link
                key={p.id}
                href={`/product/${p.slug}`}
                className="group flex-shrink-0 w-[420px] md:w-[480px] border border-grid hover:border-cyan transition-colors"
                data-cursor="hover"
              >
                <div className="cw-shimmer-target relative aspect-[3/4] bg-panel-2 overflow-hidden">
                  <Image
                    src={p.images[0]}
                    alt={p.name}
                    fill
                    sizes="480px"
                    className="object-cover"
                  />
                  <span className="absolute top-4 left-4 font-mono text-[10px] uppercase tracking-[0.18em] text-magenta bg-void/60 px-2 py-1">
                    // 0{idx + 1} / FEATURED
                  </span>
                </div>
                <div className="p-5 flex items-end justify-between">
                  <div>
                    <div className="font-mono text-[10px] uppercase tracking-[0.16em] text-ink-3">
                      // {p.code}
                    </div>
                    <div className="text-base font-medium mt-1 group-hover:text-cyan">
                      {p.name}
                    </div>
                  </div>
                  <div className="font-mono text-sm">{formatINR(p.price)}</div>
                </div>
              </Link>
            ))}
          </motion.div>
        </div>

        {/* Progress strip */}
        <footer className="px-8 py-5 border-t border-grid flex items-center gap-4">
          <span className="font-mono text-[10px] uppercase tracking-[0.16em] text-ink-3">
            SCROLL // DRIFT
          </span>
          <div className="relative flex-1 h-[1px] bg-grid">
            <motion.div
              className="absolute inset-y-0 left-0 bg-cyan"
              style={{ width: progressW }}
            />
          </div>
          <span className="font-mono text-[10px] uppercase tracking-[0.16em] text-ink-3">
            UNIT 04 / 04
          </span>
        </footer>
      </div>
    </section>
  );
}
