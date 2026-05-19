import { notFound } from "next/navigation";
import {
  PRODUCTS,
  getProductBySlug,
  getRelated,
  COLLECTIONS,
} from "@/data/products";
import { ProductGallery } from "@/components/product/ProductGallery";
import { ProductActions } from "@/components/product/ProductActions";
import { RelatedRail } from "@/components/product/RelatedRail";
import { Footer } from "@/components/nav/Footer";
import { formatINR } from "@/lib/format";

export function generateStaticParams() {
  return PRODUCTS.map((p) => ({ slug: p.slug }));
}

type Params = Promise<{ slug: string }>;

export async function generateMetadata({ params }: { params: Params }) {
  const { slug } = await params;
  const p = getProductBySlug(slug);
  if (!p) return { title: "Unit not found // CYBERWEAR" };
  return {
    title: `${p.name} / ${p.code} // CYBERWEAR`,
    description: p.lore,
  };
}

export default async function ProductPage({ params }: { params: Params }) {
  const { slug } = await params;
  const product = getProductBySlug(slug);
  if (!product) notFound();
  const related = getRelated(product, 6);
  const meta = COLLECTIONS[product.collection];

  return (
    <>
      <article className="grid grid-cols-1 lg:grid-cols-[3fr_2fr] gap-12 px-8 pt-12 pb-20 max-w-[1600px] mx-auto">
        <div>
          <ProductGallery images={product.images} alt={product.name} />
        </div>

        <div className="space-y-8">
          <div>
            <p className="font-mono text-[11px] tracking-[0.18em] uppercase text-ink-3 mb-2">
              // {product.code} / ISSUE.07 / {meta.name}
            </p>
            <h1 className="font-display font-extrabold text-4xl md:text-6xl leading-none tracking-[-0.04em]">
              {product.name}
            </h1>
            <div className="mt-4 font-mono text-2xl flex items-baseline gap-3">
              <span>{formatINR(product.price)}</span>
              {product.originalPrice && (
                <span className="text-ink-3 line-through text-base">
                  {formatINR(product.originalPrice)}
                </span>
              )}
            </div>
          </div>

          {/* Lore */}
          <div className="border-l border-magenta pl-4">
            <p className="font-mono text-[10px] tracking-[0.16em] uppercase text-magenta mb-2">
              // LORE.FILE
            </p>
            <p className="text-base italic leading-[1.6] text-ink">
              {product.lore}
            </p>
          </div>

          <ProductActions product={product} />

          {/* Spec sheet */}
          <div>
            <p className="font-mono text-[10px] tracking-[0.16em] uppercase text-ink-3 mb-3">
              // SPEC.SHEET
            </p>
            <dl className="border border-grid divide-y divide-grid font-mono text-xs">
              {[
                ["MATERIAL", product.specs.material],
                ["ORIGIN", product.specs.origin],
                ["WEIGHT", product.specs.weight],
                ["CARE", product.specs.care],
              ].map(([k, v]) => (
                <div key={k} className="grid grid-cols-[120px_1fr] gap-3 p-3">
                  <dt className="uppercase tracking-[0.16em] text-ink-3">{k}</dt>
                  <dd className="uppercase tracking-[0.06em] text-ink">{v}</dd>
                </div>
              ))}
            </dl>
          </div>

          <div className="font-mono text-[10px] tracking-[0.16em] uppercase text-ink-3 flex items-center gap-2">
            <span className="cw-pulse-dot w-1.5 h-1.5 bg-green inline-block" />
            DISPATCH WINDOW: 04-06 GRID DAYS
          </div>
        </div>
      </article>

      <RelatedRail items={related} />
      <Footer />
    </>
  );
}
