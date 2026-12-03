# Product Requirements Document (PRD): ACE ÓNIBÁTÀ Digital Showroom (v2.1)

| Attribute | Specification |
| :--- | :--- |
| **Brand Name** | ACE ÓNIBÁTÀ (`Ace Onibata`) |
| **Tagline** | *Step in STYLE* |
| **Document Version** | 2.1 (Brand-Aligned & Audit-Hardened) |
| **Primary Goal** | Launch a distinctive, sub-2s mobile-first footwear showcase that converts TikTok, Instagram Reels, and X traffic into structured WhatsApp orders |
| **Order Destination** | Owner's WhatsApp (`https://wa.me/2347031451186`) with auto-generated Order Reference IDs |
| **Verified Social Channels** | TikTok (`@ace.onibata`), Instagram (`@aceonibata`), X (`@ace_onibata`) |
| **Visible Price Anchor** | Starting around `₦29,999` (charm pricing verified from brand catalog) |
| **Architecture** | Static frontend (zero backend required), local asset-driven catalog, cookieless analytics |
| **Hosting & Security** | Vercel or Netlify (Free Tier) with forced HTTPS and custom domain (`aceonibata.com`) |
| **Regulatory Scope** | NDPC (NDPA 2023 & GAID 2025), FCCPC, NRS (Nigeria Tax Act 2025), and ARCON |

---

## 1. Executive Summary & Brand Positioning

**ACE ÓNIBÁTÀ** must stand apart from generic vendor link-in-bio stores and crowded e-commerce templates. The website will operate as a **modern Afro-editorial footwear showroom** built around three confirmed brand strengths:

1. **Streetwear ↔ Native Versatility:** Showcase how the exact same footwear silhouettes pair seamlessly with both everyday streetwear (tees, denim, caps) and Nigerian native attire (kaftans, agbada, fila).
2. **Signature Two-Tone & Hardware Craft:** Highlight the brand's unmistakable visual cues—bold **Upper / Footbed** color blocking, `ACE`-stamped cushioned footbeds, metallic buckle/stud accents, and branded matte-black and white shoeboxes.
3. **Unisex & His & Hers Couple Appeal:** Capture high-value gift, anniversary, and owambe orders through a dedicated **His & Hers Couple Bundle** flow pairing men's rounded-toe and women's square-toe slides in a single WhatsApp order.

### Core Objectives
* **Zero-Friction Conversion:** Move a skeptical first-time buyer from landing on the hero to launching a structured, accurate WhatsApp order ticket in **under 90 seconds**.
* **Fit & Trust Assurance:** Eliminate sizing anxiety and vendor skepticism through a **Unisex Trace & Measure Size Finder (`EU 36–46`)**, upfront delivery/payment disclosures, a **"Worn & Boxed" Proof Gallery**, and a **Pre-Dispatch QC Clip** guarantee.
* **Low-Maintenance Operations:** Keep all products, prices, stock states, and local image paths inside a single catalog file so new drops can be added in under a minute with zero monthly platform fees.

---

## 2. Brand Direction, Visual Identity & Accessibility

### 2.1 WCAG AA Verified Color System
Derived directly from the official amber logo and physical matte-black/white shoeboxes. All foreground text must maintain a minimum **4.5:1 contrast ratio** against its background surface.

| Token Role | Color Name | Hex Value | Approved Usage |
| :--- | :--- | :--- | :--- |
| **Primary Canvas** | Warm Alabaster | `#F7F5F0` | Main page background, modals, light editorial sections |
| **Card Surface** | Box White | `#FFFFFF` | Clean product framing echoing the brand's white shoeboxes |
| **Editorial Dark** | Deep Obsidian | `#0F0F0E` | Hero contrast blocks, dark showcase strips, footer (echoing the matte-black shoeboxes) |
| **Primary Ink** | Charcoal Black | `#141413` | Headings, body copy, prices on light surfaces (17.2:1) |
| **Secondary Ink** | Muted Stone | `#4E4B46` | Subtitles, metadata, captions on light surfaces (8.1:1) |
| **Brand Signature** | Signature Amber Ochre | `#C57B0C` | Official logo mark, borders, icons, and text on **Deep Obsidian only** (~6.6:1 on dark; never body text on light) |
| **Interactive Accent** | Deepened Amber | `#8A5200` | Primary buttons, active filters, and clickable text links on light surfaces (~6.1:1 — AA Pass) |
| **In-Stock Badge** | Muted Sage | `#2E5A44` | *In Stock* availability indicators (7.4:1 on Alabaster) |
| **Lead-Time Badge** | Deepened Ochre | `#7A521E` | *Made to Order* / *Limited Drop* indicators (6.0:1 on Alabaster) |

