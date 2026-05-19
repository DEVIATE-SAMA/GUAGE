import { CheckoutFlow } from "@/components/checkout/CheckoutFlow";
import { Footer } from "@/components/nav/Footer";

export const metadata = { title: "CHECKOUT // CYBERWEAR" };

export default function CheckoutPage() {
  return (
    <>
      <header className="px-8 pt-16 pb-4 max-w-[1280px] mx-auto">
        <p className="font-mono text-[11px] tracking-[0.18em] uppercase text-magenta mb-3">
          // CW.SYS / TRANSMISSION CHANNEL
        </p>
        <h1 className="font-display font-extrabold text-4xl md:text-5xl tracking-[-0.04em]">
          CHECKOUT.
        </h1>
      </header>
      <CheckoutFlow />
      <Footer />
    </>
  );
}
