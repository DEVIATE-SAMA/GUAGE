"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { useCart } from "@/store/cart";
import { CartDrawer } from "@/components/cart/CartDrawer";
import { cn } from "@/lib/cn";

const NAV = [
  { href: "/shop", label: "SHOP" },
  { href: "/lookbook", label: "LOOKBOOK" },
  { href: "/styleguide", label: "SYS" },
];

export function Header() {
  const pathname = usePathname();
  const items = useCart((s) => s.items);
  const [open, setOpen] = useState(false);
  const [hydrated, setHydrated] = useState(false);
  useEffect(() => setHydrated(true), []);
  const count = hydrated ? items.reduce((a, b) => a + b.quantity, 0) : 0;

  // Hide header on checkout confirmation maybe — for now show everywhere.
  return (
    <>
      <header className="fixed top-0 inset-x-0 z-50 h-14 border-b border-grid bg-void/70 backdrop-blur-md">
        <div className="h-full max-w-[1600px] mx-auto px-6 flex items-center justify-between gap-6">
          <Link href="/" className="flex items-center gap-2">
            <span className="font-mono text-[11px] text-ink-2 tracking-[0.2em] uppercase">
              CW//
            </span>
            <span className="font-display font-extrabold text-sm tracking-[-0.02em]">
              CYBERWEAR
            </span>
            <span className="font-jp text-xs text-magenta ml-1">「電脳街」</span>
          </Link>

          <nav className="flex items-center gap-1">
            {NAV.map((item) => {
              const active = pathname === item.href || pathname.startsWith(item.href + "/");
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  className={cn(
                    "px-3 h-9 inline-flex items-center font-mono text-[11px] tracking-[0.16em] uppercase border",
                    active
                      ? "border-cyan text-cyan"
                      : "border-transparent text-ink-2 hover:text-ink hover:border-ink-3"
                  )}
                >
                  {item.label}
                </Link>
              );
            })}
            <button
              type="button"
              onClick={() => setOpen(true)}
              className="ml-2 px-3 h-9 inline-flex items-center font-mono text-[11px] tracking-[0.16em] uppercase border border-cyan text-cyan hover:bg-cyan hover:text-void transition-colors"
              aria-label="Open cart"
            >
              CART.LOG <span className="ml-2 text-ink">[{count}]</span>
            </button>
          </nav>
        </div>
      </header>
      <CartDrawer open={open} onClose={() => setOpen(false)} />
      <div aria-hidden className="h-14" />
    </>
  );
}
