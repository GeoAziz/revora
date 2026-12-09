# REV-005 - Technical Architecture Proposal

**Status:** Proposal only; no architecture selected or approved

**Evidence date:** 2026-12-09

## Decision summary

**Recommendation (Inferred):** keep Shopify as the commerce system of record and build a Next.js/React + TypeScript storefront only if the business requires a materially custom front end. Use Shopify Storefront API for product/collection/search/cart operations, Shopify Customer Account API for customer sign-in where required, and Shopify-hosted checkout for payment and order creation. Do not introduce FastAPI, PostgreSQL or Redis until a verified custom requirement justifies operating them.

This choice matches the observed Shopify storefront/catalog and avoids creating a second price, inventory, discount, customer or order authority. It is not approval to proceed; confirm account access, Shopify plan/API capabilities, market/currency needs, and asset rights first.

## Options

| Option | Benefits | Costs / risks | Fit |
|---|---|---|---|
| Shopify theme / Online Store | Lowest integration complexity; commerce behavior, checkout, inventory and theme sections stay in one platform. | Less freedom for a highly bespoke React experience; theme constraints. | Best if near-reference UX can be achieved within Shopify theme customization. |
| Headless Next.js + Shopify | Flexible rendering and visual composition; Shopify remains authoritative for products, inventory, discounts, cart and checkout. | More engineering/hosting, API/cache invalidation, market and customer-account integration, and operational QA. | Recommended only if the design fidelity/custom behavior justifies headless cost. |
| Next.js + custom FastAPI/Postgres commerce | Full control of business logic and data model. | Must build and secure pricing, tax/shipping, inventory, discounts, customer identity, orders, refunds, payment and webhook reconciliation; high compliance and support burden. | Not recommended for this observed catalog absent a concrete requirement Shopify cannot meet. |

## Proposed headless boundaries

### Frontend

- Next.js and React with TypeScript; server-render public product and content pages where appropriate, with progressive client interaction for variant, cart and filters.
- Tailwind is optional; use it only if the team prefers it and can express the measured design tokens without sacrificing maintainability.
- Keep page content and design components separate from commerce operations.
- Use a Shopify-compatible cache/revalidation strategy. Inventory and price must not be trusted from stale client state at add-to-cart or checkout.
- CDN/object storage should contain only owned or licensed assets. Prefer Shopify CDN for Shopify-managed product media when usage rights are established.

### Commerce services and authority

| Concern | Authority / recommendation |
|---|---|
| Product, variant, availability, price | Shopify catalog / Storefront API. Never trust a client-submitted price. |
| Cart | Shopify cart API; server-side mutations and cart identity token handling. |
| Discounts/bundles | Validate eligibility and discount through Shopify or an approved server-side commerce mechanism. The observed 2-car offer is a display rule until its authoritative discount mechanism is confirmed. |
| Checkout, tax, shipping, payment, order | Shopify-hosted checkout and Shopify order pipeline. Confirm country/market behavior before handoff. |
| Customer account | Shopify Customer Account API or Shopify-supported account pages; avoid storing customer passwords in a custom service. |
| Search/collection filters | Storefront API when its capabilities fit; otherwise use an approved search integration. Avoid a duplicate catalog index unless needed. |
| Customer data | Minimize and retain only what is needed; do not mirror sensitive data into a custom database without a defined purpose and retention policy. |
| Webhooks | Subscribe only to required topics, validate Shopify HMAC signatures, process idempotently, retry safely and record delivery outcomes. Do not make webhook delivery the sole source of truth for checkout success. |

### Optional custom backend

Use FastAPI only for a separately justified domain service (for example, a non-Shopify integration or custom business workflow). If approved:

- PostgreSQL is the durable store for that custom domain, not a shadow source for Shopify catalog/order truth.
- Redis is optional for measured caching/queues/rate limits; it is not required for the initial storefront.
- Object storage is for owned/licensed media or custom uploads, with access control and lifecycle rules.
- Use service credentials only server-side, least privilege, secret management, input validation, structured logging without payment/customer secrets, and operational alerts.
- Define deletion/export and privacy obligations before persisting account or order-adjacent data.

## Authentication, cart persistence and pricing

- **Authentication:** do not implement local password auth unless a non-Shopify identity requirement is approved. Use Shopify customer accounts and test authentication redirects and callbacks in staging.
- **Cart persistence:** preserve the Shopify cart identifier safely and reconcile on reload; explicitly decide anonymous-to-authenticated cart behavior and cross-device expectations.
- **Pricing authority:** render current server-provided market price, but revalidate on cart/checkout actions. Handle stale cart lines and unavailable variants explicitly.
- **Currency:** region selection observed; establish supported markets, taxes, shipping destinations and currency display rules before launch. The captured CA$ prices are a dated observation only.
- **Discounts:** the 2-car 15% display is not proof of a Shopify discount code/function. Confirm exact eligibility, rounding, mixing finishes, and server-side enforcement with the store owner.

## Hosting, deployment and observability

- Use the deployment platform already approved by the project owner. Vercel is a plausible Next.js host, not yet selected.
- Separate preview/staging/production Shopify credentials and stores where possible. Never use live payment credentials in visual tests.
- Protect secrets, constrain API scopes, use CSP/security headers, and audit dependencies before release.
- Add request/error monitoring and non-sensitive operational metrics for storefront errors, cart failures, checkout handoff and webhook processing.
- Test cache invalidation when products, prices, availability and content change.

## Risks and open decisions

1. Confirm the desired visual/functional delta from a Shopify theme; otherwise headless complexity may be unnecessary.
2. Confirm Shopify store access, API scopes, Customer Account API setup, checkout customization limits and market configuration.
3. Confirm approved image/copy rights and resolve the three conflicting model/colour counts.
4. Confirm whether bundles are native discounts, Shopify Functions, or merely promotional copy.
5. Confirm shipping/guarantee wording and policy owner approval.
6. Decide deployment, analytics/consent, monitoring, accessibility target and data retention.

## Official references

- Shopify headless overview: <https://shopify.dev/docs/storefronts/headless/overview>
- Shopify webhooks overview: <https://shopify.dev/docs/apps/build/events-webhooks>
- Shopify webhook API reference: <https://shopify.dev/docs/api/webhooks/latest>

These are platform references, not proof that this store has configured a specific API or feature.
