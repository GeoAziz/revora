# REV-004 - Product Catalogue & Asset Mapping

**Audit captured:** 2026-12-09

**Data source:** public Shopify product JSON at <https://revhaze.com/products.json?limit=250>, cross-checked against collection and product-page observations

**Currency context:** Canadian storefront selection during observed pricing


## Catalogue summary

- **Verified:** 11 product records, 30 variants, 26 available and 4 unavailable.
- **Verified:** each observed variant is CA$114.99 with CA$174.99 compare-at price in the Canadian context.
- **Verified discrepancy:** home advertises 8 models/21 colours; About says 6/16; collection and product JSON expose 11/30.
- Prices and inventory can change; Shopify data is the observation source and must remain authoritative in an implementation.
- Image links are reference identifiers only. Obtain rights/approval or create original assets before use; public accessibility is not a reuse license.

## Product and variant manifest

`Availability`: `In` = available, `Out` = unavailable. All rows observed at CA$114.99 / CA$174.99 compare-at unless otherwise stated.

| Product | Handle | Finish / variant | SKU | Availability | Featured image |
|---|---|---|---|---|---|
| RevHaze Muscle Coupe | `muscle-coupe` | Black | `RH-MSC-BLK` | In | [CDN image](https://cdn.shopify.com/s/files/1/0856/2055/5941/files/rh2-muscle-black.jpg?v=1791968113) |
| RevHaze Muscle Coupe | `muscle-coupe` | Green | `RH-MSC-GRN` | In | [CDN image](https://cdn.shopify.com/s/files/1/0856/2055/5941/files/rh2-muscle-green.jpg?v=1791968140) |
| RevHaze Muscle Coupe | `muscle-coupe` | Purple | `RH-MSC-PUR` | In | [CDN image](https://cdn.shopify.com/s/files/1/0856/2055/5941/files/rh2-muscle-purple.jpg?v=1791968231) |
| RevHaze Autobahn Sedan | `autobahn-sedan` | Black | `RH-AUT-BLK` | In | [CDN image](https://cdn.shopify.com/s/files/1/0856/2055/5941/files/rh-autobahn-black.jpg?v=1796500209) |
| RevHaze Autobahn Sedan | `autobahn-sedan` | Green | `RH-AUT-GRN` | In | [CDN image](https://cdn.shopify.com/s/files/1/0856/2055/5941/files/rh-autobahn-green.jpg?v=1796500209) |
| RevHaze Autobahn Sedan | `autobahn-sedan` | Yellow | `RH-AUT-YEL` | In | [CDN image](https://cdn.shopify.com/s/files/1/0856/2055/5941/files/rh-autobahn-yellow.jpg?v=1796500209) |
| RevHaze Autobahn Sedan | `autobahn-sedan` | White | `RH-AUT-WHT` | In | [CDN image](https://cdn.shopify.com/s/files/1/0856/2055/5941/files/rh-autobahn-white.jpg?v=1796500209) |
| RevHaze JDM Widebody | `jdm-widebody` | Red / Black | `RH-JDM-RBK` | In | [CDN image](https://cdn.shopify.com/s/files/1/0856/2055/5941/files/rh2-model-jdm-redblack.jpg?v=1792109068) |
| RevHaze JDM Widebody | `jdm-widebody` | Blue / Yellow | `RH-JDM-BYL` | In | [CDN image](https://cdn.shopify.com/s/files/1/0856/2055/5941/files/rh2-model-jdm-blueyellow.jpg?v=1792109068) |
| RevHaze V12 Supercar | `v12-supercar` | Lime Green | `RH-V12S-GRN` | In | [CDN image](https://cdn.shopify.com/s/files/1/0856/2055/5941/files/rh2-v12s-green2.jpg?v=1792368170) |
| RevHaze V12 Supercar | `v12-supercar` | Orange | `RH-V12S-ORG` | In | [CDN image](https://cdn.shopify.com/s/files/1/0856/2055/5941/files/rh2-v12s-orange.jpg?v=1792367961) |
| RevHaze V12 Supercar | `v12-supercar` | Black | `RH-V12S-BLK` | Out | [CDN image](https://cdn.shopify.com/s/files/1/0856/2055/5941/files/rh2-v12s-black2.jpg?v=1792368189) |
| RevHaze V12 Chrome | `mist-supercar` | Silver Chrome | `RH-V12-SLV` | Out | [CDN image](https://cdn.shopify.com/s/files/1/0856/2055/5941/files/713d9832220f1080de63da1dd43c2c85f430bd8aec181f566fc622a249f4cb39.jpg?v=1791927250) |
| RevHaze V12 Chrome | `mist-supercar` | Gold Chrome | `RH-V12-GLD` | Out | [CDN image](https://cdn.shopify.com/s/files/1/0856/2055/5941/files/bbc3cf64af8c587b4e7f85043c85af5335ec01e875ada64da614b06b7517a965.jpg?v=1791927250) |
| RevHaze V12 Chrome | `mist-supercar` | Purple Chameleon | `RH-V12-PUR` | In | [CDN image](https://cdn.shopify.com/s/files/1/0856/2055/5941/files/e52b35355bb29de40baf35a407da8970b53ddfe5c2d1eb2cd792e329f2ce9d01.jpg?v=1791927249) |
| RevHaze V16 Hyper GT | `v16-hyper-gt` | Gray | `RH-HGT-GRY` | In | [CDN image](https://cdn.shopify.com/s/files/1/0856/2055/5941/files/rh2-v16-gray.jpg?v=1791967892) |
| RevHaze V16 Hyper GT | `v16-hyper-gt` | Black | `RH-HGT-BLK` | In | [CDN image](https://cdn.shopify.com/s/files/1/0856/2055/5941/files/rh2-v16-black.jpg?v=1791967893) |
| RevHaze V16 Hyper GT | `v16-hyper-gt` | Blue | `RH-HGT-BLU` | In | [CDN image](https://cdn.shopify.com/s/files/1/0856/2055/5941/files/rh2-v16-blue.jpg?v=1791967892) |
| RevHaze V16 Hyper GT | `v16-hyper-gt` | Red | `RH-HGT-RED` | In | [CDN image](https://cdn.shopify.com/s/files/1/0856/2055/5941/files/rh2-v16-red.jpg?v=1792368065) |
| RevHaze Track Hypercar | `track-hypercar` | Purple Chameleon | `RH-TRK-PUR` | In | [CDN image](https://cdn.shopify.com/s/files/1/0856/2055/5941/files/rh2-track-purple.jpg?v=1791967896) |
| RevHaze Track Hypercar | `track-hypercar` | White | `RH-TRK-WHT` | Out | [CDN image](https://cdn.shopify.com/s/files/1/0856/2055/5941/files/rh2-track-white.jpg?v=1791977937) |
| RevHaze Track Hypercar | `track-hypercar` | Orange | **Missing** | In | **Missing** |
| RevHaze Night Tank | `night-tank` | Black | `RH-NTK-BLK` | In | [CDN image](https://cdn.shopify.com/s/files/1/0856/2055/5941/files/rh2-nighttank-front_6633b2f3-3e32-41c5-bd11-381785fc1223.jpg?v=1792460038) |
| RevHaze 80s Wedge | `80s-wedge` | White | `RH-WDG-WHT` | In | [CDN image](https://cdn.shopify.com/s/files/1/0856/2055/5941/files/rh2-wedge-white.jpg?v=1791968336) |
| RevHaze 80s Wedge | `80s-wedge` | Yellow | `RH-WDG-YEL` | In | [CDN image](https://cdn.shopify.com/s/files/1/0856/2055/5941/files/rh2-wedge-yellow.jpg?v=1791968454) |
| RevHaze 80s Wedge | `80s-wedge` | Red | `RH-WDG-RED` | In | [CDN image](https://cdn.shopify.com/s/files/1/0856/2055/5941/files/rh2-wedge-red.jpg?v=1791968781) |
| RevHaze Street Legend | `street-legend` | Silver / Blue | `RH-STL-SBL` | In | [CDN image](https://cdn.shopify.com/s/files/1/0856/2055/5941/files/street-legend-silver-blue.jpg?v=1795930696) |
| RevHaze Street Legend | `street-legend` | Midnight Purple | `RH-STL-MPU` | In | [CDN image](https://cdn.shopify.com/s/files/1/0856/2055/5941/files/street-legend-midnight-purple.jpg?v=1795930696) |
| RevHaze Drift Coupe | `drift-coupe` | White / Black | `RH-DRC-WBK` | In | [CDN image](https://cdn.shopify.com/s/files/1/0856/2055/5941/files/drift-coupe-3-white-black_9f6f57eb-cfee-4c83-9698-ae5980138226.webp?v=1795929554) |
| RevHaze Drift Coupe | `drift-coupe` | Black / Red | `RH-DRC-BRD` | In | [CDN image](https://cdn.shopify.com/s/files/1/0856/2055/5941/files/drift-coupe-4-black-red_41516137-d007-47c1-b60d-7891e16a5d7b.webp?v=1795929554) |

## Product descriptions and specifications observed

Descriptions below summarize live public product copy. These are storefront claims, not independently tested product facts.

| Product | Recorded size / mass | Described features and included items |
|---|---|---|
| Muscle Coupe | 1:24; about 20.5 x 9.2 x 6 cm; 480 g | Die-cast alloy; 3 ml exhaust mist, stated 30-45 minutes per fill; lights/sound triggered by front wheel; opening doors, hood and trunk, folding mirrors, steerable front axle, pull-back drive; filler bottle and quick guide. |
| Autobahn Sedan | 1:24; about 20 x 8.5 x 6 cm | Die-cast alloy; front-wheel trigger for lights, sound and mist; doors, hood, trunk, steerable axle and pull-back drive; black roof/hood stripes; no box contents or mass recorded in source copy. |
| JDM Widebody | 1:24; about 20.7 x 8.6 x 5.5 cm | Die-cast alloy/race livery; steering-wheel trigger; switch modes (off, lights only, lights/sound/mist); opening doors, hood and rear lid; steerable front wheels, four-wheel suspension, pull-back drive; built-in rechargeable lithium battery. |
| V12 Supercar | 1:24; about 22 x 8 x 6 cm | Die-cast alloy; gloss finish; lights, engine note and exhaust mist; opening doors and pull-back drive. |
| V12 Chrome | 1:24; about 21 x 9.6 x 5 cm | Chrome-plated alloy; front-wheel trigger; 3 ml mist claim; butterfly doors, front hood and rear engine cover; steerable front axle, pull-back drive; filler bottle and quick guide. |
| V16 Hyper GT | 1:24; about 21.5 x 9.5 x 6.5 cm | Die-cast alloy; front-wheel trigger; 3 ml mist claim; opening doors, hood and engine cover; steerable front axle and pull-back drive; filler bottle and quick guide. |
| Track Hypercar | 1:24; about 20 x 9.5 x 5.5 cm | Die-cast alloy; butterfly doors, hood and engine cover; front-wheel trigger; 3 ml mist claim; steerable front axle, pull-back drive; filler bottle and quick guide. |
| Night Tank | 1:24; about 19.5 x 11.5 x 6.5 cm | Metal/armored body; rear jet mist with blue glow; front lights, cockpit control-panel light, sound effects; opening cockpit roof, lifting steering wheel, rear-wheel suspension. |
| 80s Wedge | 1:24; about 19 x 9.5 x 4.8 cm; 370 g | Die-cast alloy; pop-up headlights, scissor doors, rear wing; front-wheel trigger; 3 ml mist claim; opening hood/engine cover; steerable axle, pull-back drive; filler bottle and quick guide. |
| Street Legend | 1:24; about 21.1 x 7.9 x 6.2 cm | Die-cast alloy; steering-wheel trigger; lights, sound and mist; underbody switch; opening doors, hood and boot; steerable front wheels, pull-back drive. |
| Drift Coupe | 1:24; about 20.5 cm long (other dimensions not stated in captured copy) | Die-cast alloy, two-tone paint and carbon-look hood; lights, sound and mist; opening doors, hood and rear hatch; detailed engine bay and pull-back drive. |

**Common copy observed:** mist is described as cool water vapour, not smoke; product pages state free tracked worldwide shipping and a 30-day damage guarantee. Verify all specifications, safety statements, guarantees, package contents and policy language with the product owner before using them as factual claims.

## Data-quality findings and asset guidance

- Track Hypercar Orange is available but has no SKU and no featured image in the observed JSON. Do not assign an invented identifier or reuse a neighboring color image. Request an approved image and SKU or show an approved fallback.
- Four unavailable variants: V12 Supercar Black; V12 Chrome Silver Chrome; V12 Chrome Gold Chrome; Track Hypercar White.
- Nine variant image records were missing useful alt text in the product data: all four Autobahn finishes, Night Tank, both Street Legend finishes and both Drift Coupe finishes. Create original descriptive alt text only after confirming image contents.
- Product and variant image arrays are not necessarily interchangeable; confirm all gallery images, order, crop and finish mapping with the owner.
- Public CDN assets are not included in this repository. Before a build, establish ownership/licensing, source originals, dimensions, focal points, formats and responsive derivatives. If reuse is not authorized, produce original product photography/renders or use approved replacements.
- Inventory, price, sales, variants and image URLs are time-sensitive. At implementation, read them from the selected commerce authority rather than hardcoding this snapshot.
