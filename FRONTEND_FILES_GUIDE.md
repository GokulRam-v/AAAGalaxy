# AAA Galaxy — Frontend Files & Folder Guide

This guide explains **where to find every frontend file** inside `frontend/` and **what each file does**.

> **Base Folder:** `c:\Users\acer\Documents\Antigravity\AAA Galaxy\frontend`  
> **Code Stack:** Pure React 19 (`.jsx` / `.js`) + Vite + React Router + Tailwind CSS v4 (no Next.js, no TypeScript).

---

## 1. Quick Map: "Where Do I Edit...?"

| What you want to change | Open this file |
| --- | --- |
| Brand email, phone, Instagram, hero banner text, FAQs, payment options | `frontend/src/lib/site-config.js` |
| Fallback product catalog, collections list, rewards, or default guest details | `frontend/src/lib/data.js` |
| Colors, dark/gold theme variables, fonts (`DM Sans`, `Playfair Display`) | `frontend/src/index.css` & `frontend/index.html` |
| Routes / URLs (`/`, `/collections`, `/cart`, `/profile`, etc.) | `frontend/src/App.jsx` |
| Top navigation bar, menu drawer, footer, popup toast | `frontend/src/components/layout/` |
| Individual web pages (Home, Cart, Checkout, Loyalty, Profile, etc.) | `frontend/src/pages/` |
| Shared cart, wishlist, auth, and Supabase state | `frontend/src/context/` |
| Images, product photos, logo (`logo-a.png`) | `frontend/public/images/` |
| Vite dev port (`3000`) & `/api` proxy to Express (`5000`) | `frontend/vite.config.js` |
| Public Supabase URL & key | `frontend/.env.local` |

---

## 2. Folder Tree Overview

```text
AAA Galaxy/
├── FRONTEND_FILES_GUIDE.md     <- This documentation file
├── backend/                    <- Separate Node/Express server for /api/* & Gmail OTP
└── frontend/                   <- All React frontend code lives here
    ├── public/images/          <- Static images & brand logo served at /images/...
    ├── supabase/               <- SQL seed & RPC script for Supabase
    ├── node_modules/           <- Installed npm packages (auto-generated)
    ├── dist/                   <- Production bundle from `npm run build` (auto-generated)
    └── src/
        ├── main.jsx            <- React mount entrypoint
        ├── App.jsx             <- URL router & toast container
        ├── index.css           <- Tailwind v4 CSS & color theme tokens
        ├── pages/              <- 18 full-screen page components
        ├── components/         <- Reusable UI & section components
        ├── context/            <- App-wide React state & Supabase sync hooks
        ├── lib/                <- Config, catalog data, helpers, API & Supabase clients
        └── otp/                <- Frontend 6-digit Email OTP UI & hook
```

---

## 3. Root Config & Setup Files (`frontend/`)

| File | Path | Meaning / What it does |
| --- | --- | --- |
| `index.html` | `frontend/index.html` | Single HTML shell served by Vite. Sets `<title>`, dark background class, favicon `/images/logo-a.png`, `<div id="root">`, and loads `/src/main.jsx`. |
| `package.json` | `frontend/package.json` | Lists React/Vite dependencies and npm scripts (`dev`, `build`, `preview`, `lint`). |
| `package-lock.json` | `frontend/package-lock.json` | Auto-generated lockfile pinning exact npm package versions for reproducible installs. |
| `vite.config.js` | `frontend/vite.config.js` | Vite configuration: enables `@vitejs/plugin-react`, allows both `VITE_` and `NEXT_PUBLIC_` env prefixes, maps `@/` to `frontend/src/`, sets dev server port `3000`, and proxies `/api` requests to `http://localhost:5000`. |
| `eslint.config.js` | `frontend/eslint.config.js` | ESLint rules (`@eslint/js` + `eslint-plugin-react-hooks`) for checking `.js` and `.jsx` files with `npm --prefix frontend run lint`. |
| `postcss.config.mjs` | `frontend/postcss.config.mjs` | Enables `@tailwindcss/postcss` so Tailwind CSS v4 compiles `src/index.css`. |
| `jsconfig.json` | `frontend/jsconfig.json` | Editor path mapping so IDEs recognize `@/*` as `./src/*`. |
| `components.json` | `frontend/components.json` | Metadata for shadcn/Radix UI component styling (`src/index.css`, `@/components`, `@/lib/utils`). |
| `.env.example` | `frontend/.env.example` | Safe template showing the expected frontend environment variables (`VITE_SUPABASE_URL`, `VITE_SUPABASE_PUBLISHABLE_KEY`, `VITE_API_BASE_URL`). |
| `.env.local` | `frontend/.env.local` | Your private local environment file (git-ignored) containing your live Supabase & Gmail OTP keys. |
| `.gitignore` | `frontend/.gitignore` | Tells Git to ignore `node_modules`, `dist`, `build`, and `.env` / `.env*.local` secret files. |

