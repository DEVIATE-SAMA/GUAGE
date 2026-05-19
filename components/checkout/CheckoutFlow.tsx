"use client";

import { useState, useMemo } from "react";
import { useRouter } from "next/navigation";
import { CheckoutStepper, type CheckoutStep } from "./CheckoutStepper";
import { TerminalInput } from "@/components/ui/TerminalInput";
import { TerminalButton } from "@/components/ui/TerminalButton";
import { useCart } from "@/store/cart";
import { formatINR } from "@/lib/format";

type Form = {
  email: string;
  name: string;
  address: string;
  city: string;
  postal: string;
  sector: string;
  shipping: "standard" | "ghost-rush";
  cardName: string;
  cardNumber: string;
  cardExp: string;
  cardCvc: string;
};

const empty: Form = {
  email: "",
  name: "",
  address: "",
  city: "",
  postal: "",
  sector: "",
  shipping: "standard",
  cardName: "",
  cardNumber: "",
  cardExp: "",
  cardCvc: "",
};

export function CheckoutFlow() {
  const items = useCart((s) => s.items);
  const subtotal = useCart((s) => s.subtotal());
  const clear = useCart((s) => s.clearCart);
  const router = useRouter();

  const [step, setStep] = useState<CheckoutStep>(0);
  const [form, setForm] = useState<Form>(empty);
  const [orderId, setOrderId] = useState<string | null>(null);

  const shippingCost = form.shipping === "ghost-rush" ? 800 : 0;
  const total = useMemo(() => subtotal + shippingCost, [subtotal, shippingCost]);

  const update = <K extends keyof Form>(k: K, v: Form[K]) =>
    setForm((f) => ({ ...f, [k]: v }));

  if (items.length === 0 && step !== 3) {
    return (
      <div className="max-w-[640px] mx-auto px-8 py-32 text-center">
        <p className="font-mono text-[11px] tracking-[0.18em] uppercase text-magenta mb-4">
          // CART.LOG is empty.
        </p>
        <p className="font-mono text-sm tracking-[0.12em] uppercase text-ink-2 mb-6">
          Cannot initiate transmission without units.
        </p>
        <TerminalButton onClick={() => router.push("/shop")}>
          ENTER ROTATION →
        </TerminalButton>
      </div>
    );
  }

  const goConfirm = () => {
    const id =
      "CW-TX-" +
      Math.random().toString(36).slice(2, 6).toUpperCase() +
      "-" +
      String(Date.now()).slice(-4);
    setOrderId(id);
    setStep(3);
  };

  return (
    <div className="grid grid-cols-1 lg:grid-cols-[1fr_360px] gap-12 px-8 py-16 max-w-[1280px] mx-auto">
      <main>
        <CheckoutStepper current={step} />

        {step === 0 && (
          <Card title="INFORMATION" sub="Operative identity. Encrypted at rest.">
            <div className="grid grid-cols-2 gap-5">
              <TerminalInput
                label="EMAIL"
                value={form.email}
                onChange={(e) => update("email", e.target.value)}
                placeholder="operative@neo.tokyo"
                className="col-span-2"
              />
              <TerminalInput
                label="OPERATIVE NAME"
                value={form.name}
                onChange={(e) => update("name", e.target.value)}
                placeholder="J. KANEDA"
                className="col-span-2"
              />
            </div>
            <Footer
              right={
                <TerminalButton
                  onClick={() => setStep(1)}
                  disabled={!form.email || !form.name}
                >
                  PROCEED → SHIPPING
                </TerminalButton>
              }
            />
          </Card>
        )}

        {step === 1 && (
          <Card title="SHIPPING" sub="Dispatch coordinates. Sector required.">
            <div className="grid grid-cols-2 gap-5">
              <TerminalInput
                label="STREET / GRID"
                value={form.address}
                onChange={(e) => update("address", e.target.value)}
                placeholder="04 RING ROAD, BLOCK 7"
                className="col-span-2"
              />
              <TerminalInput
                label="CITY"
                value={form.city}
                onChange={(e) => update("city", e.target.value)}
                placeholder="NEO-TOKYO"
              />
              <TerminalInput
                label="POSTAL CODE"
                value={form.postal}
                onChange={(e) => update("postal", e.target.value)}
                placeholder="2086-04"
              />
              <TerminalInput
                label="SECTOR"
                value={form.sector}
                onChange={(e) => update("sector", e.target.value)}
                placeholder="SECTOR 9"
                className="col-span-2"
              />
            </div>

            <div className="mt-8">
              <p className="font-mono text-[10px] tracking-[0.16em] uppercase text-ink-3 mb-3">
                // DISPATCH METHOD
              </p>
              <div className="space-y-2">
                <ShippingOption
                  active={form.shipping === "standard"}
                  onSelect={() => update("shipping", "standard")}
                  title="STANDARD DROP"
                  detail="04–06 GRID DAYS"
                  cost="// FREE"
                />
                <ShippingOption
                  active={form.shipping === "ghost-rush"}
                  onSelect={() => update("shipping", "ghost-rush")}
                  title="GHOST RUSH"
                  detail="24 HOURS / NIGHT-CYCLE ONLY"
                  cost={formatINR(800)}
                />
              </div>
            </div>
            <Footer
              left={
                <button
                  type="button"
                  onClick={() => setStep(0)}
                  className="font-mono text-[11px] uppercase tracking-[0.16em] text-ink-2 hover:text-cyan"
                >
                  ← INFORMATION
                </button>
              }
              right={
                <TerminalButton
                  onClick={() => setStep(2)}
                  disabled={!form.address || !form.city || !form.postal}
                >
                  PROCEED → PAYMENT
                </TerminalButton>
              }
            />
          </Card>
        )}

        {step === 2 && (
          <Card title="PAYMENT" sub="Mock channel. No real card processing.">
            <div className="grid grid-cols-2 gap-5">
              <TerminalInput
                label="CARDHOLDER"
                value={form.cardName}
                onChange={(e) => update("cardName", e.target.value)}
                placeholder="J. KANEDA"
                className="col-span-2"
              />
              <TerminalInput
                label="CARD NUMBER"
                value={form.cardNumber}
                onChange={(e) => update("cardNumber", e.target.value)}
                placeholder="4242 4242 4242 4242"
                inputMode="numeric"
                className="col-span-2"
              />
              <TerminalInput
                label="EXPIRY"
                value={form.cardExp}
                onChange={(e) => update("cardExp", e.target.value)}
                placeholder="MM/YY"
              />
              <TerminalInput
                label="CVC"
                value={form.cardCvc}
                onChange={(e) => update("cardCvc", e.target.value)}
                placeholder="•••"
              />
            </div>
            <p className="mt-6 font-mono text-[10px] uppercase tracking-[0.16em] text-ink-3">
              // SECURE CHANNEL // TLS 04 // CARD NEVER LEAVES YOUR DEVICE
            </p>
            <Footer
              left={
                <button
                  type="button"
                  onClick={() => setStep(1)}
                  className="font-mono text-[11px] uppercase tracking-[0.16em] text-ink-2 hover:text-cyan"
                >
                  ← SHIPPING
                </button>
              }
              right={
                <TerminalButton
                  onClick={() => {
                    goConfirm();
                    clear();
                  }}
                  disabled={
                    !form.cardName || !form.cardNumber || !form.cardExp || !form.cardCvc
                  }
                >
                  TRANSMIT → ₹{total.toLocaleString("en-IN")}
                </TerminalButton>
              }
            />
          </Card>
        )}

        {step === 3 && orderId && (
          <ConfirmPanel orderId={orderId} />
        )}
      </main>

      {step !== 3 && (
        <aside className="self-start sticky top-20 border border-grid p-5 space-y-4">
          <h3 className="font-mono text-[11px] tracking-[0.18em] uppercase text-magenta">
            // TRANSMISSION SUMMARY
          </h3>
          <ul className="divide-y divide-grid">
            {items.map((i) => (
              <li key={i.id} className="py-3 flex items-start justify-between gap-3">
                <div>
                  <div className="text-sm">{i.name}</div>
                  <div className="font-mono text-[10px] uppercase tracking-[0.14em] text-ink-3">
                    {i.code} / {i.size} × {i.quantity}
                  </div>
                </div>
                <div className="font-mono text-xs">{formatINR(i.price * i.quantity)}</div>
              </li>
            ))}
          </ul>
          <div className="border-t border-grid pt-3 space-y-1.5 font-mono text-xs">
            <Row label="SUBTOTAL" value={formatINR(subtotal)} />
            <Row label="DISPATCH" value={shippingCost ? formatINR(shippingCost) : "// FREE"} />
            <Row label="TAX" value="// INCLUDED" />
            <div className="pt-2 border-t border-grid mt-2">
              <Row label="TOTAL" value={formatINR(total)} bold />
            </div>
          </div>
        </aside>
      )}
    </div>
  );
}

