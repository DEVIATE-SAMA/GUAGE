"use client";

import { motion, useScroll, useTransform } from "framer-motion";
import { useRef } from "react";
import Image from "next/image";

type Props = {
  src: string;
  alt: string;
  caption?: string;
  className?: string;
  intensity?: number; // 0..1
};

export function ParallaxImage({
  src,
  alt,
  caption,
  className = "",
  intensity = 0.2,
}: Props) {
  const ref = useRef<HTMLDivElement | null>(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start end", "end start"],
  });
  const shift = intensity * 100;
  const y = useTransform(scrollYProgress, [0, 1], [`-${shift}%`, `${shift}%`]);

  return (
    <figure
      ref={ref}
      className={`relative overflow-hidden bg-panel-2 ${className}`}
    >
      <motion.div className="absolute inset-0" style={{ y }}>
        <Image
          src={src}
          alt={alt}
          fill
          sizes="100vw"
          className="object-cover scale-110"
        />
      </motion.div>
      {caption && (
        <figcaption className="absolute bottom-4 left-4 font-mono text-[10px] tracking-[0.16em] uppercase text-cyan bg-void/60 px-2 py-1 border border-cyan/40">
          {caption}
        </figcaption>
      )}
    </figure>
  );
}