*(Auto-generated folders inside `frontend/`: `node_modules/` holds installed packages from `npm install`; `dist/` holds the compiled site created by `npm run build`.)*

---

## 4. App Entry & Global Styles (`frontend/src/`)

| File | Path | Meaning / What it does |
| --- | --- | --- |
| `main.jsx` | `frontend/src/main.jsx` | Application startup file. Loads local `@fontsource/dm-sans` and `@fontsource/playfair-display` font weights, imports `index.css`, wraps `<App />` in `<BrowserRouter>` and `<StoreProvider>`, and renders into `#root`. |
| `App.jsx` | `frontend/src/App.jsx` | Central React Router table mapping every URL path to its page inside `src/pages/`, adds `ScrollToTop` on navigation, redirects `/discover` -> `/collections` and `/help` -> `/support`, and mounts `<ToastBanner />` and `<SpeedInsights />` (`@vercel/speed-insights/react`). |
| `index.css` | `frontend/src/index.css` | Imports Tailwind CSS (`@import "tailwindcss";`), defines luxury dark obsidian (`#131313`) and royal gold (`#f2ca50` / `#d4af37`) `@theme inline` tokens, font families, and base `html`/`body` styles. |

---

## 5. Route Pages (`frontend/src/pages/`)

Every URL in the website renders one `.jsx` file from `frontend/src/pages/`:

