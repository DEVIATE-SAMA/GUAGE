"use client";

import { AnimatePresence, motion } from "framer-motion";
import { usePathname } from "next/navigation";
import type { ReactNode } from "react";

export function PageTransition({ children }: { children: ReactNode }) {
  const pathname = usePathname();

  return (
    <>
      <AnimatePresence mode="wait" initial={false}>
        <motion.div
          key={pathname}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.2 }}
        >
          {children}
        </motion.div>
      </AnimatePresence>

      {/* Cover panels — magenta up, cyan up */}
      <AnimatePresence mode="wait" initial={false}>
        <motion.div
          key={`cover-${pathname}`}
          aria-hidden
          className="fixed inset-0 z-[9996] pointer-events-none"
        >
          <motion.div
            initial={{ y: "100%" }}
            animate={{ y: "-100%" }}
            transition={{ duration: 0.3, ease: [0.65, 0, 0.35, 1], delay: 0 }}
            className="absolute inset-0"
            style={{ background: "var(--color-magenta)" }}
          />
          <motion.div
            initial={{ y: "100%" }}
            animate={{ y: "-100%" }}
            transition={{ duration: 0.3, ease: [0.65, 0, 0.35, 1], delay: 0.15 }}
            className="absolute inset-0"
            style={{ background: "var(--color-cyan)" }}
          />
        </motion.div>
      </AnimatePresence>
    </>
  );
}
