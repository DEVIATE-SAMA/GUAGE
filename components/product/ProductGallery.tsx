"use client";

import Image from "next/image";
import { useState, useRef } from "react";
import { cn } from "@/lib/cn";

type Props = { images: string[]; alt: string };

export function ProductGallery({ images, alt }: Props) {
  const [active, setActive] = useState(0);
  const [zoom, setZoom] = useState<{ x: number; y: number } | null>(null);
  const wrapRef = useRef<HTMLDivElement | null>(null);

  const onMove = (e: React.MouseEvent) => {
    if (!wrapRef.current) return;
    const r = wrapRef.current.getBoundingClientRect();
    setZoom({
      x: ((e.clientX - r.left) / r.width) * 100,
      y: ((e.clientY - r.top) / r.height) * 100,
    });
  };

  return (
    <div className="grid grid-cols-[80px_1fr] gap-4">
      {/* Thumbnail rail */}
      <div className="flex flex-col gap-2">
        {images.map((src, i) => (
          <button
            key={i}
            type="button"
            onClick={() => setActive(i)}
            className={cn(
              "relative w-20 aspect-[3/4] border bg-panel-2 overflow-hidden",
              i === active ? "border-cyan" : "border-grid hover:border-ink-2"
            )}
            data-cursor="hover"
            aria-label={`Image ${i + 1}`}
          >
            <Image
              src={src}
              alt=""
              fill
              sizes="80px"
              className="object-cover"
            />
          </button>
        ))}
      </div>

      {/* Main image with zoom lens */}
      <div
        ref={wrapRef}
        onMouseMove={onMove}
        onMouseEnter={onMove}
        onMouseLeave={() => setZoom(null)}
        className="relative aspect-[3/4] bg-panel-2 border border-grid overflow-hidden"
        data-cursor="hover"
      >
        <Image
          src={images[active]}
          alt={alt}
          fill
          sizes="(max-width: 768px) 100vw, 60vw"
          priority
          className="object-cover"
          style={
            zoom
              ? {
                  transform: "scale(2)",
                  transformOrigin: `${zoom.x}% ${zoom.y}%`,
                }
              : undefined
          }
        />
        {zoom && (
          <>
            {/* Magenta crosshair */}
            <div
              aria-hidden
              className="absolute pointer-events-none"
              style={{
                left: `${zoom.x}%`,
                top: `${zoom.y}%`,
                transform: "translate(-50%, -50%)",
              }}
            >
              <div className="w-[1px] h-12 bg-magenta absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2" />
              <div className="h-[1px] w-12 bg-magenta absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2" />
              <div className="w-2 h-2 border border-magenta absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2" />
            </div>
          </>
        )}

        <span className="absolute top-3 left-3 font-mono text-[10px] tracking-[0.16em] uppercase text-cyan bg-void/70 border border-cyan/40 px-2 py-1">
          {String(active + 1).padStart(2, "0")} / {String(images.length).padStart(2, "0")}
        </span>
      </div>
    </div>
  );
}
