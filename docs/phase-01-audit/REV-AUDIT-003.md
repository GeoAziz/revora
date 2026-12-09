# REV-AUDIT-003 — Functional & Interaction Audit

**Target:** `poc/index.html`  
**Classification:** **Functional** | **Partially Functional** | **Demonstration-Only** | **Non-Functional**

## Feature Status Matrix
| Feature | Status | Source Evidence | Notes |
|---|---|---|---|
| Root `/` → `/collections/all-models` redirect | **Functional** | L1111–L1114 | Hash router redirects `#/` to `#/collections/all-models`. |
| Collection Availability filter (`All`, `In stock`, `Out of stock`) | **Functional** | L835–L837, L813–L816 | Filters 11 models accurately. |
| Collection Price filter | **Non-Functional** | L838 | Displays `Highest price` label only; no min/max inputs. |
| Collection Sort (`Price, low to high` / `high to low`) | **Partially Functional** | L817–L820, L842–L848 | `Featured`, `A-Z`, `Z-A` work; `price-asc` / `price-desc` fall through to `featuredOrder`; 4 other Horizon sort options omitted. |
| `Choose` modal & `Night Tank` direct `Add` | **Functional** | L863–L865, L884–L917 | Opens modal for 10 multi-variant SKUs; direct-adds `Night Tank`. |
| PDP Finish picker, Bundle cards, Qty stepper, `450ms` Cart Drawer | **Functional** | L919–L1096 | Syncs variant, bundle, sticky bars, and opens `#cart-drawer` after `450ms`. |
| PDP Gallery Lightbox & Multi-image carousel | **Non-Functional** | L949–L954 | `cursor: zoom-in` styled, but clicking hero image does not open a lightbox. |
| Predictive Search | **Functional** | L1132–L1141 | Filters by title or finish live. |
| Region / Currency Selector | **Partially Functional** | L490–L497, L1144–L1150 | 6 currencies work; remaining 44 countries / 17 currencies from reference not seeded. |
| Cart `Check out`, Account, Contact, Newsletter, Privacy Opt-Out | **Demonstration-Only** | L799, L451–L458, L1121–L1122 | Trigger `alert('POC: ...')` instead of real APIs/Stripe. |

## Key Findings
- **AUD-003-01 (Medium):** `price-asc` and `price-desc` sort options in `getFilteredProducts` (L817–L820) have no sort branches and silently fall back to `featuredOrder`.
- **AUD-003-02 (Medium):** Collection min/max price filter inputs from `REV-003` are missing (L838).
- **AUD-003-03 (Low):** PDP hero gallery has `cursor: zoom-in` (L193) but no click-to-zoom lightbox handler.