### 2.2 Logo & Typography Direction
* **Official Logo Mark:** Footprint-inside-"A" emblem paired with uppercase `ACE ÓNIBÁTÀ`. Maintain three local asset variants matching physical packaging: **Amber Ochre** (primary), **Solid Black** (light headers/invoices), and **Solid White** (Deep Obsidian dark sections).
* **Typography Pairing:** Because the real wordmark uses a clean geometric uppercase sans-serif, pair modern geometric sans-serif typography (*Plus Jakarta Sans* or *Outfit*, `latin-ext` subset preloaded with `font-display: swap`) across headings and UI so the interface harmonizes with the logo rather than clashing with heavy serifs.
* **Diacritics & Currency Verification:** Explicitly verify crisp rendering of `ACE ÓNIBÁTÀ`, Yoruba dot-below glyphs (`Ọ`, `Ẹ`, `Ṣ`), and tabular numerals for Naira (`₦`) prices (`₦29,999`) with zero fallback glitches.

### 2.3 Layout & Mobile Ergonomics
* **Responsive Range:** Zero horizontal overflow or clipped modals across **375px** mobile screens through **1440px** desktop monitors.
* **Touch Targets:** Every clickable button, category chip, EU size pill, quantity stepper, swipe dot, and modal close icon must meet a minimum tap target of **44x44 px**.

---

## 3. Core User Journey (90-Second Conversion Funnel)

1. **Instant Arrival (under 2.0s on 4G):** Visitor taps the bio link from TikTok (`@ace.onibata`), Instagram (`@aceonibata`), or X (`@ace_onibata`) and immediately sees the flagship footwear hero, official logo, base city indicator, and **Explore Collection** CTA with zero pop-up blockers.
2. **Browse & Inspect:** Visitor filters across the **5 verified footwear categories**, swipes or taps alternate angles directly on mobile cards, and sees transparent pricing (`₦`), **Upper / Footbed** colorways, and stock status (*In Stock* vs. *Made to Order — X Days*).
3. **Configure & Verify Fit:** Visitor opens a pair (or a **His & Hers Couple Bundle**), checks verified material specs and toe profile (Rounded vs. Square), confirms exact unisex EU size (`36–46`) via the **Trace & Measure Size Finder**, adds an optional **Custom Note** (e.g., custom footbed color or wide-foot tweak), and taps **Add to Bag** or **Order This Pair**.
4. **Transparent WhatsApp Checkout:** Inside the Bag Drawer, the visitor reviews the subtotal, indicative delivery fee bands, payment expectations, and a one-line legal notice, enters **Full Name** and **Delivery City/State**, and launches a cleanly formatted, reference-numbered WhatsApp order ticket.

---

## 4. Page Architecture & Feature Specifications

### 4.1 Sticky Minimal Header
* **Left:** Official `ACE ÓNIBÁTÀ` footprint logo + wordmark linking to top.
* **Center / Mobile Menu:** Jump links for *Collection*, *His & Hers*, *Size Finder*, *Worn & Boxed*, and *Delivery & Policies*.
* **Right:** **Bag Button** with live item count badge.

### 4.2 Performance-Budgeted Editorial Hero
* **Mobile Viewports (under 1024px):** Loads a static, art-directed portrait WebP hero image (**under 150 KB**, high fetch priority) with subtle CSS reveal—no video download on cellular data.
* **Desktop Viewports (1024px and wider):** Progressively loads a muted, inline-playing showcase loop (**under 1.5 MB**) *only* when reduced-motion preferences and data-saver modes are off; otherwise falls back to a compressed desktop poster WebP (**under 180 KB**).
* **Above-the-Fold Content (3-Second Test):** Official brand identity, tagline (*Step in STYLE*), dual-styling subtitle (*Built for Streetwear & Native Attire*), origin city indicator, primary CTA (**Explore Collection**), and secondary CTA (**Find Your Size**).

