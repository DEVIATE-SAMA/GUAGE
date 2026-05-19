import Link from "next/link";

const COLS = [
  {
    head: "SHOP",
    links: [
      { href: "/shop?collection=akira-drop", label: "Akira-Drop" },
      { href: "/shop?collection=ghost-protocol", label: "Ghost Protocol" },
      { href: "/shop?collection=tetsuo", label: "Tetsuo" },
      { href: "/shop?collection=motoko", label: "Motoko" },
      { href: "/shop", label: "All Units" },
    ],
  },
  {
    head: "SYSTEM",
    links: [
      { href: "/lookbook", label: "Lookbook" },
      { href: "/styleguide", label: "Visual Protocol" },
      { href: "/", label: "Manifesto" },
      { href: "/", label: "Repair Channel" },
    ],
  },
  {
    head: "CONTACT",
    links: [
      { href: "mailto:sector9@cyberwear.tokyo", label: "sector9@cyberwear.tokyo" },
      { href: "/", label: "Press / Dispatch" },
      { href: "/", label: "Operative FAQ" },
      { href: "/", label: "Repair Policy" },
    ],
  },
];

export function Footer() {
  return (
    <footer
      data-bg-hue="footer"
      className="relative border-t border-grid pt-20 pb-8 px-8"
    >
      <div className="max-w-[1600px] mx-auto">
        {/* Columns */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-12 mb-20">
          {COLS.map((col) => (
            <div key={col.head}>
              <div className="font-mono text-[11px] tracking-[0.2em] uppercase text-magenta mb-5 pb-3 border-b border-grid">
                // {col.head}
              </div>
              <ul className="space-y-2.5">
                {col.links.map((l) => (
                  <li key={l.label}>
                    <Link
                      href={l.href}
                      className="font-mono text-xs uppercase tracking-[0.12em] text-ink-2 hover:text-cyan"
                    >
                      {l.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        {/* Mega wordmark */}
        <div className="relative overflow-hidden mb-12">
          <h2
            className="cw-wordmark-stroke font-display font-extrabold leading-[0.85] tracking-[-0.06em] text-center select-none"
            style={{ fontSize: "clamp(80px, 18vw, 280px)" }}
          >
            CYBERWEAR
          </h2>
        </div>

        {/* Status strip */}
        <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-4 pt-6 border-t border-grid">
          <div className="flex items-center gap-3 font-mono text-[11px] uppercase tracking-[0.16em] text-ink-2">
            <span className="cw-pulse-dot inline-block w-2 h-2 bg-green" />
            SYSTEM.STATUS: ONLINE
          </div>
          <div className="font-mono text-[11px] uppercase tracking-[0.16em] text-ink-3">
            © 2086 CYBERWEAR // NEO-TOKYO. ALL UNITS ISSUED IN GOOD FAITH.
          </div>
        </div>
      </div>
    </footer>
  );
}
