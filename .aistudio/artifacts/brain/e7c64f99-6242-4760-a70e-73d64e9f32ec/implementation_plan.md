# Revora — Complete 1:24 Die-Cast Scale Models Storefront Demo

A full-featured, production-grade React e-commerce storefront for **Revora**, transforming the single-file prototype into a fluid, animated collector showcase with enriched vehicle telemetry, an interactive exhaust-mist/LED/engine-sound simulator, side-by-side model comparison, saved Garage wishlist, multi-currency automatic bundle pricing, and a complete simulated checkout with order tracking.

---

## User Review & Critical Decisions

> [!IMPORTANT]
> Because the clarifying step was interrupted, this plan adopts the recommended defaults below. Please review and approve to begin building, or request changes to any choice:

- **Visual Theme & Imagery (Recommended Default)**: Preserve Revora's signature obsidian-black (`#000000` / `#0B0B0D`) and racing-crimson (`#C8102E`) aesthetic using the authentic Shopify product photography from your attached prototype, paired with a bespoke studio vector showroom render for the upcoming Orange Track Hypercar variant and resilient fallbacks.
- **Animation & Motion Direction (Recommended Default)**: **Precision Automotive Motion** powered by `motion` — crisp spring-physics drawers/sheets, smooth route transitions, staggered catalog reveals, hover card elevation, animated cart badge pulses, and fluid tab/variant indicators (all honoring `prefers-reduced-motion`).
- **Enriched Data & Interactive Demo Features (Recommended Default)**:
  - **Interactive Showroom Simulator** on every product page: toggle animated cool-water exhaust mist particles, illuminated LED headlight/taillight glow overlays, and synthesized Web Audio engine startup/rev notes tailored to each car's engine class (V12, V16, V8 Muscle, Turbo JDM, Twin-Turbo Sedan).
  - **Expanded Collector Dataset**: Adds vehicle categories (Hypercar, Supercar, JDM, Muscle, Retro, Armored), detailed technical spec sheets (scale, exact dimensions, alloy weight, chassis build, battery/tank runtime, opening panels, edition run numbers), 12+ attributed collector reviews, and expanded FAQs.
  - **Collector Garage & Side-by-Side Compare**: Save favorite models to a persistent Garage drawer/view and compare up to 3 models across specs, finishes, weight, and features.
  - **Simulated Multi-Step Checkout & Order Tracking**: Complete demo checkout flow (shipping details, payment method selector, instant order confirmation receipt with order ID, and live order history inside My Account).
- **Persistence Strategy (Recommended Default)**: Browser `localStorage` for instant, zero-friction persistence across sessions (cart, currency, saved Garage items, comparison tray, simulated order history, and privacy preferences) with no login wall required.

---

## 1. Overview & Core Concept

- **What It Does**: Delivers a complete direct-to-consumer collector e-commerce demo for Revora's 11 flagship 1:24 die-cast scale models. Shoppers can browse and filter the full catalog, inspect studio photography and interactive hardware features (cool-water exhaust mist, LEDs, engine sound), mix-and-match models to unlock automatic 15% bundle savings across 6 currencies, compare specs, save favorites to their Garage, and complete an end-to-end simulated checkout.
- **Target Audience / Persona**: Automotive enthusiasts, desk-setup builders, and die-cast scale collectors looking for tactile, feature-rich display models.
- **Key Value**: Elevates a static HTML wireframe into an engaging, responsive showroom where the product's signature physical gimmicks (mist, lights, sound) and bundle value proposition can actually be experienced directly in the browser.

---

## 2. User Experience & Visual Design

### Key User Flows