### 4.3 Curated Collection Showcase
* **Interactive Filter Bar (5 Confirmed Categories + All):**
  * *All*
  * *His & Hers Sets*
  * *H-Cut Slides*
  * *Buckle & Hardware*
  * *Criss-Cross Palms*
  * *Classic & T-Strap*
* **4:5 Aspect-Ratio Product Cards:**
  * Explicit 4:5 container lock to prevent Cumulative Layout Shift (CLS).
  * Desktop swaps `main` photo to `alt` angle on hover; mobile provides tactile dot indicators and swipe/tap toggle.
  * Displays **Availability Badge**, **Product Name**, **Upper / Footbed Colorway Subtitle**, **Price (₦)**, and a **Select Size** trigger.

### 4.4 Product Detail Modal & Couple Bundle Builder
* **Multi-Angle Gallery:** Displays 2 to 4 clean, cropped 4:5 WebP photos (under 200 KB each, lazy-loaded).
* **Owner-Verified Specs:** Accurate material description (strictly verified with the owner), toe shape (`Rounded`, `Square`, or `His Rounded / Hers Square`), Upper/Footbed color split, and explicit crafting/dispatch lead time.
* **Standard Pair Mode:** Single **EU Size** selector (`36–46`) with disabled styling for sold-out sizes, **Colorway/Finish** selector, and inline *"Measure Your Foot"* link launching the Size Finder.
* **His & Hers Couple Bundle Mode:** When viewing a couple set, the modal automatically displays two side-by-side size pickers—**His Size (Rounded Toe, `EU 40–46`)** and **Hers Size (Square Toe, `EU 36–42`)**—packaging both sizes as one unified bundle item in the bag and WhatsApp ticket.
* **Custom Note Field (Optional):** Single-line input encouraging personalization (e.g., *"wide feet"*, *"swap footbed to oxblood"*, *"gift note inside box"*).
* **Unified Action Buttons:**
  * **Add to Bag:** Adds item and keeps browsing.
  * **Order This Pair / Order Set:** Adds item and immediately slides open the Bag Drawer so required customer details and delivery disclosures are never bypassed.

### 4.5 Interactive "Trace & Measure" Size Finder Modal (Unisex)
* **2-Step Instructions:** Plain-language guide showing how to place heel against a wall on paper, mark the longest toe, and measure in centimeters (`cm`).
* **Full-Range Unisex Input (`22.5 cm` to `31.5 cm`):** Covers women's and men's sizing (`EU 36` through `EU 46`) plus a **Foot Width** toggle (*Standard* vs. *Wide*).
* **Graceful Edge-Case Handling:** Empty, non-numeric, or out-of-range values (below `22.5 cm`, above `30.5 cm`, or wide-foot EU 46+) display clear inline guidance with a direct custom-sizing WhatsApp prompt.

### 4.6 Trust, Visual Proof & Delivery Strip ("The Ónibátà Standard" + "Worn & Boxed")
Combines real social proof with four upfront trust guarantees:
* **"Worn & Boxed" Visual Strip:** Curated 3-to-4-tile visual proof row showing real customers unboxing Ace Onibata pairs in both **streetwear** and **native attire**, alongside close-ups of the branded white and matte-black shoeboxes and `ACE`-stamped insoles.
* **Four Trust Pillars:**
  1. **Pre-Dispatch QC Clip:** Real-time WhatsApp video of your exact finished pair before sealing the box.
  2. **Clear Payment Terms:** Transparent payment rules stated upfront (confirmed with owner: bank transfer details shared on WhatsApp after stock/size confirmation, plus deposit policy for Made-to-Order pairs).
  3. **7-Day Size Exchange:** Unworn pairs in original branded box qualify for a size swap within 7 days of delivery.
  4. **Transparent Delivery Bands:** Indicative ranges upfront (e.g., *Local/Lagos: ₦3,500–₦5,000 in 24–48 hrs · Interstate: ₦6,000–₦9,000 in 2–4 business days · Diaspora: Calculated via DHL*).

