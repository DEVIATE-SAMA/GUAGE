import { TerminalButton } from "@/components/ui/TerminalButton";
import { TerminalInput } from "@/components/ui/TerminalInput";
import { KanjiAccent } from "@/components/hud/KanjiAccent";
import { HUDTimestamp } from "@/components/hud/HUDTimestamp";
import { RadarPulse } from "@/components/hud/RadarPulse";

const SWATCHES = [
  { name: "void", hex: "#050507" },
  { name: "panel", hex: "#0D0D14" },
  { name: "panel-2", hex: "#14141F" },
  { name: "panel-3", hex: "#1C1C2A" },
  { name: "cyan", hex: "#00F0FF" },
  { name: "magenta", hex: "#FF2D87" },
  { name: "red", hex: "#FF2641" },
  { name: "yellow", hex: "#FFD400" },
  { name: "green", hex: "#00FF88" },
  { name: "ink", hex: "#E8EAF0" },
  { name: "ink-2", hex: "#9498A8" },
  { name: "ink-3", hex: "#4A4D5C" },
];

const SPACING = [4, 8, 12, 16, 24, 32, 48, 64, 96, 144];

export default function StyleGuide() {
  return (
    <main className="min-h-screen px-12 py-16 max-w-[1280px] mx-auto">
      <header className="mb-16 flex items-end justify-between">
        <div>
          <p className="font-mono text-[11px] tracking-[0.18em] uppercase text-ink-2 mb-3">
            // CW.SYS / VISUAL.PROTOCOL / v1.0
          </p>
          <h1 className="font-display font-extrabold text-6xl leading-none tracking-[-0.04em]">
            STYLE<KanjiAccent className="mx-3 text-3xl align-middle">「制御」</KanjiAccent>GUIDE
          </h1>
        </div>
        <HUDTimestamp />
      </header>

      {/* COLOR */}
      <Section index="001" title="COLOR.PROTOCOL" sub="Six neon channels on four void surfaces.">
        <div className="grid grid-cols-6 gap-4">
          {SWATCHES.map((s) => (
            <div key={s.name} className="border border-grid">
              <div className="aspect-square" style={{ background: s.hex }} />
              <div className="p-2 font-mono text-[10px] uppercase tracking-[0.12em]">
                <div className="text-ink">{s.name}</div>
                <div className="text-ink-3">{s.hex}</div>
              </div>
            </div>
          ))}
        </div>
      </Section>

      {/* TYPE */}
      <Section index="002" title="TYPOGRAPHY" sub="Geist / Geist Mono / Noto Sans JP.">
        <div className="space-y-6">
          <p className="font-display font-extrabold text-[96px] leading-none tracking-[-0.04em]">
            WE DRESS THE FUTURE.
          </p>
          <p className="font-display font-extrabold text-5xl leading-none tracking-[-0.04em]">
            SECTOR 9 ROTATION.
          </p>
          <p className="font-display text-base text-ink-2 max-w-2xl leading-[1.6]">
            Streetwear was always armor. In Sector 9 it just stopped pretending.
            Issued to operatives during the 2086 incident, every unit in this rotation
            carries a hidden function — comm rigs in the collar, faraday lining behind the lapel,
            a tag stitched in mono ink the night-cycle couldn’t read.
          </p>
          <p className="font-mono text-sm tracking-[0.04em] uppercase text-ink-2">
            EST. 2086 / NEO-TOKYO / GRID.SECTOR.9 / ISSUE.07
          </p>
          <p className="font-jp text-2xl text-magenta">「電脳街」「攻殻」「鉄雄」「素子」</p>
        </div>
      </Section>

      {/* SPACING */}
      <Section index="003" title="SPACING.SCALE" sub="4px base. 10 steps. Nothing else.">
        <div className="flex items-end gap-3">
          {SPACING.map((s) => (
            <div key={s} className="flex flex-col items-center gap-2">
              <div className="bg-cyan/40" style={{ width: s, height: s }} />
              <span className="font-mono text-[10px] text-ink-3">{s}</span>
            </div>
          ))}
        </div>
      </Section>

      {/* BUTTONS */}
      <Section index="004" title="ACTIONS" sub="Sharp. Mono. Always uppercase.">
        <div className="flex flex-wrap gap-4">
          <TerminalButton variant="primary">ADD TO CART</TerminalButton>
          <TerminalButton variant="ghost">VIEW SPEC</TerminalButton>
          <TerminalButton variant="destructive">× DESTROY</TerminalButton>
          <TerminalButton variant="success">[OK] CONFIRM</TerminalButton>
          <TerminalButton variant="primary" disabled>
            OUT OF ROTATION
          </TerminalButton>
        </div>
        <div className="flex flex-wrap gap-4 mt-4">
          <TerminalButton size="sm">SM</TerminalButton>
          <TerminalButton size="md">MD</TerminalButton>
          <TerminalButton size="lg">LG / PROCEED →</TerminalButton>
        </div>
      </Section>

      {/* INPUTS */}
      <Section index="005" title="INPUT.CHANNEL" sub="Underline grows from center on focus.">
        <div className="grid grid-cols-2 gap-6 max-w-2xl">
          <TerminalInput label="OPERATIVE.NAME" placeholder="J. KANEDA" />
          <TerminalInput label="TRANSMISSION.ID" placeholder="tetsuo@neo.tokyo" />
          <TerminalInput label="DISPATCH.SECTOR" placeholder="SECTOR 9 / GRID 04" />
          <TerminalInput
            label="ENCRYPTION"
            placeholder="•••••"
            type="password"
            error="Channel rejected"
          />
        </div>
      </Section>

      {/* HUD */}
      <Section index="006" title="HUD.MODULES" sub="Status. Time. Pulse.">
        <div className="flex items-center gap-12">
          <HUDTimestamp />
          <RadarPulse />
          <div className="flex items-center gap-2 font-mono text-[11px] uppercase tracking-[0.16em]">
            <span className="cw-pulse-dot inline-block w-2 h-2 bg-green" />
            SYSTEM.STATUS: ONLINE
          </div>
          <div className="flex items-center gap-2 font-mono text-[11px] uppercase tracking-[0.16em] text-yellow">
            <span className="cw-pulse-dot inline-block w-2 h-2 bg-yellow" />
            WARN.DROP.IMMINENT
          </div>
        </div>
      </Section>

      {/* CARD MOCK */}
      <Section
        index="007"
        title="CARD.UNIT"
        sub="Product card preview — hover for holographic shimmer."
      >
        <div className="grid grid-cols-3 gap-6">
          <article className="cw-shimmer-target group border border-grid hover:border-cyan transition-colors">
            <div
              className="aspect-[3/4] bg-panel-2 cw-grid-floor relative"
              data-cursor="hover"
            >
              <span className="absolute top-3 left-3 font-mono text-[10px] text-magenta uppercase tracking-[0.14em]">
                ISSUE.07
              </span>
            </div>
            <div className="p-4">
              <div className="font-mono text-[10px] text-ink-3 uppercase tracking-[0.14em]">
                // CW-0042
              </div>
              <div className="mt-1 text-sm font-medium">Sector 9 Bomber</div>
              <div className="mt-2 font-mono text-sm">₹14,800</div>
            </div>
          </article>
        </div>
      </Section>

      <footer className="mt-24 pt-6 border-t border-grid font-mono text-[11px] uppercase tracking-[0.16em] text-ink-3 flex justify-between">
        <span>// END.OF.PROTOCOL</span>
        <span>// v1.0.2086</span>
      </footer>
    </main>
  );
}

function Section({
  index,
  title,
  sub,
  children,
}: {
  index: string;
  title: string;
  sub: string;
  children: React.ReactNode;
}) {
  return (
    <section className="mb-20">
      <div className="flex items-baseline gap-4 mb-6 pb-3 border-b border-grid">
        <span className="font-mono text-[11px] text-ink-3 tracking-[0.16em] uppercase">
          {index}
        </span>
        <h2 className="font-display font-extrabold text-2xl tracking-[-0.02em]">
          {title}
        </h2>
        <span className="font-mono text-[11px] text-ink-2 tracking-[0.04em] uppercase ml-auto">
          // {sub}
        </span>
      </div>
      {children}
    </section>
  );
}
