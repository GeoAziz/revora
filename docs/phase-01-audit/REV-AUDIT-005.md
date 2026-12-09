# REV-AUDIT-005 — Commerce Logic & Pricing Audit

**Target:** `calcCartTotals()` (L694–L712), `renderPDP()` (L926–L933), `fmt()` (L686–L692) in `poc/index.html`

## Pricing Verification Matrix
| Scenario | POC Calculation (`calcCartTotals`) | Agreed Rule | Status |
|---|---|---|---|
| **1 car** (`$114.99`) | `1 × 114.99 = $114.99` | `$114.99` | **Match** |
| **2 cars (same or mixed)** | `totalQty === 2 ? 195.50` (`$97.75` each) | `$195.50` display (`$97.75` each) | **Match** |
| **3 cars (same or mixed)** | `3 × 114.99 × 0.85 = $293.2245 → $293.22` | 15% off 3+ eligible cars | **Match** |
| **Currency conversion** | `cadAmount * rate` (binary float) | Deterministic integer minor-unit / `Decimal` math | **Defect (Float)** |

## Findings

### AUD-005-01 — Floating-Point Monetary Arithmetic
- **Severity:** High
- **Affected:** `poc/index.html` (`fmt` L686–L692, `calcCartTotals` L694–L712)
- **Evidence:** Uses JS binary `Number` (`toFixed(2)`) for multiplication and currency conversion.
- **Current behaviour:** Floating-point rounding drift possible across 23 currencies and multi-item sums.
- **Expected behaviour:** Backend-authoritative `Decimal` / integer minor-unit (`BIGINT` cents) arithmetic.
- **Recommended resolution:** Implement authoritative pricing engine in FastAPI using Python `Decimal` (`ROUND_HALF_UP`) and minor-unit storage.
- **Dependencies:** FastAPI pricing module.

### AUD-005-02 — 3+ Car Unit-Display vs. Total Penny Alignment
- **Severity:** Medium
- **Affected:** `poc/index.html` (`calcCartTotals` L705–L707, `renderCartDrawer` L781)
- **Evidence:** `unitEffective` for 3+ cars is `Number((114.99 * 0.85).toFixed(2))` = `97.74`. `3 × 97.74 = $293.22`, which matches `saleTotal` (`$293.22`), **but** for `4` cars: `4 × 97.74 = $390.96`, whereas `4 × 114.99 × 0.85 = $390.966 → $390.97` (**1-cent mismatch** between line sum and cart total).
- **Current behaviour:** Line-item display (`unitEffective * item.qty`) can differ by `$0.01` from `saleTotal` at `qty >= 4`.
- **Expected behaviour:** Line-item totals must sum to `Estimated total` to the exact cent.
- **Recommended resolution:** Allocate discount per line item on the backend with largest-remainder penny distribution so `sum(line_totals) === cart_total`.
- **Dependencies:** Backend cart/discount engine.
