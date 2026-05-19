"use client";

import Image from "next/image";
import Link from "next/link";
import { cn } from "@/lib/cn";
import { formatINR } from "@/lib/format";
import type { Product } from "@/data/products";

type Props = {
  product: Product;
  size?: "default" | "tall" | "wide";
  index?: number;
  className?: string;
};

export function ProductCard({ product, size = "default", className }: Props) {
  const aspect =
    size === "tall" ? "aspect-[3/4]" : size === "wide" ? "aspect-[4/5]" : "aspect-[3/4]";
  return (
    <Link
      href={`/product/${product.slug}`}
      className={cn(
        "group relative block border border-grid hover:border-cyan transition-colors",
        className
      )}
      data-cursor="hover"
    >
      <div className={cn("cw-shimmer-target relative overflow-hidden bg-panel-2", aspect)}>
        <Image
          src={product.images[0]}
          alt={product.name}
          fill
          sizes="(max-width: 768px) 100vw, (max-width: 1280px) 50vw, 33vw"
          className="object-cover transition-transform duration-700 group-hover:scale-[1.02]"
        />
        {product.originalPrice && (
          <span className="absolute top-3 left-3 font-mono text-[10px] uppercase tracking-[0.16em] text-yellow bg-void/80 px-2 py-1 border border-yellow/40">
            // SALE
          </span>
        )}
        <span className="absolute bottom-3 right-3 font-mono text-[10px] uppercase tracking-[0.16em] text-magenta">
          {product.collection.replace("-", " ")}
        </span>
      </div>
      <div className="p-4 flex flex-col gap-1">
        <div className="font-mono text-[10px] uppercase tracking-[0.16em] text-ink-3">
          // {product.code}
        </div>
        <div className="text-sm font-medium text-ink group-hover:text-cyan transition-colors">
          {product.name}
        </div>
        <div className="font-mono text-sm mt-1 flex items-baseline gap-2">
          <span>{formatINR(product.price)}</span>
          {product.originalPrice && (
            <span className="text-ink-3 line-through text-xs">
              {formatINR(product.originalPrice)}
            </span>
          )}
        </div>
      </div>
    </Link>
  );
}
