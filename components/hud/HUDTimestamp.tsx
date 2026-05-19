"use client";

import { useEffect, useState } from "react";

function fmt(d: Date) {
  const h = String(d.getHours()).padStart(2, "0");
  const m = String(d.getMinutes()).padStart(2, "0");
  const s = String(d.getSeconds()).padStart(2, "0");
  return `${h}:${m}:${s}`;
}

export function HUDTimestamp({ className = "" }: { className?: string }) {
  const [time, setTime] = useState<string>("--:--:--");
  useEffect(() => {
    setTime(fmt(new Date()));
    const id = setInterval(() => setTime(fmt(new Date())), 1000);
    return () => clearInterval(id);
  }, []);
  return (
    <div
      className={`font-mono text-[11px] tracking-[0.16em] uppercase text-cyan ${className}`}
    >
      <span className="cw-pulse-dot inline-block w-[6px] h-[6px] bg-cyan mr-2 align-middle" />
      {time} // SYSTEM.ONLINE
    </div>
  );
}
