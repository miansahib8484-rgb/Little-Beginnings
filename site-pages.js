// Content for landing pages and category copy (used by build.js only). Edit here, then run: node build.js
// Rules followed: no invented delivery times per area, no invented hospital names, no fake stats or reviews.

const AREAS = {
  "dha-lahore": {
    name: "DHA Lahore", kw: "baby clothes DHA Lahore",
    title: "Baby Clothes DHA Lahore | Same-Day Delivery",
    desc: "Soft cotton baby vests, rompers and towels delivered in DHA Lahore. Order on WhatsApp, pay in advance and get same-day delivery after confirmation.",
    h1: "Baby clothes and towels in DHA Lahore",
    sub: "Soft cotton essentials, delivered the same day to your DHA address.",
    intro: [
      "If you live in DHA Lahore, you do not need to travel to a market to get ready for your baby. Little Beginnings delivers baby vests, rompers and towels to DHA homes, and paid, confirmed orders reach you the same day. Whether you live in an older phase, a newer one, or around Defence Raya, send us your address on WhatsApp and we will confirm that we can reach it.",
      "Many families in DHA are preparing for a hospital delivery and want everything washed, folded and packed well before the due date. That is exactly where same-day delivery helps: if you realise you are one vest short a few days before the birth, you can still fix it in a day."
    ],
    h2a: "A starter set for a DHA hospital bag",
    setIntro: "If you are packing for the hospital, this is a sensible place to begin. Start with the vests and the romper, add a baby towel for the first bath at home, and choose the larger size if you are between two sizes.",
    set: ["baby-vest-colour-mint", "baby-vest-colour", "bodysuit-rose-white", "baby-towel-embroidery"],
    h2b: "How to order in DHA",
    steps: ["Choose your items and sizes on the shop pages.", "Send the order on WhatsApp with your DHA address, including phase or block.", "Pay in advance using the details we share with you.", "We deliver the same day once your payment is confirmed."],
    outro: "Delivery in DHA follows the same rules as the rest of Lahore: a flat charge on small orders and free delivery above the free-delivery amount. Read the full details on our same-day delivery page, or see the other Lahore areas we serve.",
    faq: [["Do you deliver to every phase of DHA Lahore?", "We deliver across Lahore, including DHA. Send your phase, block and street on WhatsApp and we will confirm before you pay."], ["Can I get same-day delivery in DHA?", "Yes. Orders that are paid and confirmed before our daily cut-off time are delivered the same day."], ["Is Cash on Delivery available?", "No. Payment is made in advance, and we share the payment details on WhatsApp."]]
  },
  "gulberg-lahore": {
    name: "Gulberg Lahore", kw: "baby clothes Gulberg Lahore",
    title: "Baby Gifts & Clothes Gulberg Lahore | Same Day",
    desc: "Baby towels, vests and rompers delivered in Gulberg, Lahore. Gift-ready towels, WhatsApp ordering, advance payment and same-day delivery.",
    h1: "Baby gifts and clothes in Gulberg, Lahore",
    sub: "Gift-ready towels and soft cotton basics, delivered the same day in Gulberg.",
    intro: [
      "Gulberg is busy: offices, shops and family homes sit side by side, and a last-minute baby gift is a very common errand. If you are on your way to a baby shower or a hospital visit and have nothing to give, ordering on WhatsApp and receiving the gift the same day is far easier than finding parking near a market.",
      "Little Beginnings delivers to Gulberg and the roads around Main Boulevard. Our towels, with embroidered or woven jacquard designs, are the quiet favourites for gifting. They look special when unwrapped, and a new family will use them every single day."
    ],
    h2a: "Gift ideas for Gulberg parents and visitors",
    setIntro: "These items are the easiest to gift because they do not depend on exact sizes. For something more personal, add a white vest or a romper in the larger size and send the baby's age if you know it.",
    set: ["baby-towel-embroidery", "baby-towel-jacquard", "roll-towel", "baby-vest-colour"],
    h2b: "How to order a gift in Gulberg",
    steps: ["Pick one or two items, or a towel with a vest.", "Send the order on WhatsApp with the Gulberg address and the time you need it.", "Pay in advance with the details we share.", "We deliver the same day once payment is confirmed."],
    outro: "Sending a gift to someone else's address? Tell us on WhatsApp and we will confirm the details before you pay. See also our guides to baby shower gifts in Lahore and newborn gifts for a hospital visit.",
    faq: [["Can you deliver a gift to another person's address in Gulberg?", "Yes. Send the name, phone number and address of the person receiving it, and we will confirm with you on WhatsApp."], ["How fast is delivery in Gulberg?", "Paid and confirmed orders in Lahore are delivered the same day, ahead of our daily cut-off time."], ["What is a good gift under a small budget?", "A roll towel is our most affordable gift. An embroidered baby towel is a popular step up."]]
  },
  "model-town-lahore": {
    name: "Model Town Lahore", kw: "baby clothes Model Town Lahore",
    title: "Baby Clothes Model Town Lahore | Same Day",
    desc: "Everyday baby vests, rompers and bath towels delivered in Model Town, Lahore. Order on WhatsApp, pay in advance, same-day delivery after confirmation.",
    h1: "Baby vests, rompers and towels in Model Town, Lahore",
    sub: "Everyday cotton basics for Model Town families, delivered the same day.",
    intro: [
      "Model Town is a settled neighbourhood of family homes, and most parents here are building a practical everyday wardrobe for a baby who will spend most of the day at home with relatives close by. That means plenty of vests, a few comfortable rompers and towels that cope with daily baths and frequent washing.",
      "Little Beginnings delivers to Model Town, including its lettered blocks and Model Town Extension. Send your address on WhatsApp and we will confirm that we can reach you before you pay."
    ],
    h2a: "An everyday bath and dress set",
    setIntro: "This is the simple set we suggest for a home with a new baby: a few combed cotton vests, a romper for the day, and a bath towel plus a baby towel so one is always dry.",
    set: ["baby-vest-colour", "baby-vest-colour-mint", "bodysuit-rose-white", "bath-towel-pata", "baby-towel-jacquard"],
    h2b: "How to order in Model Town",
    steps: ["Choose the vests, rompers and towels you need.", "Send the order on WhatsApp with your block and street.", "Pay in advance with the details we share.", "We deliver the same day once your payment is confirmed."],
    outro: "Extended family often shops together for a new baby. If several relatives would like to add items to one order, send one combined message on WhatsApp and we will confirm everything in one go.",
    faq: [["Do you deliver to Model Town Extension?", "We deliver across Lahore. Send the full address on WhatsApp and we will confirm before you pay."], ["Can several people order together?", "Yes. Send one combined list on WhatsApp so we can confirm sizes and delivery in one message."], ["What if the size does not fit?", "Unused, unwashed items with tags can be exchanged within 7 days of delivery."]]
  }
};

