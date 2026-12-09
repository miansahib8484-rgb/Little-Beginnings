# v20 changes (applied from AI-CHANGES.md + Little-Beginnings-Prices-FINAL.xlsx)
- Prices/sale: all 50 products match the Excel exactly (verified by script). Sale only on 7 products.
- Photos: 10 bath towels replaced, 6 new products added, baby-towel-embroidery first photo deleted (baby in multi dark towel is now first).
- Removed: baby-vest-white (deleted), shirt-rose-white/yellow/pink -> pack baby-vest-colour-xl-xxl, shirt-rose-blue + bodysuit-rose-pink/blue -> pack-body-vest-rose-xl-green. Both packs Rs. 600, sizes S/M/L/XL/XXL.
- White Baby Vests sub-category removed (it had no products left).
- Order: sets/suits/gift packs first, vests/rompers next, towels last. New Arrivals starts with super-soft-chic, super-soft-shawl-karhai, jhabla-3pcs-plain-karhai, gift-pack-5pc-mbg.
- Company (BRAND map in data.js) shown on cards and product pages. 27 products still have no company: "company: to be added".
- 6 new products have no price/sizes yet: shown as "Price on request" with an "Ask on WhatsApp" button (no Add to cart).

# v21 changes (AI-CHANGES-2.md + Prices-FINAL (1).xlsx)
- 4 suits: names end with "5 Pcs", Rs. 1,700, hanger photo first, baby photo last (PHOTO_ORDER in build.js, because the build regenerates photos.js from the file numbers).
- 2 karhai towels: Rs. 700.
- baby-romper-colour removed; its 4 photos moved into pack-body-vest-rose-xl-green (now 14 photos), pack price Rs. 800, description says rompers worn as vests.
- 4 vests renamed "Baby Suit 3 Pcs Colour ..." (slugs, prices, sizes, photos unchanged), description "3 pcs suit: cap, shirt and trouser".
- Hero: the three snow babies are bigger, raised and sit on small snow mounds.
- Suit sizes are still not given: the page shows "Size: On request".

# v22 (audit fixes)
- Layout shift fixed (header and product block reserve their height): product page CLS 1.0 -> 0, home 0.13 -> 0.
- Snow made lighter: starts after the page has loaded, 30 fps and 22 flakes on phones, off by default on weak devices. Main-thread blocking on a throttled phone 2.2 s -> 0.46 s.
- Footer brand name used a font that is no longer loaded: fixed.
- 32 heavy product photos recompressed (quality 82): 25 MB -> 15 MB.
- SKUs kept stable (LB numbers from v18); new products continue after LB-051.

# v23
- Explore Our Collections: the 5 Pcs Gift Pack photo was repeated on 3 tiles. Now Baby Clothing = baby suit hanger photo, Newborn Essentials = pink bear shawl, Gift Ideas = 5 Pcs Gift Pack (TILE_ART in app.js).

# v24
- Body Vest Pack Rose XL (pack-body-vest-rose-xl-green) moved from Baby Vests to Baby Rompers (also removed from the XL and XXL Baby Vests collection). Slug, URL, price Rs. 800 unchanged.
- Slow-network: main product photo no longer lazy-loaded (fetchpriority high + preload in head); the second hover photo on cards is only downloaded when someone points at the card; first 2 listing cards load eagerly.

# v25
- Mobile menu: "Shop All" replaced by "Collections" (closed accordion; opens All products, product categories and collections). Other links stay below it.

# v26
- Domain set to https://littlebeginnings.pk (canonical, sitemap, robots, schema).
- Vercel: vercel.json (written by build) = cleanUrls, trailingSlash, 121 redirects from old .html addresses, cache + security headers. .vercelignore skips dist-local.
- Blog share (WhatsApp) links now use the clean URL instead of blog-xxx.html.

# v27
- Google Search Console verification meta tag added to every page head.
- Baby Rompers category tile now shows a romper (Bodysuit Rose White); Baby Towels tile shows the hooded towel with baby; Bath Essentials tile shows the brown karhai towel. No repeated picture among the category/collection tiles on the home page.
- Body Vest Pack Rose XL: removed 4 duplicate photos inside its own gallery; romper photo is first now.

# v28
- Home reviews section: heading "Our Happy Customers" (shown only when real reviews are added in config.js), product link under each review, product-page review schema from real reviews. Same look as before. No reviews were written or invented.

# v29
- 'View all sale items' button (and every dark .btn-navy link button) now has white text, no underline.
