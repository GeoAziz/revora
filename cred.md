# Revora Demo User Credentials

Use these accounts to test logging in and viewing user-specific data (profile, preferred currency, and order history).

| Name | Email | Password | Preferred Currency | Seeded Orders |
| :--- | :--- | :--- | :--- | :--- |
| **Alex Mercer** | `alex.mercer@revora.demo` | `RevoraDemo!2026` | `CAD` | 2 orders (`REV-1001` shipped, `REV-1002` paid) |
| **Maya Lin** | `maya.lin@revora.demo` | `RevoraDemo!2026` | `USD` | 1 order (`REV-1003` paid — 2-car bundle) |
| **Liam Vance** | `liam.vance@revora.demo` | `RevoraDemo!2026` | `GBP` | 0 orders (fresh account) |

> **Note:** Run `npx tsx scripts/seedFirebase.ts` to create/update these accounts and seed Firestore (`config/store`, `products`, `reviews`, `users`, `orders`).
