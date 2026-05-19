"use client";

import { useState } from "react";
import { useCart } from "@/store/cart";
import type { Product } from "@/data/products";
import { cn } from "@/lib/cn";
import { TerminalButton } from "@/components/ui/TerminalButton";

export function ProductActions({ product }: { product: Product }) {
  const inStock = new Set(product.inStockSizes);
  const [size, setSize] = useState<string>(
    product.inStockSizes.includes("M") ? "M" : product.inStockSizes[0] ?? ""
  );
  const [color, setColor] = useState<string | undefined>(product.colors?.[0]?.name);
  const [adding, setAdding] = useState(false);
  const [added, setAdded] = useState(false);
  const add = useCart((s) => s.addItem);

  const handleAdd = () => {
    if (!size || adding) return;
    setAdding(true);
    add({
      productId: product.id,
      code: product.code,
      slug: product.slug,
      name: product.name,
      size,
      color,
      price: product.price,
      quantity: 1,
      image: product.images[0],
    });
    setAdded(true);
    setTimeout(() => {
      setAdded(false);
      setAdding(false);
    }, 1000);
  };

  return (
    <div className="space-y-8">
      {/* Sizes */}
      <div>
        <div className="font-mono text-[10px] uppercase tracking-[0.16em] text-ink-3 mb-3 flex justify-between">
          <span>// SIZE</span>
          <span className="text-ink-2">SELECTED: {size || "—"}</span>
        </div>
        <div className="grid grid-cols-6 gap-2">
          {product.sizes.map((s) => {
            const enabled = inStock.has(s);
            const selected = s === size;
            return (
              <button
                key={s}
                disabled={!enabled}
                onClick={() => enabled && setSize(s)}
                className={cn(
                  "h-11 border font-mono text-sm tracking-[0.08em] uppercase transition-colors",
                  selected
                    ? "border-cyan bg-cyan text-void"
                    : enabled
                    ? "border-ink-3 text-ink hover:border-cyan hover:text-cyan"
                    : "border-ink-3/30 text-ink-3 line-through cursor-not-allowed"
                )}
                aria-pressed={selected}
              >
                {s}
              </button>
            );
          })}
        </div>
      </div>

      {/* Colors */}
      {product.colors && product.colors.length > 0 && (
        <div>
          <div className="font-mono text-[10px] uppercase tracking-[0.16em] text-ink-3 mb-3 flex justify-between">
            <span>// COLOR</span>
            <span className="text-ink-2">SELECTED: {color}</span>
          </div>
          <div className="flex items-center gap-3">
            {product.colors.map((c) => {
              const selected = c.name === color;
              return (
                <button
                  key={c.name}
                  type="button"
                  onClick={() => setColor(c.name)}
                  aria-label={c.name}
                  className={cn(
                    "w-6 h-6 transition-shadow",
                    selected ? "ring-1 ring-cyan ring-offset-2 ring-offset-void" : ""
                  )}
                  style={{ background: c.hex, border: "1px solid var(--color-grid)" }}
                />
              );
            })}
          </div>
        </div>
      )}

      {/* Add to cart */}
      <TerminalButton
        size="lg"
        className={cn(
          "w-full",
          added && "border-magenta text-magenta"
        )}
        onClick={handleAdd}
        disabled={!size || adding}
      >
        {added ? "// UNIT ADDED" : "ADD TO CART"}
      </TerminalButton>
    </div>
  );
}
