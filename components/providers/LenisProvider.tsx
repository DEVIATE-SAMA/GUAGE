"use client";

import Lenis from "@studio-freight/lenis";
import {
  createContext,
  useContext,
  useEffect,
  useRef,
  useState,
  type ReactNode,
} from "react";

type LenisContextValue = {
  lenis: Lenis | null;
  velocity: number;
};

const LenisContext = createContext<LenisContextValue>({ lenis: null, velocity: 0 });

export function useLenis() {
  return useContext(LenisContext);
}

export function LenisProvider({ children }: { children: ReactNode }) {
  const lenisRef = useRef<Lenis | null>(null);
  const [lenis, setLenis] = useState<Lenis | null>(null);
  const velocityRef = useRef(0);
  const [velocity, setVelocity] = useState(0);

  useEffect(() => {
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduce) return;

    const instance = new Lenis({
      duration: 1.2,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      smoothWheel: true,
      // smoothTouch removed in newer Lenis; touch defaults off
    });
    lenisRef.current = instance;
    setLenis(instance);

    let rafId = 0;
    let lastTick = 0;
    const loop = (time: number) => {
      instance.raf(time);
      // Throttle velocity updates to ~30fps for state setter
      if (time - lastTick > 33) {
        const v = (instance as unknown as { velocity: number }).velocity ?? 0;
        velocityRef.current = v;
        setVelocity(v);
        lastTick = time;
      }
      rafId = requestAnimationFrame(loop);
    };
    rafId = requestAnimationFrame(loop);

    return () => {
      cancelAnimationFrame(rafId);
      instance.destroy();
      lenisRef.current = null;
      setLenis(null);
    };
  }, []);

  return (
    <LenisContext.Provider value={{ lenis, velocity }}>
      {children}
    </LenisContext.Provider>
  );
}
