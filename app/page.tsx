import { HeroCanvasMount } from "@/components/hero/HeroCanvasMount";
import { HeroForeground } from "@/components/hero/HeroForeground";
import { LatestDrops } from "@/components/sections/LatestDrops";
import { Manifesto } from "@/components/sections/Manifesto";
import { CollectionsGrid } from "@/components/sections/Collections";
import { Footer } from "@/components/nav/Footer";

export default function Home() {
  return (
    <>
      {/* Hero — 100vh full-bleed */}
      <section data-bg-hue="hero" className="relative h-screen w-full overflow-hidden">
        <HeroCanvasMount />
        <HeroForeground />
      </section>

      <LatestDrops />
      <Manifesto />
      <CollectionsGrid />
      <Footer />
    </>
  );
}
