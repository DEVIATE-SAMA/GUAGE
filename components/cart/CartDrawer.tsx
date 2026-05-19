"use client";

import { useEffect } from "react";
import Image from "next/image";
import Link from "next/link";
import { motion, AnimatePresence } from "framer-motion";
import { X } from "lucide-react";
import { useCart } from "@/store/cart";
import { TerminalButton } from "@/components/ui/TerminalButton";
import { formatINR } from "@/lib/format";

type Props = { open: boolean; onClose: () => void };

const ASCII_CUBE = `      ╱│╲
     ╱ │ ╲
    ╱  │  ╲
   ╱___│___╲
   │   │   │
   │   ·   │
   │_______│`;

export function CartDrawer({ open, onClose }: Props) {
  const items = useCart((s) => s.items);
  const remove = useCart((s) => s.removeItem);
  const update = useCart((s) => s.updateQty);
  const subtotal = useCart((s) => s.subtotal());

  // Lock body scroll while drawer is open
  useEffect(() => {
    if (open) {
      const prev = document.body.style.overflow;
      document.body.style.overflow = "hidden";
      return () => {
        document.body.style.overflow = prev;
      };
    }
  }, [open]);

  return (
    <AnimatePresence>
      {open && (
        <>
          <motion.div
            key="cart-backdrop"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="fixed inset-0 z-[60] bg-void/70 backdrop-blur-sm"
          />
          <motion.aside
            key="cart-drawer"
            initial={{ x: "100%" }}
            animate={{ x: 0 }}
            exit={{ x: "100%" }}
            transition={{ type: "tween", ease: [0.65, 0, 0.35, 1], duration: 0.35 }}
            className="fixed top-0 right-0 bottom-0 z-[61] w-[420px] max-w-[100vw] bg-panel-2 border-l border-cyan flex flex-col"
            role="dialog"
            aria-label="Cart"
          >
            {/* Header */}
            <header className="h-14 px-5 flex items-center justify-between border-b border-grid">
              <span className="font-mono text-[12px] tracking-[0.16em] uppercase text-cyan">
                // CART.LOG [{items.reduce((a, b) => a + b.quantity, 0)}]
              </span>
              <button
                onClick={onClose}
                className="font-mono text-[11px] uppercase tracking-[0.16em] text-ink-2 hover:text-ink inline-flex items-center gap-1"
                aria-label="Close cart"
              >
                <X size={14} strokeWidth={1} /> CLOSE
              </button>
            </header>

            {/* Items */}
            <div className="flex-1 overflow-y-auto cw-no-scrollbar">
              {items.length === 0 ? (
                <div className="h-full flex flex-col items-center justify-center gap-6 px-8 text-center">
                  <pre className="font-mono text-[10px] leading-tight text-ink-3 select-none">
{ASCII_CUBE}
                  </pre>
                  <p className="font-mono text-[12px] tracking-[0.12em] uppercase text-ink-2">
                    // CART.LOG is empty.
                    <br />
                    Initiate a transmission.
                  </p>
                  <Link
                    href="/shop"
                    onClick={onClose}
                    className="font-mono text-[11px] uppercase tracking-[0.16em] text-cyan border border-cyan px-4 h-10 inline-flex items-center hover:bg-cyan hover:text-void"
                  >
                    ENTER ROTATION →
                  </Link>
                </div>
              ) : (
                <ul className="divide-y divide-grid">
                  {items.map((item) => (
                    <li key={item.id} className="p-4 flex gap-4">
                      <div className="relative w-20 h-20 shrink-0 bg-panel rounded-[2px] overflow-hidden">
                        <Image
                          src={item.image}
                          alt={item.name}
                          fill
                          sizes="80px"
                          className="object-cover"
                        />
                      </div>
                      <div className="flex-1 min-w-0 flex flex-col gap-1.5">
                        <span className="font-mono text-[10px] uppercase tracking-[0.14em] text-ink-3">
                          // {item.code} / SIZE {item.size}
                          {item.color ? ` / ${item.color}` : ""}
                        </span>
                        <Link
                          href={`/product/${item.slug}`}
                          onClick={onClose}
                          className="text-sm font-medium hover:text-cyan truncate"
                        >
                          {item.name}
                        </Link>
                        <div className="mt-1 flex items-center justify-between">
                          <div className="inline-flex items-center gap-2 font-mono text-xs">
                            <button
                              onClick={() => update(item.id, item.quantity - 1)}
                              className="w-6 h-6 border border-ink-3 hover:border-cyan hover:text-cyan inline-flex items-center justify-center"
                              aria-label="Decrease quantity"
                            >
                              −
                            </button>
                            <span className="min-w-[16px] text-center">{item.quantity}</span>
                            <button
                              onClick={() => update(item.id, item.quantity + 1)}
                              className="w-6 h-6 border border-ink-3 hover:border-cyan hover:text-cyan inline-flex items-center justify-center"
                              aria-label="Increase quantity"
                            >
                              +
                            </button>
                          </div>
                          <span className="font-mono text-sm">
                            {formatINR(item.price * item.quantity)}
                          </span>
                        </div>
                        <button
                          onClick={() => remove(item.id)}
                          className="self-start mt-1 font-mono text-[10px] uppercase tracking-[0.14em] text-magenta hover:text-red"
                        >
                          × DESTROY
                        </button>
                      </div>
                    </li>
                  ))}
                </ul>
              )}
            </div>

            {/* Footer */}
            {items.length > 0 && (
              <footer className="border-t border-grid p-5 space-y-4">
                <div className="flex items-center justify-between font-mono text-sm">
                  <span className="uppercase tracking-[0.14em] text-ink-2">SUBTOTAL</span>
                  <span>{formatINR(subtotal)}</span>
                </div>
                <Link href="/checkout" onClick={onClose} className="block">
                  <TerminalButton className="w-full" size="lg">
                    PROCEED TO CHECKOUT →
                  </TerminalButton>
                </Link>
                <p className="font-mono text-[10px] uppercase tracking-[0.14em] text-ink-3">
                  // Taxes + dispatch calculated on the next channel.
                </p>
              </footer>
            )}
          </motion.aside>
        </>
      )}
    </AnimatePresence>
  );
}