1. **Discovery & Showroom Hero (`/`)**: Visitors land on a high-impact dark editorial hero showcasing the flagship **Revora V12 Chrome** with animated mist ambiance and immediate routes to all 11 models or the 2-Car Bundle. Below the hero sit a streamlined 3-pillar value strip, a curated featured showcase grid, an interactive "How the Tech Works" showcase (Mist · LEDs · Sound), and verified collector reviews.
2. **Catalog Filtering & Quick Selection (`/collections/all-models`, `/collections/all`, `/search`)**: Shoppers filter by availability (`All`, `In Stock`, `Has Sold-Out Finishes`), vehicle class (`Hypercar`, `Supercar`, `JDM`, `Muscle`, `Classic & Special`), and live-converted price range, sort by Featured / A–Z / Z–A / Price, toggle grid density, quick-add single-finish cars, or open a slide-up Finish Selector sheet for multi-finish cars.
3. **Product Detail & Interactive Feature Simulator (`/products/:handle`)**:
   - Sticky gallery on the left with high-res swipe/thumbnail navigation, full-screen zoom lightbox, and an **Interactive Demo Bar** (`Trigger Mist`, `Toggle LEDs`, `Rev Engine`) that plays real-time visual vapor particles, light bloom, and Web Audio engine revs right on the showcase stage.
   - Contiguous purchase module on the right: title, tabular pricing, finish swatches (clearly labeling out-of-stock finishes), 1-car vs. 2+-car automatic 15% bundle cards, quantity stepper, delivery ETA, and primary CTA—backed by a smart sticky bottom bar on mobile when scrolled past the main button.
   - Below the fold: structured technical specification grid, 7 collapsible product accordions, V12 Chrome 3-column craftsmanship feature, horizontal cross-sell strip, FAQ, and attributed collector reviews.
4. **Garage Wishlist & Side-by-Side Comparison**: Heart/Garage button on any card or product page saves models to the collector's Garage; a Compare toggle lets shoppers inspect up to 3 models side-by-side in a structured specification matrix.
5. **Cart, Automatic Bundle Pricing & Simulated Checkout (`/cart` + Slide-Over Drawer)**: Adding any 2+ models or finishes automatically unlocks the 15% bundle tier (`CA$97.75` each / `CA$195.50` for 2, converted accurately to USD, GBP, EUR, AUD, or JPY). Checkout launches an interactive multi-step demo flow (Contact/Shipping -> Payment Method preview -> Order Confirmed receipt `#REV-XXXX` with shipment tracking timeline) saved directly to `/account`.
6. **Support, Policies & Account Pages**: Complete working views for FAQ, About, Shipping & Delivery, Contact (validated form), Account & Order History, Privacy Choices (persisted opt-out), Privacy Policy, Refund Policy, Shipping Policy, Terms of Service, and 404 recovery.

### Visual Identity & Theme

- **Aesthetic Direction**: Dark automotive gallery — precision-machined, sharp architectural edges (`0px` structural framing paired with crisp hairline borders), zero clutter, letting metallic paint finishes and photography command attention.
- **Color Palette & Mood** (60-30-10 discipline):
  - *Canvas (60%)*: Pure obsidian `#000000` (`--bg`) and deep graphite `#0B0B0D` (`--surface`).
  - *Structural Surfaces (30%)*: Elevated dark slate `#141418` (`--surface-2`), `#1C1C22` (`--surface-3`), hairline dividers `#26262E` (`--border`), crisp off-white primary copy `#EDEEF1`, and muted titanium `#A4A8B4`.
  - *Accent Budget (10%)*: Racing crimson `#C8102E` (`--accent-red`) reserved strictly for high-intent discount highlights, active bundle indicators, and cart badge; crisp `#FFFFFF` primary CTA contrast; emerald `#4ADE80` paired with explicit text labels for unlocked bundle/stock confirmations.
- **Typography & Hierarchy**:
  - *Display*: `Exo 2` (Bold 700 / ExtraBold Italic 800 for brand wordmark & hero headings, `text-wrap: balance`).
  - *Body*: `Manrope` (400 / 600 / 700, 15px–16px comfortable measure with optical compensation on dark surfaces).
  - *Specs & Pricing*: `Chakra Petch` + `tabular-nums` strictly for prices, scale dimensions, SKUs, and technical telemetry.
- **Component Styling & Restraint**:
  - Clean unboxed inline metadata separated by `·` (no pill badge spam on cards; at most one subtle discount or stock label).
  - Single-line top navigation controls (`whitespace-nowrap shrink-0`), slim pausable announcement marquee (`36px`), and mobile sticky chrome strictly capped below 15% of viewport height.

### Interactive Feedback & Motion

