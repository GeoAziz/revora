# REV-AUDIT-002 — Visual Fidelity & Responsive Audit

**Target:** `poc/index.html` vs. RevHaze reference (`REV-002`)  
**Note on Screenshots:** This audit was performed at source-code level; live 7-viewport Playwright screenshot capture (`320, 375, 430, 768, 1024, 1440, 1920`) remains an **explicit prerequisite** before pixel-accurate sign-off.

## Findings

### AUD-002-01 — 7-Viewport Screenshot Baselines Not Yet Captured
- **Severity:** High
- **Affected:** All routes across `320px, 375px, 430px, 768px, 1024px, 1440px, 1920px`
- **Evidence:** `poc/styles` (L11–L353) implements breakpoints at `768px`, `1024px`, `1440px`, and `1920px`, matching `REV-002` column counts (`2/2/2/2/3/5/6`), but no rendered PNGs were captured against the POC.
- **Current behaviour:** Responsive layout is verified in CSS rules only.
- **Expected behaviour:** Full-page and component-level Playwright captures at all 7 viewports with `<0.5%` diff against approved baselines.
- **Recommended resolution:** Run automated Playwright visual capture suite across all 7 viewports in Phase 01/02.
- **Dependencies:** Playwright test harness + local static/dev server.

### AUD-002-02 — Missing Scroll-Reveal & Fly-to-Cart Motion
- **Severity:** Low
- **Affected:** `poc/index.html` (Global sections, `addToCart` L729–L740)
- **Evidence:** `REV-002` documented `IntersectionObserver` `.rh-reveal` / `.rh-in` (with `prefers-reduced-motion` + 5s failsafe) and `@theme/fly-to-cart`. `poc/index.html` implements the marquee and `450ms` drawer delay, but omits scroll-reveal and fly-to-cart.
- **Current behaviour:** Sections appear immediately without scroll-reveal transitions.
- **Expected behaviour:** Subtle scroll-reveal on below-the-fold sections (honoring `prefers-reduced-motion: reduce`).
- **Recommended resolution:** Add `IntersectionObserver` reveal hook in Next.js layout.
- **Dependencies:** None.

### AUD-002-03 — Desktop `More` Overflow Nav Not Implemented
- **Severity:** Low
- **Affected:** `poc/index.html` (`.nav-links` L375–L382)
- **Evidence:** All 6 nav links render inline above `1024px` without Horizon's `@theme/overflow-list` `More` dropdown.
- **Current behaviour:** Links wrap or crowd on narrow `1024px` viewports if labels grow.
- **Expected behaviour:** Graceful overflow into `More` menu on constrained desktop widths.
- **Recommended resolution:** Implement responsive overflow menu or ensure nav fits cleanly at `1024px`.
- **Dependencies:** 1024px viewport screenshot check.
