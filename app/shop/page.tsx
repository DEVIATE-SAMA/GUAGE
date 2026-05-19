import { Suspense } from "react";
import { ShopGrid } from "@/components/shop/ShopGrid";
import { Footer } from "@/components/nav/Footer";
import { KanjiAccent } from "@/components/hud/KanjiAccent";

export const metadata = { title: "SHOP // CYBERWEAR" };

export default function ShopPage() {
  return (
    <>
      <header className="px-8 pt-16 pb-8 max-w-[1600px] mx-auto">
        <p className="font-mono text-[11px] tracking-[0.18em] uppercase text-magenta mb-4">
          // CW.SHOP / FULL.ROTATION
        </p>
        <h1 className="font-display font-extrabold text-5xl md:text-7xl leading-none tracking-[-0.04em]">
          ALL UNITS<KanjiAccent className="ml-3 text-2xl align-top">「全装備」</KanjiAccent>
        </h1>
        <p className="mt-4 font-mono text-xs tracking-[0.16em] uppercase text-ink-2 max-w-2xl">
          24 UNITS / 4 SECTIONS / ISSUED FROM BLOCK 4, BLOCK 7, SECTION 9, SHELL ATELIER.
          FILTERS PERSIST IN URL.
        </p>
      </header>
      <Suspense
        fallback={
          <div className="px-8 py-12 font-mono text-sm uppercase tracking-[0.16em] text-ink-2">
            // LOADING ROTATION…
          </div>
        }
      >
        <ShopGrid />
      </Suspense>
      <Footer />
    </>
  );
}
