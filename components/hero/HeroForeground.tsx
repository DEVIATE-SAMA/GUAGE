"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { KanjiAccent } from "@/components/hud/KanjiAccent";
import { HUDTimestamp } from "@/components/hud/HUDTimestamp";
import { RadarPulse } from "@/components/hud/RadarPulse";

const GLITCH_CHARS = "!@#$%^&*<>{}[]/\\|+=~ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789";

function glitchCycle(target: string, ms = 400, frames = 12): Promise<string[]> {
  return new Promise((resolve) => {
    const out: string[] = [];
    for (let i = 0; i < frames; i++) {
      const t = i / frames;
      const chars = target.split("").map((c) => {
        if (c === " ") return " ";
        if (Math.random() < t) return c;
        return GLITCH_CHARS[Math.floor(Math.random() * GLITCH_CHARS.length)];
      });
      out.push(chars.join(""));
    }
    out.push(target);
    setTimeout(() => resolve(out), 0);
    void ms;
  });
}

export function HeroForeground() {
  const [cmdLabel, setCmdLabel] = useState("./enter --grid");
  const [hovered, setHovered] = useState(false);

  useEffect(() => {
    if (!hovered) return;
    let cancelled = false;
    let i = 0;
    glitchCycle("./enter --grid", 400, 12).then((frames) => {
      const tick = () => {
        if (cancelled || i >= frames.length) return;
        setCmdLabel(frames[i]);
        i++;
        setTimeout(tick, 33);
      };
      tick();
    });
    return () => {
      cancelled = true;
    };
  }, [hovered]);

  return (
    <div className="relative z-10 h-full w-full flex flex-col">
      {/* Top-left HUD */}
      <div className="px-8 pt-6 flex items-start justify-between">
        <div className="space-y-1.5">
          <p className="font-mono text-[10px] tracking-[0.2em] uppercase text-cyan/70">
            // CW.SYS / GRID.SECTOR.9
          </p>
          <p className="font-mono text-[10px] tracking-[0.2em] uppercase text-ink-3">
            // BOOT.OK / NETWORK: NEO-TOKYO MESH
          </p>
        </div>
        <div className="space-y-1.5 text-right">
          <p className="font-mono text-[10px] tracking-[0.2em] uppercase text-magenta">
            // ROTATION 07
          </p>
          <p className="font-mono text-[10px] tracking-[0.2em] uppercase text-ink-3">
            // OPERATIVE LOG: ANONYMOUS
          </p>
        </div>
      </div>

      {/* Centerpiece */}
      <div className="flex-1 flex flex-col items-center justify-center px-8 text-center">
        <KanjiAccent className="text-2xl md:text-3xl mb-2">
          「電脳街」
        </KanjiAccent>
        <h1
          className="font-display font-extrabold leading-[0.9] tracking-[-0.04em]"
          style={{ fontSize: "clamp(56px, 14vw, 144px)" }}
        >
          CYBERWEAR
        </h1>
        <p className="mt-6 font-mono text-xs md:text-sm tracking-[0.18em] uppercase text-ink-2">
          EST. 2086 / NEO-TOKYO / GRID.SECTOR.9
        </p>

        <Link
          href="/shop"
          onMouseEnter={() => setHovered(true)}
          onMouseLeave={() => {
            setHovered(false);
            setCmdLabel("./enter --grid");
          }}
          className="group mt-10 inline-flex items-center font-mono text-base md:text-lg tracking-[0.08em] text-cyan border border-cyan/40 px-6 h-12 hover:border-cyan hover:bg-cyan/5"
          data-cursor="hover"
        >
          <span className="text-ink-2 group-hover:text-cyan mr-2">&gt;</span>
          <span>{cmdLabel}</span>
          <span className="ml-1 cw-cursor-blink text-cyan">_</span>
        </Link>
      </div>

      {/* Bottom HUD */}
      <div className="px-8 pb-8 flex items-end justify-between">
        <HUDTimestamp />
        <div className="flex items-center gap-3 text-ink-2">
          <span className="font-mono text-[10px] tracking-[0.2em] uppercase">
            RADAR // GRID 04
          </span>
          <RadarPulse size={44} />
        </div>
      </div>
    </div>
  );
}
