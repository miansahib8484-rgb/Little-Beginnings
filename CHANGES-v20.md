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

# v30
- Cache-busting: css/js links carry ?v=<hash>, so after a redeploy browsers/CDN never keep showing an old app.js (this is why an old Rompers tile photo could still show).

# v31 (SEO gap pages + Google Merchant fixes)
- 12 new indexable pages: /winter-collection/ (15 products) and 11 guides (winter clothes, gift hamper Lahore, 5 pcs gift set, newborn clothes Lahore, hooded towel price, baby shawl, 5 Roman Urdu guides). Covers generated in the existing style. Sitemap now 128 URLs.
- Offer schema: validFrom + returnMethod (ReturnByMail) added. returnFees needs the owner's decision: set returnFees in assets/js/config.js ("free", "customer" or "original").
- Home winter panel button now links to the winter collection.

# v32 (second full audit)
- Canonical/sitemap/robots now use https://www.littlebeginnings.pk (matches the Search Console property). Change SITE.url in config.js if you make the non-www address primary.
- Accessibility: labels for the price slider and size filter, darker category text and sale badge (WCAG contrast). axe: no serious or critical issues on the 7 key pages.
- Listing pages reserve space for the product grid: layout shift on listings 0.62 -> 0.03.

# v33 (security hardening)
- Bootstrap and Bootstrap Icons now served from assets/vendor/ (no third-party CDN).
- Strict CSP + HSTS + COOP + Permissions-Policy in vercel.json (generated); inline onsubmit/onload/onerror attributes replaced; two inline scripts hash-pinned automatically.
- Cart size/colour escaped before display; /.well-known/security.txt; SECURITY.md checklist.

# v34 (local SEO blueprint applied to the site)
- Keyword fixes: new title and meta for home, Lahore delivery, hooded embroidered towels, gift sets, baby clothing, newborn essentials, sale, vests, rompers (all within 60/155 characters).
- Removed the unsupported claim "everything we make" (the store sells brands): now "everything we sell".
- Guides: WhatsApp help box after the first third of long articles.
- CSP adapts automatically when a GA4 ID is added in config.js (googletagmanager and google-analytics hosts are allowed only then).
- Not changed on purpose (needs owner data): address, hours, email, social links, same-day cut-off, reviews, brand names.

# v35
- vercel.json now redirects the other host (non-www) to https://www.littlebeginnings.pk so Google sees only one copy of every page. Fixes the Search Console report "Alternate page with proper canonical tag" (pages crawled on 10 Dec still carried the older non-www canonical).

# v36
- Google Merchant Center feed: https://www.littlebeginnings.pk/feeds/google-merchant.xml (49 products, real prices and sale prices, photos, brand only where known). Rebuilt on every production build.

# v37 (owner changes)
- Body Vest & Romper Pack Rose XL (name now says romper too); the uploaded pack photo is the first photo (the shirts pack now starts with a yellow shirt photo so the same picture is not repeated).
- Prices: Baby Suit 3 Pcs Colour Mint / Peach / Grey Rs. 1,200 each; Baby Suit 3 Pcs Colour (3 suits in one) Rs. 3,200; Bodysuit Rose White Rs. 800. Description of the 3-suit bundle updated (mint, peach and grey).
- "Gift under 2000" page: removed the old "white vest" wording and combinations now strictly under Rs. 2,000.

# v38 (SEO / AEO / GEO pass)
- 9 new indexable pages from the keyword research, mapped to the pillars: newborn baby gift set, newborn essentials list, baby boy gift ideas, baby girl gift ideas, online baby clothes shopping checklist, cotton baby vest guide, baby vest garmi/sardi, newborn size guide, aqiqah gift ideas (guides-seo2.js, covers in assets/images/blog/). Sitemap now 137 URLs. Prices come from data.js, no invented specs.
- Keyword variants people really type ("new born", "wrapping sheet", "bacchon ke kapde" ...) added to the "People also search for" lists of 8 matching guides.
- plan.json: better titles/descriptions for the 9 pages; the new pages are linked from gift-sets, newborn-essentials, baby-vests, baby-clothing, winter-collection and the gift pages (the orphan page /gifts/baby-gift-under-2000/ now has inlinks).
- Image alt text: every product photo now has alt text (was empty on ~130 images).
- Schema: priceRange now comes from real prices (Rs. 200 - Rs. 3,200, was Rs. 500 - Rs. 1,500); empty sameAs removed (it fills when social/Google Business links are added in config.js).
- GEO/AEO: llms.txt (facts + page list), robots.txt explicitly allows search/answer-engine bots, concise answer paragraph + Roman Urdu summary + FAQ schema on every new page.
- config.js: new optional field googleBusinessUrl.

# v38b (socials + keyword research applied)
- Social links set in config.js: Instagram, Facebook, YouTube. They appear on every page as plain HTML (crawlable), in the JS footer (YouTube icon added), and in Organization sameAs.
- keyword-map.json (from Little-Beginnings-All-Keywords-Local.xlsx): 32 pages get a "Related searches" list (max 12) and a meta keywords tag (max 8). Lahore, Karachi, Islamabad and Rawalpindi delivery pages also get an "Areas we deliver to" paragraph (Lahore same day, others 2 to 5 working days).
- Left out on purpose: near-me phrases (they depend on Google Business Profile), blanket/swaddle/imported, piece counts and styles we do not sell.
- Removed old keywords: "baby clothes brand Pakistan", "baby towels brand Lahore", "baby vest wholesale quality", "toddler vest Pakistan", "cheap baby gift ideas", and the generic "brands" phrases added in v38.
- Titles/descriptions refreshed for home, /baby-clothing/ and /newborn-essentials/.

# v39 (long-tail + Roman Urdu + lastmod)
- 11 Roman Urdu pages (/urdu/...): pehli shopping list, kapre kaise dhoyen, size kaise chunein, hospital bag, garmi, sardi, towel istemal, towel kaisa ho, vest kaisi leni, gift kya dein, kapre kitne chahiye. lang ur-Latn-PK, FAQ schema, covers in assets/images/blog/. Garmi and sardi pages follow the NHS page.
- Article pages now support x.lang (hreflang follows it).
- Sitemap lastmod is now real: lastmod.json keeps the date until a page's content changes. Keep lastmod.json in the repo.
- Keyword map: removed phrases for things not sold (eid dress, fleece, pack of 3, wash cloth, etc.).

# v40 (unique product content)
- product-unique.js: a choosing tip, an occasion note and one product-specific FAQ for all 49 products, plus full page content for the 8 products that only had a one-line fallback (3 Baby Suit 3 Pcs colours, 5 embroidered towel colours).
- Every product page has a "Price and pairing" paragraph built from real data: sale saving, how the other colours are priced, and one pairing with a real second product and the combined price.
- Removed repeated blocks from product pages (duplicate delivery section, generic care list, "It comes in..." paragraph) and hid paragraphs shared by 5 or more products. Unique text on product pages went from 28% to 58%.
- Restored keywords that are sellable (pack of 3 vests/rompers, wash cloth, long sleeve, white vest), which v38b had removed by mistake.

# v41 (competitor gaps)
- New page /gifts/newborn-starter-set-pakistan/: four starter combinations built from real items (Rs. 2,500 to Rs. 3,200), linked from gift-sets, newborn-essentials and gift pages.
- /guides/baby-shawl-wrapping-sheet-pakistan/ retitled "Baby Wrapping Sheet & Shawl Pakistan" (competitors use "wrapping sheet" as a category name).
- Competitor workbook: Competitor-Gaps-Verified.xlsx. No competitor names or prices are published on the site.