- **Page & Section Choreography**: Smooth route fade/slide-up transitions (`220ms`), staggered catalog card entrances, and `layoutId` spring underlines for active nav/filter tabs.
- **Tactile Micro-Interactions**: Crisp 2px card lift with subtle border brightening on hover, interactive finish swatch preview switching directly on cards, spring-animated cart count bump on add-to-cart, and smooth height/opacity accordion transitions.
- **Showroom Simulator Effects**: GPU-composited (`transform`/`opacity`) translucent vapor plumes rising from the rear exhaust position, radial LED headlight/taillight bloom overlays, and zero-dependency Web Audio API engine synthesis (with mute/stop safety and `prefers-reduced-motion` static fallback).
- **Resilient States**: Empty cart/search/filter recovery states with one-click reset, inline form validation errors, confirmation toasts, and styled fallback visuals if any external image fails to load.

---

## 3. Key Product Decisions & Trade-Offs

- **Decision 1: Client-Side Hash Routing in React**
  - *Chosen Approach*: Keep all 18+ canonical routes (`#/`, `#/collections/all-models`, `#/products/:handle`, `#/cart`, `#/account`, `#/policies/*`, etc.) synchronized via a lightweight custom React hash router hook.
  - *Why*: Matches every URL structure in the attached Revora prototype, supports deep linking and browser back/forward seamlessly inside iframe sandboxes, and avoids server-rewrite 404 issues.
  - *Alternatives Considered*: Browser History API routing (risks 404 on hard reloads in static/iframe hosts).

- **Decision 2: Synthesized Web Audio Engine Preview + CSS/Canvas Exhaust Mist**
  - *Chosen Approach*: Build an interactive client-side engine sound synthesizer (Web Audio API sawtooth/triangle harmonic oscillators with low-pass filter sweep tailored per engine type: V12, V16, V8 Muscle, Inline-6 JDM, Armored Turbine) paired with animated GPU-composited mist particles and LED glow overlays on the PDP stage.
  - *Why*: Delivers a memorable, zero-latency interactive demonstration of Revora's core selling points without external audio CDN dependencies that could fail or lag.
  - *Alternatives Considered*: Static text descriptions only (misses the chance to make the demo feel alive).

- **Decision 3: Browser-Local Persistence (`localStorage`) for Full Demo Continuity**
  - *Chosen Approach*: Persist cart items, selected currency, Garage wishlist, comparison list, simulated orders, demo user session, and privacy opt-out in `localStorage`.
  - *Why*: Enables immediate exploration, checkout simulation, and order tracking with zero signup friction.
  - *Alternatives Considered*: Firebase Firestore + Auth (adds provisioning and sign-in friction unnecessary for a storefront prototype).

---

## 4. Technical Architecture & Data Strategy *(Technical Reference)*

### Architecture & Component Diagram

```text
┌────────────────────────────────────────────────────────────────────────────┐
│                         Revora Storefront Shell                            │
│  ┌──────────────────────────────────────────────────────────────────────┐  │
│  │  StoreContext (localStorage-synced)                                  │  │
│  │  • Cart & Bundle Pricing Engine   • Active Currency (6 FX Rates)     │  │
│  │  • Garage Wishlist & Compare (≤3) • Simulated Orders & Demo Account  │  │
│  │  • Hash Router & Active Overlay   • Toast Notification Queue         │  │
│  └───────────────────────────────┬──────────────────────────────────────┘  │
│                                  │                                         │
│  ┌───────────────────────────────▼──────────────────────────────────────┐  │
│  │  Persistent Chrome                                                   │  │
│  │  AnnouncementMarquee · StickyHeader (Nav, Currency, Search, Garage,  │  │
│  │  Account, Cart) · SiteFooter (Newsletter, Policies) · ToastBanner    │  │
│  └───────────────────────────────┬──────────────────────────────────────┘  │
│                                  │                                         │
│  ┌───────────────────────────────▼──────────────────────────────────────┐  │
│  │  Animated Route Views (AnimatePresence)                              │  │
│  │  ├─ HomeView          (Hero, Value Strip, Tech Demo, Featured, Revs) │  │
│  │  ├─ CollectionView    (Filter/Sort Bar, Grid Toggle, ProductCards)   │  │
│  │  ├─ ProductDetailView (Gallery + Mist/LED/Sound Sim, Bundle, Specs)  │  │
│  │  ├─ CartView          (Full Line Items, Bundle Upsell, Summary)      │  │
│  │  ├─ SearchView        (Live Query, Suggestions, Catalog Grid)        │  │
│  │  ├─ AccountView       (Demo Sign-In, Order History, Saved Garage)    │  │
│  │  └─ Info & PolicyViews(FAQ, About, Shipping, Contact, Policies, 404) │  │
│  └───────────────────────────────┬──────────────────────────────────────┘  │
│                                  │                                         │
│  ┌───────────────────────────────▼──────────────────────────────────────┐  │
│  │  Accessible Overlays & Drawers (Focus Trap + Escape + Scroll Lock)   │  │
│  │  CartDrawer · CheckoutModal · SearchModal · MobileMenuDrawer         │  │
│  │  QuickFinishSheet · FilterSheet · CompareModal · GarageDrawer        │  │
│  │  ZoomLightbox · RegionCurrencySheet                                  │  │
│  └──────────────────────────────────────────────────────────────────────┘  │
└────────────────────────────────────────────────────────────────────────────┘
```

