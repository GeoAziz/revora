# REV-AUDIT-004 — Product Catalogue & Asset Verification

**Target:** `window.REV_PRODUCTS` in `poc/index.html` (L502–L644) vs. `REV-004`

## Summary
All **11 products** and **30 variants** are present with accurate handles, finishes, availability flags (26 in stock, 4 out of stock), and 29 verified CDN image URLs.

## Findings

### AUD-004-01 — `Track Hypercar` Orange Missing SKU and Image
- **Severity:** High
- **Affected:** `poc/index.html` (L582)
- **Evidence:** `{ id: null, finish: 'Orange', available: true, missingMedia: true, colorHex: '#f97316' }`.
- **Current behaviour:** Renders SVG placeholder; cart line displays `NO-SKU`.
- **Expected behaviour:** Product-specific photography/render and a valid SKU (`RH-TRK-ORG` or owner-confirmed SKU) before launch.
- **Recommended resolution:** Source/produce original Orange render and confirm SKU with product owner; do not reuse neighboring color images.
- **Dependencies:** Owner asset & SKU confirmation.

### AUD-004-02 — Reference CDN Hotlinking Not Licensed for Production
- **Severity:** Critical (for Launch)
- **Affected:** All 29 variant `image` URLs in `poc/index.html` (L502–L644)
- **Evidence:** URLs point to `https://cdn.shopify.com/s/files/1/0856/2055/5941/files/...`.
- **Current behaviour:** Acceptable for internal POC visual verification only.
- **Expected behaviour:** All production imagery must be original or properly licensed and served from owned Object Storage (R2/S3) + CDN.
- **Recommended resolution:** Commission/produce 45–55 original assets in parallel with Phase 01–03.
- **Dependencies:** Media production pipeline.
