/**
 * Editable Storefront Text, Contact Info, Hero Banners, FAQs & Payment Options.
 * Edit these plain JavaScript values anytime to update copy across the site.
 */

export const HERO_SLIDES = [
  {
    id: "slide-1",
    headlineTop: "Crafted for",
    headlineAccent: "Royalty.",
    subtitle: "Luxury in every detail.",
    image: "/images/hero-banner.jpg",
    alt: "AAA GALAXY handcrafted Kundan earrings flat-lay on marble and crimson silk",
  },
  {
    id: "slide-2",
    headlineTop: "Celestial",
    headlineAccent: "Resin Art.",
    subtitle: "Bespoke keychains, earrings & keepsakes.",
    image: "/images/galaxy-resin-set.png",
    alt: "AAA GALAXY bespoke resin keychains and earrings studio collection",
  },
  {
    id: "slide-3",
    headlineTop: "Heirloom",
    headlineAccent: "Kundan.",
    subtitle: "Uncut polki & 22K gold-plated artistry.",
    image: "/images/maharani-kundan-choker.png",
    alt: "Maharani Kundan Choker on obsidian velvet display bust",
  },
];

export const BRAND_CONTACT = {
  brandName: "AAA GALAXY",
  email: "aaagalaxy777@gmail.com",
  emailHref: "mailto:aaagalaxy777@gmail.com",
  phoneDisplay: "+91 96003 48543",
  phoneHref: "tel:+919600348543",
  instagramHandle: "@aaa_galaxy_art",
  instagramUrl: "https://www.instagram.com/aaa_galaxy_art?gwpx=MWgxeHU0MDlsMnFj",
  location: "Banjara Hills, Hyderabad • Pan-India Atelier Shipping",
  hours: "Mon – Sat • 10:00 AM – 8:00 PM IST",
};

export const SUPPORT_FAQS = [
  {
    id: "faq-custom-resin",
    category: "Custom Art",
    question: "Can I customize resin clock, platter, or keepsake colors?",
    answer:
      "Yes. Share your preferred palette, gold leaf intensity, or inscription via the inquiry form or message us directly on Instagram (@aaa_galaxy_art) with screenshots of pieces you love.",
  },
  {
    id: "faq-shipping",
    category: "Orders",
    question: "How long do bespoke orders and Pan-India delivery take?",
    answer:
      "Ready-to-ship Kundan sets dispatch within 24–48 hours and arrive in 3–5 business days. Custom poured resin artworks require 5–7 days for curing and finishing before priority insured dispatch.",
  },
  {
    id: "faq-kundan-care",
    category: "Jewelry Care",
    question: "How should I care for handcrafted Kundan jewelry and resin decor?",
    answer:
      "Store Kundan jewelry inside the airtight silk pouch provided away from perfumes or water. Clean gold-rimmed epoxy resin pieces gently with a dry microfiber cloth — avoid harsh abrasives or direct prolonged heat.",
  },
  {
    id: "faq-loyalty",
    category: "Loyalty",
    question: "How do the 10-Stamp Royal Loyalty Card and points work?",
    answer:
      "Every completed order adds +1 Royal Stamp and reward points based on your order total. New sign-ups begin with +250 Welcome Points and Stamp #1. Collect 5 stamps for free delivery, or 10 stamps for a complimentary reward.",
  },
  {
    id: "faq-returns",
    category: "Orders",
    question: "What if an item arrives damaged or needs sizing assistance?",
    answer:
      "Call +91 96003 48543 or email aaagalaxy777@gmail.com with your Order ID and unboxing photos within 48 hours of delivery. Our concierge arranges immediate repair, replacement, or complimentary clasp sizing.",
  },
];

export const SUPPORT_TOPICS = [
  "Custom Resin & Kundan Order",
  "Order Status & Delivery",
  "Returns, Repair & Sizing",
  "Royal Loyalty & Rewards",
  "Boutique & Bulk Gifting",
];

export const PAYMENT_OPTIONS = [
  {
    id: "UPI / Visa •••• 4242",
    label: "UPI / Visa •••• 4242",
    badge: "VISA",
    desc: "Instant & Encrypted",
  },
  {
    id: "Razorpay UPI • Instant Pay",
    label: "Razorpay UPI • Instant Pay",
    badge: "UPI",
    desc: "Zero Fee Instant Pay",
  },
  {
    id: "Cash on Delivery",
    label: "Cash on Delivery",
    badge: "COD",
    desc: "Pay upon atelier courier arrival",
  },
];

/**
 * Formats an integer amount in Indian Rupees (e.g. ₹3,250).
 */
export function formatINR(amount) {
  return `₹${Number(amount || 0).toLocaleString("en-IN")}`;
}