### 4.7 Slide-Out Smart WhatsApp Bag Drawer
* **State Persistence:** Saves cart items (both single pairs and His & Hers bundles) in browser `localStorage` across refreshes.
* **Item Controls:** Thumbnail, pair name, availability status, size(s), Upper/Footbed finish, custom note, quantity stepper (`-` / `+`), and remove button.
* **Transparency Block:** Displays **Estimated Subtotal (₦)**, explicitly states *"excluding delivery fee"*, shows indicative delivery bands, and notes that payment details are confirmed on WhatsApp.
* **Validated Checkout Fields:**
  * **Full Name** (required — inline error if blank)
  * **Delivery City & State** (required — inline error if blank)
  * **Additional Order Note** (optional)
* **One-Line Legal Notice:** *"By placing this order, you agree to our Privacy Policy and 7-Day Size Exchange & Terms."*
* **Primary CTA (`Send Order to WhatsApp`):** Validates inputs, generates an NRS-ready Order Reference ID (`ACE-YYMMDD-XXXX`), URL-encodes the ticket cleanly, and launches `https://wa.me/2347031451186?text=...`.

### 4.8 Compliant Footer & Dedicated Legal Pages
* **Footer Contents:** Official logo, base city and dispatch hours, social links (**TikTok `@ace.onibata`**, **Instagram `@aceonibata`**, **X `@ace_onibata`**), WhatsApp support/complaints contact (`07031451186`), and links to:
  * **Privacy Policy (`privacy.html`):** NDPA 2023 & GAID 2025 compliant notice explaining WhatsApp order data handling, data deletion requests, and cookieless analytics.
  * **Terms & Exchange Policy (`terms.html`):** FCCPC-aligned Terms of Sale, 7-Day Size Exchange conditions, Made-to-Order lead times, delivery transparency, and formal complaints contact.

---

## 5. Data, Asset & Directory Architecture

### 5.1 IDE Folder & Asset Contract
Keep layout files, product data, and local images strictly separated so dropping cleaned photos into `assets/` populates the showroom automatically.

* `ace-onibata/`
  * `PRD.md` — This Product Requirements Document
  * `index.html` — Main digital showroom page
  * `privacy.html` — NDPA 2023 & GAID 2025 Privacy Policy
  * `terms.html` — FCCPC Terms of Sale & 7-Day Size Exchange Policy
  * `css/`
    * `styles.css` — WCAG AA tokens, responsive 4:5 grid, modal/drawer styles
  * `js/`
    * `products.js` — Single source of truth for store config and footwear catalog
    * `size-finder.js` — Unisex `EU 36–46` foot-length calculator and validation
    * `cart.js` — `localStorage` bag, Couple Bundle formatting, Order Ref, `wa.me` builder
    * `app.js` — Rendering, category filters, mobile swipe cards, keyboard-accessible modals
  * `assets/`
    * `brand/`
      * `logo-amber.svg` *(or transparent `.png`)* — Primary Amber Ochre footprint logo
      * `logo-black.svg` — Monochrome black variant for light surfaces
      * `logo-white.svg` — Monochrome white variant for Obsidian sections
      * `hero-mobile.webp` — Required portrait hero image (under 150 KB)
      * `hero-poster.webp` — Required desktop hero fallback (under 180 KB)
      * `hero-desktop.mp4` — Optional desktop-only muted showcase clip (under 1.5 MB)
      * `og-preview.jpg` — 1200x630 branded social share preview card (under 150 KB)
    * `proof/`
      * `worn-streetwear.webp` — Customer unboxing in casual streetwear (under 180 KB)
      * `worn-native.webp` — Customer unboxing in native kaftan/agbada (under 180 KB)
      * `box-packaging.webp` — Branded matte-black & white shoebox close-up (under 180 KB)
    * `products/`
      * All product photos named cleanly in lowercase-hyphen format (`*-main.webp`, `*-alt.webp`)