### Data Model & State

- **Product & Variant Catalog**: 11 canonical Revora models (`muscle-coupe`, `autobahn-sedan`, `jdm-widebody`, `v12-supercar`, `mist-supercar`, `v16-hyper-gt`, `track-hypercar`, `night-tank`, `80s-wedge`, `street-legend`, `drift-coupe`), each enriched with:
  - Category/series, edition number, engine audio profile (`v12`, `v16`, `v8`, `turbo6`, `turbine`), structured dimensions (`lengthMm`, `widthMm`, `heightMm`, `weightG`), opening panels list, battery/tank specs, delivery ETA, gallery highlights, and per-variant SKU, finish name, hex swatch, stock flag, and image URL.
- **Pricing & Bundle Engine**: Single source of truth computing regular price (`CA$174.99`), sale price (`CA$114.99`), automatic 2-car bundle (`CA$195.50` total / `CA$97.75` each), 3+ car 15% bundle discount, total savings percentage, and FX conversion across `CAD`, `USD`, `GBP`, `EUR`, `AUD`, and `JPY` (zero-decimal formatting).
- **Simulated Orders & Collector State**:
  - `cart`: Array of `{ handle, title, finish, sku, qty, colorHex, image, missingMedia }`.
  - `garage`: Array of saved product handles.
  - `compare`: Array of up to 3 product handles.
  - `orders`: Array of simulated orders `{ id, createdAt, status, items, currencyCode, totalDisplay, shippingAddress, trackingSteps }`.

### Interactive Component & State Mapping

| User Interaction | Target State Mutation | Visual & UX Outcome |
| :--- | :--- | :--- |
| Select Finish Pill / Swatch | Updates active variant index on PDP or card preview | Cross-fades gallery image, updates SKU/stock label, disables CTA if sold out |
| Click `Trigger Mist` / `LEDs` / `Rev Engine` | Toggles simulator flags & invokes Web Audio engine synth | Renders animated exhaust vapor particles, LED headlight/taillight glow, and realistic engine rev audio |
| Select 2-Car Bundle / Step Qty | Updates PDP quantity (`1` vs `2+`) | Recalculates unit price, 15% savings badge, primary CTA, and sticky bottom bar in place |
| Add to Cart / Step Cart Qty | Mutates `cart` & persists to `localStorage` | Pulses header cart badge, shows toast, opens Cart Drawer with live bundle progress bar |
| Complete Checkout Modal | Validates shipping form, creates order record, clears cart | Transitions to animated Order Confirmed receipt (`#REV-...`) and appends order to Account History |
| Filter / Sort / Search | Updates availability, category, price range, sort key, or query | Re-computes catalog with smooth layout animation and removable active filter chips |
| Switch Currency | Updates active currency & converts active price filter bounds | Instantly updates all prices across cards, PDP, cart, and checkout summary |
| Toggle Compare / Garage | Adds/removes handle in `compare` (max 3) or `garage` | Updates floating compare bar / Garage drawer counter with instant spec comparison table |
