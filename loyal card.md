# Product Requirements Document (PRD): AAA Galaxy

- **Product Name:** AAA Galaxy
- **Category:** Luxury Handmade Resin Art & Kundan Jewelry D2C E-Commerce
- **Platform:** Mobile-first Web Application (Responsive, designed in Stitch)
- **Target Market:** India (Currency: INR `₹`, phone format `+91`)
- **Design Source:** Stitch Project `13483618922926324955` (`https://stitch.google.com/projects/13483618922926324955`)
- **Document Status:** Ready for Engineering Handoff & QA Cleanup

---

## 1. Executive Summary & Goals
AAA Galaxy is a mobile-first direct-to-consumer (D2C) web storefront for an artisanal Indian brand offering handcrafted resin art, home/dining decor, and luxury Kundan jewelry.

### Primary Goals
1. **Editorial Luxury Positioning:** Present bespoke resin and Kundan pieces with dark glassmorphic surfaces, champagne gold accents, and studio-grade product imagery.
2. **Frictionless Discovery-to-Checkout:** Enable browsing across Home, Collections, Product Details, Wishlist, Cart, Checkout, and Order Review with minimal chrome.
3. **Retention & Repeat Purchases:** Drive repeat orders via a **10-stamp loyalty punch card** (2x5 grid), points redemption catalog, and automatic post-order stamp/ledger updates.
4. **Account Trust & Verification:** Support profile management with avatar uploads, shipping address updates, and **6-digit Email OTP verification**.

---

## 2. Target Audience & Personas
- **Primary Buyer (D2C / Festal & Bridal):** Shoppers in India looking for Kundan chokers, chandbali earrings, bracelets, and bridal/festive accessories.
- **Decor & Gifting Buyer:** Customers purchasing resin clocks, platters, coasters, keychains, and custom preservation/gifting pieces.
- **Loyalty Member ("Royal Member"):** Returning buyers (e.g., *Ananya Sharma*) tracking stamps, points, member QR, and order history.

---

## 3. Design System & Visual Specifications

### 3.1 Color Tokens
| Token / Role | Hex Value | Usage |
|---|---|---|
| Primary (Champagne Gold) | `#D4AF37` | Primary CTAs, active borders/states, icons, brand accents |
| Secondary (Antique Gold) | `#C9A45C` | Supporting badges, secondary highlights |
| Tertiary | `#97B0FF` | Accent / secondary semantic highlight |
| Neutral Canvas / Background | `#0A0A0A` | Root page canvas |
| Surface Container Low | `#131313` | Obsidian black cards, drawers, surfaces |
| Glass Drawer Surface | `#131313` at 75% opacity | Translucent slide-out drawer with `backdrop-blur-xl`, `border-white/15`, shadow depth |
| Text Primary | `#FFFFFF` | Prices, ratings, key headings |

### 3.2 Typography
- **Headlines / Editorial Display:** `Playfair Display`
- **Body, Labels & UI Controls:** `DM Sans`

### 3.3 Brand Marks & Motion
- **Logo & Stamp Motif:** Ornate golden `"A"` monogram paired with the `AAA GALAXY` wordmark; reused in circular crops for collected stamps on the 10-stamp loyalty card.
- **Surface Style:** Dark luxury glassmorphism (translucent layers, `backdrop-blur`, hairline borders, soft ambient gold glows).
- **Transitions:** Smooth `duration-300 ease-out` hover/focus/tap states; subtle card lift and gold glow; `active:scale-95` on action buttons.
- **Navigation Pattern:** Persistent top header (no bottom navigation bar). Slide-out left glassmorphic drawer (`#side-drawer`), closed by default (`-translate-x-full`), opened via gold menu icon, dismissed via close (`×`) or backdrop tap.

---

## 4. Information Architecture & User Flows

### 4.1 Core User Journey Order
1. **Home** → 2. **Collections** → 3. **Product Details** → 4. **Wishlist** → 5. **Cart** → 6. **Checkout** → 7. **Order Review & Confirmation** → 8. **Order History** (plus **Loyalty & Rewards**, **Profile**, and **Edit Profile**).

### 4.2 Drawer Navigation Links (5 Routes)
- Home
- Collections (renamed from *Discover*)
- Wishlist
- Loyalty
- Profile

---

## 5. Functional Requirements by Screen

