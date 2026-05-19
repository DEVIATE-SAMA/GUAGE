/* eslint-disable @typescript-eslint/no-explicit-any */
export type Collection = "akira-drop" | "ghost-protocol" | "tetsuo" | "motoko";

export const COLLECTIONS: Record<
  Collection,
  { name: string; jp: string; tagline: string }
> = {
  "akira-drop": {
    name: "AKIRA-DROP",
    jp: "「アキラ放出」",
    tagline: "Issue.07 — The capsule pill. Red sleeve. No survivors.",
  },
  "ghost-protocol": {
    name: "GHOST PROTOCOL",
    jp: "「攻殻機動」",
    tagline: "Tactical layer. Subdermal compatible. Black on void.",
  },
  tetsuo: {
    name: "TETSUO",
    jp: "「鉄雄」",
    tagline: "Mutation rotation. Heavy-weight. Sector 9 origin.",
  },
  motoko: {
    name: "MOTOKO",
    jp: "「素子」",
    tagline: "Shell tailoring. Optical camo. Issued night-cycle only.",
  },
};

export type Product = {
  id: string;
  code: string;
  slug: string;
  name: string;
  collection: Collection;
  price: number;
  originalPrice?: number;
  sizes: ("XS" | "S" | "M" | "L" | "XL" | "XXL")[];
  inStockSizes: string[];
  colors?: { name: string; hex: string }[];
  images: string[];
  lore: string;
  specs: { material: string; origin: string; weight: string; care: string };
};

const ALL_SIZES: Product["sizes"] = ["XS", "S", "M", "L", "XL", "XXL"];

// picsum seeded images (no API key required) — deterministic, dark/moody.
const img = (seed: string, n = 0) =>
  `https://picsum.photos/seed/cw-${seed}-${n}/900/1200`;

function make(
  i: number,
  partial: Omit<Product, "id" | "code" | "slug" | "images" | "sizes" | "inStockSizes"> & {
    inStock?: Product["sizes"];
    images?: string[];
    sizes?: Product["sizes"];
  }
): Product {
  const code = `CW-${String(42 + i).padStart(4, "0")}`;
  const slug = partial.name.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "");
  const { inStock, sizes, images, ...rest } = partial;
  const finalSizes = sizes ?? ALL_SIZES;
  return {
    id: `p-${i}`,
    code,
    slug,
    sizes: finalSizes,
    inStockSizes: inStock ?? finalSizes.filter((s) => s !== "XXL"),
    images:
      images ?? [img(slug, 0), img(slug, 1), img(slug, 2), img(slug, 3)],
    ...rest,
  };
}

