# REV-AUDIT-006 — Accessibility, Security & Reliability Audit

**Target:** `poc/index.html`

## Findings

### AUD-006-01 — XSS Risk in Search Empty State (`innerHTML`)
- **Severity:** High (Security)
- **Affected:** `poc/index.html` (`_runSearch` L1139)
- **Evidence:** `No results found for "${q}".` written directly to `innerHTML`.
- **Current behaviour:** Unescaped user input executes if HTML/JS payloads are typed.
- **Expected behaviour:** Zero raw `innerHTML` with user input.
- **Recommended resolution:** Use React JSX / `textContent` in production.

### AUD-006-02 — Missing Modal/Drawer Focus Trap, Escape Key & Focus Restoration
- **Severity:** High (Accessibility — WCAG 2.1 AA)
- **Affected:** `poc/index.html` (`openOverlay` / `closeAllOverlays` L1128–L1129)
- **Evidence:** `openOverlay` only toggles `.open` class; no `Escape` keydown listener, no focus trap inside `role="dialog"`, and no focus restoration to trigger button on close.
- **Current behaviour:** Keyboard users can Tab behind open modals/drawers and cannot press `Escape` to close.
- **Expected behaviour:** Full focus trap, `Escape` to close, and focus return on close.
- **Recommended resolution:** Use Radix UI Dialog / FocusScope in Next.js.

### AUD-006-03 — Broken Image Fallback Missing on `<img>`
- **Severity:** Low (Reliability)
- **Affected:** `poc/index.html` (`placeholderVisual` L714–L717)
- **Evidence:** `<img src="${image}" ... />` has no `onerror` handler.
- **Current behaviour:** If a CDN image fails to load, browser shows broken-image icon.
- **Expected behaviour:** Graceful fallback to aspect-locked placeholder.
- **Recommended resolution:** Handle `onError` in Next.js `<Image>` wrapper.
