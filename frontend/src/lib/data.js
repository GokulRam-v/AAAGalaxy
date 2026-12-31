/**
 * Fallback catalog data and helper functions.
 * Live catalog rows load from Supabase tables (`products`, `collections`, `loyalty_rewards`).
 */
export {
  HERO_SLIDES,
  BRAND_CONTACT,
  SUPPORT_FAQS,
  SUPPORT_TOPICS,
  PAYMENT_OPTIONS,
  formatINR,
} from "./site-config";

export const PRODUCTS = [
  {
    id: "chandbali-kundan-earrings",
    slug: "chandbali-kundan-earrings",
    title: "Chandbali Kundan Earrings",
    subtitle: "Handcrafted Kundan",
    wishlistSubtitle: "Kundan & Pearl Drops — Bridal",
    category: "Kundan",
    price: 3250,
    rating: 4.9,
    reviewsCount: 184,
    image: "/images/chandbali-kundan-earrings.png",
    description:
      "Ornate Chandbali Kundan earrings crafted with floral uncut polki tops, delicate pavé accents, luminous pearls, and peach-amber bead drops.",
    craftsmanship: {
      base: "22K Gold Plated Brass",
      setting: "Uncut Kundan & Seed Pearls",
      finish: "Hand-Strung Amber Bead Drops",
    },
  },
  {
    id: "galaxy-resin-set",
    slug: "galaxy-resin-set",
    title: "Galaxy Resin Set",
    subtitle: "Handcrafted Resin",
    wishlistSubtitle: "Bespoke Resin — Keychains & Earrings",
    category: "Resin",
    price: 1499,
    rating: 4.8,
    reviewsCount: 142,
    image: "/images/galaxy-resin-set.png",
    description:
      "Curated bespoke resin gift set featuring hand-poured floral, monogram, and botanical keepsakes sealed in crystal-clear archival epoxy with gold foil.",
    craftsmanship: {
      base: "Crystal Archival Epoxy Resin",
      setting: "24K Gold Leaf & Botanicals",
      finish: "Mirror-Glaze Hand Polish",
    },
  },
  {
    id: "midnight-galaxy-clock",
    slug: "midnight-galaxy-clock",
    title: "Midnight Galaxy Clock",
    subtitle: "Handcrafted Resin",
    wishlistSubtitle: "Resin & Gold Leaf — 12 inch",
    category: "Decor",
    price: 3499,
    rating: 4.9,
    reviewsCount: 215,
    image: "/images/midnight-clock-home.jpg",
    description:
      "Statement 12-inch obsidian resin wall timepiece swirled with champagne gold leaf, cosmic metallic veining, and brushed brass Roman numerals.",
    craftsmanship: {
      base: "Tempered Hardwood & Resin",
      setting: "Champagne Gold Leaf Veining",
      finish: "Silent Sweep Quartz Movement",
    },
  },
  {
    id: "royal-noor-choker",
    slug: "royal-noor-choker",
    title: "Royal Noor Choker",
    subtitle: "22k Gold Plated Kundan",
    wishlistSubtitle: "Kundan & Pearl — Bridal",
    category: "Bridal",
    price: 5899,
    rating: 4.9,
    reviewsCount: 276,
    image: "/images/royal-noor-choker-home.jpg",
    description:
      "Regal bridal Kundan choker set in antique champagne gold with multi-tier pearl drops, handcrafted by heritage karigars for grand celebrations.",
    craftsmanship: {
      base: "22K Gold Plated Brass",
      setting: "Heritage Polki & Seed Pearls",
      finish: "Adjustable Silk Dori Tie",
    },
  },
  {
    id: "maharani-kundan-choker",
    slug: "maharani-kundan-choker",
    title: "Maharani Kundan Choker",
    subtitle: "Ruby-Pink Stones & Gold Chain",
    wishlistSubtitle: "Uncut Kundan & Ruby — Choker",
    category: "Kundan",
    price: 3499,
    rating: 4.9,
    reviewsCount: 320,
    image: "/images/maharani-choker-detail.jpg",
    description:
      "Handcrafted Kundan medallion choker featuring luminous uncut stones, vibrant ruby-pink accents, and an adjustable 22K gold-plated link chain.",
    craftsmanship: {
      base: "22K Gold Plated Brass",
      setting: "Uncut Kundan & Ruby Stones",
      finish: "Adjustable Link Chain",
    },
  },
  {
    id: "maharani-kundan-bracelet",
    slug: "maharani-kundan-bracelet",
    title: "Maharani Kundan Bracelet",
    subtitle: "Ruby-Pink Stones & Link Chain",
    wishlistSubtitle: "Kundan Medallion — Bracelet",
    category: "Kundan",
    price: 2499,
    rating: 4.8,
    reviewsCount: 196,
    image: "/images/maharani-kundan-bracelet.png",
    description:
      "Signature circular Kundan medallion bracelet flanked by floral ruby-pink stone motifs on an adjustable 22K gold-plated curb chain.",
    craftsmanship: {
      base: "22K Gold Plated Brass",
      setting: "Uncut Kundan & Ruby Petals",
      finish: "Adjustable Lobster Clasp",
    },
  },
  {
    id: "emerald-platter-set",
    slug: "emerald-platter-set",
    title: "Emerald Platter Set",
    subtitle: "Handcrafted Resin — Set of 2",
    wishlistSubtitle: "Handcrafted Resin — Set of 2",
    category: "Decor",
    price: 2199,
    rating: 4.7,
    reviewsCount: 98,
    image: "/images/wishlist-emerald-platter.jpg",
    description:
      "Bespoke emerald green resin serving platter and matching coaster trio finished with organic marble veining and hand-gilded champagne rims.",
    craftsmanship: {
      base: "Heat-Resistant Epoxy Resin",
      setting: "Emerald Pigment & Marble Swirl",
      finish: "Hand-Gilded Champagne Rim",
    },
  },
];