export const PRODUCTS: Product[] = [
  // AKIRA-DROP — six units
  make(0, {
    name: "Capsule Pill Crewneck",
    collection: "akira-drop",
    price: 6800,
    lore:
      "Issued to capsule riders on the night of the 2086 incident. The red sleeve is non-decorative — it identifies the wearer as a Sector 9 carrier in low-light.",
    colors: [
      { name: "VOID", hex: "#0D0D14" },
      { name: "AKIRA RED", hex: "#FF2641" },
    ],
    specs: {
      material: "440gsm loopback / 100% cotton",
      origin: "Old Tokyo, Block 4",
      weight: "640g size M",
      care: "Cold wash. Never tumble. The print remembers heat.",
    },
  }),
  make(1, {
    name: "Sector 9 Bomber",
    collection: "akira-drop",
    price: 14800,
    originalPrice: 18000,
    lore:
      "Outer shell pulled from decommissioned riot uniforms. Faraday lining behind the lapel kills tracking signal between collar and waist.",
    colors: [
      { name: "RIOT BLACK", hex: "#0D0D14" },
      { name: "BLOOD RED", hex: "#FF2641" },
    ],
    inStock: ["S", "M", "L", "XL"],
    specs: {
      material: "Coated nylon / Faraday mesh / nomex liner",
      origin: "Block 4 / Reissue.02",
      weight: "1.2kg size M",
      care: "Hand wash. Air dry. Reinforce stitching at 18 months.",
    },
  }),
  make(2, {
    name: "Pill Logo Tee",
    collection: "akira-drop",
    price: 2400,
    lore:
      "The pill on the chest is a print, not a transfer. Cracks form within a year — this is intentional.",
    specs: {
      material: "260gsm jersey / 100% cotton",
      origin: "Sector 9 print shop",
      weight: "240g size M",
      care: "Cold wash. Inside out. Crack with pride.",
    },
  }),
  make(3, {
    name: "Akira Hooded Parka",
    collection: "akira-drop",
    price: 16400,
    lore:
      "The high collar conceals subdermal comm rigs. The peak shadows the face from drone optics at street level.",
    inStock: ["M", "L", "XL"],
    specs: {
      material: "Waxed canvas / sherpa liner",
      origin: "Block 4",
      weight: "1.6kg size M",
      care: "Spot clean. Re-wax annually.",
    },
  }),
  make(4, {
    name: "Capsule Cargo Short",
    collection: "akira-drop",
    price: 5400,
    lore: "Six pockets. Each one sized for a single capsule. Don't ask.",
    specs: {
      material: "Ripstop nylon",
      origin: "Sector 9",
      weight: "420g size M",
      care: "Machine wash cold. Tumble low.",
    },
  }),
  make(5, {
    name: "Block 4 Beanie",
    collection: "akira-drop",
    price: 2800,
    lore:
      "Hand-knit in the Block 4 cooperative. Each unit has a unique stitch flaw — that's how operatives recognise each other.",
    sizes: ["M"] as Product["sizes"],
    specs: {
      material: "100% merino",
      origin: "Block 4 cooperative",
      weight: "120g",
      care: "Hand wash cold. Reshape and air dry.",
    },
  }),

  // GHOST PROTOCOL
  make(6, {
    name: "Ghost Tactical Vest",
    collection: "ghost-protocol",
    price: 12800,
    lore:
      "The vest is light because the plates aren't there. The system trusts you to know which fight is worth carrying weight for.",
    colors: [
      { name: "VOID", hex: "#0D0D14" },
      { name: "MIDNIGHT", hex: "#14141F" },
    ],
    specs: {
      material: "Cordura 500D",
      origin: "Ghost Section / Field Issue",
      weight: "780g size M",
      care: "Cold wash. Repair, don't replace.",
    },
  }),
  make(7, {
    name: "Neuralink Hoodie",
    collection: "ghost-protocol",
    price: 9200,
    lore:
      "Conductive thread along the hood seam interfaces with subdermal jacks. If you don't have the jack, the seam just looks pretty.",
    inStock: ["S", "M", "L", "XL", "XXL"],
    specs: {
      material: "Brushed fleece / conductive trim",
      origin: "Section 9 / Lab 04",
      weight: "740g size M",
      care: "Cold wash. Air dry. Do not iron seams.",
    },
  }),
  make(8, {
    name: "Net-Dive Pants",
    collection: "ghost-protocol",
    price: 7800,
    lore:
      "Inseam taping prevents heat-print imaging from reading your gait through walls. Or so the lab claims.",
    colors: [
      { name: "VOID", hex: "#0D0D14" },
      { name: "CHARCOAL", hex: "#1C1C2A" },
    ],
    specs: {
      material: "Tech twill",
      origin: "Section 9",
      weight: "560g size M",
      care: "Machine wash cold. Hang dry.",
    },
  }),
  make(9, {
    name: "Ghost Mask Balaclava",
    collection: "ghost-protocol",
    price: 3200,
    lore:
      "One-piece knit, mouth-only opening. Issued for night-cycle ops where face-print scanners are active.",
    sizes: ["M", "L"] as Product["sizes"],
    inStock: ["M", "L"],
    specs: {
      material: "Merino blend",
      origin: "Section 9",
      weight: "140g",
      care: "Hand wash. Lay flat.",
    },
  }),
  make(10, {
    name: "Sectional Field Coat",
    collection: "ghost-protocol",
    price: 17400,
    lore:
      "Cuff insets snap on and off without unfastening the wrist closure — designed for operatives who need to swap gloves in twelve seconds or fewer.",
    inStock: ["M", "L", "XL"],
    specs: {
      material: "3-layer membrane shell",
      origin: "Section 9 / Field Issue",
      weight: "1.4kg size M",
      care: "Re-treat membrane annually. Do not dry clean.",
    },
  }),
  make(11, {
    name: "Optic Camo Cap",
    collection: "ghost-protocol",
    price: 2200,
    lore: "Brim shadow disrupts overhead face capture between 22:00 and 04:00 grid-time.",
    sizes: ["M"] as Product["sizes"],
    specs: {
      material: "Coated cotton",
      origin: "Section 9",
      weight: "120g",
      care: "Spot clean.",
    },
  }),

  // TETSUO
  make(12, {
    name: "Tetsuo Cargo",
    collection: "tetsuo",
    price: 8800,
    lore:
      "Heavy-weight ripstop. Triple-stitched at the knee — the wearer has assumed the unit will be tested.",
    colors: [
      { name: "BURNT STEEL", hex: "#4A4D5C" },
      { name: "VOID", hex: "#0D0D14" },
    ],
    inStock: ["S", "M", "L", "XL", "XXL"],
    specs: {
      material: "11oz ripstop",
      origin: "Block 7 / Repair Shop",
      weight: "780g size M",
      care: "Machine wash cold. Patches encouraged.",
    },
  }),
  make(13, {
    name: "Mutation Heavy Tee",
    collection: "tetsuo",
    price: 3400,
    lore:
      "Double-layer at the front panel — this is a deliberate weight imbalance. The body learns to carry it.",
    specs: {
      material: "320gsm double-layer jersey",
      origin: "Block 7",
      weight: "320g size M",
      care: "Cold wash. Inside out.",
    },
  }),
  make(14, {
    name: "Iron Arm Workshirt",
    collection: "tetsuo",
    price: 6200,
    lore:
      "Right cuff is reinforced for an arm that no longer needs it. The cuff stays.",
    colors: [{ name: "RUST", hex: "#FF2641" }, { name: "VOID", hex: "#0D0D14" }],
    inStock: ["S", "M", "L"],
    specs: {
      material: "Heavyweight twill",
      origin: "Block 7",
      weight: "520g size M",
      care: "Machine wash. Tumble low.",
    },
  }),
  make(15, {
    name: "Sector Boilersuit",
    collection: "tetsuo",
    price: 13200,
    lore:
      "One-piece. No belt loops. Designed by an engineer who got tired of his shirt riding up during an extraction.",
    inStock: ["M", "L", "XL"],
    specs: {
      material: "Canvas / cotton drill",
      origin: "Block 7 / Repair Shop",
      weight: "1.1kg size M",
      care: "Cold wash. Air dry.",
    },
  }),
  make(16, {
    name: "Tetsuo Crewneck",
    collection: "tetsuo",
    price: 5800,
    lore:
      "The fit is one size larger at the shoulder than the chest. The wearer is expected to grow into it.",
    specs: {
      material: "440gsm loopback",
      origin: "Block 7",
      weight: "620g size M",
      care: "Cold wash. Reshape wet.",
    },
  }),
  make(17, {
    name: "Block 7 Workboot Sock",
    collection: "tetsuo",
    price: 1200,
    lore:
      "Boot-height. Three-pack. The middle one is always the heaviest weave.",
    sizes: ["M"] as Product["sizes"],
    specs: {
      material: "Wool blend",
      origin: "Block 7 cooperative",
      weight: "120g pair",
      care: "Cold wash. Pair them carefully.",
    },
  }),

  // MOTOKO
  make(18, {
    name: "Motoko Shell Jacket",
    collection: "motoko",
    price: 18000,
    lore:
      "The seam down the spine is taped on the inside in conductive ink. The seam is the only part of the jacket that knows you're wearing it.",
    colors: [
      { name: "VOID", hex: "#0D0D14" },
      { name: "OPTIC WHITE", hex: "#E8EAF0" },
    ],
    inStock: ["S", "M", "L"],
    specs: {
      material: "3L tech shell / taped seams",
      origin: "Shell Atelier / Sector 0",
      weight: "780g size M",
      care: "Wash with shell-specific detergent. Do not bleach.",
    },
  }),
  make(19, {
    name: "Shell Crop Tank",
    collection: "motoko",
    price: 4200,
    lore: "Sleeveless. Cut to expose the dermal port at the collarbone. Issued night-cycle only.",
    inStock: ["XS", "S", "M", "L"],
    specs: {
      material: "Ribbed performance knit",
      origin: "Shell Atelier",
      weight: "180g size M",
      care: "Cold wash. Air dry.",
    },
  }),
  make(20, {
    name: "Optic Camo Trouser",
    collection: "motoko",
    price: 8800,
    lore: "The wash on the fabric is iterative — every unit is photographed at three points during manufacture so the operative can verify their unit hasn't been swapped.",
    specs: {
      material: "Stretch tech twill",
      origin: "Shell Atelier",
      weight: "440g size M",
      care: "Cold wash. Do not iron.",
    },
  }),
  make(21, {
    name: "Spine Cable Top",
    collection: "motoko",
    price: 6400,
    lore: "Long-sleeve. The cable down the back is decorative — until it isn't.",
    inStock: ["S", "M", "L"],
    specs: {
      material: "Conductive-trim performance knit",
      origin: "Shell Atelier",
      weight: "320g size M",
      care: "Cold wash. Reshape damp.",
    },
  }),
  make(22, {
    name: "Section Skirt",
    collection: "motoko",
    price: 7200,
    originalPrice: 9200,
    lore: "Mid-rise. Side-zip for over-boot access. Pleat depth: 14mm exactly.",
    inStock: ["XS", "S", "M"],
    specs: {
      material: "Bonded twill",
      origin: "Shell Atelier",
      weight: "360g size M",
      care: "Dry clean only.",
    },
  }),
  make(23, {
    name: "Shell Tactical Gloves",
    collection: "motoko",
    price: 3400,
    lore: "Touch-conductive at the thumb and index. The middle finger is intentionally not.",
    sizes: ["S", "M", "L"] as Product["sizes"],
    inStock: ["S", "M", "L"],
    specs: {
      material: "Aniline leather / conductive tip",
      origin: "Shell Atelier",
      weight: "120g pair",
      care: "Leather conditioner every six months.",
    },
  }),
];

export const FEATURED: Product[] = [PRODUCTS[1], PRODUCTS[6], PRODUCTS[12], PRODUCTS[18]];

export function getProductBySlug(slug: string): Product | undefined {
  return PRODUCTS.find((p) => p.slug === slug);
}

export function getRelated(p: Product, limit = 6): Product[] {
  return PRODUCTS.filter((q) => q.id !== p.id)
    .sort((a, b) => {
      const aMatch = a.collection === p.collection ? 0 : 1;
      const bMatch = b.collection === p.collection ? 0 : 1;
      return aMatch - bMatch;
    })
    .slice(0, limit);
}
