# REV-001 - Complete Reference Audit

**Project:** RevHaze storefront replication

**Audit captured:** 2026-12-09

**Reference:** <https://revhaze.com>

**Status:** Phase 00 research; not an implementation approval

## Evidence labels

- **Verified** - directly observed in the public storefront, public Shopify product data, or captured browser evidence.
- **Inferred** - a likely explanation or implementation implication, not confirmed by the reference.
- **Unknown** - not established in this audit or blocked by the reference/tooling.

URLs and copy can change. Recheck them at implementation approval; do not treat this dated snapshot as a live feed.

## Scope and limits

The public storefront, major navigation destinations, catalog and variant data, search, collection controls, product interactions, account sign-in handoff, cart drawer, content pages and policy pages were examined. No credentials were entered, forms were submitted, or order/checkout completed. Product data was read from the public Shopify `products.json` endpoint. CDN links in this report are an identification manifest only; they do not grant rights to reproduce or redistribute the images.

The browser's direct navigation to `/` repeatedly resolved to the All Models collection. Homepage text and its section order were separately inspected in public HTML, so the homepage content is **Verified** while its rendered visual design is **Unknown**. A request to `/pages/faq` returned 404; the visible FAQ is an anchor section at `/#faq`.

## Page and route inventory

| Page / experience | URL or destination | Finding |
|---|---|---|
| Homepage | <https://revhaze.com/> | **Verified:** public HTML contains a home page, eight-model/21-colour claim, and a sectioned landing-page experience. **Unknown:** rendered browser view, exact responsive hero composition, and full interaction states. |
| Models / all models | <https://revhaze.com/collections/all-models> | **Verified:** collection title, 11 displayed products, availability and price controls, sale pricing, quick-add, responsive grid, footer. |
| Other collection route | <https://revhaze.com/collections/all> | **Verified:** linked from navigation HTML. **Unknown:** whether its content differs from all-models at all times. |
| Product detail pages | `/products/{handle}` for each handle in REV-004 | **Verified:** all 11 public products and selected product pages; one representative Muscle Coupe page was captured at desktop size. |
| FAQ | <https://revhaze.com/#faq> | **Verified:** FAQ is an anchor on the home page. **Verified:** `/pages/faq` returns 404. |
| About | <https://revhaze.com/pages/about> | **Verified:** page content and footer. Its six-model/16-colour claim conflicts with other site claims. |
| Contact | <https://revhaze.com/pages/contact> | **Verified:** contact page/form. Email is labelled required, but the inspected email input lacked a `required` attribute. Form was not submitted. |
| Shipping | <https://revhaze.com/pages/shipping> | **Verified:** shipping content and page sections. See shipping-policy route below; do not assume the two are identical. |
| Shipping policy | <https://revhaze.com/policies/shipping-policy> | **Verified:** policy destination exists and was inspected. |
| Refund policy | <https://revhaze.com/policies/refund-policy> | **Verified:** policy destination exists and was inspected. |
| Privacy policy | <https://revhaze.com/policies/privacy-policy> | **Verified:** policy destination exists and was inspected. |
| Terms | <https://revhaze.com/policies/terms-of-service> | **Verified:** policy destination exists and was inspected. |
| Search | <https://revhaze.com/search> | **Verified:** result and zero-result states; no-result copy/state was inspected. |
| Cart | <https://revhaze.com/cart> and cart drawer | **Verified:** drawer open, quantity update and removal; test item was removed and cart ended empty. **Unknown:** every standalone-cart state. |
| Account | <https://revhaze.com/account/login> | **Verified:** sign-in handoff reached. **Unknown:** authenticated account pages and recovery flow; no credentials used. |
| Checkout | Linked from cart as "Check out" | **Unknown:** checkout page and payment methods; checkout was deliberately not activated. Hosted-checkout boundary is inferred from Shopify signals, not confirmed by completing the handoff. |

### Navigation observations

- **Verified:** homepage HTML links to `/collections/all`, `/collections/all-models`, `/#faq`, `/#models`, About, Contact, Shipping, and the four policy destinations above.
- **Verified:** the desktop navigation exposes Home, Models and Shop All destinations in the captured collection view; mobile navigation has a menu control.
- **Unknown:** whether all labels/destinations remain identical across regions, sessions, and current campaign states.
- **Verified:** product handles are listed in REV-004. Search and account/cart paths were exercised as experiences; query and session behavior may be dynamic.

## Page hierarchy (observed level)

The lists below capture the section/component hierarchy at the level supported by the evidence. They are not a claim that every content block, campaign, or dynamic module was present on every visit.

- **Homepage:** header/announcement; hero and primary paths into the model lineup; model/product content; product-feature/value content; FAQ anchor; footer. **Verified:** the home HTML has these broad sections and the headline catalog claim. **Unknown:** rendered visual order and exact folds because the browser resolved `/` to the collection.
- **All Models collection:** announcement/header; title and introductory copy; availability and price filters; product grid/cards; sale labels/prices and quick-add affordance; footer.
- **Product detail:** global header; product gallery and product information; rating/review presentation; finish selection; bundle offer; quantity/add-to-cart controls; explanatory product content; reviews; footer. Captured representative page: Muscle Coupe.
- **About:** global header; page-specific introduction and explanatory content; footer.
- **Contact:** global header; contact details and form; footer.
- **Shipping/policies:** global header; long-form policy/content body; footer. Exact legal text is live and must be reviewed from the reference at approval time.
- **FAQ:** home-page anchor section with expandable questions. A separate FAQ route is not available at `/pages/faq`.
- **Search:** query/results state and empty-results state within the storefront shell.
- **Cart:** drawer overlay with line items, quantity controls, removal and checkout CTA.

## Discrepancies and decisions left open

1. **Catalog count:** homepage says 8 models/21 colours; About says 6/16; collection and public product data expose 11 products/30 variants. **Verified discrepancy; do not normalize by silently hiding products.**
2. **Track Hypercar Orange:** public variant is available but has no featured image and no SKU in the observed product data. **Verified data gap.**
3. **Product copy claims:** product descriptions include free tracked worldwide shipping and a 30-day damage guarantee. The separate shipping/refund content also exists. **Verified copy; consistency and legal wording need owner review.**
4. **FAQ route:** `/#faq` works as the observed destination; `/pages/faq` returns 404. **Verified.**
5. **Contact validation:** required-looking email label and missing native `required` attribute do not agree. **Verified discrepancy; actual server-side validation is unknown.**
6. **Homepage browser rendering:** root navigation redirected to the collection repeatedly. **Verified tooling/reference behavior during this audit; cause unknown.**

## Evidence index

Initial screenshot files are in [`evidence/screenshots/`](evidence/screenshots/):

- Collection: `collection-top.png`, `collection-grid-mid.png`, `collection-footer.png`.
- Product: `product-muscle-top.png`, `product-muscle-reviews.png`, `product-muscle-footer.png`.
- About/contact/shipping: `about-page.png`, `about-footer.png`, `contact-page.png`, `contact-footer.png`, `shipping-top.png`, `shipping-bottom.png`.

Most captures are 1173x942 browser exports; the three Muscle Coupe captures are 1920x900. These are evidence snapshots, not a complete page-by-page, full-page, or viewport-matched screenshot set. See REV-002 and REV-007 before using any as a pixel-comparison golden.

## Phase 00 decision

This audit is a research deliverable, not approval to build. Missing homepage rendering, complete responsive visual captures, authenticated-account states, and checkout handoff are explicit unknowns. Review the seven REV documents and resolve the approval gate before implementation.
