"use client";

import { useLenis } from "@/components/providers/LenisProvider";
import { cn } from "@/lib/cn";
import {
  type ElementType,
  type ReactNode,
  useEffect,
  useRef,
  useState,
} from "react";

type Props = {
  as?: ElementType;
  children: ReactNode;
  className?: string;
  threshold?: number;
};

/**
 * Adds a red/cyan chromatic aberration when scroll velocity > threshold.
 * Decays back to none ~200ms after velocity drops.
 */
export function GlitchText({
  as: Tag = "h2",
  children,
  className,
  threshold = 8,
}: Props) {
  const { velocity } = useLenis();
  const [active, setActive] = useState(false);
  const decayRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  useEffect(() => {
    if (Math.abs(velocity) > threshold) {
      setActive(true);
      if (decayRef.current) clearTimeout(decayRef.current);
      decayRef.current = setTimeout(() => setActive(false), 200);
    }
    return () => {
      if (decayRef.current) clearTimeout(decayRef.current);
    };
  }, [velocity, threshold]);

  return (
    <Tag className={cn(active && "cw-glitch-active", className)}>
      {children}
    </Tag>
  );
}