| File | Route URL(s) | Meaning / What it does |
| --- | --- | --- |
| `HomePage.jsx` | `/` | Main storefront landing page featuring rotating `HERO_SLIDES` banner, **Explore Pieces**, and **Best Sellers** product grids. |
| `CollectionsPage.jsx` | `/collections` *(and `/discover` redirect)* | Browseable & searchable catalog page with category pills (`All`, `Resin`, `Kundan`, `Bridal`, `Decor`) filtering both collections and individual products. |
| `ProductPage.jsx` | `/product` & `/product/:slug` | Reads the `:slug` URL parameter (defaulting to `"maharani-kundan-choker"`) and renders `<ProductDetailClient />`. |
| `WishlistPage.jsx` | `/wishlist` | Displays saved wishlist items with remove buttons, prices formatted in INR, and quick **Add to Bag** actions. |
| `CartPage.jsx` | `/cart` | Shopping bag screen with `<CartItemCard />` quantity controls, promo code input (`ROYAL10`), `<OrderSummaryCard />`, and shipping address update form. |
| `CheckoutPage.jsx` | `/checkout` & `/checkout?mode=buy-now` | Multi-step checkout supporting both Bag checkout and Buy Now flow, with shipping address dialog, payment method selector dialog, promo discount summary, and order placement. |
| `OrderReviewPage.jsx` | `/order-review` | Order confirmation & invoice review page for a newly placed or selected order (`?orderId=...`). |
| `OrdersPage.jsx` | `/orders` | Member Order History page displaying active order tracking steps (`Order Placed`, `Processed`, `Shipped`, `Delivered`), status filter pills (`Processed`, `Delivered`, `Canceled`), and past orders. |
| `LoyaltyPage.jsx` | `/loyalty` | 10-Stamp Royal Loyalty Club page combining `<StampCard />`, QR member modal, `<RewardsList />`, and points activity history. |
| `ProfilePage.jsx` | `/profile` | Member hub showing Royal Member ID, avatar, tier, loyalty points, saved email/phone/address, sign-in prompt if signed out, and quick links to Orders, Wishlist, Edit Profile, Loyalty, Support, and Contact. |
| `EditProfilePage.jsx` | `/profile/edit` | Form to update full name, member photo (resized in browser), email address (with 6-digit OTP verification via `/api/profile/verify-email`), phone number, and shipping address. |
| `SignInPage.jsx` | `/login` & `/signin` | Wrapper page rendering `<SignInClient />`. |
| `SignUpPage.jsx` | `/signup` | Wrapper page rendering `<SignUpClient />`. |
| `ForgotPasswordPage.jsx` | `/forgot-password` | Password recovery flow: verifies registered email with 6-digit Gmail OTP via `<EmailOtpBox />` and updates the password. |
| `ContactPage.jsx` | `/contact` | Contact & Social Studio page showing direct contact cards, `<AtelierInquiryForm />`, studio location/hours, and featured Instagram card (`@aaa_galaxy_art`). |
| `SupportPage.jsx` | `/support` *(and `/help` redirect)* | Concierge Care Center with self-service quick links (`/orders`, `/loyalty`, `/cart`, `/forgot-password`), direct contact cards, `<SupportFaqAccordion />`, and support ticket form. |
| `TestPage.jsx` | `/test` | Connection diagnostic page checking row counts for Supabase `products`, `collections`, and `loyalty_rewards`, current auth user, and Express `/api/health`. |
| `NotFoundPage.jsx` | `*` *(unmatched URLs)* | Branded 404 **Piece Not Found** page with links back to Home, Collections, and Support. |

---

## 6. UI & Feature Components (`frontend/src/components/`)

### Layout & Navigation (`frontend/src/components/layout/`)
| File | Path | Meaning / What it does |
| --- | --- | --- |
| `app-header.jsx` | `frontend/src/components/layout/app-header.jsx` | Sticky top bar (`AppHeader`) with desktop navigation (`Home`, `Collections`, `Wishlist`, `Loyalty`, `Orders`), search/share actions, cart badge counter, profile button, and mobile drawer toggle. |
| `mobile-drawer.jsx` | `frontend/src/components/layout/mobile-drawer.jsx` | Slide-out glassmorphic navigation menu (`MobileDrawer`) for mobile/tablet viewports showing member info, routes, Sign In / Log Out actions, and studio contact details. |
| `app-footer.jsx` | `frontend/src/components/layout/app-footer.jsx` | Global footer (`AppFooter`) containing AAA Galaxy brand story, Instagram pill link, quick navigation links, and contact details. |
| `toast-banner.jsx` | `frontend/src/components/layout/toast-banner.jsx` | Floating pill notification (`ToastBanner`) at the bottom center of the screen displaying `toastMessage` from `useStore()`. |

### Authentication (`frontend/src/components/auth/`)
| File | Path | Meaning / What it does |
| --- | --- | --- |
| `auth-shell.jsx` | `frontend/src/components/auth/auth-shell.jsx` | Shared dark-glassmorphic layout (`AuthShell`) with editorial atelier panel used by Sign In, Sign Up, and Forgot Password. |
| `signin-client.jsx` | `frontend/src/components/auth/signin-client.jsx` | Complete Sign In UI (`SignInClient`) supporting Password login, Email OTP passwordless login, Demo Member sign-in, and `?next=` redirect handling. |
| `signup-client.jsx` | `frontend/src/components/auth/signup-client.jsx` | Member Registration UI (`SignUpClient`) supporting avatar upload, profile fields, shipping address, password setup, and 6-digit email OTP verification before account creation. |

