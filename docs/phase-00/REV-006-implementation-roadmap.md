# REV-006 - Implementation Roadmap

**Status:** Proposed sequence; starts only after explicit Phase 00 approval

**Estimate basis:** rough engineering ranges for a small experienced team; excludes client review latency, asset production, licensing negotiation and unknown Shopify configuration.

| Phase | Estimate | Dependencies | Acceptance criteria |
|---|---:|---|---|
| 00. Reference intelligence and approval | Complete research; review time TBD | None | REV-001 through REV-007 reviewed; unknowns, content discrepancies, asset rights and architecture choice explicitly accepted or assigned. No app implementation before approval. |
| 01. Commerce and asset readiness | 2-5 days, plus owner/vendor lead time | Phase 00 approval | Shopify access and API scopes confirmed; market/currency and bundle behavior verified; approved media/copy inventory recorded; Orange variant gaps resolved or intentionally represented as unavailable/missing media. |
| 02. Repository and foundations | 1-3 days | Phase 01 decisions | Next.js/TypeScript or approved alternative selected; environments/secrets and deploy preview work; lint/typecheck/test commands established; no production credentials in client bundles. |
| 03. Design system and global shell | 3-6 days | Approved design direction and licensed assets | Typography, colors, header, announcement, footer, responsive navigation and interaction states match approved reference evidence; keyboard and reduced-motion behavior work. |
| 04. Catalog, search and collection | 3-6 days | Commerce API and shell | All approved products/variants render from authority; filters/sort/search, zero-result, availability, sale pricing and responsive grids behave; discrepancies are not silently hidden. |
| 05. Product details and cart | 4-8 days | Catalog and verified bundle rules | Variant-to-URL/media/availability mapping is consistent; gallery, quantity, add-to-cart, cart drawer, empty/error/loading states work; server-authoritative price and discount validation. |
| 06. Content, policies, account and checkout handoff | 3-6 days | Approved copy, Customer Account and checkout setup | Home, About, Contact, FAQ, shipping and policy destinations exist; form validation is explicit; account handoff and hosted checkout tested in staging only. |
| 07. Responsive, accessibility and visual QA | 4-8 days | All major pages | Seven viewport widths and key states covered; accessibility checks pass; screenshot comparison uses stable viewport/browser/font/assets; visual and functional acceptance recorded. |
| 08. Release readiness and launch | 2-4 days | QA signoff and owner approval | Production configuration, monitoring, rollback, privacy/consent, final content, checkout and operational ownership signed off; smoke tests pass. |

**Indicative engineering total after approval:** approximately 22-46 working days for a headless build, not including approval and asset/vendor lead times. A Shopify theme implementation may materially reduce this range; validate after a short technical spike.

## Critical dependencies

1. Architecture decision and Shopify access precede production integration.
2. Asset rights and final product image mapping precede visual acceptance.
3. Approved catalogue and policy copy precede page-content signoff.
4. Server-authoritative bundle/discount behavior precedes cart totals and checkout QA.
5. Stable preview environment precedes viewport-by-viewport visual baselines.

## Risks / mitigations

| Risk | Mitigation |
|---|---|
| Conflicting 8/21, 6/16 and 11/30 catalog claims | Owner decides source of truth; catalogue implementation reads live commerce data and exposes deliberate collection rules. |
| Unlicensed/reference images | Rights review; create original/approved media and retain source provenance. |
| Orange Track Hypercar lacks image/SKU | Obtain owner data or visibly represent unavailable media; never fabricate. |
| Dynamic pricing/inventory drift | Shopify authority, revalidation at mutation/checkout, stale-cart states. |
| Partial screenshots create false acceptance | Capture exact route, viewport, state and browser; compare only matched captures. |
| Checkout/account require external setup | Validate in non-production Shopify configuration before final QA. |
| Legal/promotional copy inconsistency | Owner/legal review before shipping policy and guarantee claims are reproduced. |

## Phase gates

- **Gate A - scope/architecture:** the owner approves the platform, content source, data authority and cost tradeoff.
- **Gate B - catalog/assets:** SKU/variant mappings, availability, product copy and rights-cleared images are signed off.
- **Gate C - UX/design:** measured visual direction, interaction states and responsive expectations are approved.
- **Gate D - launch:** checkout, privacy, accessibility, monitoring, rollback and final smoke tests are accepted.

No phase after 00 is authorized by this roadmap itself.
