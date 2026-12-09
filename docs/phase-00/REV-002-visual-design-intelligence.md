# REV-002 - Visual Design Intelligence

**Audit captured:** 2026-12-09

**Status:** Observed reference facts plus explicit measurement gaps

## Visual direction (verified)

The storefront uses a dark, automotive-product presentation: black/dark backgrounds, light text, high-contrast product imagery, italic/condensed display headings, and a bright red sale accent. The collection cards use large vehicle imagery with sale chips and compact price treatment. Desktop product detail pairs a large gallery area with a purchase-information column.

| Token / component | Observation | Confidence |
|---|---|---|
| Main background | Black / near-black (`rgb(0, 0, 0)` in the captured surface) | Verified |
| Main text | Near-white / light gray | Verified |
| Sale accent | Red, observed as `rgb(200, 16, 46)` | Verified |
| Body type | Manrope | Verified from rendered typography inspection |
| Display headings | Exo 2 | Verified |
| Accent/technical type | Chakra Petch | Verified |
| Desktop collection H1 | 48px with 46.08px line-height | Verified at observed desktop state |
| Narrow collection H1 | 34px | Verified in responsive inspection |
| Borders/shadows/radii | Dark, low-emphasis chrome; sale label is a high-contrast pill | Partially verified; exact full token values unknown |
| Motion/transition timing | Not systematically captured | Unknown |

Do not treat these observations as a complete design-token specification. Exact font weights, letter spacing, body line heights, every color, shadow, radius, and focus treatment still need a systematic capture.

## Layout and responsive measurements

The collection grid count was measured at the following CSS viewport widths:

| Viewport width | Product columns |
|---:|---:|
| 320 | 2 |
| 375 | 2 |
| 430 | 2 |
| 768 | 2 |
| 1024 | 3 |
| 1440 | 5 |
| 1920 | 6 |

**Verified:** the collection remains a two-column grid through 768px and increases to three, five and six columns at the wider measured sizes. The measures do not establish exact gutters, card widths, breakpoints between the sampled widths, or product-detail behavior at those widths.

### Component-specific observations

- **Announcement and header:** compact announcement/ticker above a dark global header. Desktop navigation is inline; mobile has a menu control. Exact sticky behavior and focus/hover treatments are **Unknown**.
- **Collection:** prominent display title and intro, controls above the grid, large image-led cards, red discount pill, product title and sale/compare-at prices. Exact image crop rules and hover-state imagery are **Unknown**.
- **Product page:** desktop gallery and purchase column; a 1920x900 Muscle Coupe top capture shows the large product-media area and purchase controls. Review content and lower page are captured separately. Responsive stacking and sticky purchase behavior are **Unknown**.
- **About/contact/shipping:** captures show the global dark visual shell and long-form content. Screenshot evidence is not complete enough to measure every section or establish responsive differences.
- **Footer:** dark, multi-link footer with brand/about copy and links including all models, shipping, About and Contact. Exact footer layout across widths is **Unknown**.

## Screenshot evidence and baseline qualification

All files below are relative to this document in `evidence/screenshots/`.

| Screenshot | Raster dimensions | Page/area | Baseline status |
|---|---:|---|---|
| `collection-top.png` | 1173x942 | Collection top | Observational only; browser export width is not the requested CSS viewport. |
| `collection-grid-mid.png` | 1173x942 | Collection grid | Observational only; not a viewport-matched golden. |
| `collection-footer.png` | 1173x942 | Collection lower/footer | Observational only. |
| `product-muscle-top.png` | 1920x900 | Muscle Coupe PDP top | Best current desktop reference capture; exact browser/OS/font rendering still needs matching. |
| `product-muscle-reviews.png` | 1920x900 | Muscle Coupe reviews | Best current desktop reference capture for this section only. |
| `product-muscle-footer.png` | 1920x900 | Muscle Coupe lower/footer | Best current desktop reference capture for this section only. |
| `about-page.png`, `about-footer.png` | 1173x942 each | About page | Observational only. |
| `contact-page.png`, `contact-footer.png` | 1173x942 each | Contact page | Observational only. |
| `shipping-top.png`, `shipping-bottom.png` | 1173x942 each | Shipping content | Observational only. |

No mobile screenshot file is considered a valid viewport-matched baseline. Mobile layout was inspected interactively and the collection column count was measured, but exports from the browser tool did not reliably reflect the requested viewport dimensions. The two misleading, desktop-cropped mobile exports were removed.

## Required follow-up before visual implementation

1. Capture the homepage through a working browser route, including full-page desktop and mobile images.
2. Capture every route at 320, 375, 430, 768, 1024, 1440 and 1920px with actual viewport dimensions recorded alongside each image.
3. Record font family/weight/line-height/letter-spacing for navigation, headings, body, prices and controls.
4. Measure container max-widths, card aspect ratios, gutters, gallery dimensions and section spacing.
5. Capture hover, focus-visible, active, disabled, open/closed menu, filter, variant, cart, validation and loading states.
6. Confirm motion and reduced-motion behavior rather than inferring it from static captures.

## Visual acceptance direction

Use the verified dark palette, typography and collection density as evidence, not permission to copy proprietary image assets. Before coding, select and document rights-cleared original product imagery or approved licensed assets. Compare only after the capture environment and viewport are controlled; do not claim pixel fidelity from the current partial screenshots.
