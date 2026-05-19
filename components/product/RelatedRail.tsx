"use client";

import { useRef } from "react";
import type { Product } from "@/data/products";
import { ProductCard } from "./ProductCard";

export function RelatedRail({ items }: { items: Product[] }) {
  const ref = useRef<HTMLDivElement | null>(null);

  const scroll = (dir: 1 | -1) => {
    if (!ref.current) return;
    ref.current.scrollBy({ left: dir * 360, behavior: "smooth" });
  };

  return (
    <section className="px-8 py-16 max-w-[1600px] mx-auto">
      <header className="flex items-end justify-between mb-6 pb-3 border-b border-grid">
        <h3 className="font-display font-extrabold text-2xl md:text-3xl tracking-[-0.02em]">
          // ALSO IN ROTATION
        </h3>
        <div className="flex items-center gap-2">
          <button
            onClick={() => scroll(-1)}
            aria-label="Scroll left"
            className="font-mono text-base text-ink-2 hover:text-cyan border border-ink-3 hover:border-cyan w-9 h-9 inline-flex items-center justify-center"
          >
            ←
          </button>
          <button
            onClick={() => scroll(1)}
            aria-label="Scroll right"
            className="font-mono text-base text-ink-2 hover:text-cyan border border-ink-3 hover:border-cyan w-9 h-9 inline-flex items-center justify-center"
          >
            →
          </button>
        </div>
      </header>
      <div
        ref={ref}
        className="overflow-x-auto cw-no-scrollbar flex gap-4 snap-x snap-mandatory pb-2"
      >
        {items.map((p) => (
          <div key={p.id} className="snap-start shrink-0 w-72">
            <ProductCard product={p} />
          </div>
        ))}
      </div>
    </section>
  );
}