### 5.2 Asset Preparation Gate (Mandatory Before Upload to `assets/products/`)
* **Zero UI Overlays:** Request original uncropped camera photos from the owner whenever possible. If using social captures, tightly crop out all phone status bars, search bars, play/pause buttons, and comment overlays before exporting.
* **Uniform Framing & Budget:** Lock all product photos to a **4:5 portrait ratio** and export as compressed **WebP** (or progressive JPG) strictly under **200 KB** per image.

### 5.3 Initial Launch Catalog Blueprint (`js/products.js`)
*(Confirm exact individual prices and material specs with the owner before launch; `₦29,999` is the verified base palm reference.)*

| SKU | Product Name | Category | Upper / Footbed Colorway | Toe Profile | Suggested Main Filename |
| :--- | :--- | :--- | :--- | :--- | :--- |
| `ace-001` | **Ivory Crown His & Hers Set** | His & Hers Sets | Off-White H-Strap / Cream Footbed (Dark Notch Trim on His) | His Rounded / Hers Square | `couple-cream-h-main.webp` |
| `ace-002` | **Pebbled Olive His & Hers Set** | His & Hers Sets | Grained Olive H-Strap / Olive Footbed (Metallic Trim on His) | His Rounded / Hers Square | `couple-olive-h-main.webp` |
| `ace-003` | **Noir & Crimson H-Slide** | H-Cut Slides | Matte Black H-Strap / Crimson-Red Footbed | Rounded | `hslide-black-red-main.webp` |
| `ace-004` | **Midnight & Oxblood H-Slide** | H-Cut Slides | Deep Navy H-Strap / Burgundy Oxblood Footbed | Rounded | `hslide-navy-oxblood-main.webp` |
| `ace-005` | **Stitch-Trim Olive H-Slide** | H-Cut Slides | Smooth Olive H-Strap (Contrast White Stitch) / Olive Footbed | Square | `hslide-olive-stitch-main.webp` |
| `ace-006` | **Triple-Buckle Noir Slide** | Buckle & Hardware | Matte Black Triple-Strap (Silver Buckles) / Black Footbed (Gold `ACE`) | Square | `buckle-triple-black-main.webp` |
| `ace-007` | **Cutout Side-Buckle Noir** | Buckle & Hardware | Matte Black Diagonal Cutout (Single Silver Buckle) / Black Footbed | Rounded | `buckle-single-black-main.webp` |
| `ace-008` | **Chevron Stud Noir & Sky** | Buckle & Hardware | Matte Black Wide Strap (Gold Chevron Studs) / Sky-Blue Footbed | Rounded | `hardware-black-blue-main.webp` |
| `ace-009` | **Midnight Navy Crossover** | Criss-Cross Palms | Deep Navy Crossover (Gold Side Pin) / Navy Footbed | Rounded | `cross-navy-main.webp` |
| `ace-010` | **Cognac Tan Crossover** | Criss-Cross Palms | Warm Cognac Tan Crossover (Gold Emblem) / Tan Footbed | Rounded | `cross-tan-main.webp` |
| `ace-011` | **Two-Tone Noir & Cream T-Strap** | Classic & T-Strap | Matte Black T-Strap / Cushioned Cream Footbed (`₦29,999` Ref) | Rounded | `classic-tstrap-main.webp` |

### 5.4 Store Configuration & Product Schema Fields (`js/products.js`)
* **Store Config Fields:** `brandName`, `baseCity`, `whatsappNumber` (`"2347031451186"`), `currencySymbol` (`"₦"`), `vatRegistered` (`false` unless VAT-registered), `deliveryBands` (`local`, `interstate`, `diaspora`), `paymentNote`, `tiktokUrl` (`"https://www.tiktok.com/@ace.onibata"`), `instagramUrl` (`"https://instagram.com/aceonibata"`), `twitterUrl` (`"https://x.com/ace_onibata"`).
* **Product Item Fields:** `id`, `name`, `category`, `price` (integer Naira), `status` (*In Stock*, *Made to Order — X Days*, *Limited Drop*, *Sold Out*), `isCoupleBundle` (boolean), `toeProfile`, `colorway` (`upper`, `footbed`), `materialSpec` (owner-verified), `sizes` (EU `36–46` stock map, or separate `hisSizes`/`hersSizes` for bundles), `images` (`main`, `alt`, `gallery`), `fitNote`.

