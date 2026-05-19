"use client";

import { useRouter, useSearchParams, usePathname } from "next/navigation";
import { useCallback, useMemo } from "react";
import { COLLECTIONS, PRODUCTS, type Collection } from "@/data/products";
import { TerminalToggle } from "@/components/ui/TerminalToggle";

const SIZES = ["XS", "S", "M", "L", "XL", "XXL"] as const;
const COLLECTION_KEYS = Object.keys(COLLECTIONS) as Collection[];

export function FilterPanel({
  totalShown,
  totalAll,
}: {
  totalShown: number;
  totalAll: number;
}) {
  const router = useRouter();
  const path = usePathname();
  const params = useSearchParams();

  const activeCollections = useMemo(
    () => new Set((params.get("collection")?.split(",") ?? []).filter(Boolean)),
    [params]
  );
  const activeSizes = useMemo(
    () => new Set((params.get("size")?.split(",") ?? []).filter(Boolean)),
    [params]
  );
  const maxPrice = Number(params.get("max_price") ?? 20000);
  const showSale = params.get("sale") === "1";

  const writeParams = useCallback(
    (next: URLSearchParams) => {
      const qs = next.toString();
      router.replace(qs ? `${path}?${qs}` : path, { scroll: false });
    },
    [router, path]
  );

  const toggleMulti = (key: "collection" | "size", value: string) => {
    const next = new URLSearchParams(params.toString());
    const cur = new Set((next.get(key)?.split(",") ?? []).filter(Boolean));
    if (cur.has(value)) cur.delete(value);
    else cur.add(value);
    if (cur.size === 0) next.delete(key);
    else next.set(key, Array.from(cur).join(","));
    writeParams(next);
  };

  const setMaxPrice = (v: number) => {
    const next = new URLSearchParams(params.toString());
    if (v >= 20000) next.delete("max_price");
    else next.set("max_price", String(v));
    writeParams(next);
  };

  const toggleSale = () => {
    const next = new URLSearchParams(params.toString());
    if (showSale) next.delete("sale");
    else next.set("sale", "1");
    writeParams(next);
  };

  const clearAll = () => {
    router.replace(path, { scroll: false });
  };

  return (
    <aside className="space-y-8 sticky top-20 self-start">
      <div className="border-b border-grid pb-3 flex items-center justify-between">
        <span className="font-mono text-[11px] tracking-[0.16em] uppercase text-magenta">
          // FILTER.RIG
        </span>
        <button
          type="button"
          onClick={clearAll}
          className="font-mono text-[10px] uppercase tracking-[0.16em] text-ink-3 hover:text-cyan"
        >
          CLEAR
        </button>
      </div>

      <div className="font-mono text-[10px] uppercase tracking-[0.16em] text-ink-2">
        {totalShown} / {totalAll} UNITS DISPLAYED
      </div>

      {/* Collections */}
      <div>
        <div className="font-mono text-[10px] uppercase tracking-[0.16em] text-ink-3 mb-2">
          // COLLECTION
        </div>
        <div>
          {COLLECTION_KEYS.map((k) => {
            const count = PRODUCTS.filter((p) => p.collection === k).length;
            return (
              <TerminalToggle
                key={k}
                checked={activeCollections.has(k)}
                onChange={() => toggleMulti("collection", k)}
                label={COLLECTIONS[k].name}
                count={count}
              />
            );
          })}
        </div>
      </div>

      {/* Sizes */}
      <div>
        <div className="font-mono text-[10px] uppercase tracking-[0.16em] text-ink-3 mb-2">
          // SIZE
        </div>
        <div className="grid grid-cols-3 gap-1.5">
          {SIZES.map((s) => {
            const active = activeSizes.has(s);
            return (
              <button
                key={s}
                onClick={() => toggleMulti("size", s)}
                className={`h-9 border font-mono text-[11px] tracking-[0.12em] ${
                  active
                    ? "border-cyan text-void bg-cyan"
                    : "border-ink-3 text-ink-2 hover:border-ink-2 hover:text-ink"
                }`}
              >
                {s}
              </button>
            );
          })}
        </div>
      </div>

      {/* Price */}
      <div>
        <div className="font-mono text-[10px] uppercase tracking-[0.16em] text-ink-3 mb-2 flex justify-between">
          <span>// MAX PRICE</span>
          <span className="text-cyan">₹{maxPrice.toLocaleString("en-IN")}</span>
        </div>
        <input
          type="range"
          min={1000}
          max={20000}
          step={500}
          value={maxPrice}
          onChange={(e) => setMaxPrice(Number(e.target.value))}
          className="cw-range w-full"
        />
        <style>{`
          .cw-range {
            -webkit-appearance: none;
            appearance: none;
            height: 4px;
            background: linear-gradient(to right, #FF2D87 0%, #FF2D87 ${
              ((maxPrice - 1000) / 19000) * 100
            }%, #1C1C2A ${((maxPrice - 1000) / 19000) * 100}%, #1C1C2A 100%);
            outline: none;
          }
          .cw-range::-webkit-slider-thumb {
            -webkit-appearance: none;
            width: 14px;
            height: 14px;
            background: #00F0FF;
            border: 0;
            cursor: pointer;
          }
          .cw-range::-moz-range-thumb {
            width: 14px;
            height: 14px;
            background: #00F0FF;
            border: 0;
            cursor: pointer;
          }
        `}</style>
      </div>

      {/* Sale */}
      <div>
        <div className="font-mono text-[10px] uppercase tracking-[0.16em] text-ink-3 mb-2">
          // STATUS
        </div>
        <TerminalToggle
          checked={showSale}
          onChange={toggleSale}
          label="ON DISCOUNT ONLY"
        />
      </div>
    </aside>
  );
}