const GIFTS = {
  "baby-shower-gifts-lahore": {
    title: "Baby Shower Gifts Lahore | Same-Day Delivery",
    desc: "Baby shower gift ideas in Lahore: embroidered baby towels, roll towels, vests and rompers. Order on WhatsApp, pay in advance, same-day delivery.",
    h1: "Baby shower gifts in Lahore",
    sub: "Practical, soft cotton gifts that new parents actually use.",
    intro: [
      "A good baby shower gift is useful, soft and easy to get right. Clothes in the wrong size sit in a drawer, but a towel is always welcome. That is why baby towels and a few simple basics make some of the most reliable gifts for a new family.",
      "If the shower is tomorrow, or even today, order on WhatsApp and pay in advance. Paid and confirmed orders in Lahore are delivered the same day, so you do not have to rush around the markets."
    ],
    set: ["baby-towel-embroidery", "baby-towel-jacquard", "roll-towel", "bodysuit-rose-white", "baby-vest-colour"],
    combos: [["Simple and useful", ["roll-towel"]], ["The classic gift", ["baby-towel-embroidery", "baby-vest-colour"]], ["A fuller gift", ["baby-towel-jacquard", "bodysuit-rose-white", "baby-vest-colour"]]],
    tips: ["Choose items that do not depend on exact sizes, such as towels, when you do not know the baby's age.", "If you add clothing, take the larger size so the gift can be used for longer.", "Tell us on WhatsApp if the gift is going to another address and when it needs to arrive.", "Ask for items to be sent together so the gift arrives in one delivery."],
    faq: [["Can I send the gift directly to the host?", "Yes. Send us the host's name, phone number and address on WhatsApp and we will confirm before you pay."], ["Do you offer same-day delivery for gifts in Lahore?", "Yes, for orders that are paid and confirmed before our daily cut-off time."], ["Which gift is safest if I do not know the baby's size?", "A baby towel or roll towel, since towels come in one size."]]
  },
  "newborn-gift-hospital-visit-lahore": {
    title: "Newborn Gift for Hospital Visit Lahore | Same Day",
    desc: "Newborn gift ideas for a hospital visit in Lahore: soft towels, vests and rompers. Order on WhatsApp, pay in advance and receive the gift the same day.",
    h1: "Newborn gift ideas for a hospital visit in Lahore",
    sub: "Small, soft and useful gifts for a mother and her new baby.",
    intro: [
      "Visiting a new mother in hospital is a happy occasion, and it helps to arrive with something small and useful. Hospital rooms are limited in space, so a neat gift works better than a large one: a soft towel, a vest or a romper.",
      "Order on WhatsApp, pay in advance and we deliver in Lahore the same day. You can send the gift to your own address first and carry it with you, or ask us to deliver to the address you specify. Check the hospital's visiting rules before you plan."
    ],
    set: ["roll-towel", "baby-towel-embroidery", "baby-vest-colour", "bodysuit-rose-white"],
    combos: [["Small and thoughtful", ["roll-towel"]], ["Towel and vest", ["baby-towel-embroidery", "baby-vest-colour"]], ["Towel and romper", ["baby-towel-jacquard", "bodysuit-rose-white"]]],
    tips: ["Keep the gift compact. Rolled towels and folded vests take almost no room in a hospital room.", "Choose the larger size for clothing, because newborns grow quickly.", "Plain white vests suit every baby and every outfit.", "Check the hospital's visiting hours and rules before arranging delivery."],
    faq: [["Can you deliver straight to a hospital?", "Send us the exact address and the name of the person receiving the gift. We will confirm on WhatsApp whether we can deliver there, and visiting or delivery rules differ between hospitals."], ["Is same-day delivery available?", "Yes, in Lahore, for orders paid and confirmed before our daily cut-off time."], ["What is a good gift for a mother as well?", "Our towels are practical for the whole family, and a roll towel is easy to carry."]]
  }
};

