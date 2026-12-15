# Little Beginnings – static baby store (HTML + CSS + JS + Bootstrap 5)
Open `index.html` (no npm needed). Bootstrap, icons and fonts load from the internet.

1. Edit `assets/js/config.js`: WhatsApp number, phone, email, site URL, delivery fee.
2. Products live in `assets/js/data.js` (10 products, 3 categories). **Prices, sizes and descriptions there are placeholders – replace with real ones.**
3. Run `node build.js` after any change to config or data. It regenerates all pages, SEO text, FAQs, `sitemap.xml`, `robots.txt`.
4. Photos: product pictures are illustrations until you add real photos. Put files in `assets/images/` and set `images: ["assets/images/bath-towel-pata-1.jpg", ...]` (up to 3) per product in `data.js`.
5. Colours: warm blush + champagne gold on deep plum (variables at top of `assets/css/style.css`, v6 block at the end). Hero photo: `assets/images/hero-bg.jpg`. Reviews: add real ones in `config.js` (`reviews`, `googleReviewUrl`), then `node build.js`.
6. Logo files: `assets/images/logo.png`, `logo-mark.png` (header/favicon), `icon-512.png`.
Orders go to WhatsApp (customer presses Send). Optional `orderWebhook` in config.js.

## Pages
Home, Shop, 10 category/collection pages, 10 product pages, Our Story, Our Quality, Blog (index + 6 articles in `blog-data.js`), Size Guide, FAQs, Shipping, Returns, Privacy, Terms, Contact, Track Order, Cart, Checkout.
Add Instagram/Facebook/TikTok links in `assets/js/config.js` and they appear in the footer. Add or edit blog articles in `blog-data.js`, then run `node build.js`.

## Images and discounts
- (old note, no longer used) Product images were in `assets/images/products/` (`<slug>-1/2/3.webp`, `<slug>-cut.webp`). They are generated renders, not photos of your exact stock. Replace them with your own photos using the same file names, or edit `images` in `assets/js/data.js`.
- Hero/banner photos (`baby-1/2/3.jpg`) are crops of your logo artwork. Replace them with your own banners.
- Discounts: in `assets/js/data.js`, `price` is the regular price and `SALE` (top of file) holds the discounted price per product. The sale values are placeholders. Remove a product from `SALE` to show no discount.

NOTE: all generated images were removed. Add your own photos, see PHOTO-GUIDE.txt and photos-needed.txt.

## Order numbers
Format: `LB-YYMMDD-XXXX` (date + 4 random characters, e.g. LB-261128-K7QM). Generated in the browser when the customer presses Place Order, shown on the thank-you page and included in the WhatsApp message. Orders are not stored on a server: you receive them on WhatsApp. To keep a record automatically, set `orderWebhook` in config.js (Make/n8n/Zapier to Google Sheets).

## Payment and delivery rules (v4)
- No Cash on Delivery. Payment is in advance (`payments`, `paymentNote` in config.js).
- Lahore: same-day delivery for paid and confirmed orders. Set `sameDayCutoff` (e.g. "2:00 PM") in config.js to show an exact cut-off; leave empty to say "daily cut-off time".
- Other cities: 2-5 working days after payment is confirmed. Flat delivery charge and free-delivery limit are unchanged.

## Content files
- `product-content.js`: long description, features, FAQ per product (add `dimensions: "..."` when you have measurements).
- `site-pages.js`: Lahore area pages, gifting pages, Roman Urdu pages, category copy.
- Add `ga4` and `gscVerification` in config.js for analytics and Search Console.

## Blog, About, Contact (v5)
- `blog-data.js`: 9 guides with key takeaways, FAQs and optional medical reference link. Reading time is automatic.
- About page: add your own founder story in config.js `story: ["paragraph 1", "paragraph 2"]` to replace the default text.
- Contact page shows email and address automatically once `email` and `address.street` are set in config.js.

## v6: folder URLs and the dist folder
- `node build.js` writes the finished site to `dist/` (clean URLs such as `/baby-towels/bath-towels/`). Upload the contents of `dist/` to your host.
- Preview locally: `node serve.js` then open http://localhost:8080 (folder URLs need a server; double-clicking files will not work).
- Page titles, keywords and the "Explore more" internal links come from `plan.json` (taken from your 169-page plan).
- New content files: `guides-more.js` (hospital bag pages and guides), `site-pages.js` (delivery, gifts, Roman Urdu, category copy), `product-content.js`.
- Your host must serve `index.html` for folders (Netlify, Cloudflare Pages, GitHub Pages, Apache and Nginx all do) and `404.html` for missing pages.

## Two builds (v7)
- `node build.js` -> `dist/` : clean folder URLs for your live host (upload this).
- `node build.js --local` -> `dist-local/` : relative links, open `dist-local/index.html` by double-click to check the site without a server.
- If the logo or styles are missing, you are probably opening `dist/` by double-click. Use `dist-local/` or `node serve.js`.


## Hosting on Vercel (littlebeginnings.pk)
- `vercel.json` is written by `node build.js` (production build). It sets `cleanUrls`, `trailingSlash`, redirects every old `*.html` address to its clean URL, and adds cache and security headers. Do not edit it by hand: it is regenerated on every build.
- In Vercel: import the project, leave the framework as "Other". Build command `node build.js`, output directory `dist` (already in vercel.json).
- Add both `littlebeginnings.pk` and `www.littlebeginnings.pk` in Project > Domains and make the www one the primary (the sitemap and canonicals use `https://www.littlebeginnings.pk`, set in `SITE.url`) and redirect the other one to it.
- `dist-local/` is only for opening the site from a folder on your computer. It is ignored by Vercel (`.vercelignore`).

## Customer reviews ("Our Happy Customers")
- The home page section shows up as **Our Happy Customers** only when `SITE.reviews` in `assets/js/config.js` has real reviews. With no reviews it keeps the normal "Parents trust Little Beginnings" block, so the site never claims reviews it does not have.
- Each review: `{ name, city, rating, title, text, date, verified, product }`. `text` can be English or Roman Urdu, in the customer's own meaning. `product` is the product slug (optional): it shows a "Bought: ..." link and adds the review to that product's search schema.
- Only add genuine reviews from real customers, with their permission. Do not write reviews for customers.
- WhatsApp screenshots of real feedback can go in `assets/images/reviews/` and be listed in `reviewShots`.
- After editing: `node build.js` and `node build.js --local`.