### 5.5 Complete Unisex Foot-Length Size Mapping (`js/size-finder.js`)
*(Verify final millimeter tolerances against the owner's physical lasts/molds before launch.)*

| Foot Length (cm) | Standard Fit | Wide Fit |
| :--- | :--- | :--- |
| Below `22.5 cm` | Custom Sizing (WhatsApp Prompt) | Custom Sizing (WhatsApp Prompt) |
| `22.5 – 23.0 cm` | EU 36 | EU 37 |
| `23.1 – 23.7 cm` | EU 37 | EU 38 |
| `23.8 – 24.4 cm` | EU 38 | EU 39 |
| `24.5 – 25.0 cm` | EU 39 | EU 40 |
| `25.1 – 25.7 cm` | EU 40 | EU 41 |
| `25.8 – 26.3 cm` | EU 41 | EU 42 |
| `26.4 – 27.0 cm` | EU 42 | EU 43 |
| `27.1 – 27.7 cm` | EU 43 | EU 44 |
| `27.8 – 28.4 cm` | EU 44 | EU 45 |
| `28.5 – 29.2 cm` | EU 45 | EU 46 |
| `29.3 – 30.5 cm` | EU 46 | Custom / Bespoke (WhatsApp Prompt) |
| Above `30.5 cm` | Custom / Bespoke (WhatsApp Prompt) | Custom / Bespoke (WhatsApp Prompt) |

### 5.6 Structured WhatsApp Order Ticket Format
Every checkout generates a unique NRS-ready reference (`ACE-YYMMDD-XXXX`) and supports both single pairs and His & Hers Couple Bundles:

> Hello ACE ÓNIBÁTÀ, I would like to place an order:
> Order Ref: ACE-261130-K4M9
>
> 1. Pebbled Olive His & Hers Set (Made to Order — 4 Days)
>    - Bundle Sizes: His EU 43 (Rounded) + Hers EU 39 (Square)
>    - Colorway: Grained Olive / Olive Footbed
>    - Qty: 1 Set | Subtotal: ₦[Set Price]
>    - Custom Note: Anniversary gift box
>
> 2. Two-Tone Noir & Cream T-Strap (In Stock)
>    - Size: EU 43 | Colorway: Black Strap / Cream Footbed
>    - Qty: 1 Pair | Subtotal: ₦29,999
>
> Estimated Subtotal: ₦[Total] (excluding delivery fee)
>
> Customer Details:
> - Name: [Customer Full Name]
> - Delivery Location: [City, State]
> - Order Note: [Optional Order Note]

---

## 6. Regulatory & Compliance Requirements (Nigeria)

| Authority | Scope | Mandatory Implementation |
| :--- | :--- | :--- |
| **NDPC** *(NDPA 2023 & GAID 2025)* | Customer privacy & web tracking | Forced HTTPS; dedicated `privacy.html` covering WhatsApp order details; **cookieless analytics** (e.g., Cloudflare Web Analytics) in v1.0 so zero tracking cookies or consent banners are required |
| **FCCPC** | Consumer rights & e-commerce fairness | Clear Naira prices; explicit *"excluding delivery fee"* notice before WhatsApp handoff; indicative delivery bands; visible **7-Day Size Exchange** policy and complaints contact in `terms.html` and footer |
| **NRS** *(Nigeria Tax Act 2025)* | Tax & revenue recordkeeping | Auto-generated `ACE-YYMMDD-XXXX` Order Ref on every WhatsApp ticket for clean sales logging; no false 7.5% VAT charge unless registered; CAC registration aligned with brand name |
| **ARCON** | Truthful product claims & promos | All material descriptions verified with owner (no unsubstantiated leather claims); no fake scarcity timers; clean, real photography of actual Ace Onibata footwear |

---

## 7. Non-Functional Requirements & Performance Budgets

* **Core Web Vitals (Throttled Nigerian 4G Mobile):** LCP **2.5s or less**, INP **200ms or less**, CLS **0.1 or less**.
* **Asset Discipline:** Product photos cropped clean of phone UI overlays and compressed to WebP under **200 KB** each; mobile hero under **150 KB**; below-the-fold images lazy-loaded; explicit 4:5 aspect-ratio placeholders during development.
* **Accessibility:** Full keyboard `Tab` focus trapping and `Escape` dismissal on modals/drawers; descriptive `alt` text on every shoe photo; verified 4.5:1 contrast across all text tokens.
* **Social Share Richness:** Open Graph tags (`og:title`, `og:description`, `og:image`) configured so links pasted in WhatsApp, TikTok, Instagram, and X render a sharp branded preview card.
* **Cross-Browser WhatsApp Reliability:** Verify URL encoding of `₦` symbols, line breaks, and bundle details on both **iOS Safari** and **Android Chrome**.

---

## 8. Pre-Launch Four-Auditor Release Gates

Run all four audits in sequence (**Developer → Designer → Compliance → First-Time Buyer**) and ship only when **100% of Blocker checks** pass:

| Auditor Role | Mandatory Go / No-Go Release Gate |
| :--- | :--- |
| **1. Frontend & Performance Developer** | Zero console/404 errors; mobile Lighthouse meets LCP/INP/CLS targets; `localStorage` bag, Couple Bundle logic, and required-field validation work; `wa.me/2347031451186` encodes cleanly on iOS & Android; Unisex Size Finder (`22.5–31.5 cm`) handles all edge cases |
| **2. UI/UX & Editorial Brand Designer** | 3-second above-the-fold clarity on 375px & 1440px; Amber Ochre / Deepened Amber contrast passes 4.5:1; Yoruba diacritics (`ACE ÓNIBÁTÀ`) and `₦` numerals render crisply; 44x44 px touch targets; zero phone UI artifacts in product photos |
| **3. E-Commerce Compliance Auditor** | `privacy.html` and `terms.html` live and linked; zero unconsented tracking cookies; upfront delivery/payment notices visible; owner-verified material specs; NRS Order Ref active |
| **4. Skeptical First-Time Buyer** | 2–3 cold testers on real phones independently select a shoe (or Couple Set), verify size, and generate a clean WhatsApp order in **under 90 seconds** with Purchase Confidence rated **8.5/10 or higher** |

---

## 9. Execution Roadmap

| Phase | Milestone | Key Deliverables | Exit Criteria |
| :--- | :--- | :--- | :--- |
| **Phase 1: Foundation** | Setup & Cleaned Assets | Create IDE folder tree + `PRD.md`; confirm owner's city, exact prices, payment terms, last measurements, and material specs; crop/compress real photos into `assets/` | Zero unverified claims; zero phone screenshots left uncropped; all assets within KB budget |
| **Phase 2: Showroom UI** | Responsive Visual Build | Build Header with official logo, progressive Hero, 5-category filter, 4:5 swipeable Product Cards, Standard + Couple Bundle Modal, "Worn & Boxed" Strip, and Footer | Passes **Designer** audit at 375px and 1440px |
| **Phase 3: Logic & Legal** | Interactive & Compliance | Implement Unisex Size Finder (`EU 36–46`), `localStorage` Bag Drawer, Order Ref + WhatsApp ticket builder, `privacy.html`, and `terms.html` | Passes **Developer** 4G audit and **Compliance** checklist |
| **Phase 4: QA & Launch** | Cold Buyer Test & Deploy | Run cold mobile buyer tests; connect cookieless analytics; verify Open Graph preview; deploy HTTPS on Vercel/Netlify with `aceonibata.com` | 100% Blocker checks passed across all 4 auditors; live test order confirmed on `07031451186` |

---

## 10. Post-Validation Roadmap (V2 Upgrades)

Once consistent weekly WhatsApp orders validate demand, the existing catalog and bag architecture supports zero-redesign upgrades:

1. **Instant Online Checkout:** Add a secondary **Pay Now with Paystack** button alongside **Order on WhatsApp** inside the Bag Drawer (plus Flutterwave for UK/US/EU diaspora cards).
2. **Automated Logistics Pricing:** Connect **Shipbubble** for real-time state-by-state shipping quotes and automated tracking links.
3. **Sold-Out Drop Archive:** Move retired limited runs into an Archive gallery to build scarcity and brand heritage.