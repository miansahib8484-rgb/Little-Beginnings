// Edit these, then run `node build.js` once (updates canonical URLs & sitemap).
var SITE = {
  name: "Little Beginnings",
  tagline: "Baby Clothing & Essentials – For Your Little One",
  url: "https://www.littlebeginnings.pk",
  whatsapp: "923407327059",   // store WhatsApp: country code + number, digits only
  phone: "+923407327059", phoneDisplay: "0340 7327059", email: "",
  instagram: "https://www.instagram.com/little_beginnings_1/",           // full profile URL, e.g. https://instagram.com/yourstore
  facebook: "https://www.facebook.com/little.beginnings.316426", tiktok: "", youtube: "https://www.youtube.com/@littlebeginnings-n5k", // optional social links (shown in footer only when filled)
  payments: ["Advance Payment"],   // no Cash on Delivery: customers pay in advance
  paymentNote: "Payment is made in advance. We share the account details on WhatsApp after you send your order, and we confirm and dispatch once the payment is received.",
  sameDayCity: "Lahore",     // same-day delivery city
  sameDayCutoff: "",       // OPTIONAL: e.g. "2:00 PM". Leave empty to say "daily cut-off time" and confirm the exact time on WhatsApp
  lahoreAreas: ["DHA", "Gulberg", "Model Town", "Cantt", "Askari", "Bahria Town", "Park View", "Valencia Town", "Garden Town", "Defence Raya"],
  ga4: "",                 // GA4 measurement ID, e.g. G-XXXXXXXXXX (adds the tag to every page)
  gscVerification: "",     // Google Search Console HTML-tag verification code (content value only)
  address: { street: "", locality: "Lahore", region: "Punjab", postal: "" }, // fill street to output LocalBusiness address in schema
  orderWebhook: "",        // optional: URL of a Make/n8n/Zapier webhook that forwards each order automatically
  showRatings: false,      // turn on only when you have real customer ratings
  googleReviewUrl: "",
  googleBusinessUrl: "",   // your Google Business Profile link (adds it to sameAs in the schema once filled)     // paste your Google Business "write a review" link to show a Review on Google button
  // Add ONLY genuine customer reviews (with their permission). They show on the homepage after: node build.js
  // Format: { name: "Ayesha K.", city: "Lahore", rating: 5, title: "Very soft towel", text: "Their own words", date: "Nov 2026", verified: true }
  // Optional: product: "bath-towel-pata" (the product slug) shows a "Bought: ..." link under the review and adds the review to that product page's schema.
  // The review text can be English or Roman Urdu. Use the customer's own meaning; do not invent reviews, names or ratings.
// Who pays the delivery of a return or exchange? "free" (we pay), "customer" (customer pays) or "original" (like the original delivery fee). Leave null until decided: it feeds the Google merchant return schema.
returnFees: null,
reviews: [],
  // Screenshots of REAL customer messages/reviews (with permission): put the image files in assets/images/reviews/ and list them here, e.g. ["assets/images/reviews/r1.jpg"]
  reviewShots: [],
  story: [],               // optional: your own About text, one string per paragraph. Leave empty to use the short default.
  launched: "2026-11-28",   // date the site went live (used for blog datePublished in search results)
  currency: "Rs.", delivery: 200, freeOver: 5000,
};
if (typeof module !== "undefined") module.exports = { SITE };