const ROMAN = {
  "bachon-ke-kapre-lahore": {
    title: "Bachon ke Kapre Lahore | Little Beginnings",
    desc: "Lahore mein bachon ke kapre: soft cotton vests, rompers aur towels. WhatsApp par order karein, advance payment ke baad same day delivery.",
    h1: "Bachon ke kapre Lahore mein: soft cotton vests, rompers aur towels",
    blocks: [
      ["p", "Naya mehmaan ghar aane wala ho ya aa chuka ho, sab se pehle fikr yahi hoti hai ke bache ki naazuk jild ke liye kaunsa kapra theek rahega. Little Beginnings mein aap ko soft cotton ke baby vests, rompers aur towels milte hain, aur Lahore mein order ussi din deliver hota hai."],
      ["h", "Kaun se kapre ghar mein hone chahiye?"],
      ["ul", ["Vests: combed cotton ke vests S, M aur L size mein, aur bade bachon ke liye XL aur XXL.", "Rompers: interlock cotton ke rompers, snap buttons ke saath, taake kapre badalna aasaan rahe.", "Towels: baby towels (embroidery ya jacquard design), roll towel aur bath towels."]],
      ["h", "Size kaise chunein?"],
      ["p", "Bache ki umar aur wazan WhatsApp par bhej dein, hum size batane mein madad kar denge. Agar bacha do sizes ke darmiyan ho to bara size le len, kyun ke bache jaldi barhte hain aur cotton dhone ke baad thoda sikar sakta hai."],
      ["h", "Order kaise karein?"],
      ["ul", ["Shop se vests, rompers ya towels chunein.", "WhatsApp par order bhej dein aur apna pura address likhein.", "Advance payment karein. Account ki tafseel hum WhatsApp par share karte hain. Cash on Delivery available nahi hai.", "Payment confirm hote hi Lahore mein same day delivery hoti hai."]],
      ["h", "Lahore ke kin ilaqon mein delivery hoti hai?"],
      ["p", "Hum Lahore bhar mein deliver karte hain, jaise DHA, Gulberg, Model Town, Cantt, Askari, Bahria Town, Park View, Valencia Town, Garden Town aur Defence Raya. Baaqi shehron mein delivery 2 se 5 working din mein hoti hai."],
      ["h", "Naye kapre pehli dafa kaise dhoyein?"],
      ["p", "Naye kapre aur towels pehli dafa alag se dho len. Halka detergent istemal karein, bleach na lagayein, aur achi tarah sukha kar rakhein."]
    ],
    faq: [["Kya Cash on Delivery hai?", "Nahi. Payment advance mein hoti hai. Order bhejne ke baad hum payment ki tafseel WhatsApp par bhej dete hain."], ["Lahore mein delivery kitni jaldi hoti hai?", "Jo orders payment ke baad confirm ho jayen aur hamare daily cut-off time se pehle hon, woh ussi din deliver hote hain."], ["Kya kapre exchange ho sakte hain?", "Ji haan. Unused aur unwashed kapre, tags ke saath, delivery ke 7 din ke andar exchange ho sakte hain."]],
    links: [["Baby vests", "category-baby-vests.html"], ["Baby rompers", "category-baby-rompers.html"], ["Baby towels", "category-baby-towels.html"], ["Same-day delivery (English)", "same-day-delivery.html"]]
  },
  "nawzaida-bache-ka-saman": {
    title: "Nawzaida Bache ka Saman | Little Beginnings",
    desc: "Nawzaida bache ka saman: hospital bag aur pehle mahine ki list. Soft cotton vests, rompers aur towels, Lahore mein same day delivery.",
    h1: "Nawzaida bache ka saman: hospital bag aur pehle mahine ki list",
    blocks: [
      ["p", "Bache ki paidaish se pehle hospital bag taiyar karna ek aham kaam hota hai. Is list mein sirf bache ke kapre aur towels shamil hain, taake aap ko pata ho ke kitna saman kafi rahega."],
      ["h", "Bache ke kapre"],
      ["ul", ["4 se 6 cotton vests. Safed vest har rompers ke neeche pehne ja sakte hain.", "3 se 4 rompers, snap buttons ke saath, taake raat ko kapre badalna aasaan ho.", "Ghar wapsi ke liye ek alag, aaramdeh romper.", "Kuch extra kapre, kyun ke nawzaida bache ko din mein kai dafa kapre badalne par sakte hain."]],
      ["h", "Towels"],
      ["p", "Bache ke liye 2 soft cotton towels rakhein, ek istemal ke liye aur ek spare. Baby towel nahi hai to roll towel bhi achi tarah kaam aata hai."],
      ["h", "Doosri cheezein"],
      ["p", "Halki topi aur moze mausam ke hisab se rakhein. Yeh cheezein hamare paas available nahi hain, isliye apni marzi se le len. Hospital ya doctor se pooch lein ke wahan se kya mil jata hai aur aap ko kya sath le jana hai."],
      ["h", "Pehle dho len"],
      ["p", "Bache ke tamam naye kapre aur towels paidaish se pehle alag dho kar, halke detergent ke saath, achi tarah sukha len. Bleach istemal na karein."],
      ["h", "Size ka khayal"],
      ["p", "Agar sirf sab se chota size le lein to bacha jaldi bahar ho sakta hai. Behtar hai ke kuch kapre bare size ke bhi rakhein. Size ka andaza na ho to WhatsApp par hum se poochh lein."],
      ["h", "Order aur delivery"],
      ["p", "WhatsApp par order bhejein aur advance payment karein. Lahore mein payment confirm hote hi same day delivery hoti hai, aur baaqi shehron mein 2 se 5 working din lagte hain. Cash on Delivery available nahi hai."]
    ],
    faq: [["Hospital bag mein kitne vests rakhne chahiye?", "Aam tor par 4 se 6 vests kafi hote hain. Apne doctor ya hospital se bhi mashwara kar lein."], ["Kya aap topi aur moze bhi bechte hain?", "Nahi. Hamare paas abhi vests, rompers aur towels hain."], ["Order kab karna chahiye?", "Paidaish se kuch hafte pehle. Lahore mein same day delivery hoti hai, is liye aakhri waqt ki kami bhi poori ho sakti hai."]],
    links: [["Hospital bag essentials", "category-hospital-bag.html"], ["Baby size guide", "size-guide.html"], ["Newborn hospital bag checklist (English)", "blog-newborn-hospital-bag-checklist-pakistan.html"], ["Bachon ke kapre Lahore", "bachon-ke-kapre-lahore.html"]]
  }
};

