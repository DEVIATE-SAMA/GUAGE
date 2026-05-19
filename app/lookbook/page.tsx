import { ParallaxImage } from "@/components/sections/ParallaxImage";
import { Footer } from "@/components/nav/Footer";
import { KanjiAccent } from "@/components/hud/KanjiAccent";

export const metadata = { title: "LOOKBOOK // CYBERWEAR" };

const SEEDS = (n: number) =>
  `https://picsum.photos/seed/cw-lookbook-${n}/1800/2400`;

export default function Lookbook() {
  return (
    <>
      <header className="px-8 pt-16 pb-20 max-w-[1600px] mx-auto">
        <p className="font-mono text-[11px] tracking-[0.18em] uppercase text-magenta mb-3">
          // CW.LOOK / ROTATION.07 / NIGHT-CYCLE
        </p>
        <h1 className="font-display font-extrabold text-5xl md:text-8xl leading-none tracking-[-0.04em]">
          LOOKBOOK<KanjiAccent className="ml-3 text-2xl align-top">「観察」</KanjiAccent>
        </h1>
        <p className="mt-6 font-mono text-xs tracking-[0.14em] uppercase text-ink-2 max-w-2xl">
          PHOTOGRAPHED ON-LOCATION IN BLOCK 4 AND SECTOR 9. NO RETOUCHING ABOVE THE NECK.
        </p>
      </header>

      {/* 1: full-bleed */}
      <ParallaxImage
        src={SEEDS(1)}
        alt="Night-cycle operative on grid 04"
        caption="// FRAME 01 / BLOCK 4 / 03:42 GRID"
        className="h-[110vh] w-full"
      />

      {/* 2: two side-by-side */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-px bg-grid mt-px">
        <ParallaxImage
          src={SEEDS(2)}
          alt="Akira sleeve detail"
          caption="// FRAME 02A / SLEEVE / RED"
          className="h-[80vh]"
        />
        <ParallaxImage
          src={SEEDS(3)}
          alt="Ghost balaclava"
          caption="// FRAME 02B / GHOST / NIGHT-CYCLE"
          className="h-[80vh]"
        />
      </div>

      {/* 3: centered portrait */}
      <section className="py-16 flex justify-center">
        <ParallaxImage
          src={SEEDS(4)}
          alt="Motoko shell portrait"
          caption="// FRAME 03 / SHELL / PORTRAIT"
          className="w-full max-w-[640px] aspect-[3/4]"
          intensity={0.12}
        />
      </section>

      {/* 4: editorial split with copy */}
      <section className="grid grid-cols-1 md:grid-cols-[1fr_1fr] gap-12 px-8 py-16 max-w-[1600px] mx-auto items-center">
        <div>
          <p className="font-mono text-[11px] tracking-[0.18em] uppercase text-magenta mb-3">
            // 04 / NOTE FROM THE ATELIER
          </p>
          <h2 className="font-display font-extrabold text-4xl md:text-6xl leading-[0.95] tracking-[-0.04em]">
            EVERY UNIT IS A WITNESS.
          </h2>
          <p className="mt-6 font-mono text-sm leading-[1.8] text-ink-2 max-w-md">
            We don&apos;t photograph the unit. We photograph the operative wearing it the day
            after the unit was issued — so the fabric still remembers the shape of the
            mannequin, and the operative still remembers what they did the night before.
          </p>
        </div>
        <ParallaxImage
          src={SEEDS(5)}
          alt="Atelier still"
          caption="// FRAME 04 / SHELL ATELIER / 06:11 GRID"
          className="aspect-[4/5]"
          intensity={0.15}
        />
      </section>

      {/* 5: full-bleed wide */}
      <ParallaxImage
        src={SEEDS(6)}
        alt="Sector 9 wide shot"
        caption="// FRAME 05 / SECTOR 9 / WIDE"
        className="h-[100vh] w-full"
      />

      <Footer />
    </>
  );
}