### 5.1 Home (`AAA Galaxy - Home`)
- **Header:** Gold hamburger menu button (opens `#side-drawer`), `AAA GALAXY` wordmark + gold `"A"` emblem, gold Search icon (routes to Collections), gold Shopping Cart icon with item count badge (routes to Cart).
- **Hero Section:** Full-width banner (*"Crafted for Royalty."* / *"Luxury in every detail."*) with `SHOP NOW` CTA; supports interactive carousel slides (Kundan earrings and resin keychains/earrings flat-lay) with auto-advance and pagination dots.
- **Explore Collections:** 2-column grid with `View All` link and product cards (e.g., *Chandbali Kundan Earrings* ₹3,299, *Galaxy Resin Set* ₹1,499) featuring star rating and `ADD TO BAG` (with `ADDED ✓` feedback and badge sync).
- **Best Sellers:** 2-column grid (e.g., *Midnight Galaxy Clock* ₹3,499, *Royal Noor Choker* ₹5,899) with `ADD TO BAG` states.

### 5.2 Collections (`02. collections` / `AAA Galaxy - Discover`)
- **Header & Title:** *"Collections"* — *"Curated artisanal heirlooms & bespoke sets"*.
- **Search Bar:** Inline search input (*"Search collections, jewelry, or resin art..."*) with gold focus highlight.
- **2-Column Grid (`grid-cols-2`):** Cards with product photography, soft gradient blend, title, short description, starting price (`₹` in white), star rating (`★` in `#D4AF37`), and `View Details →` pill button linking to Product Details:
  - **Resin Studio** — ₹1,499 (`★ 4.8`)
  - **Royal Kundan** — ₹5,899 (`★ 4.9`)
  - **Bridal Edit** — ₹3,250 (`★ 4.9`)
  - **Dining & Decor** — ₹2,199 (`★ 4.7`)

### 5.3 Product Details (`02b. product details` / `AAA Galaxy - Maharani Kundan Bracelet`)
- **Top Controls:** Gold back arrow (`arrow_back`), share icon, and favorite/wishlist toggle.
- **Media & Metadata:** High-res studio photo (choker/bracelet presentation), title, subtitle, rating & review count (`4.9 (320 Reviews)`), price in INR, editorial description.
- **Craftsmanship Details:** Tiered specification rows:
  - `BASE`: 22K Gold Plated Brass
  - `SETTING`: Uncut Kundan & Ruby Stones
  - `FINISH`: Adjustable Link Chain
- **Actions:** `ADD TO WISHLIST`, `ADD TO BAG` (with confirmation toast/state), and `BUY NOW`.

### 5.4 Wishlist (`03. whishlist` / `AAA Galaxy - Wishlist`)
- **Summary:** Item count header (e.g., `3 items`).
- **List Cards:** Title, variant description, price in INR, remove/delete action, and `ADD TO BAG` CTA (e.g., *Midnight Galaxy Clock* ₹3,499, *Royal Noor Choker* ₹5,899, *Emerald Platter Set* ₹2,199).

### 5.5 Cart (`AAA Galaxy - Cart` / `Your Bag`)
- **Line Items:** Thumbnail, product name, price, remove (`×`), quantity stepper (`−` / `+`).
- **Promo Code:** Input with champagne gold `APPLY` button (optional/extensible).
- **Order Summary:** Itemized quantities, Subtotal, Shipping (*Complimentary*), Total to Pay.
- **Actions:** `PROCEED TO CHECKOUT` (opens shipping address step / advances to checkout) and `Continue Shopping`.

### 5.6 Checkout (`07. Checkout`)
- **Stepper:** 3-step indicator (`Shipping` → `Payment` → `Review`).
- **Shipping Address Card:** Saved recipient & address preview with `Change`/edit trigger.
- **Payment Method Card:** Selected method (*UPI / Visa •••• 4242*, *Instant & Encrypted*) with `Change` trigger.
- **Summary & CTA:** Item count, shipping (*Free*), total, `PAY ₹[Amount]` button, security badge, and `Back to Cart` link.

### 5.7 Order Review & Confirmation (`AAA Galaxy - Order Review`)
- **Completed Stepper:** `Shipping`, `Payment`, `Review` all marked complete.
- **Confirmation:** Checkmark hero, *"Payment Successful"*, Order ID (e.g., `#AAA-84920`), estimated delivery (*3–5 Business Days*).
- **Receipt:** Shipping address, verified payment badge, itemized/total paid summary.
- **Actions:** `CONTINUE SHOPPING` and `VIEW LOYALTY STAMPS`.

