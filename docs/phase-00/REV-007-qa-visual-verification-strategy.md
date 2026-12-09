# REV-007 - QA & Visual Verification Strategy

**Status:** Proposed QA plan; use after architecture and experience approval

## Coverage matrix

Run the matrix for homepage, collection, representative product detail, About, Contact, Shipping, FAQ, search, account entry, cart and relevant policies. Prioritize a full sweep for the seven widths; then repeat on unique responsive breakpoints and interaction states.

| CSS viewport width | Required checks |
|---:|---|
| 320 | No horizontal overflow; two-column collection readability; menu and controls fit. |
| 375 | Common phone baseline; product gallery/purchase flow and cart access. |
| 430 | Larger phone; verify card widths, image crop and touch spacing. |
| 768 | Tablet transition; menu/nav, collection columns and PDP layout. |
| 1024 | Observed 3-column collection; tablet/desktop transition and purchase layout. |
| 1440 | Observed 5-column collection; desktop header, spacing and PDP. |
| 1920 | Observed 6-column collection; max-width, image quality and whitespace. |

Record the actual CSS viewport, device scale factor, browser/version, operating system, loaded fonts, route, query/variant, scroll position and interaction state for every capture. Do not rely on image file dimensions alone.

## Functional test cases

### Navigation and content

- Navigate every header/footer link and verify the exact destination; include the FAQ anchor and confirm `/pages/faq` is not used as a canonical route.
- Verify menu open/close, Escape behavior, focus return and keyboard traversal.
- Verify region changes update displayed prices and persist only as approved.
- Check all policy pages, 404 handling and external links.

### Collection and search

- Confirm product count and all approved handles against the selected commerce source.
- Test availability and price filters independently and together; verify clear/reset and zero-results.
- Test every supported sort option and deterministic resulting order.
- Search known product, partial term, unusual characters, empty query and unmatched term.
- Confirm sale/compare-at and stock states reflect authoritative data.

### Product details and cart

- For every product, select every finish and verify selected media, URL variant ID, price and availability.
- Test unavailable variants and the missing Track Hypercar Orange asset/SKU decision.
- Verify gallery controls, image failure fallback, quantity bounds and add-to-cart behavior.
- Validate the two-car discount arithmetic, eligibility, mixed finishes and server-side totals once the owner confirms the actual promotion.
- Test cart empty/populated, quantity update, removal, stale inventory, network failure and reload/persistence behavior.
- Validate checkout redirect using a staging/test checkout only; do not place live orders.

### Forms and account

- Test required/invalid email, malformed fields, server rejection, success messaging and anti-spam behavior without sending unsolicited messages.
- Test sign-in, sign-out and recovery only with approved test accounts.
- Verify no credentials or personal data appear in URLs, logs or analytics.

## Visual comparison method

1. Select the approved storefront and rights-cleared media before establishing goldens.
2. Capture reference and implementation at matching browser, viewport, scale factor, locale, currency, route, scroll and interaction state.
3. Wait for fonts/images to load; disable or freeze animation consistently, while separately testing motion.
4. Compare overlays and difference images; inspect both global alignment and local regions (header, hero, card, selector, cart, footer).
5. Track visual issues with route, viewport, state, expected behavior, screenshot links and severity.
6. Review a human-visible screenshot at every breakpoint. Automated pixel thresholds cannot replace visual review when remote assets/fonts or dynamic content differ.

### Existing evidence constraints

- Current capture set is in `evidence/screenshots/`.
- Only Muscle Coupe captures are 1920x900; the other captures are 1173x942 tool exports.
- No complete full-page set or reliable saved mobile captures exist. Do not designate the current collection/About/contact/shipping images as pixel-perfect goldens.
- The homepage visual capture and checkout screen are absent; both are explicit prerequisites if those surfaces are in visual acceptance.

## Accessibility, compatibility and resilience

- Keyboard-only flow for navigation, search, filters, variant selection, accordions, forms, cart and checkout link.
- Verify visible focus, semantic labels, accessible names, dialog semantics, focus management and live announcements for cart/errors.
- Check color contrast for text, sale badges, disabled states and controls.
- Test reduced motion, zoom/reflow and screen-reader reading order.
- Test supported Chromium, Firefox and WebKit/Safari targets agreed by the owner.
- Test slow network, failed images/API, stale inventory, API error, unavailable product and retry behavior.
- Run typecheck, lint, focused unit/component tests and integration/e2e tests; run a production build before release.

## Release acceptance

- No unapproved products/variants, invented stock, fabricated claims or unauthorized imagery.
- No critical functional or accessibility defects in purchase, navigation, account, form or policy paths.
- All seven viewport widths have reviewed captures for the approved critical routes/states.
- Pricing, discount, inventory and order state are confirmed against the commerce authority.
- Checkout handoff, privacy/cookie behavior, monitoring and rollback are approved and tested without live payment.
- Remaining known differences and deferred states are documented with owner acceptance.
