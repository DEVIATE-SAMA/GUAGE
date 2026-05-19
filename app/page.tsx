import { HUDTimestamp } from "@/components/hud/HUDTimestamp";
import { KanjiAccent } from "@/components/hud/KanjiAccent";
import Link from "next/link";

// Placeholder home — replaced in Milestone 2/3.
export default function Home() {
  return (
    <main className="min-h-screen px-12 py-16">
      <p className="font-mono text-[11px] tracking-[0.16em] uppercase text-magenta mb-4">
        // CW.SYS / BOOT.SEQUENCE 01 / DESIGN.TOKENS READY
      </p>
      <h1 className="font-display font-extrabold text-7xl leading-none tracking-[-0.04em]">
        CYBERWEAR<KanjiAccent className="ml-3 text-2xl align-top">「電脳街」</KanjiAccent>
      </h1>
      <p className="mt-4 font-mono text-sm tracking-[0.04em] uppercase text-ink-2">
        EST. 2086 / NEO-TOKYO / GRID.SECTOR.9
      </p>
      <p className="mt-12 max-w-prose text-ink-2 leading-[1.6]">
        Milestone 1 online — design tokens, fonts, chrome (cursor, scan-lines, vignette,
        background choreographer, page transitions) are wired. Inspect every token at{" "}
        <Link href="/styleguide" className="text-cyan underline-offset-4 hover:underline">
          /styleguide
        </Link>
        .
      </p>
      <div className="mt-16">
        <HUDTimestamp />
      </div>
    </main>
  );
}