// 120-180 words of unique copy for category pages (added under the product grid)
const CATCOPY = {
  "bath-towels": ["Bath towels are the workhorses of the nursery bathroom. Ours are terry cotton, which means looped fabric that holds water and dries a baby gently without scratching. Three styles are available: Pata, with a contrast border at both ends, and Multi Light and Multi Dark, in assorted striped colours.", "Choose Pata for a classic look, Multi Light for a soft, pale nursery, and Multi Dark if you want everyday marks to be less visible. All three suit newborns and older children alike. Keep a spare, because a damp towel is no use at the next bath. Wash a new towel on its own once, and avoid bleach so the terry stays soft."],
  "roll-towels": ["A roll towel is a towel that arrives neatly rolled, which saves drawer space and looks tidy as a gift. Ours is soft cotton terry for everyday use. It is the most affordable towel in our range, so it is a handy extra for the changing area or the hospital bag.", "Parents also pick it as a simple gift for a baby shower or hospital visit, because towels do not depend on a baby's size. Pair it with a white vest and the gift is complete. Colours are assorted and sent as available, and a first wash on its own keeps everything fresh."],
  "baby-towels": ["Baby towels are made with delicate skin in mind: soft cotton terry that is gentle on a newborn and absorbent enough for a pat-dry after the bath. We have two designs. The Embroidery towel carries a stitched motif, while the Jacquard towel (often called jay card) has its pattern woven into the fabric.", "Both are popular as gifts because they look special as soon as they are unwrapped. For everyday use, wash on a gentle cycle without bleach, and dry fully before folding. Colours and designs are assorted and sent as available, and we confirm on WhatsApp before dispatch."],
  "baby-vests": ["A vest is the layer a baby wears most. Ours are made from breathable combed cotton with a soft neckline and armholes, so dressing is easier and the fabric feels pleasant against the skin. You can choose plain white or assorted colours, in S, M and L, and in XL and XXL for bigger babies.", "In the first weeks a baby may need more than one vest a day, so most parents buy several. If your baby is between two sizes, take the larger one. Our size guide helps you compare, and you are welcome to send your baby's age and weight on WhatsApp for a suggestion."],
  "baby-rompers": ["A romper is a one-piece outfit, and the snap buttons on ours make changes quick. Our Bodysuit Rose White is made from soft interlock cotton, a fine-knit fabric that is comfortable and keeps its shape through washing. It comes in S, M and L.", "Pair it with a cotton vest underneath for a complete outfit, for a visit to relatives or for the trip home from the hospital. If your baby is between sizes, choose the larger one so the romper has room to grow."],
  "hospital-bag": ["Packing the hospital bag is easier with a short list of soft basics. This collection gathers the vests, rompers and towels from our range that parents most often put in the bag: plain and coloured vests, a snap romper and soft towels.", "These are individual items, not a pre-packed set, so you choose how many of each you need. A common starting point is a handful of vests, a few rompers and two towels, but check with your doctor or hospital about what they provide. Choose the larger size if you are between sizes, and wash everything once before packing. Lahore orders are delivered the same day after payment, so a missing item is easy to fix."],
  "baby-clothing": ["Our baby clothing range is simple on purpose: cotton vests and a snap romper that work as everyday layers. Breathable combed cotton vests handle the base layer, and the interlock cotton romper makes changes quick.", "Buy a few of each, because babies often change clothes several times a day. Choose the larger size if your baby is between sizes, and read the size guide for help."],
  "bath-essentials": ["Everything for drying a baby after the bath is in this collection: bath towels, a roll towel and two baby towels. Having two towels ready, one in use and one spare, saves a lot of stress during bath time.", "Pick a baby towel with an embroidered or jacquard design for the baby, and a bath towel for general use. Wash new towels once on their own before using them."],
  "gift-sets": ["Towels are a reliable gift for a new baby because they do not depend on size. This collection brings together the roll towel and our two baby towels, the embroidered one and the jacquard one.", "Add a white vest or a romper for a more complete gift. Paid and confirmed orders in Lahore are delivered the same day, and you can send the gift directly to the family. See our guides to baby shower gifts and newborn gifts for a hospital visit."],
  "newborn-essentials": ["This collection shows everything we sell for babies in one place: towels, vests, rompers, suits, shawls and gift sets. It is a good starting point if you are building a wardrobe from scratch.", "A simple plan is to start with a few vests, one or two rompers and two soft towels, then add more as you learn what your baby needs. Always take the larger size when unsure, and read the size guide for help."]
};