### 5.8 Order History (`AAA Galaxy - Order History`)
- **Active Order Card:** Highlights latest order (`#AAA-84920`) with date, status badge (*Preparing*), `+1 Loyalty Stamp Earned` badge, item list, total paid, and `VIEW ORDER DETAILS` (links to Order Review).
- **Tracking Blocks:**
  - Delivery Status pills (*Processed*, *Delivered*, *Canceled*) with active highlight.
  - Step-by-step timeline (*Order Placed* → *Processed* → *Shipped* → *Delivered*, *Est. 3–5 Business Days*).
- **Past Orders:** Chronological cards (e.g., `#AAA-84512`, `#AAA-83904`) with date, count, *Delivered* status, total, and `DETAILS` link.

### 5.9 Loyalty & Rewards (`04. Loyal Card`)
- **10-Stamp Reward Card:** 2x5 circular slots (`1–10`) with gold `"A"` stamps for collected slots (e.g., 5 of 10 collected), milestone callouts (*Free delivery* at 5, *FREE* reward at 10), and `Show Member QR` action.
- **Redeemable Rewards:** Points catalog with `Redeem` controls:
  - *Free delivery* — 500 pts
  - *Get keychain free* — 1,000 pts
  - *Get a free Earring* — 1,500 pts
- **Recent Points History:** Ledger entries (e.g., *Royal Noor Choker Purchase* — `+590 pts`).

### 5.10 Profile (`05. Profile`)
- **Member Header:** Avatar, name (*Ananya*), tier badge (*Royal Member*), points balance (`1,250 Points`), quick-edit pencil icon.
- **Navigation Rows:** `Order History`, `Wishlist` (with count badge), `Edit Profile`, `Loyalty & Rewards`.
- **Session:** `Log Out` action.

### 5.11 Edit Profile (`AAA Galaxy - Edit Profile`)
- **Avatar:** Circular photo with camera icon upload trigger.
- **Fields:** Full Name, Email Address, Phone Number, Shipping Address.
- **Email OTP Flow:** Inline `VERIFY` button inside Email Address opens a **6-digit OTP grid** (`grid-cols-6`), `Resend OTP` link, and confirmation action to mark email as verified.
- **Actions:** `SAVE CHANGES` and `Cancel` (return to Profile).

---

## 6. State, Business Logic & Integrations
- **Global Cart Sync:** Adding, removing, or updating quantities updates the header badge and Order Summary across screens.
- **Order Completion Side Effects:**
  1. Generate unique `#AAA-XXXXX` order ID and persist to Order History (*Preparing*).
  2. Increment loyalty stamps by `+1` (e.g., 4 → 5, unlocking Free Delivery milestone) and credit points.
  3. Clear Cart and navigate to Order Review.
- **Payments & Auth (Backend Scope):** UPI/card gateway integration (e.g., Razorpay/PCI-compliant checkout), transactional email/SMS OTP service with rate limits & expiry, and authenticated session management.

---

## 7. Non-Functional Requirements
- **Performance:** Lazy-load below-the-fold studio imagery; preserve `backdrop-blur` performance on mid-tier mobile GPUs.
- **Accessibility:** Keyboard/focus rings in `#D4AF37`, ARIA labels on icon-only header/drawer controls, contrast checks on glass overlays.
- **Security:** Server-side price/total calculation (never trust client totals), OTP hashing/TTL, HTTPS everywhere.

---

## 8. Pre-Build Design QA & Reconciliation Checklist
Resolve these Stitch mockup inconsistencies before implementation:
1. **Cart vs. Checkout Total:** Reconcile Cart (`₹11,648`, sum of ₹5,899 + ₹3,250 + ₹2,499) against Checkout/Order Review/Order History (`₹11,597`).
2. **Product Title Consistency:** Standardize *"Royal Noor Choker"* vs. *"Maharani Kundan Choker"* and align price (`₹5,899` vs. `₹3,499`) across Home, Collections, Wishlist, Cart, and Product Details.
3. **Default Address Consistency:** Unify seed address across Checkout/Order Review (Mumbai) and Edit Profile (Hyderabad).
4. **Broken Assets & Copy Fixes:** Replace the 3 broken thumbnail images on Cart; fix *"Get a free Earing"* → *"Get a free Earring"* on Loyalty; ensure drawer/edit links (*Profile* pencil → Edit Profile, *Cancel* → Profile) are wired consistently.

---

## 9. Open Questions / Decisions for Sign-Off
- Should `BUY NOW` bypass Cart directly into Checkout with a single-item snapshot?
- What are the exact points-earning rules (e.g., points per ₹100 spent) and stamp eligibility rules (minimum order value, exclusions on redeemed orders)?
- Will guest checkout be allowed, or is an account required to earn loyalty stamps?