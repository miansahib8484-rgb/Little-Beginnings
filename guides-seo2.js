// v38: keyword-gap pages (from the owner's keyword research), mapped to the site pillars.
// Rules: no medical claims, no invented experience, no product specs we do not know, no competitor brand names.
const P = (t) => ["p", t], H = (t) => ["h", t], UL = (a) => ["ul", a];
const HC = ["HealthyChildren.org, from the American Academy of Pediatrics", "https://www.healthychildren.org/"];
const D = require("./assets/js/data.js");
const money = (n) => "Rs. " + String(n).replace(/\B(?=(\d{3})+(?!\d))/g, ",");
const pr = (slug) => { const p = D.PRODUCTS.find((x) => x.slug === slug); return p.sale || p.price; };
const PAY = "Payment is made in advance on WhatsApp. Lahore orders that are paid and confirmed are delivered the same day, and other cities take 2 to 5 working days.";

module.exports = [
{
  slug: "newborn-baby-gift-set-pakistan", path: "/gifts/newborn-baby-gift-set-pakistan/", icon: "bi-gift", cat: "Gift ideas",
  title: "Newborn Baby Gift Set Pakistan", h1: "Newborn Baby Gift Set in Pakistan: What to Choose",
  desc: "How to choose a newborn baby gift set in Pakistan: 5 pcs gift pack, jhabla set, shawl and towel options with real prices and Lahore same-day delivery.",
  ur: "Newborn gift set mein wo cheez lein jo roz kaam aaye. 5 Pcs Gift Pack, 3 Pcs Jhabla aur naram shawl mein size ka masla kam hota hai. Lahore mein paid order usi din deliver hota hai.",
  products: ["gift-pack-5pc-mbg", "jhabla-3pcs-plain-karhai", "super-soft-shawl-karhai-pink-bear", "baby-towel-embroidery"],
  kws: ["newborn gift set", "baby gift set Pakistan", "gift set for new born", "newborn gift set pakistan", "infant gift sets", "baby gift box Lahore"],
  takeaways: ["A newborn gift set works best when it holds items used every day.", "One-size items such as shawls and towels avoid sizing mistakes.", `Our 5 Pcs Gift Pack is ${money(pr("gift-pack-5pc-mbg"))} and the 3 Pcs Jhabla set is ${money(pr("jhabla-3pcs-plain-karhai"))}.`, "Lahore orders are delivered the same day after payment is confirmed."],
  body: [
    P("A newborn baby gift set is a ready-made group of baby clothes or essentials, usually packed together so the giver does not have to match items one by one. In Pakistan, the most useful sets are the ones the family will actually wear and use in the first weeks: a suit or jhabla set, a soft shawl, and a towel."),
    H("Ready-made gift sets we sell"),
    UL([`5 Pcs Gift Pack (MBG), ${money(pr("gift-pack-5pc-mbg"))}: jacket, hat, bib, pants and blanket in one pack, easy to give as it is.`, `3 Pcs Plain Karhai Jhabla in cream, mint or pink, ${money(pr("jhabla-3pcs-plain-karhai"))}: cap, jhabla and pants with a small embroidered bear, a soft first outfit.`, `Baby Suit 5 Pcs (MBG) in yellow, blue, mint or beige, ${money(pr("baby-suit-yellow-striped"))}: arrives on a hanger card, ready to gift.`]),
    H("Build your own set"),
    P(`If you prefer to choose each piece, a hooded embroidered towel (${money(pr("baby-towel-embroidery"))}) with a super soft shawl is a simple pair. Towels and shawls are one size, so you never have to guess the baby's size.`),
    H("How to pick the right set"),
    UL(["Ask whether the family already has the basics. If not, pick vests, a suit and a towel.", "Choose the larger size when you are unsure, because newborns grow quickly.", "Prefer soft, plain colours if you do not know whether it is a boy or a girl.", "Tell us on WhatsApp if you want it packed as a gift."]),
    H("Ordering and delivery"),
    P(`${PAY} Delivery is Rs. 200 on orders under Rs. 5,000 and free above that. You can send the gift directly to the receiver's address; share the name, phone number and address and we confirm with you before you pay.`)
  ],
  faq: [["What is in a newborn gift set?", "Usually a few clothing pieces such as a suit or jhabla set, and often a towel or shawl. Our 5 Pcs Gift Pack and 3 Pcs Jhabla set are both ready to give."], ["How much is a newborn gift set in Pakistan?", `Our ready-made sets start at ${money(pr("jhabla-3pcs-plain-karhai"))}. The 5 Pcs Gift Pack is ${money(pr("gift-pack-5pc-mbg"))} and the 5 Pcs Baby Suit is ${money(pr("baby-suit-yellow-striped"))}.`], ["Can you deliver the gift to someone else?", "Yes. Send the receiver's name, phone number and address on WhatsApp and we confirm with you first."], ["Is there Cash on Delivery?", "No. Payment is made in advance, and we dispatch once it is received."]]
},
{
  slug: "newborn-essentials-list-pakistan", path: "/guides/newborn-essentials-list-pakistan/", icon: "bi-card-checklist", cat: "Newborn guide",
  title: "Newborn Essentials List Pakistan", h1: "Newborn Baby Essentials List for Pakistan",
  desc: "A simple newborn essentials list for Pakistan: vests, rompers, towels, shawl and a going-home outfit, with how many of each to buy before the due date.",
  ur: "Newborn ki shuruati list mein vests, rompers, towels, ek shawl aur ghar wapsi ka outfit kafi hain. Bohat zyada chhote size na lein, aur sab kuch pehle dho kar rakh lein.",
  products: ["baby-vest-colour-xl-xxl", "bodysuit-rose-white", "baby-towel-embroidery-green", "super-soft-shawl-karhai-beige-bear"],
  kws: ["newborn essentials list", "newborn clothing essentials", "new born stuff", "newborn products", "newborn shopping", "newborn ke liye shopping list"],
  takeaways: ["Start small: a few of each clothing item and two towels.", "Wash everything once before the baby arrives.", "Skip stocking up on the smallest size; babies grow fast.", "Order a few weeks before the due date and keep one gap-filler order in mind."],
  body: [
    P("A newborn essentials list is the short set of clothes and bath items a family needs ready for the first weeks at home. For most families in Pakistan it covers four groups: inner layers, outer layers, bath items and a few wraps."),
    H("Clothes"),
    UL(["4 to 6 cotton vests as the layer next to the skin.", "3 to 4 snap rompers for everyday wear and night changes.", "1 or 2 suits or jhabla sets for visitors and the first outing.", "1 going-home outfit in a size you are sure about."]),
    H("Bath items"),
    UL(["2 soft hooded or bath towels, one in use and one spare.", "A few roll towels or romals for the face, hands and neck folds."]),
    H("Wraps"),
    P("A soft shawl is useful at home, in the car and at the doctor's. It is one size, which makes it a safe buy before you know the baby's exact size."),
    H("What to wait on"),
    P("Buy fewer items in the smallest size and add the next size after the first two weeks. Check your hospital's list first, because some provide a few basic items."),
    H("How to buy from us"),
    P(`Send your list on WhatsApp and we confirm the items with you. ${PAY}`)
  ],
  faq: [["What do I need for a newborn baby at home?", "A few cotton vests, snap rompers, a suit, two towels, a shawl and a going-home outfit cover the basics."], ["How many clothes should I buy before the baby arrives?", "Four to six vests and three to four rompers is a common starting point. Add more after the first two weeks."], ["Should I wash baby clothes before use?", "Yes. Wash new clothes and towels once with a gentle detergent and no bleach, then dry them fully."], ["Can I order after the baby is born?", "Yes. Lahore orders are delivered the same day after payment, and other cities take 2 to 5 working days."]]
},
{
  slug: "baby-boy-gift-ideas", path: "/gifts/baby-boy-gift-ideas/", icon: "bi-balloon", cat: "Gift ideas",
  title: "Baby Boy Gift Ideas Pakistan", h1: "Baby Boy Gift Ideas in Pakistan",
  desc: "Baby boy gift ideas in Pakistan: blue striped suits, car-print shawl, towels and vests with real prices, and same-day delivery in Lahore.",
  ur: "Baby boy gift ke liye blue ya beige suit, cars wala shawl aur ek hooded towel acha combination hai. Size nahi pata to shawl ya towel lein, kyun ke un mein size ka masla nahi.",
  products: ["baby-suit-blue-striped", "super-soft-shawl-karhai-cars", "baby-towel-karhai", "baby-suit-mint-prince"],
  kws: ["baby boy outfits", "baby boys clothes", "baby boy clothes Pakistan", "baby boy gift", "newborn boy gift Lahore"],
  takeaways: ["Blue, mint and beige suits suit most baby boy gifts.", "A shawl or towel avoids size problems.", `Gift ideas start at ${money(pr("baby-towel-karhai"))} and stay easy to combine.`, "Add a note on WhatsApp and we pack it as a gift."],
  body: [
    P("Baby boy gift ideas in Pakistan usually start with a soft suit or a practical bath item. Here are the options we sell, with current prices."),
    H("Suits"),
    P(`Baby Suit Blue Striped 5 Pcs and Baby Suit Mint Prince 5 Pcs are each ${money(pr("baby-suit-blue-striped"))}. Both come on a hanger card, so they look ready to give. Beige Prince is a calm choice if you prefer a neutral tone. Suit sizes are given on request, so message us on WhatsApp with the baby's age.`),
    H("Shawl and towel"),
    P(`The Super Soft Shawl Karhai with cars is ${money(pr("super-soft-shawl-karhai-cars"))}, and the Baby Towel Karhai in blue is ${money(pr("baby-towel-karhai"))}. Both are one size.`),
    H("Gift combinations"),
    UL([`Blue striped suit + blue karhai towel: ${money(pr("baby-suit-blue-striped") + pr("baby-towel-karhai"))}.`, `Cars shawl + embroidered towel: ${money(pr("super-soft-shawl-karhai-cars") + pr("baby-towel-embroidery"))}.`]),
    H("Ordering"),
    P(PAY)
  ],
  faq: [["What is a good gift for a newborn baby boy?", "A soft suit with a towel or shawl is a simple choice. Towels and shawls do not depend on size."], ["Do you have blue baby suits?", "Yes. The Baby Suit Blue Striped 5 Pcs is available, along with mint, yellow and beige."], ["How do I know the suit size?", "Suit sizes are given on request. Send the baby's age on WhatsApp and we confirm."], ["Can you deliver to the hospital?", "Send the hospital details on WhatsApp and check the hospital's own visiting and delivery rules."]]
},
{
  slug: "baby-girl-gift-ideas", path: "/gifts/baby-girl-gift-ideas/", icon: "bi-heart", cat: "Gift ideas",
  title: "Baby Girl Gift Ideas Pakistan", h1: "Baby Girl Gift Ideas in Pakistan",
  desc: "Baby girl gift ideas in Pakistan: pink bear shawl, pink jhabla set, rose karhai towel and more, with real prices and same-day delivery in Lahore.",
  ur: "Baby girl gift ke liye pink bear shawl, pink jhabla set ya rose karhai towel acha intikhab hai. Shawl aur towel one size hain, is liye size ka masla nahi hota.",
  products: ["super-soft-shawl-karhai-pink-bear", "jhabla-3pcs-plain-karhai-pink", "baby-towel-karhai-rose", "super-soft-chic-peach"],
  kws: ["baby girl outfits", "baby girl clothes", "newborn baby girl clothes", "baby girl gift Pakistan", "newborn girl gift Lahore"],
  takeaways: ["Pink and peach items give a soft, gift-ready look.", "Shawls and towels are one size.", `A pink jhabla set is ${money(pr("jhabla-3pcs-plain-karhai-pink"))}.`, "We pack gifts on request."],
  body: [
    P("Baby girl gift ideas in Pakistan work best when the gift is soft, useful and easy to size. These are the items in pink, rose and peach that we sell."),
    H("Shawl"),
    P(`Super Soft Shawl Karhai Pink Bear is ${money(pr("super-soft-shawl-karhai-pink-bear"))}. It is one size and suits home, car and doctor visits.`),
    H("Jhabla set"),
    P(`3 Pcs Plain Karhai Jhabla in pink is ${money(pr("jhabla-3pcs-plain-karhai-pink"))}, a soft first outfit that also works as a gift.`),
    H("Towel and hooded wrap"),
    P(`Baby Towel Karhai Rose is ${money(pr("baby-towel-karhai-rose"))}. The Super Soft Chic in peach is ${money(pr("super-soft-chic-peach"))}.`),
    H("Gift combinations"),
    UL([`Pink bear shawl + rose karhai towel: ${money(pr("super-soft-shawl-karhai-pink-bear") + pr("baby-towel-karhai-rose"))}.`, `Pink jhabla set + rose karhai towel: ${money(pr("jhabla-3pcs-plain-karhai-pink") + pr("baby-towel-karhai-rose"))}.`]),
    H("Ordering"),
    P(PAY)
  ],
  faq: [["What is a good gift for a newborn baby girl?", "A pink shawl, a jhabla set or a rose towel are soft, useful gifts that do not depend on exact size."], ["Do you have pink baby clothes?", "Yes. We have a pink jhabla set, pink bear shawl and rose karhai towel."], ["Can you pack it as a gift?", "Yes. Tell us on WhatsApp and we pack it as a gift."], ["How fast is delivery in Lahore?", "Paid and confirmed Lahore orders are delivered the same day."]]
},
{
  slug: "online-baby-shopping-tips-pakistan", path: "/guides/online-baby-shopping-tips-pakistan/", icon: "bi-bag-check", cat: "Buying guide",
  title: "Online Baby Clothes Shopping Pakistan", h1: "Online Baby Clothes Shopping in Pakistan: A Checklist",
  desc: "A checklist for buying baby clothes online in Pakistan: fabric, size, return rules, payment and delivery, so you choose a baby store with confidence.",
  ur: "Online baby kapre lene se pehle fabric, size, return policy, payment ka tareeqa aur delivery ka waqt check karein. Wo store chunein jo sab kuch saaf likhta ho.",
  products: ["pack-body-vest-rose-xl-green", "baby-vest-colour-xl-xxl", "baby-towel-embroidery-orange"],
  kws: ["online shopping for kidswear in pakistan", "baby clothes online", "newborn clothes online", "infant clothes online", "newborn clothes pakistan"],
  takeaways: ["Check the fabric, size range and return rules before you pay.", "Clear photos and exact prices are a good sign.", "Ask how payment and delivery work in writing.", "Wash new baby clothes once before use."],
  body: [
    P("To buy baby clothes online in Pakistan with confidence, check five things before you pay: the fabric, the size information, the return policy, how payment works and how long delivery takes. A good baby store states all five clearly on its pages."),
    H("1. Fabric and care"),
    P("Look for plain fabric names such as cotton, combed cotton or interlock cotton, and for care instructions. If a page only says soft, ask which fabric it is."),
    H("2. Size information"),
    P("Sizes differ between brands, so look for a size guide and ask if you are between sizes. For newborns, the larger size is usually the safer choice."),
    H("3. Return and exchange rules"),
    P("Read the return policy first. Ours allows returns or exchanges within 7 days of delivery for unused, unwashed items with tags."),
    H("4. Payment"),
    P("Know whether the store takes payment in advance or on delivery before you order. We take payment in advance and do not offer Cash on Delivery; we share the account details on WhatsApp after you send your order."),
    H("5. Delivery time"),
    P("Ask for a delivery window. Ours is the same day in Lahore for paid and confirmed orders and 2 to 5 working days in other cities."),
    H("After it arrives"),
    P("Check the item against the photo, wash it once with a gentle detergent without bleach, and keep the tags until you are sure about the fit.")
  ],
  faq: [["Is it safe to buy baby clothes online in Pakistan?", "It can be, if the store shows clear prices, photos, fabric details, a return policy and a contact number you can reach."], ["How do I choose a baby clothes brand?", "Compare fabric, size information, return rules and reviews from real customers rather than choosing by name alone."], ["Should I wash baby clothes before use?", "Yes. Wash them once with a gentle detergent and no bleach."], ["Do you sell on WhatsApp?", "Yes. Orders are placed on WhatsApp, and we confirm the details with you before payment."]]
},
{
  slug: "cotton-baby-vest-guide", path: "/guides/cotton-baby-vest-guide/", icon: "bi-brightness-high", cat: "Vests",
  title: "Cotton Baby Vest Guide", h1: "Cotton Baby Vest Guide: What to Look For",
  desc: "Cotton baby vest guide for Pakistan: combed cotton vs plain cotton, fit, neckline, sizes S to XXL and prices, so you pick the right vest for a newborn.",
  ur: "Cotton baby vest mein naram combed cotton, halka neckline aur sahi size dekhein. Agar bacha do sizes ke darmiyan ho to bara size lein.",
  products: ["baby-vest-colour-xl-xxl", "pack-body-vest-rose-orange", "bodysuit-rose-white", "baby-vest-colour-mint"],
  kws: ["cotton baby vest", "cotton infant clothes", "newborn cotton clothes", "baby vest online Pakistan", "infant t shirts", "shirts for infants"],
  takeaways: ["Combed cotton is smooth and comfortable next to the skin.", "Check the neckline, armholes and seams before the first wear.", "Take the larger size if the baby is between sizes.", `Our vest packs start at ${money(pr("pack-body-vest-rose-orange"))}.`],
  body: [
    P("A cotton baby vest is a thin inner layer worn directly on a baby's skin. For a newborn, the best cotton vest is soft, breathable and easy to put on, with a gentle neckline and flat seams."),
    H("Why cotton"),
    P("Cotton is breathable and washes easily, which matters because babies need frequent changes. Combed cotton is a smoother grade of cotton that feels soft against the skin."),
    H("What to check"),
    UL(["A stretchy neckline that goes over the head easily.", "Soft armholes without tight elastic.", "Seams that do not rub on the skin.", "A size that leaves room to grow."]),
    H("Our vests and sizes"),
    P(`The Body Vest Pack Rose is ${money(pr("pack-body-vest-rose-orange"))} in S, M and L. The Baby Vest Colour XL + XXL pack is ${money(pr("baby-vest-colour-xl-xxl"))} in sizes S to XXL. The Bodysuit Rose White is ${money(pr("bodysuit-rose-white"))} and is made of interlock cotton.`),
    H("Care"),
    P("Wash new vests once before use with a gentle detergent. Avoid bleach, and wash dark colours separately in the first washes.")
  ],
  faq: [["Which cotton is best for a newborn vest?", "Soft combed cotton is a good choice because it feels smooth and is easy to wash."], ["What size baby vest should I buy?", "Choose the larger size if the baby is between sizes. Check our size guide or ask on WhatsApp."], ["How many vests does a newborn need?", "Four to six is a common starting point."], ["Can I wash vests with bleach?", "No. Use a gentle detergent and avoid bleach."]]
},
{
  slug: "baby-vest-garmi-sardi", path: "/guides/baby-vest-garmi-sardi/", icon: "bi-thermometer-half", cat: "Seasons",
  title: "Baby Vest in Summer and Winter", h1: "Baby Vest in Garmi aur Sardi: How to Layer",
  desc: "How to use a baby vest in summer and winter in Pakistan: thin cotton layers for heat, vest plus suit or shawl for cold, and how to check the baby is comfortable.",
  ur: "Garmi mein sirf patla cotton vest kaafi hota hai. Sardi mein vest ko inner layer banayen aur upar suit ya shawl dein. Bache ka pet (tummy) chhoo kar dekhein ke bahut garam to nahi; haath pair thande hon to ye normal hai.",
  products: ["baby-vest-colour-xl-xxl", "baby-vest-colour-1", "super-soft-chic", "super-soft-shawl-karhai"],
  kws: ["infant winter wear", "baby winter clothes", "infant warm clothes", "newborn winter clothes pakistan", "newborn summer clothes", "winter clothes for infants"],
  takeaways: ["In summer, a thin cotton vest with one light layer is usually enough.", "In winter, use the vest as the first layer under a suit or shawl.", "Feel the baby's tummy, not the hands, to judge warmth.", "Always follow your doctor's advice on dressing your baby."],
  body: [
    P("A baby vest works in both seasons because it is a base layer. In summer you wear it alone or under one light layer; in winter you add a suit, jhabla set or shawl over it."),
    H("Summer (garmi)"),
    UL(["Choose thin, breathable cotton.", "Keep layers light and change clothes often if the baby sweats.", "Avoid heavy fabrics indoors."]),
    H("Winter (sardi)"),
    UL(["Start with a cotton vest next to the skin.", "Add a suit or jhabla set, and a shawl when you go out.", "Remove a layer if the baby's tummy feels hot or the baby is sweating."]),
    H("Items that go with a vest"),
    P(`A Super Soft Chic hooded wrap is ${money(pr("super-soft-chic"))}, and a Super Soft Shawl Karhai is ${money(pr("super-soft-shawl-karhai"))}. Our Baby Suit 3 Pcs Colour sets in mint, peach and grey are ${money(pr("baby-vest-colour-mint"))} each. See our winter collection for more.`),
    H("Check comfort")
    , P("Feel the baby's tummy. Cool hands and feet are normal and do not mean the baby is cold.")
  ],
  ref: ["NHS: how to dress a newborn baby", "https://www.nhs.uk/best-start-in-life/baby/baby-basics/caring-for-your-baby/how-to-dress-a-newborn/"],
  faq: [["Does a newborn need a vest in winter?", "A vest is a useful base layer in winter. Add a suit or shawl over it."], ["Can a baby wear only a vest in summer?", "In warm weather a thin cotton vest alone is common, but check comfort and follow your doctor's advice."], ["How do I know if my baby is too hot?", "Feel the tummy. If it feels hot or the baby is sweating, remove a layer."], ["Which vest sizes do you have?", "S, M and L, and an XL + XXL pack. See the size guide."]]
},
{
  slug: "newborn-baby-size-chart-pakistan", path: "/guides/newborn-baby-size-chart-pakistan/", icon: "bi-rulers", cat: "Sizing",
  title: "Newborn Baby Size Guide Pakistan", h1: "Newborn Baby Clothes Size Guide for Pakistan",
  desc: "Newborn baby clothes size guide for Pakistan: how sizes work, why brands differ, how to pick between sizes and which sizes our vests and rompers come in.",
  ur: "Alag brands ke size alag hote hain, is liye label par diya hua size aur wazan ya lambai dekhein. Agar bacha do sizes ke darmiyan ho to bara size lein.",
  products: ["pack-body-vest-rose-xl-green", "bodysuit-rose-white", "baby-vest-colour-grey", "pack-body-vest-rose-orange"],
  kws: ["newborn size clothes", "newborn baby size chart", "6 month old clothes", "9 month clothes", "12 month clothes", "baby clothes size guide Pakistan"],
  takeaways: ["Sizes differ between brands, so read the label on each item.", "Take the larger size if you are unsure.", "Our vests and rompers are in S, M, L and larger packs.", "Suit sizes are given on request; ask on WhatsApp."],
  body: [
    P("Newborn baby clothes sizes are usually written by age range (for example newborn, 0 to 3 months, 3 to 6 months) or by S, M and L. Because brands cut garments differently, the label is a guide and not a promise."),
    H("How to choose"),
    UL(["Look at the size on the label and any age or weight range given.", "Choose the larger size if your baby is between sizes.", "Do not stock up on the smallest size; babies grow quickly.", "Keep the tags until you know the item fits."]),
    H("Sizes at Little Beginnings"),
    UL(["Body Vest & Romper Pack Rose XL: S, M, L, XL, XXL.", "Baby Vest Colour XL + XXL: S, M, L, XL, XXL.", "Bodysuit Rose White and Baby Suit 3 Pcs Colour: S, M, L.", "Towels, shawls and gift packs: one size.", "Baby Suit 5 Pcs (MBG): size on request."]),
    H("Need help?"),
    P("Message us the baby's age and weight on WhatsApp and we suggest a size. You can exchange within 7 days of delivery for unused, unwashed items with tags.")
  ],
  faq: [["What size clothes does a newborn wear?", "It depends on the brand and the baby. Check the label's age or weight range and take the larger size if in doubt."], ["Can I exchange a size?", "Yes, within 7 days of delivery for unused, unwashed items with tags."], ["Do you have sizes for a 6 month old?", "Our vests and rompers come in S to XXL. Ask us on WhatsApp for the best size for your baby."], ["Are towels one size?", "Yes. Towels, shawls and gift packs are one size."]]
},
{
  slug: "aqiqah-gift-ideas", path: "/gifts/aqiqah-gift-ideas/", icon: "bi-stars", cat: "Gift ideas",
  title: "Aqiqah Gift Ideas for Baby", h1: "Aqiqah Gift Ideas for a Newborn in Pakistan",
  desc: "Aqiqah gift ideas for a newborn in Pakistan: soft shawl, hooded towel, jhabla set and gift pack with real prices, and same-day delivery in Lahore.",
  ur: "Aqiqah par gift mein naram shawl, hooded towel ya jhabla set dena acha rehta hai. Ye cheezein roz kaam aati hain aur size ka masla bhi nahi hota.",
  products: ["super-soft-shawl-karhai-beige-bear", "gift-pack-5pc-mbg", "baby-towel-embroidery-brown", "jhabla-3pcs-plain-karhai"],
  kws: ["aqiqah gift ideas baby", "aqiqah gift Pakistan", "newborn gift Lahore", "baby gift for sister", "baby shower gift Pakistan"],
  takeaways: ["Choose practical gifts: a shawl, towel or jhabla set.", "Neutral colours such as cream and beige suit every baby.", `Gift ideas start at ${money(pr("baby-towel-embroidery"))}.`, "We can deliver to the family's address on request."],
  body: [
    P("An aqiqah gift for a newborn is best when it is soft, useful and easy to give. Many families receive several clothing items, so a shawl or towel is often the most welcome."),
    H("Ideas"),
    UL([`Super Soft Shawl Karhai Beige Bear: ${money(pr("super-soft-shawl-karhai-beige-bear"))}.`, `5 Pcs Gift Pack (MBG): ${money(pr("gift-pack-5pc-mbg"))}.`, `Hooded Baby Towel Embroidery Brown: ${money(pr("baby-towel-embroidery-brown"))}.`, `3 Pcs Plain Karhai Jhabla Cream: ${money(pr("jhabla-3pcs-plain-karhai"))}.`]),
    H("Tips"),
    UL(["Pick one-size items if you do not know what the family already has.", "Add a short note and we pack it as a gift on request.", "Order a day early when you can."]),
    H("Delivery"),
    P(PAY)
  ],
  faq: [["What gift is suitable for an aqiqah?", "A soft shawl, a hooded towel or a jhabla set are practical and easy to give."], ["Can you send the gift to the family?", "Yes. Send the receiver's name, phone number and address on WhatsApp."], ["Do you gift-wrap?", "Tell us on WhatsApp and we pack the order as a gift."], ["Is there Cash on Delivery?", "No. Payment is in advance."]]
},
{
  slug: "baby-clothes-delivery-lahore", path: "/guides/baby-clothes-delivery-lahore/", icon: "bi-truck", cat: "Lahore",
  title: "Baby Clothes Delivery in Lahore", h1: "Baby Clothes Delivery in Lahore: DHA, Gulberg, Model Town and More",
  desc: "Baby clothes delivery in Lahore: same-day for paid orders in DHA, Gulberg, Model Town, Bahria Town and Cantt. Rates, payment, exchange and what to order first.",
  ur: "Lahore mein baby kapre ki delivery: paid aur confirm order usi din deliver hota hai. DHA, Gulberg, Model Town, Bahria Town aur Cantt sab cover hain. Payment advance hai, delivery Rs. 200 (Rs. 5,000 se upar free).",
  products: ["gift-pack-5pc-mbg", "baby-vest-colour-xl-xxl", "baby-towel-embroidery", "super-soft-shawl-karhai"],
  kws: ["baby clothes delivery Lahore", "baby clothes in lahore", "newborn baby clothes lahore", "baby shop in lahore online", "same day baby clothes delivery lahore", "baby clothes dha lahore", "baby clothes gulberg lahore"],
  takeaways: ["Paid and confirmed orders in Lahore are delivered the same day.", "Delivery is Rs. 200 under Rs. 5,000 and free above that.", "Payment is in advance; there is no Cash on Delivery.", "Exchange within 7 days for unused, unwashed items with tags."],
  body: require("./local-lahore-body.json"),
  ref: ["NHS: how to dress a newborn baby", "https://www.nhs.uk/best-start-in-life/baby/baby-basics/caring-for-your-baby/how-to-dress-a-newborn/"],
  faq: require("./local-lahore-faq.json")
},
{
  slug: "newborn-starter-set-pakistan", path: "/gifts/newborn-starter-set-pakistan/", icon: "bi-box2-heart", cat: "Gift ideas",
  title: "Newborn Starter Set Pakistan", h1: "Newborn Starter Set in Pakistan: Four Ready Combinations",
  desc: "Newborn starter set in Pakistan, built from real items: suit, vests, hooded towel and shawl with exact prices for each combination. Same-day delivery in Lahore.",
  ur: "Starter set ka matlab hai pehle hafton ke liye zaroori kapre aur towel ek saath. Hum bare dabbe ke bajaye alag alag items se set banate hain, aur har combination ki asli price neeche likhi hai.",
  products: ["gift-pack-5pc-mbg", "baby-suit-mint-prince", "pack-body-vest-rose-orange", "baby-towel-embroidery-green"],
  kws: ["newborn starter set", "baby starter set pakistan", "newborn starter set price in pakistan", "newborn gift set", "starter set for newborn baby"],
  takeaways: ["A starter set is the clothes and bath items a baby needs in the first weeks.", "We build sets from separate items, not one big box, so you pick colours and sizes.", `The four combinations below cost ${money(pr("baby-vest-colour-mint") + pr("pack-body-vest-rose-orange") + pr("baby-towel-embroidery"))} to ${money(pr("baby-suit-yellow-striped") + pr("pack-body-vest-rose-xl-green") + pr("baby-towel-karhai"))}.`, "Lahore orders that are paid and confirmed are delivered the same day."],
  body: [
    P("A newborn starter set is a group of the first clothes and bath items a baby needs at home: something to wear, something to layer under it, and something to dry and wrap the baby in. Some shops sell one large box with 7 to 12 pieces. We do it differently, with separate items you choose, so the colours and sizes are yours."),
    H("Combination 1: the everyday basics"),
    P(`Baby Suit 3 Pcs in mint (${money(pr("baby-vest-colour-mint"))}) + Body Vest Pack Rose (${money(pr("pack-body-vest-rose-orange"))}, three vests) + Hooded Baby Towel Embroidery (${money(pr("baby-towel-embroidery"))}). Total ${money(pr("baby-vest-colour-mint") + pr("pack-body-vest-rose-orange") + pr("baby-towel-embroidery"))}. Cap, shirt and trouser, three vests and a towel.`),
    H("Combination 2: gift-ready"),
    P(`5 Pcs Gift Pack (${money(pr("gift-pack-5pc-mbg"))}: jacket, hat, bib, pants and blanket) + Super Soft Shawl Karhai (${money(pr("super-soft-shawl-karhai"))}) + Hooded Baby Towel Embroidery (${money(pr("baby-towel-embroidery"))}). Total ${money(pr("gift-pack-5pc-mbg") + pr("super-soft-shawl-karhai") + pr("baby-towel-embroidery"))}.`),
    H("Combination 3: winter"),
    P(`3 Pcs Plain Karhai Jhabla (${money(pr("jhabla-3pcs-plain-karhai"))}) + Super Soft Hooded Wrap (${money(pr("super-soft-chic"))}) + Body Vest Pack Rose (${money(pr("pack-body-vest-rose-orange"))}). Total ${money(pr("jhabla-3pcs-plain-karhai") + pr("super-soft-chic") + pr("pack-body-vest-rose-orange"))}. The vest is the base layer; the jhabla set and hooded wrap go over it.`),
    H("Combination 4: the full outfit"),
    P(`Baby Suit 5 Pcs MBG (${money(pr("baby-suit-yellow-striped"))}) + Body Vest & Romper Pack Rose XL (${money(pr("pack-body-vest-rose-xl-green"))}, three rompers) + Baby Towel Karhai (${money(pr("baby-towel-karhai"))}). Total ${money(pr("baby-suit-yellow-striped") + pr("pack-body-vest-rose-xl-green") + pr("baby-towel-karhai"))}.`),
    H("How to choose"),
    UL(["Pick the larger size when the baby is between sizes, and keep the tags until the fit is certain.", "Towels, shawls and gift packs are one size.", "Tell us your list on WhatsApp and we confirm sizes and colours before you pay.", "Prices are the current listed prices and can change; we confirm on WhatsApp."]),
    H("Order and delivery"),
    P(`${PAY} Delivery is Rs. 200 under Rs. 5,000. For a gift, send the receiver's name, phone number and address and we confirm with you first.`)
  ],
  faq: [["What is a newborn starter set?", "A group of the first clothes and bath items a newborn needs: a suit or romper, vests, a towel and often a shawl."], ["What is in your starter sets?", "We build them from separate items. The four combinations on this page use a suit or jhabla set, vests or rompers, a hooded towel and a shawl or wrap."], ["How much does a newborn starter set cost?", `The combinations above start at ${money(pr("baby-vest-colour-mint") + pr("pack-body-vest-rose-orange") + pr("baby-towel-embroidery"))}.`], ["Can I change the items?", "Yes. Send us your list on WhatsApp and we put the set together with you."], ["Is there Cash on Delivery?", "No. Payment is made in advance."]]
},
];
