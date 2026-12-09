# REV-AUDIT-001 — Complete POC Source-Code Audit

**Target:** `poc/index.html` (1,187 lines, single-file HTML/CSS/JS POC)  
**Audit Mode:** Read-only source-level inspection (no code modifications)

## Summary
`poc/index.html` successfully bundles the design tokens, 11-product/30-variant catalog, hash router, collection/PDP views, cart drawer, and global overlays into a single self-contained file. However, its monolithic structure, string-interpolated `innerHTML` rendering, client-side-only state, and lack of automated tests make it strictly a **visual/functional prototype**, not production-ready code.

## Findings

### AUD-001-01 — Monolithic Single-File Architecture
- **Severity:** Medium
- **Affected:** `poc/index.html` (L1–L1187)
- **Evidence:** All CSS (L11–L353), HTML shell/modals (L355–L478), catalog data (L480–L669), and application/routing JS (L671–L1184) live in one file.
- **Current behaviour:** Inline `<script>` mutates `window.REV_CONFIG`, `window.REV_PRODUCTS`, and `state` directly; no module boundaries, type checking, or build-time bundling.
- **Expected behaviour:** Modular Next.js (App Router, TypeScript) frontend + FastAPI backend with strict separation of presentation, state, and business logic.
- **Recommended resolution:** Decompose into Next.js App Router pages, reusable UI components, and typed API clients during Phase 01.
- **Dependencies:** Phase 01 architecture authorization.

### AUD-001-02 — `innerHTML` String Interpolation Without Escaping
- **Severity:** High
- **Affected:** `poc/index.html` (`renderCartDrawer` L747–L800, `renderCollection` L824–L875, `renderPDP` L919–L1085, `_runSearch` L1132–L1141)
- **Evidence:** Search query `q` is interpolated directly into `innerHTML` on L1139: `` `<p style="color:var(--text-muted);">No results found for "${q}".</p>` ``.
- **Current behaviour:** Any HTML/script characters in search input are injected into DOM `innerHTML`.
- **Expected behaviour:** All user-controlled strings must be escaped or rendered via safe DOM text nodes / React JSX.
- **Recommended resolution:** Replace `innerHTML` interpolation with React JSX / `textContent` in production; sanitize any CMS HTML.
- **Dependencies:** None.

### AUD-001-03 — Ephemeral Client-Only State
- **Severity:** High
- **Affected:** `poc/index.html` (`state` object L675–L684)
- **Evidence:** `cart`, `currency`, `filterAvail`, `sortBy`, and `pdpState` are stored in memory only.
- **Current behaviour:** Page reload wipes the cart, selected currency, and PDP selections.
- **Expected behaviour:** Persistent PostgreSQL-backed guest/authenticated cart via `HttpOnly` cookie, URL-synced collection filters, and persistent currency preference.
- **Recommended resolution:** Move cart and localization state to FastAPI + PostgreSQL + cookies.
- **Dependencies:** FastAPI + PostgreSQL setup.