CATCOPY["new-arrivals"] = ["This page shows the newest additions to our range of baby towels, vests and rompers. When a new product arrives it appears here first, with its fabric, sizes and care details on its own page.", "Not sure which size to choose? Take the larger size if your baby is between two sizes, and message your baby's age and weight on WhatsApp for help."];
CATCOPY["sale"] = ["These baby towels, vests and rompers are available at special prices. The sale price is shown next to the original price on each product, so you can see exactly what you save.", "Sale items have the same fabric, sizes and exchange policy as regular items. Payment is made in advance, and Lahore orders are delivered the same day once payment is confirmed."];
CATCOPY["winter-collection"] = ["When the weather gets cooler, a baby needs soft pieces that are easy to add and take off. This collection brings together our soft karhai shawls, super soft hooded towels, 3 pcs jhabla sets and MBG baby suits.", "A shawl and a jhabla set make a simple winter pair, and the suits on hanger cards double as gifts. Ask your doctor if you are unsure how warm your baby should be, and choose the larger size if your baby is between sizes."];
CATCOPY["summer-collection"] = ["Warm weather calls for light layers. This collection brings together our breathable combed cotton vests and the interlock cotton romper, which work as simple everyday outfits in mild and warm weather.", "A plain white vest is a comfortable base layer indoors, and a romper over it makes a complete outfit when you go out. Choose the larger size if your baby is between sizes, since babies grow fast."];


