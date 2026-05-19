import Link from "next/link";
import { TerminalButton } from "@/components/ui/TerminalButton";

export default function NotFound() {
  return (
    <main className="min-h-[calc(100vh-3.5rem)] flex flex-col items-center justify-center px-8 text-center">
      <p className="font-mono text-[11px] tracking-[0.2em] uppercase text-magenta mb-6">
        // RESPONSE 404 / SECTOR NOT FOUND
      </p>
      <h1
        className="font-display font-extrabold tracking-[-0.04em] leading-none"
        style={{ fontSize: "clamp(96px, 24vw, 320px)" }}
      >
        404
      </h1>
      <p className="mt-4 font-mono text-sm tracking-[0.14em] uppercase text-ink-2 max-w-md">
        The grid does not recognise this address.
        <br />
        Either it was decommissioned, or you weren&apos;t cleared for it.
      </p>
      <div className="mt-10 flex items-center gap-4">
        <Link href="/">
          <TerminalButton>← RETURN TO GRID</TerminalButton>
        </Link>
        <Link href="/shop">
          <TerminalButton variant="ghost">VIEW ROTATION</TerminalButton>
        </Link>
      </div>
    </main>
  );
}