function Card({
  title,
  sub,
  children,
}: {
  title: string;
  sub: string;
  children: React.ReactNode;
}) {
  return (
    <section className="bg-panel-2 border border-grid p-8 max-w-[640px]">
      <div className="mb-6 pb-3 border-b border-grid flex items-end justify-between">
        <h2 className="font-display font-extrabold text-2xl tracking-[-0.02em]">
          // {title}
        </h2>
        <span className="font-mono text-[10px] uppercase tracking-[0.16em] text-ink-3">
          {sub}
        </span>
      </div>
      {children}
    </section>
  );
}

function Footer({
  left,
  right,
}: {
  left?: React.ReactNode;
  right: React.ReactNode;
}) {
  return (
    <div className="mt-8 pt-6 border-t border-grid flex items-center justify-between">
      <div>{left}</div>
      <div>{right}</div>
    </div>
  );
}

function Row({ label, value, bold }: { label: string; value: string; bold?: boolean }) {
  return (
    <div className="flex justify-between">
      <span className="uppercase tracking-[0.14em] text-ink-2">{label}</span>
      <span className={bold ? "text-cyan" : ""}>{value}</span>
    </div>
  );
}

function ShippingOption({
  active,
  onSelect,
  title,
  detail,
  cost,
}: {
  active: boolean;
  onSelect: () => void;
  title: string;
  detail: string;
  cost: string;
}) {
  return (
    <button
      type="button"
      onClick={onSelect}
      className={`w-full border p-3 flex items-center justify-between font-mono text-xs uppercase tracking-[0.12em] text-left ${
        active ? "border-cyan text-cyan bg-cyan/5" : "border-ink-3 text-ink-2 hover:border-ink-2"
      }`}
    >
      <span className="flex items-center gap-3">
        <span
          className={`w-3 h-3 border ${active ? "bg-cyan border-cyan" : "border-ink-3"}`}
        />
        <span className="flex flex-col">
          <span>{title}</span>
          <span className="text-ink-3 mt-1 normal-case tracking-[0.08em]">{detail}</span>
        </span>
      </span>
      <span>{cost}</span>
    </button>
  );
}