### Store & Product (`frontend/src/components/store/`)
| File | Path | Meaning / What it does |
| --- | --- | --- |
| `product-card.jsx` | `frontend/src/components/store/product-card.jsx` | Storefront product tile (`ProductCard`) with hover lift, image link to `/product/:slug`, rating badge, INR price, and quick **Add to Bag** feedback. |
| `product-detail-client.jsx` | `frontend/src/components/store/product-detail-client.jsx` | Full product showcase (`ProductDetailClient`) showing craftsmanship specs (`base`, `setting`, `finish`), wishlist toggle, share button, **Add to Bag**, and **Buy Now**. |

### Cart & Checkout (`frontend/src/components/cart/` & `frontend/src/components/checkout/`)
| File | Path | Meaning / What it does |
| --- | --- | --- |
| `cart-item-card.jsx` | `frontend/src/components/cart/cart-item-card.jsx` | Single line-item card (`CartItemCard`) for `/cart` with thumbnail link, `+/-` quantity controls, and remove button. |
| `order-summary-card.jsx` | `frontend/src/components/cart/order-summary-card.jsx` | Price breakdown box (`OrderSummaryCard`) displaying itemized totals, subtotal, applied promo discount, shipping, and final payable amount. |
| `checkout-stepper.jsx` | `frontend/src/components/checkout/checkout-stepper.jsx` | 3-step visual progress bar (`CheckoutStepper`: `Shipping` -> `Payment` -> `Review`) used in Checkout and Order Review. |
| `address-dialog.jsx` | `frontend/src/components/checkout/address-dialog.jsx` | Popup modal (`AddressDialog`) allowing the shopper to edit recipient name, street address, and city/state/PIN during checkout. |
| `payment-dialog.jsx` | `frontend/src/components/checkout/payment-dialog.jsx` | Popup modal (`PaymentDialog`) listing `PAYMENT_OPTIONS` so users can switch payment methods on `/checkout`. |

### Loyalty (`frontend/src/components/loyalty/`)
| File | Path | Meaning / What it does |
| --- | --- | --- |
| `stamp-card.jsx` | `frontend/src/components/loyalty/stamp-card.jsx` | 10-slot gold loyalty stamp grid (`StampCard`) with animations and QR member pass button. |
| `rewards-list.jsx` | `frontend/src/components/loyalty/rewards-list.jsx` | Displays redeemable loyalty perks (`RewardsList`), showing required points, how many points remain, and **Redeem** action button. |

### Support & Contact (`frontend/src/components/support/`)
| File | Path | Meaning / What it does |
| --- | --- | --- |
| `contact-support-sections.jsx` | `frontend/src/components/support/contact-support-sections.jsx` | Exports `DirectContactCards` (Phone, Email, Instagram cards), `SupportFaqAccordion` (searchable FAQ list), and `AtelierInquiryForm` (submits support tickets to `POST /api/support` via `apiFetch`). |

### Motion Helpers (`frontend/src/components/motion/`)
| File | Path | Meaning / What it does |
| --- | --- | --- |
| `luxury-motion.jsx` | `frontend/src/components/motion/luxury-motion.jsx` | Shared Framer Motion wrappers (`LuxuryFadeIn`, `LuxuryStagger`, `LuxuryStaggerItem`) for consistent page entrance animations. |

