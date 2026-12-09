# REV-003 - Interaction & Functional Specification

**Audit captured:** 2026-12-09

**Evidence labels:** Verified / Inferred / Unknown, as defined in REV-001

This is the observed behavior specification, not a commitment to reproduce any behavior that violates approved product, accessibility, legal, or commerce requirements.

## Interaction matrix

| Component | Initial state | Action and observed result | Loading / error / validation | Mobile-specific / gaps |
|---|---|---|---|---|
| Main navigation | Desktop links visible; mobile menu control visible | Link navigation opens observed destinations (REV-001). | Not systematically observed. | Mobile menu opens; full keyboard, focus-trap and close behavior not established. |
| Region/currency selector | Current region shown | Selector opens region options; selecting a region changes storefront market/currency context. | Error/latency states not established. | Responsive layout and persistence duration unknown. |
| Collection availability filter | Closed filter control | Opens choices; selecting availability filters product cards. | Empty filtered state and reset behavior not fully captured. | Mobile filter sheet observed. Exact apply/cancel semantics unknown. |
| Collection price filter | Closed price control | Opens price-related options/control. | Validation/invalid range behavior not established. | Mobile filter sheet observed; details unknown. |
| Collection sorting | Sorting control present | Sorting affordance is visible; exhaustive options and product-order results were not recorded. | Loading/empty behavior unknown. | Mobile-specific interaction unknown. |
| Product card | Product image/title/prices and sale badge; quick-add affordance | Quick-add adds a product to cart; populated drawer behavior was then observed. | Request loading/error states unknown. | Tap target details and quick-add layout unknown. |
| Product gallery | Default product media visible | Gallery images correspond to product/finish; no complete zoom/video interaction inventory was captured. | Media loading/failure states unknown. | Swipe/thumbnail behavior unknown. |
| Finish/variant selector | A finish is selected on product page | Selecting another finish updates selection and the `?variant=` URL. Availability differs per variant. | Unavailable variants are represented in product data; exact disabled UI/error feedback not completely captured. | Touch selection was not separately measured. |
| Bundle offer | One-car selection by default | Selecting the “2 cars” offer displays 15% savings, CA$97.75 each and CA$195.50 total in the observed Canadian context. | Bundle validation and mixed-finish rules unknown. | Mobile layout unknown. |
| Quantity control | Quantity starts at one in observed purchase flow | Quantity can be changed; cart drawer quantity changes were verified. | Zero, negative and max quantities not tested. | Mobile interaction not separately tested. |
| Add to cart | Purchase CTA on PDP | Adds selected product/variant and opens or updates the cart drawer. | Loading, rejection, inventory race and error feedback not systematically recorded. | Exact mobile drawer geometry unknown. |
| Cart drawer | Empty drawer initially | Populated state shows line item; quantity can be updated; item can be removed. Removal returned cart to empty. Checkout CTA is visible. | Empty state observed; network errors/discounts/shipping calculations unknown. | Mobile drawer behavior not separately captured. |
| Checkout handoff | Cart with checkout CTA | CTA is present. It was not activated, so destination and external-host boundary are unknown. | Payment/checkout states intentionally untested. | Unknown. |
| Search | Search field/route available | A non-empty query yields results; an unmatched query shows a zero-results state. | No-results state verified; request loading/errors and suggestions unknown. | Keyboard/overlay behavior unknown. |
| Customer account | Sign-in entry point | Sign-in handoff reached the login experience. | Password recovery and validation not tested. No credentials entered. | Unknown. |
| FAQ accordion | FAQ section on home page | Expand/collapse behavior observed. | No loading/error state expected or observed. | Exact focus and initial-open state not established. |
| Contact form | Fields displayed; email described as required | No submit. Email field in inspected HTML lacked the native `required` attribute despite its label. | Submission success, validation, server errors and spam handling unknown. | Unknown. |
| Newsletter/marketing form | Form affordance present in page content | Not submitted. | All submission and consent states unknown. | Unknown. |
| Product reviews | Rating and review section visible | Review content/summary captured on Muscle Coupe PDP. | Review submission, sorting, pagination and moderation unknown. | Unknown. |

## State contract to preserve or explicitly decide

1. **Variant identity:** selected finish, displayed media, price and URL variant ID must remain consistent. Confirm refresh/back-button behavior before implementation.
2. **Availability:** never represent an unavailable finish as purchasable; never invent missing stock or an Orange Track Hypercar image/SKU.
3. **Bundle arithmetic:** current displayed bundle observation is 15% off, CA$97.75 each and CA$195.50 total versus CA$114.99 per item. Confirm whether bundle eligibility and discount are server-authoritative before designing.
4. **Cart:** changing quantity/removing a line item should update totals and empty state. Cross-session persistence was not confirmed.
5. **Search/filters:** query, filter and sort state should be reproducible and shareable if the approved platform supports it; this is an implementation recommendation (**Inferred**), not observed behavior.
6. **Failures:** the reference's failure states were not comprehensively observed. The replica must still have explicit, accessible loading, error, empty and retry states; do not copy silent failure behavior.
7. **Accessibility:** keyboard navigation, focus-visible styling, screen-reader announcements and reduced motion were not audited exhaustively. Treat them as required quality criteria, not assumed reference behaviors.

## Unexecuted actions by design

No contact/newsletter submission, account credential entry, checkout activation, payment, or order placement occurred. These are not blockers to documenting the observed storefront, but any later test must use approved staging/test-payment paths and test data.
