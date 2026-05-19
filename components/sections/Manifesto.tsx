"use client";

import { motion } from "framer-motion";
import { GlitchText } from "@/components/ui/GlitchText";

const PARAGRAPHS = [
  `Streetwear was always armor. In Sector 9 it just stopped pretending. Every unit in this rotation carries a hidden function — comm rigs in the collar, faraday lining behind the lapel, a tag stitched in mono ink the night-cycle couldn't read.`,
  `We don't sell clothes. We issue them. The price covers material, hours, and the cost of forgetting the operative's name before the unit ships. Identification is the wearer's responsibility.`,
  `If the seam frays, mail it back. We will repair it. If you outgrow the unit, mail it back. We will reissue it. This is not service — it is the only honest contract.`,
];

function Paragraph({
  index,
  text,
}: {
  index: string;
  text: string;
}) {
  const words = text.split(/\s+/);
  return (
    <div className="flex gap-6 mb-10">
      <span className="font-mono text-[11px] tracking-[0.16em] text-ink-3 pt-2 select-none">
        {index}
      </span>
      <p className="font-mono text-sm md:text-base leading-[2] text-ink">
        {words.map((w, i) => (
          <motion.span
            key={i}
            className="inline-block mr-[0.32em]"
            initial={{ opacity: 0, y: 12 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-10%" }}
            transition={{ duration: 0.32, delay: i * 0.02, ease: "easeOut" }}
          >
            {w}
          </motion.span>
        ))}
      </p>
    </div>
  );
}

export function Manifesto() {
  return (
    <section data-bg-hue="manifesto" className="relative py-32 md:py-48">
      <div className="max-w-[800px] mx-auto px-8">
        <p className="font-mono text-[11px] tracking-[0.18em] uppercase text-magenta mb-6">
          // 003 / MANIFESTO
        </p>
        <GlitchText
          as="h2"
          className="font-display font-extrabold text-5xl md:text-[96px] leading-[0.95] tracking-[-0.04em] mb-16"
        >
          WE DRESS<br />THE FUTURE.
        </GlitchText>
        <div className="mt-16">
          {PARAGRAPHS.map((p, i) => (
            <Paragraph
              key={i}
              index={`00${i + 1}`}
              text={p}
            />
          ))}
        </div>
        <p className="font-jp text-2xl text-magenta mt-12">
          「攻殻 — 鉄雄 — 素子 — アキラ」
        </p>
      </div>
    </section>
  );
}