### Base UI Primitives (`frontend/src/components/ui/`)
| File | Path | Meaning / What it does |
| --- | --- | --- |
| `badge.jsx` | `frontend/src/components/ui/badge.jsx` | Styled pill tag (`Badge`, `badgeVariants`) with `goldSolid`, `goldOutline`, `muted`, and `pill` styles. |
| `button.jsx` | `frontend/src/components/ui/button.jsx` | Reusable button primitive (`Button`, `buttonVariants`) built with Radix `Slot` and `cva` variants (`gold`, `goldBright`, `outlineGold`, `softGold`, `outlineMuted`, `ghost`). |
| `card.jsx` | `frontend/src/components/ui/card.jsx` | Dark surface card building blocks (`Card`, `CardHeader`, `CardTitle`, `CardContent`). |
| `dialog.jsx` | `frontend/src/components/ui/dialog.jsx` | Accessible modal dialog components (`Dialog`, `DialogTrigger`, `DialogPortal`, `DialogClose`, `DialogOverlay`, `DialogContent`, `DialogTitle`, `DialogDescription`) built on `@radix-ui/react-dialog`. |
| `input.jsx` | `frontend/src/components/ui/input.jsx` | Dark themed `<input>` wrapper (`Input`) with gold focus border. |
| `separator.jsx` | `frontend/src/components/ui/separator.jsx` | Horizontal or vertical divider (`Separator`) powered by `@radix-ui/react-separator`. |
| `sheet.jsx` | `frontend/src/components/ui/sheet.jsx` | Slide-in side sheet (`Sheet`, `SheetTrigger`, `SheetClose`, `SheetPortal`, `SheetOverlay`, `SheetContent`, `SheetTitle`) used for menus/drawers. |
| `textarea.jsx` | `frontend/src/components/ui/textarea.jsx` | Dark themed multi-line `<textarea>` (`Textarea`) matching `Input` styling. |

---

## 7. Global State & Hooks (`frontend/src/context/`)

| File | Path | Meaning / What it does |
| --- | --- | --- |
| `store-context.jsx` | `frontend/src/context/store-context.jsx` | Main React Context (`StoreProvider` & `useStore()`). Manages guest `localStorage` state (`aaa-galaxy-guest-v1`), loads Supabase catalog & authenticated user state, syncs orders/loyalty/cart/wishlist, and combines auth + cart hooks. |
| `use-auth-actions.js` | `frontend/src/context/use-auth-actions.js` | Hook providing `updateProfile`, password/OTP sign-in, sign-up, sign-out, account existence checks, and password reset by calling Supabase Auth + Express `/api/auth/*` endpoints via `apiFetch`. |
| `use-cart-wishlist.js` | `frontend/src/context/use-cart-wishlist.js` | Hook managing `addToCart`, quantity updates, cart removal, promo codes, and wishlist toggles synced with Supabase tables when signed in. |

---

## 8. Data, Helpers, API & Supabase Client (`frontend/src/lib/`)

| File | Path | Meaning / What it does |
| --- | --- | --- |
| `site-config.js` | `frontend/src/lib/site-config.js` | Plain JS config exporting `HERO_SLIDES`, `BRAND_CONTACT`, `SUPPORT_FAQS`, `SUPPORT_TOPICS`, `PAYMENT_OPTIONS`, and `formatINR`. Best file to edit store copy or contact info. |
| `data.js` | `frontend/src/lib/data.js` | Exports fallback `PRODUCTS`, `COLLECTIONS`, `INITIAL_REWARDS`, `INITIAL_PROFILE`, and re-exports everything from `site-config.js` plus slug lookup (`getProductBySlug`). |
| `api-client.js` | `frontend/src/lib/api-client.js` | Exports `apiFetch(path, options)`, which wraps `fetch()` with `VITE_API_BASE_URL` and automatically injects the signed-in user's Supabase `Authorization: Bearer <access_token>` header when calling the Express backend. |
| `image-upload.js` | `frontend/src/lib/image-upload.js` | Exports `readResizedAvatarFile(file)`, validating uploaded images and resizing/compressing them in an HTML canvas (max `320px`, JPEG quality `0.85`) into a lightweight data URL. |
| `utils.js` | `frontend/src/lib/utils.js` | Exports `cn(...inputs)` combining `clsx` and `tailwind-merge` so Tailwind classes override cleanly. |
| `supabase/client.js` | `frontend/src/lib/supabase/client.js` | Exports singleton `createClient()` using `@supabase/supabase-js` and `VITE_SUPABASE_*` / `NEXT_PUBLIC_SUPABASE_*` environment variables. |
| `supabase/store-api.js` | `frontend/src/lib/supabase/store-api.js` | Helper module (`fetchPublicCatalog`, `fetchUserStoreState`, `mergeGuestShoppingData`, `uploadAvatarDataUrlBrowser`, `formatDbDateLabel`) mapping Supabase rows into frontend state and uploading browser avatars to Supabase Storage. |
| `supabase/auth-helpers.js` | `frontend/src/lib/supabase/auth-helpers.js` | Exports browser-safe `parseShippingAddress(rawAddress)` to split a comma-separated address into street line + city/PIN. |

