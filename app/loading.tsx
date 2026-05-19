export default function Loading() {
  return (
    <div className="fixed inset-0 z-[50] flex items-center justify-center pointer-events-none">
      <div className="font-mono text-[11px] tracking-[0.18em] uppercase text-cyan border border-cyan/40 px-4 py-3 bg-void/80 backdrop-blur-sm">
        <span className="cw-pulse-dot inline-block w-2 h-2 bg-cyan mr-2 align-middle" />
        // LOADING SECTOR…
      </div>
    </div>
  );
}