export const COLLECTIONS = [
  {
    id: "resin-studio",
    title: "Resin Studio",
    description: "Obsidian & champagne gold celestial timepieces",
    price: 1499,
    rating: 4.8,
    image: "/images/discover-resin-studio.jpg",
    category: "Resin",
    productSlug: "galaxy-resin-set",
  },
  {
    id: "royal-kundan",
    title: "Royal Kundan",
    description: "Uncut polki & antique gold heritage chokers",
    price: 5899,
    rating: 4.9,
    image: "/images/discover-royal-kundan.jpg",
    category: "Kundan",
    productSlug: "royal-noor-choker",
  },
  {
    id: "bridal-edit",
    title: "Bridal Edit",
    description: "Filigree jhumkas & ceremonial heirloom sets",
    price: 3250,
    rating: 4.9,
    image: "/images/discover-bridal-edit.jpg",
    category: "Bridal",
    productSlug: "chandbali-kundan-earrings",
  },
  {
    id: "dining-decor",
    title: "Dining & Decor",
    description: "Gilded emerald resin platters & table accents",
    price: 2199,
    rating: 4.7,
    image: "/images/discover-dining-decor.jpg",
    category: "Decor",
    productSlug: "emerald-platter-set",
  },
];

export const INITIAL_PROFILE = {
  fullName: "Ananya Sharma",
  displayName: "Ananya",
  email: "ananya.sharma@example.com",
  emailVerified: false,
  phone: "+91 98765 43210",
  shippingAddressLine: "42 Royal Heritage Enclave, Banjara Hills",
  shippingCityPin: "Hyderabad, Telangana 500034",
  avatar: "/images/avatar-ananya.jpg",
  memberId: "AAA-8842-901",
  tier: "Royal Member",
};

export const INITIAL_REWARDS = [
  {
    id: "free-delivery",
    title: "Free delivery",
    pointsCost: 500,
    claimed: false,
  },
  {
    id: "free-keychain",
    title: "Get keychain free",
    pointsCost: 1000,
    claimed: false,
  },
  {
    id: "free-earring",
    title: "Get a free Earring",
    pointsCost: 1500,
    claimed: false,
  },
];

/**
 * Finds a product matching `slug` in the given catalog array.
 */
export function getProductBySlug(slug, catalog = PRODUCTS) {
  return (
    catalog.find((p) => p.slug === slug) ??
    catalog.find((p) => p.slug === "maharani-kundan-choker") ??
    catalog[0] ??
    PRODUCTS[0]
  );
}
