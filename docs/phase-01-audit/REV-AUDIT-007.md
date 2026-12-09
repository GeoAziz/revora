# REV-AUDIT-007 — Architecture Transition & Remediation Plan

**Target:** Transitioning from `poc/index.html` → Production **Next.js (App Router, TS) + Tailwind + FastAPI + PostgreSQL + Redis + R2/S3 + Stripe**

## Transition Matrix
| POC Element | Disposition | Target Layer | Notes |
|---|---|---|---|
| CSS Design Tokens (`:root`, typography, dark palette, red accent) | **Preserve & Refine** | Next.js / Tailwind v4 | Lock exact spacing/hover tokens via 7-viewport Playwright audit. |
| `REV_CONFIG` (brand name, support email) | **Preserve as Config** | Env / CMS Config | Supports `RevHaze` → `Revora` swap without code changes. |
| `REV_PRODUCTS` (11 models, 30 variants) | **Migrate to DB** | PostgreSQL (`products`, `product_variants`, `product_media`) | Seed via Alembic migration; resolve `Track Hypercar` Orange SKU/image. |
| `calcCartTotals()` & Currency FX | **Rebuild on Backend** | FastAPI (`pricing` & `cart` modules) | Use `Decimal` / `BIGINT` minor units + largest-remainder penny allocation. |
| Hash Router & `innerHTML` views | **Rebuild** | Next.js App Router (RSC + Client Islands) | Eliminates XSS, adds SSR/SEO, URL-synced filters, and Radix UI a11y. |
| Demo `alert()` Checkout / Auth / Forms | **Rebuild with Integrations** | Stripe Checkout + Email OTP + Turnstile/hCaptcha | Idempotent Stripe webhooks, `HttpOnly` cart cookie, rate-limited OTP. |
| Reference CDN Image URLs | **Replace** | Cloudflare R2 / AWS S3 + CDN | Commission/produce 45–55 original/licensed assets before launch. |

## Recommended Remediation Sequence
1. **Phase 01 (Backend & Data Core):** FastAPI + PostgreSQL schema, 11-model/30-variant seed, `Decimal` pricing/bundle engine with penny-allocation unit tests.
2. **Phase 02 (Frontend Foundation & A11y):** Next.js App Router + Tailwind tokens + Radix UI dialogs/drawers + 7-viewport Playwright visual harness.
3. **Phase 03 (Media & Launch Readiness):** Replace reference CDN URLs with original R2/S3 assets, wire Stripe Checkout + webhooks, run full QA matrix.