---

## 9. Email OTP Frontend Module (`frontend/src/otp/`)

*(Note: The Gmail SMTP Nodemailer sending & secret verification logic runs on the Express backend inside `backend/src/otp/`.)*

| File | Path | Meaning / What it does |
| --- | --- | --- |
| `client.js` | `frontend/src/otp/client.js` | Browser API wrappers (`requestEmailOtp`, `confirmEmailOtp`, `fetchOtpStatus`) calling Express `/api/otp/*` via `apiFetch`, plus validation re-exports. |
| `use-email-otp.js` | `frontend/src/otp/use-email-otp.js` | React hook (`useEmailOtp(purpose)`) managing 6-digit OTP digits state, expiry display, resend cooldown timer, send action, and verify action. |
| `validation.js` | `frontend/src/otp/validation.js` | Shared pure JS validators & formatters: `OTP_PURPOSES`, `normalizeEmail`, `isValidEmail`, `isValidOtpPurpose`, `sanitizeOtpCode`, `isValidSixDigitOtp`, and `maskEmail`. |
| `components/email-otp-box.jsx` | `frontend/src/otp/components/email-otp-box.jsx` | Reusable 6-box OTP digit input component (`EmailOtpBox`) supporting full-code paste, keyboard navigation, countdown text, and Resend / Verify buttons. |
| `README.md` | `frontend/src/otp/README.md` | Original architecture reference notes written for the Email OTP service *(note: references the older Next.js `.ts` file names prior to the Express/React split)*. |

---

## 10. Static Media & Database Scripts

### Images (`frontend/public/images/`)
Served directly at `/images/<filename>` (not processed through bundler imports):
- **Branding & Misc:** `logo-a.png` (AAA Galaxy circular crest & favicon), `hero-banner.jpg` (main storefront hero banner), `loyalty-stamp.jpg`, `avatar-ananya.jpg`
- **Catalog / Products:** `chandbali-kundan-earrings.png`, `galaxy-resin-set.png`, `maharani-kundan-bracelet.png`, `maharani-kundan-choker.png`, `maharani-choker-detail.jpg`, `midnight-clock-home.jpg`, `royal-noor-choker-home.jpg`
- **Discover / Collections Cards:** `discover-bridal-edit.jpg`, `discover-dining-decor.jpg`, `discover-resin-studio.jpg`, `discover-royal-kundan.jpg`
- **Wishlist Thumbnails:** `wishlist-choker.jpg`, `wishlist-clock.jpg`, `wishlist-emerald-platter.jpg`

### Supabase Seed & RPC Script (`frontend/supabase/`)
- `frontend/supabase/02_seed_and_rpcs.sql` — Idempotent SQL script to run in Supabase Dashboard -> **SQL Editor**. Seeds initial products, collections, and loyalty rewards, creates profile auto-provisioning / order / loyalty RPC functions, and configures `avatars` storage bucket policies.

---

## 11. Where the Removed Next.js Server Code Moved (`backend/`)

After removing Next.js from `frontend/`, all `/api/*` server endpoints live in the sibling `backend/` folder (`c:\Users\acer\Documents\Antigravity\AAA Galaxy\backend\`) powered by Express:
- `backend/src/server.js` — Express server entry (`PORT=5000`, CORS, JSON parser, `/api/health`)
- `backend/src/config/env.js` — Loads `.env.local` / `.env` from `backend/` or falls back to `frontend/.env.local`
- `backend/src/routes/` — Express routers (`auth.js`, `otp.js`, `orders.js`, `loyalty.js`, `profile.js`, `support.js`)
- `backend/src/otp/` — Server-side Gmail SMTP Nodemailer OTP generator, HMAC hashing, templates, and rate limiter
- `backend/src/lib/` — Server-side Supabase anon/user/admin clients and avatar upload helpers
