"use client";

import { useSearchParams } from "next/navigation";
import { useEffect, useMemo, useState } from "react";
import { motion } from "framer-motion";
import { PRODUCTS } from "@/data/products";
import { ProductCard } from "@/components/product/ProductCard";
import { FilterPanel } from "./FilterPanel";

const BATCH_SIZE = 9;

export function ShopGrid() {
  const params = useSearchParams();

  const filtered = useMemo(() => {
    const collections = (params.get("collection")?.split(",") ?? []).filter(Boolean);
    const sizes = (params.get("size")?.split(",") ?? []).filter(Boolean);
    const maxPrice = Number(params.get("max_price") ?? 20000);
    const showSale = params.get("sale") === "1";
    return PRODUCTS.filter((p) => {
      if (collections.length && !collections.includes(p.collection)) return false;
      if (sizes.length && !p.inStockSizes.some((s) => sizes.includes(s))) return false;
      if (p.price > maxPrice) return false;
      if (showSale && !p.originalPrice) return false;
      return true;
    });
  }, [params]);

  const [batch, setBatch] = useState(BATCH_SIZE);
  useEffect(() => setBatch(BATCH_SIZE), [params]);

  const visible = filtered.slice(0, batch);
  const hasMore = batch < filtered.length;

  return (
    <div className="grid grid-cols-1 md:grid-cols-[16%_1fr] gap-10 px-8 py-12 max-w-[1600px] mx-auto">
      <FilterPanel totalShown={visible.length} totalAll={PRODUCTS.length} />

      <div className="space-y-8">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-px bg-grid">
          {visible.map((p, i) => (
            <motion.div
              key={p.id}
              className="bg-void"
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.3, delay: (i % BATCH_SIZE) * 0.04 }}
            >
              <ProductCard product={p} />
            </motion.div>
          ))}
          {visible.length === 0 && (
            <div className="col-span-full py-32 text-center font-mono text-sm uppercase tracking-[0.16em] text-ink-2">
              // NO UNITS MATCH CURRENT FILTER RIG.
            </div>
          )}
        </div>

        {hasMore && (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-px bg-grid">
            {Array.from({ length: 3 }).map((_, i) => (
              <SkeletonCard key={i} />
            ))}
            <div className="col-span-full text-center pt-6">
              <button
                onClick={() => setBatch((b) => b + BATCH_SIZE)}
                className="font-mono text-[12px] uppercase tracking-[0.16em] text-cyan border border-cyan/40 px-6 h-11 hover:bg-cyan/5"
              >
                // LOADING ADDITIONAL UNITS… [+]
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}

function SkeletonCard() {
  return (
    <div className="bg-void">
      <div className="aspect-[3/4] bg-panel-2 relative overflow-hidden">
        <div
          className="absolute inset-0"
          style={{
            background:
              "linear-gradient(110deg, transparent 30%, rgba(0,240,255,0.08) 50%, transparent 70%)",
            backgroundSize: "200% 100%",
            animation: "cw-skel 1.6s linear infinite",
          }}
        />
      </div>
      <div className="p-4 space-y-2">
        <div className="h-2 w-20 bg-panel-3" />
        <div className="h-3 w-3/4 bg-panel-3" />
        <div className="h-3 w-1/3 bg-panel-3" />
      </div>
      <style>{`
        @keyframes cw-skel {
          0% { background-position: 200% 0; }
          100% { background-position: -200% 0; }
        }
      `}</style>
    </div>
  );
}