function ConfirmPanel({ orderId }: { orderId: string }) {
  const now = new Date();
  // Fictional dispatch: 4-6 grid days
  const dispatch = new Date(now);
  dispatch.setDate(dispatch.getDate() + 5);
  return (
    <section className="bg-panel-2 border border-cyan/40 p-10 text-center">
      <p className="font-mono text-[11px] tracking-[0.2em] uppercase text-cyan mb-6">
        // RESPONSE 200 OK / CHANNEL CLOSED
      </p>
      <h1
        className="font-display font-extrabold tracking-[-0.04em] leading-none mb-8"
        style={{ fontSize: "clamp(40px, 8vw, 96px)" }}
      >
        TRANSMISSION
        <br />
        COMPLETE.
      </h1>
      <div className="font-mono text-2xl md:text-4xl tracking-[0.04em] text-cyan mb-3">
        {orderId}
      </div>
      <p className="font-mono text-[11px] uppercase tracking-[0.18em] text-ink-2">
        DISPATCH ETA // {dispatch.toUTCString().slice(0, 16)} GRID
      </p>

      {/* Wireframe satellite */}
      <div className="mt-12 flex justify-center">
        <svg
          width="220"
          height="220"
          viewBox="0 0 200 200"
          fill="none"
          stroke="currentColor"
          className="text-cyan"
          style={{ animation: "cw-orbit 18s linear infinite" }}
        >
          <ellipse cx="100" cy="100" rx="80" ry="32" strokeOpacity="0.4" />
          <ellipse
            cx="100"
            cy="100"
            rx="80"
            ry="32"
            strokeOpacity="0.2"
            transform="rotate(60 100 100)"
          />
          <ellipse
            cx="100"
            cy="100"
            rx="80"
            ry="32"
            strokeOpacity="0.2"
            transform="rotate(-60 100 100)"
          />
          <rect x="92" y="92" width="16" height="16" fill="#0D0D14" />
          <line x1="60" y1="100" x2="92" y2="100" />
          <line x1="108" y1="100" x2="140" y2="100" />
          <rect x="48" y="94" width="14" height="12" />
          <rect x="138" y="94" width="14" height="12" />
        </svg>
        <style>{`@keyframes cw-orbit { from { transform: rotate(0); } to { transform: rotate(360deg); } }`}</style>
      </div>

      <p className="mt-12 font-mono text-[11px] uppercase tracking-[0.16em] text-ink-3">
        // RECEIPT FORWARDED TO YOUR CHANNEL.
        <br />
        REPAIR & REISSUE CONTRACT VALID FOR LIFE OF UNIT.
      </p>
    </section>
  );
}
