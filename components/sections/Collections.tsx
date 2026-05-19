"use client";

import Link from "next/link";
import Image from "next/image";
import { COLLECTIONS, PRODUCTS, type Collection } from "@/data/products";
import { GlitchText } from "@/components/ui/GlitchText";

const ORDER: Collection[] = ["akira-drop", "ghost-protocol", "tetsuo", "motoko"];

export function CollectionsGrid() {
  return (
    <section data-bg-hue="collections" className="relative py-24 md:py-32">
      <div className="px-8 max-w-[1600px] mx-auto">
        <header className="flex items-end justify-between mb-12">
          <div>
            <p className="font-mono text-[11px] tracking-[0.18em] uppercase text-magenta mb-3">
              // 004 / COLLECTIONS
            </p>
            <GlitchText
              as="h2"
              className="font-display font-extrabold text-5xl md:text-7xl leading-none tracking-[-0.04em]"
            >
              FOUR SECTIONS.
            </GlitchText>
          </div>
          <p className="font-mono text-[11px] tracking-[0.16em] uppercase text-ink-2 hidden md:block">
            // ENTER A SECTION TO DEPLOY ITS UNITS
          </p>
        </header>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-px bg-grid">
          {ORDER.map((c) => {
            const meta = COLLECTIONS[c];
            const hero = PRODUCTS.find((p) => p.collection === c);
            if (!hero) return null;
            return (
              <Link
                key={c}
                href={`/shop?collection=${c}`}
                className="group relative h-[60vh] min-h-[420px] bg-void overflow-hidden flex flex-col justify-between p-8"
                data-cursor="hover"
              >
                {/* Image fade-in on hover */}
                <Image
                  src={hero.images[0]}
                  alt={meta.name}
                  fill
                  sizes="(max-width: 768px) 100vw, 50vw"
                  className="object-cover opacity-0 group-hover:opacity-80 transition-opacity duration-300"
                />
                {/* Magenta wash */}
                <div className="absolute inset-0 bg-magenta opacity-0 group-hover:opacity-20 transition-opacity duration-300 pointer-events-none" />
                {/* Black overlay to keep text legible on image */}
                <div className="absolute inset-0 bg-void/40 opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none" />

                <div className="relative z-10 flex items-start justify-between">
                  <span className="font-mono text-[11px] tracking-[0.16em] uppercase text-ink-2">
                    // {String(ORDER.indexOf(c) + 1).padStart(3, "0")} / SECTION
                  </span>
                  <span className="font-jp text-2xl text-magenta">
                    {meta.jp}
                  </span>
                </div>

                <div className="relative z-10 transition-transform duration-300 group-hover:-translate-y-3">
                  <h3 className="font-display font-extrabold text-4xl md:text-6xl leading-none tracking-[-0.04em]">
                    {meta.name}
                  </h3>
                  <p className="font-mono text-xs uppercase tracking-[0.12em] text-ink-2 mt-3 max-w-md">
                    {meta.tagline}
                  </p>
                </div>

                <div className="relative z-10 flex items-end justify-between">
                  <span className="font-mono text-[10px] tracking-[0.16em] uppercase text-ink-3">
                    UNITS: {PRODUCTS.filter((p) => p.collection === c).length}
                  </span>
                  <span className="font-mono text-[12px] tracking-[0.16em] uppercase text-cyan opacity-0 group-hover:opacity-100 transition-opacity">
                    → ENTER
                  </span>
                </div>
              </Link>
            );
          })}
        </div>
      </div>
    </section>
  );
}