CATCOPY["baby-towels"] = ["Soft cotton baby towels for every part of bath time. This page brings together all our towels: bath towels, a roll towel, and baby towels with embroidered or jacquard designs. All of them are cotton terry, a looped fabric that holds water so a baby can be dried with a gentle pat.", "Not sure where to start? Choose a baby towel for the newborn weeks, a bath towel for general use and a roll towel as a spare. Most families keep two towels in rotation, so one is always dry. Use the type links above to browse bath, roll, embroidered and multicolor towels."];
CATCOPY["baby-vests"] = ["The vest is the layer a baby wears most. Ours are made from breathable combed cotton with a soft neckline and armholes. You can choose plain white vests, assorted colour vests, or the colour vest in XL and XXL for bigger babies.", "Newborns often need more than one vest a day, so four to six is a common starting point. Take the larger size when your baby is between two sizes, and read our size guide for help. Use the type links above to browse white, colour and XL XXL vests."];
CATCOPY["embroidered-towels"] = ["The Baby Towel Embroidery is a cotton terry towel with a stitched motif. The terry loops are soft and absorbent, and the embroidery gives the towel a finished, gift-ready look.", "It is popular for baby showers and welcome-home gifts, and it works just as well for everyday use. Wash it once before the first use, avoid bleach and avoid scrubbing the stitched area. Our guide on embroidered baby towel care has the full routine."];
CATCOPY["multicolor-towels"] = ["Our multicolor bath towels come in two looks: Multi Light, with soft pale stripes, and Multi Dark, with darker stripes that hide everyday marks. Both are terry cotton and suit a baby, a child or the rest of the family.", "Colours are assorted and sent as available, so the exact stripe mix can vary a little from towel to towel. Wash a new dark towel on its own for the first few washes so the colour does not spread."];
CATCOPY["colour-vests"] = ["Our colour baby vests are combed cotton in assorted colours, sent as available. They hide small marks better than white and add some variety to a baby's drawer. The Baby Suit 3 Pcs Colour comes in S, M and L, and the XL + XXL version suits bigger babies.", "Wash a new colour vest on its own for the first few washes, and dry it in the shade to protect the colours. Take the larger size if you are unsure, and message your baby's age and weight on WhatsApp for a suggestion."];
CATCOPY["xl-xxl-vests"] = ["The Baby Vest Colour XL + XXL is the roomier version of our colour vest, in the same breathable combed cotton with a soft neckline and armholes. It is meant for bigger babies who have outgrown the smaller sizes.", "Sizes are not the same across all brands, so use your baby's weight and how fast they are growing as a guide, and take XXL if you are between the two. Message your baby's age and weight on WhatsApp if you would like us to suggest one."];

module.exports = { AREAS, GIFTS, ROMAN, CATCOPY };
