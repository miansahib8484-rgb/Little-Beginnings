// Long-form product content (used by build.js only). Edit here, then run: node build.js
// Only facts we know are written here: material, sizes, design, colours, care. Add exact measurements with
// `dimensions` (shown on the page) once you have them, e.g. dimensions: "70 x 140 cm".
const FAQ_COLOUR = ["Which colour will I get?", "Colours are assorted and sent as available. Add a colour preference in your delivery instructions and we will confirm what we have on WhatsApp before dispatch."];
const FAQ_WASH = ["Should I wash it before first use?", "Yes. Wash new items on their own once before use, following the care instructions on this page."];
const FAQ_ONECOL = ["Is this colour always available?", "This listing is for one colour. Message us on WhatsApp and we will confirm stock before dispatch, since orders are confirmed with you before they ship."];

module.exports = {
    "bath-towel-pata": {
    meta: "Bath Towel Pata Brown: a hooded baby towel in brown with simple brown and white stripes, a matching pata (border) and an embroidered bear on the hood. Soft cotton terry. Same-day delivery in Lahore after advance payment.",
    about: ["The Bath Towel Pata Brown is a hooded baby towel in brown with simple brown and white stripes, a matching pata (border) and an embroidered bear on the hood. It comes folded in a clear pack with the Rose label, so it is easy to give as a gift or keep ready for the first bath.", "The hood covers the baby's head while you dry the rest of the body, and the soft terry feel is gentle after a wash. Keep a second towel in rotation so one is always clean and dry."],
    features: ["Simple single-colour stripes", "Matching colour border (pata)", "Embroidered bear on the hood", "Soft cotton terry feel", "Packed and ready to gift"],
    suits: "Good for the first bath, as a baby shower gift and for the hospital bag.",
    fit: "One size. Message us on WhatsApp if you would like the exact measurements.",
    faq: [
      ["Is this colour always available?", "This listing is for one colour. Message us on WhatsApp and we will confirm stock before dispatch, since orders are confirmed with you before they ship."],["Can I send it as a gift?", "Yes. Tell us the delivery address on WhatsApp. If the gift is for someone in Lahore, paid and confirmed orders are delivered the same day."]
    ]
  },
    "bath-towel-multi-light": {
    meta: "Bath Towel Multi Light Orange: a hooded baby towel with a orange border and soft multi-colour stripes in pink, green, orange and purple, with an embroidered bear on the hood. Soft cotton terry. Same-day delivery in Lahore after advance payment.",
    about: ["The Bath Towel Multi Light Orange is a hooded baby towel with a orange border and soft multi-colour stripes in pink, green, orange and purple, with an embroidered bear on the hood. It comes folded in a clear pack with the Rose label, so it is easy to give as a gift or keep ready for the first bath.", "The hood covers the baby's head while you dry the rest of the body, and the soft terry feel is gentle after a wash. Keep a second towel in rotation so one is always clean and dry."],
    features: ["Soft multi-colour stripes", "Matching border colour", "Embroidered bear on the hood", "Soft cotton terry feel", "Packed and ready to gift"],
    suits: "Good for the first bath, as a baby shower gift and for the hospital bag.",
    fit: "One size. Message us on WhatsApp if you would like the exact measurements.",
    faq: [
      ["Is this colour always available?", "This listing is for one colour. Message us on WhatsApp and we will confirm stock before dispatch, since orders are confirmed with you before they ship."],["Can I send it as a gift?", "Yes. Tell us the delivery address on WhatsApp. If the gift is for someone in Lahore, paid and confirmed orders are delivered the same day."]
    ]
  },
    "bath-towel-multi-dark": {
    meta: "Bath Towel Multi Dark Beige: a hooded baby towel with a beige border and bold tan, red and black stripes, with an embroidered bear on the hood. Soft cotton terry. Same-day delivery in Lahore after advance payment.",
    about: ["The Bath Towel Multi Dark Beige is a hooded baby towel with a beige border and bold tan, red and black stripes, with an embroidered bear on the hood. It comes folded in a clear pack with the Rose label, so it is easy to give as a gift or keep ready for the first bath.", "The hood covers the baby's head while you dry the rest of the body, and the soft terry feel is gentle after a wash. Keep a second towel in rotation so one is always clean and dry."],
    features: ["Bold multi-colour stripes", "Hides everyday marks well", "Beige border and embroidered bear", "Soft cotton terry feel", "Packed and ready to gift"],
    suits: "Good for the first bath, as a baby shower gift and for the hospital bag.",
    fit: "One size. Message us on WhatsApp if you would like the exact measurements.",
    faq: [
      ["Is this colour always available?", "This listing is for one colour. Message us on WhatsApp and we will confirm stock before dispatch, since orders are confirmed with you before they ship."],["Can I send it as a gift?", "Yes. Tell us the delivery address on WhatsApp. If the gift is for someone in Lahore, paid and confirmed orders are delivered the same day."]
    ]
  },
  "roll-towel": {
    meta: "Soft cotton terry Roll Towel, neatly rolled for easy storage and gifting. Easy to wash and dry. Same-day delivery in Lahore after advance payment.",
    about: [
      "The Roll Towel is a soft cotton terry towel that arrives neatly rolled. The rolled shape saves space in a drawer or hospital bag, and it looks tidy as a gift without any extra effort. Inside is simple, practical terry cotton that does what a towel should: it dries well and stays easy to wash.",
      "Parents often buy a roll towel as an extra. It is handy for the changing table, for wiping hands and faces during the day, and for keeping near the bath so a clean, dry towel is always within reach. For visitors who want a useful gift for a new baby without guessing sizes, a towel is a safe, welcome choice."
    ],
    features: ["Soft cotton terry", "Neatly rolled for storage and gifting", "Easy to wash and dry", "Assorted colours, sent as available", "A practical, no-size-guessing gift"],
    suits: "A good choice as a spare towel for the nursery, a gift for a baby shower or hospital visit, or a first purchase if you want to try our terry cotton before building a larger set.",
    fit: "One size, so there is no need to choose a size. Message us on WhatsApp if you would like the exact measurements.",
    faq: [FAQ_COLOUR, ["Can I send it as a gift?", "Yes. Tell us the delivery address on WhatsApp. If the gift is for someone in Lahore, paid and confirmed orders are delivered the same day."], FAQ_WASH]
  },
  "baby-towel-embroidery": {
    meta: "Baby Towel Embroidery in soft cotton terry with an embroidered motif. Gentle, absorbent and gift-ready. Same-day delivery in Lahore after advance payment.",
    about: [
      "The Baby Towel Embroidery is a cotton terry towel with an embroidered motif, made for delicate baby skin. The embroidery gives it a finished, gift-worthy look, while the terry cotton underneath stays soft and gentle after drying and washing.",
      "For a newborn, bath time is short and the drying part matters as much as the wash. A soft, absorbent towel lets you pat your baby dry without rubbing. The embroidered design also makes this a popular choice for baby showers, hospital visits and welcome-home presents, because it looks special as soon as it is unwrapped."
    ],
    features: ["Embroidered motif", "Soft on delicate skin", "Gentle, absorbent cotton terry", "Assorted designs and colours, sent as available", "Looks lovely as a gift"],
    suits: "Ideal for new parents who want a soft towel for the newborn weeks, and for anyone searching for a thoughtful baby gift that is also genuinely useful. Pair it with a white vest or a romper for a simple gift set.",
    fit: "One size. Message us on WhatsApp for the exact measurements if you need them before you order.",
    faq: [FAQ_COLOUR, ["Is the embroidery safe against baby's skin?", "The embroidered motif is part of the towel's design. As with any new baby item, wash it once before the first use and check the towel feels comfortable on your baby."], FAQ_WASH]
  },
  "baby-towel-jacquard": {
    meta: "Baby Towel Jacquard (Jay Card) with a woven pattern in soft cotton terry. Gentle, absorbent and gift-ready. Same-day delivery in Lahore after advance payment.",
    about: [
      "The Baby Towel Jacquard, often called a jay card towel, carries its pattern in the weave instead of on top of the fabric. This woven design gives the cotton terry a textured, premium feel, and the pattern is part of the towel itself, so it stays put wash after wash.",
      "Like our other baby towels, it is made from cotton terry that is soft on delicate skin and absorbent enough for a quick, gentle dry after bath time. The woven pattern makes it a smart gift too: it looks refined without being fussy, and it suits families who prefer a quiet, elegant style to bold prints."
    ],
    features: ["Woven jacquard pattern", "Soft on delicate skin", "Gentle, absorbent cotton terry", "Assorted designs and colours, sent as available", "A refined, long-lasting design"],
    suits: "Good for parents who like textured, woven designs, for gifting to a family who values quality, and for anyone who wants a baby towel that looks as good in the nursery as it works in the bathroom.",
    fit: "One size. Ask us on WhatsApp for the exact measurements before you order if you need them.",
    faq: [FAQ_COLOUR, ["What does jacquard mean?", "Jacquard is a woven design. The pattern is created in the weave instead of being printed or stitched on, which is why the texture is part of the fabric."], FAQ_WASH]
  },
  "baby-vest-colour": {
    meta: "Baby Suit 3 Pcs Colour: three baby suits in one pack (mint, peach and grey), each with a cap, shirt and trouser in breathable combed cotton, sizes S, M and L. Rs. 3,200. Same-day delivery in Lahore after advance payment.",
    about: ["The Baby Suit 3 Pcs Colour is three baby suits in one pack: mint, peach and grey. Each suit has a cap, a shirt and a trouser, made of combed cotton. Combed cotton is smooth and breathable, so the set is comfortable against a baby's skin.", "Because it is a pack of three, it is good value for the first weeks, when babies change often. It also makes an easy gift for a baby shower or a hospital visit."],
    features: ["3 suits in one pack: mint, peach and grey", "Each suit: cap, shirt and trouser", "Breathable combed cotton", "Available in S, M and L", "Easy to layer"],
    suits: "A dependable everyday set for newborns and growing babies, a useful item for the hospital bag and an easy gift.",
    fit: "Available in S, M and L. If your baby is between two sizes, choose the larger one, because cotton can shrink slightly after washing and babies grow quickly. Message your baby's age and weight on WhatsApp for advice.",
    faq: [["Which size should I choose?", "Choose by your baby's current weight and how quickly they are growing. If you are between sizes, take the larger one. You can also message your baby's age and weight on WhatsApp for advice."], ["What is in the pack?", "Three suits (mint, peach and grey). Each suit has a cap, a shirt and a trouser."], FAQ_COLOUR, FAQ_WASH]
  },
  "baby-vest-colour-xl-xxl": {
    meta: "Baby Vest Colour XL + XXL: a Rose pack of three shirts in white, yellow and pink, in sizes S, M, L, XL and XXL. Rs. 600. Same-day Lahore delivery after advance payment.",
    about: [
      "The Baby Vest Colour XL + XXL is a Rose pack of three shirts in white, yellow and pink. The shirts are made of breathable combed cotton with a soft neckline, so they are comfortable to wear and easy to put on.",
      "You can choose the small sizes (S, M and L) or the big sizes (XL and XXL) when you order, so one pack works for a newborn as well as for a bigger baby who is growing fast."
    ],
    features: ["Rose pack of three shirts: white, yellow and pink", "Small sizes S, M and L, and big sizes XL and XXL", "Breathable combed cotton", "Soft neckline", "Easy to layer under other clothes"],
    suits: "A practical pack for the first months, or to buy ahead as your baby moves up a size. Three shirts mean a fresh one is always ready.",
    fit: "Available in S, M, L, XL and XXL. If your baby is between two sizes, choose the larger one. Message your baby's age and weight on WhatsApp for a recommendation, or read our size guide.",
    faq: [["Which sizes are available?", "S, M and L (small) and XL and XXL (big). Choose the size you need when you order."], ["What is in the pack?", "Three Rose shirts: white, yellow and pink."], FAQ_WASH]
  },
  "romal-honey": {
    meta: "Romal Honey: a pack of six soft striped cotton terry romals (pink, blue, brown, purple, green and orange stripes). Same-day delivery in Lahore after advance payment.",
    about: ["The Romal Honey is a pack of six small, soft towelling cloths in pink, blue, brown, purple, green and orange stripes. Each romal is folded and packed together, so you can keep a clean one ready at every changing spot in the house.", "Romals are the small cloths parents reach for all day: wiping a face after feeding, drying hands, cleaning up spills or tidying after a nappy change. Having several in one pack means you can rotate them through the wash without running short."],
    features: ["Pack of six", "Soft cotton terry", "Striped colours as shown on the pack", "Easy to wash and dry", "Handy for feeding, bath and changing time"],
    suits: "A practical extra for the nursery, the changing bag or the hospital bag, and an easy low-cost gift for a new baby.",
    fit: "Each romal is a small, hand-sized cloth. Message us on WhatsApp if you would like the exact measurements.",
    faq: [
      ["How many romals come in a pack?", "Each pack holds six romals, as shown in the photos."],
      ["Can I send it as a gift?", "Yes. Tell us the delivery address on WhatsApp. If the gift is for someone in Lahore, paid and confirmed orders are delivered the same day."],
      ["Should I wash it before first use?", "Yes. Wash new items on their own once before use, following the care instructions on this page."]
    ]
  },
  "romal-rose": {
    meta: "Romal Rose: a pack of six soft striped cotton terry romals (pink, brown, blue, purple and green stripes). Same-day delivery in Lahore after advance payment.",
    about: ["The Romal Rose is a pack of six small, soft towelling cloths in pink, brown, blue, purple and green stripes. Each romal is folded and packed together, so you can keep a clean one ready at every changing spot in the house.", "Romals are the small cloths parents reach for all day: wiping a face after feeding, drying hands, cleaning up spills or tidying after a nappy change. Having several in one pack means you can rotate them through the wash without running short."],
    features: ["Pack of six", "Soft cotton terry", "Striped colours as shown on the pack", "Easy to wash and dry", "Handy for feeding, bath and changing time"],
    suits: "A practical extra for the nursery, the changing bag or the hospital bag, and an easy low-cost gift for a new baby.",
    fit: "Each romal is a small, hand-sized cloth. Message us on WhatsApp if you would like the exact measurements.",
    faq: [
      ["How many romals come in a pack?", "Each pack holds six romals, as shown in the photos."],
      ["Can I send it as a gift?", "Yes. Tell us the delivery address on WhatsApp. If the gift is for someone in Lahore, paid and confirmed orders are delivered the same day."],
      ["Should I wash it before first use?", "Yes. Wash new items on their own once before use, following the care instructions on this page."]
    ]
  },
  "romal-mbg": {
    meta: "Romal MBG: a pack of six soft striped cotton terry romals (bold multi-colour stripes in green, pink, brown, yellow and blue). Same-day delivery in Lahore after advance payment.",
    about: ["The Romal MBG is a pack of six small, soft towelling cloths in bold multi-colour stripes in green, pink, brown, yellow and blue. Each romal is folded and packed together, so you can keep a clean one ready at every changing spot in the house.", "Romals are the small cloths parents reach for all day: wiping a face after feeding, drying hands, cleaning up spills or tidying after a nappy change. Having several in one pack means you can rotate them through the wash without running short."],
    features: ["Pack of six", "Soft cotton terry", "Striped colours as shown on the pack", "Easy to wash and dry", "Handy for feeding, bath and changing time"],
    suits: "A practical extra for the nursery, the changing bag or the hospital bag, and an easy low-cost gift for a new baby.",
    fit: "Each romal is a small, hand-sized cloth. Message us on WhatsApp if you would like the exact measurements.",
    faq: [
      ["How many romals come in a pack?", "Each pack holds six romals, as shown in the photos."],
      ["Can I send it as a gift?", "Yes. Tell us the delivery address on WhatsApp. If the gift is for someone in Lahore, paid and confirmed orders are delivered the same day."],
      ["Should I wash it before first use?", "Yes. Wash new items on their own once before use, following the care instructions on this page."]
    ]
  },
  "bodysuit-rose-white": {
    meta: "Bodysuit Rose White: long-sleeve cotton bodysuit in white with snap closure for quick changes. Sizes S, M and L. Same-day delivery in Lahore.",
    about: ["The Bodysuit Rose White is a one-piece long-sleeve bodysuit in white, closed with snaps at the bottom. It stays in place under other clothes and keeps a baby's tummy covered.", "The snaps let you change a nappy without taking the whole outfit off, which helps at night and with a baby who dislikes being dressed. It can be worn on its own at home or as a base layer."],
    features: ["Long sleeves", "Snap closure at the bottom", "Soft cotton", "Colour: white", "Available in S, M and L"],
    suits: "Great for everyday wear, as a base layer in cooler weather and in the hospital bag.",
    fit: "Available in S, M and L. If your baby is between sizes, choose the larger one. Message your baby's age and weight on WhatsApp for help, or see our size guide.",
    faq: [
      ["Which size should I choose?", "Choose the larger size if you are unsure. You can message your baby's age and weight on WhatsApp for advice."],
      ["Does it open at the bottom?", "Yes. It closes with snap buttons at the bottom, so you can change a nappy without taking the whole bodysuit off."]
    ]
  },
  "pack-body-vest-rose-orange": {
    meta: "Body Vest Pack Rose: three soft cotton baby body vests in one Rose pack. Same-day delivery in Lahore after advance payment.",
    about: ["The Body Vest Pack Rose comes as a pack of three soft cotton baby body vests in a Rose pack with an orange label. The colours in the pack are pink, blue and yellow, so one purchase covers several days of changes.", "Buying a pack is a simple way to build up a baby's basics, and the packaging makes it easy to give as a gift. Wash each piece once before the first wear."],
    features: ["Three vests in one pack", "Pink, blue and yellow", "Soft cotton", "Packed and ready to gift"],
    suits: "A practical set for the hospital bag, and an easy gift for a new baby.",
    fit: "Sizes S, M and L. Message us on WhatsApp to confirm the size inside the pack before you order.",
    faq: [
      ["Which colours are in the pack?", "The pack holds pink, blue and yellow, as shown in the photo."],
      ["Can I send it as a gift?", "Yes. Tell us the delivery address on WhatsApp. If the gift is for someone in Lahore, paid and confirmed orders are delivered the same day."]
    ]
  },
  "pack-body-vest-rose-xl-green": {
    meta: "Body Vest & Romper Pack Rose XL: a Rose pack of three rompers worn as vests, in sizes S, M, L, XL and XXL. Rs. 800. Same-day Lahore delivery after advance payment.",
    about: [
      "The Body Vest & Romper Pack Rose XL is a Rose pack of three rompers in soft combed cotton. They are worn as vests, undershirt style, under other clothes, so one purchase covers several days of changes.",
      "You can choose the small sizes (S, M and L) or the big sizes (XL and XXL) when you order, so the same pack suits a newborn and a bigger baby."
    ],
    features: ["Rose pack of three rompers", "Worn as vests, undershirt style", "Small sizes S, M and L, and big sizes XL and XXL", "Soft combed cotton", "Ready to gift"],
    suits: "A good value pack for everyday wear, the hospital bag or a baby shower gift.",
    fit: "Available in S, M, L, XL and XXL. If your baby is between two sizes, choose the larger one. Message your baby's age and weight on WhatsApp for a recommendation, or read our size guide.",
    faq: [["Which sizes are available?", "S, M and L (small) and XL and XXL (big). Choose the size you need when you order."], ["What is in the pack?", "Three Rose rompers that are worn as vests (undershirt style)."], FAQ_WASH]
  },
  "gift-pack-5pc-mbg": {
    meta: "5 Pcs Gift Pack MBG: jacket, hat, bib, pants and hooded blanket in one gift pack. Same-day delivery in Lahore after advance payment.",
    about: ["The 5 Pcs Gift Pack from MBG brings a baby's first outfit together in one pack: a button-front jacket, a hat, a bib, a pair of pants and a hooded blanket, all in soft yellow with a heart print.", "Because everything matches and arrives already packed, it is an easy gift for a baby shower or a hospital visit, and a convenient set for parents who want one complete outfit ready to go."],
    features: ["Five pieces in one pack", "Jacket, hat, bib, pants and blanket", "Matching heart print", "Packed and ready to gift"],
    suits: "A complete outfit in one pack: ideal as a newborn gift or for the hospital bag.",
    fit: "Message us on WhatsApp for the exact sizes and measurements of the pieces in the pack.",
    faq: [
      ["What is inside the pack?", "A jacket, a hat, a bib, a pair of pants and a hooded blanket."],
      ["Can I send it as a gift?", "Yes. Tell us the delivery address on WhatsApp. If the gift is for someone in Lahore, paid and confirmed orders are delivered the same day."]
    ]
  },
    "jhabla-3pcs-plain-karhai": {
    meta: "3 Pcs Plain Karhai Jhabla Cream: cap, jhabla and pants set in cream with a small embroidered bear. Same-day delivery in Lahore.",
    about: ["The 3 Pcs Plain Karhai Jhabla Cream is a three-piece set in cream made of a cap, a jhabla (front-open top) and a pair of pants. A small embroidered bear (karhai) on the front gives the plain set a sweet detail.", "The three pieces are meant to be worn together, which makes it an easy outfit for a newborn at home or for the trip home from the hospital."],
    features: ["Three pieces: cap, jhabla and pants", "Small embroidered bear", "Colour: cream", "Soft feel"],
    suits: "A ready outfit for a newborn, or a gift for a baby shower.",
    fit: "Message us on WhatsApp for the size and exact measurements.",
    faq: [
      ["Is this colour always available?", "This listing is for one colour. Message us on WhatsApp and we will confirm stock before dispatch, since orders are confirmed with you before they ship."],
      ["Can I send it as a gift?", "Yes. Tell us the delivery address on WhatsApp. If the gift is for someone in Lahore, paid and confirmed orders are delivered the same day."]
    ]
  },
    "super-soft-chic": {
    meta: "Super Soft Chic Cream: a soft baby wrap in cream with a hooded corner, an embroidered bear on the hood and a moon and star print. Same-day delivery in Lahore.",
    about: ["The Super Soft Chic Cream is a soft baby wrap in cream with a hooded corner, an embroidered bear on the hood and a moon and star print.", "It is the kind of piece you keep in the pram, the car or on the bed to wrap a baby after a bath or for a nap, and its soft feel makes it a lovely gift."],
    features: ["Embroidered bear on the hood", "Moon and star print", "Super soft feel", "Easy to fold and carry"],
    suits: "Handy for wrapping after a bath, for naps and for outings, and a nice gift for a newborn.",
    fit: "One size. Message us on WhatsApp if you would like the exact measurements.",
    faq: [
      ["Is this colour always available?", "This listing is for one colour. Message us on WhatsApp and we will confirm stock before dispatch, since orders are confirmed with you before they ship."],
      ["Can I send it as a gift?", "Yes. Tell us the delivery address on WhatsApp. If the gift is for someone in Lahore, paid and confirmed orders are delivered the same day."]
    ]
  },
    "super-soft-shawl-karhai": {
    meta: "Super Soft Shawl Karhai Sheep: a soft baby shawl in brown with a cute sheep print and a hooded corner. Same-day delivery in Lahore.",
    about: ["The Super Soft Shawl Karhai Sheep is a soft baby shawl in brown with a cute sheep print and a hooded corner.", "It folds small, so it fits in a bag or pram, and it is large enough to wrap a baby for naps and outings."],
    features: ["Super soft feel", "Design: sheep", "Easy to fold and carry"],
    suits: "A useful wrap for outings and naps, and a gift that parents will use every day.",
    fit: "One size. Message us on WhatsApp if you would like the exact measurements.",
    faq: [
      ["Is this design always available?", "This listing is for one design. Message us on WhatsApp and we will confirm stock before dispatch, since orders are confirmed with you before they ship."],
      ["Can I send it as a gift?", "Yes. Tell us the delivery address on WhatsApp. If the gift is for someone in Lahore, paid and confirmed orders are delivered the same day."]
    ]
  },
    "baby-towel-karhai": {
    meta: "Baby Towel Karhai Blue: soft baby towel in light blue with a gold embroidered (karhai) border across the middle. Same-day delivery in Lahore after advance payment.",
    about: ["The Baby Towel Karhai Blue is a soft baby towel in light blue with a gold embroidered (karhai) border across the middle. It is folded neatly, so it is easy to give as a gift or keep by the bath.", "Its simple design suits both boys and girls, and the towelling feel is gentle for bath time and drying after a wash."],
    features: ["Embroidered (karhai) detail", "Soft towel feel", "Blue with a gold embroidered border", "Neatly folded"],
    suits: "A nice towel for after bath time and an easy gift for a baby shower.",
    fit: "One size. Message us on WhatsApp if you would like the exact measurements.",
    faq: [
      ["Is this colour always available?", "This listing is for one colour. Message us on WhatsApp and we will confirm stock before dispatch, since orders are confirmed with you before they ship."],
      ["Can I send it as a gift?", "Yes. Tell us the delivery address on WhatsApp. If the gift is for someone in Lahore, paid and confirmed orders are delivered the same day."]
    ]
  },
  "baby-towel-karhai-brown": {
    meta: "Baby Towel Karhai Brown: soft baby towel in brown with an embroidered bear and a HELLO BEAR design. Same-day delivery in Lahore after advance payment.",
    about: ["The Baby Towel Karhai Brown is a soft baby towel in brown with an embroidered bear and a HELLO BEAR design. It is folded neatly, so it is easy to give as a gift or keep by the bath.", "Its simple design suits both boys and girls, and the towelling feel is gentle for bath time and drying after a wash."],
    features: ["Embroidered (karhai) detail", "Soft towel feel", "Brown with an embroidered bear", "Neatly folded"],
    suits: "A nice towel for after bath time and an easy gift for a baby shower.",
    fit: "One size. Message us on WhatsApp if you would like the exact measurements.",
    faq: [
      ["Is this colour always available?", "This listing is for one colour. Message us on WhatsApp and we will confirm stock before dispatch, since orders are confirmed with you before they ship."],
      ["Can I send it as a gift?", "Yes. Tell us the delivery address on WhatsApp. If the gift is for someone in Lahore, paid and confirmed orders are delivered the same day."]
    ]
  },
  "super-soft-chic-peach": {
    meta: "Super Soft Chic Peach: a soft baby wrap in peach with a hooded corner and a small rabbit print. Same-day delivery in Lahore.",
    about: ["The Super Soft Chic Peach is a soft baby wrap in peach with a hooded corner and a small rabbit print.", "It is the kind of piece you keep in the pram, the car or on the bed to wrap a baby after a bath or for a nap, and its soft feel makes it a lovely gift."],
    features: ["Hooded corner", "Small rabbit print", "Super soft feel", "Easy to fold and carry"],
    suits: "Handy for wrapping after a bath, for naps and for outings, and a nice gift for a newborn.",
    fit: "One size. Message us on WhatsApp if you would like the exact measurements.",
    faq: [
      ["Is this colour always available?", "This listing is for one colour. Message us on WhatsApp and we will confirm stock before dispatch, since orders are confirmed with you before they ship."],
      ["Can I send it as a gift?", "Yes. Tell us the delivery address on WhatsApp. If the gift is for someone in Lahore, paid and confirmed orders are delivered the same day."]
    ]
  },
  "jhabla-3pcs-plain-karhai-mint": {
    meta: "3 Pcs Plain Karhai Jhabla Mint: cap, jhabla and pants set in mint with a small embroidered bear. Same-day delivery in Lahore.",
    about: ["The 3 Pcs Plain Karhai Jhabla Mint is a three-piece set in mint made of a cap, a jhabla (front-open top) and a pair of pants. A small embroidered bear (karhai) on the front gives the plain set a sweet detail.", "The three pieces are meant to be worn together, which makes it an easy outfit for a newborn at home or for the trip home from the hospital."],
    features: ["Three pieces: cap, jhabla and pants", "Small embroidered bear", "Colour: mint", "Soft feel"],
    suits: "A ready outfit for a newborn, or a gift for a baby shower.",
    fit: "Message us on WhatsApp for the size and exact measurements.",
    faq: [
      ["Is this colour always available?", "This listing is for one colour. Message us on WhatsApp and we will confirm stock before dispatch, since orders are confirmed with you before they ship."],
      ["Can I send it as a gift?", "Yes. Tell us the delivery address on WhatsApp. If the gift is for someone in Lahore, paid and confirmed orders are delivered the same day."]
    ]
  },
  "jhabla-3pcs-plain-karhai-pink": {
    meta: "3 Pcs Plain Karhai Jhabla Pink: cap, jhabla and pants set in pink with a small embroidered bear. Same-day delivery in Lahore.",
    about: ["The 3 Pcs Plain Karhai Jhabla Pink is a three-piece set in pink made of a cap, a jhabla (front-open top) and a pair of pants. A small embroidered bear (karhai) on the front gives the plain set a sweet detail.", "The three pieces are meant to be worn together, which makes it an easy outfit for a newborn at home or for the trip home from the hospital."],
    features: ["Three pieces: cap, jhabla and pants", "Small embroidered bear", "Colour: pink", "Soft feel"],
    suits: "A ready outfit for a newborn, or a gift for a baby shower.",
    fit: "Message us on WhatsApp for the size and exact measurements.",
    faq: [
      ["Is this colour always available?", "This listing is for one colour. Message us on WhatsApp and we will confirm stock before dispatch, since orders are confirmed with you before they ship."],
      ["Can I send it as a gift?", "Yes. Tell us the delivery address on WhatsApp. If the gift is for someone in Lahore, paid and confirmed orders are delivered the same day."]
    ]
  },
  "super-soft-shawl-karhai-pink-bear": {
    meta: "Super Soft Shawl Karhai Pink Bear: a soft baby shawl in pink with white stars, teddy bear prints and a hooded corner with an embroidered bear. Same-day delivery in Lahore.",
    about: ["The Super Soft Shawl Karhai Pink Bear is a soft baby shawl in pink with white stars, teddy bear prints and a hooded corner with an embroidered bear.", "It folds small, so it fits in a bag or pram, and it is large enough to wrap a baby for naps and outings."],
    features: ["Super soft feel", "Design: pink bear", "Easy to fold and carry"],
    suits: "A useful wrap for outings and naps, and a gift that parents will use every day.",
    fit: "One size. Message us on WhatsApp if you would like the exact measurements.",
    faq: [
      ["Is this design always available?", "This listing is for one design. Message us on WhatsApp and we will confirm stock before dispatch, since orders are confirmed with you before they ship."],
      ["Can I send it as a gift?", "Yes. Tell us the delivery address on WhatsApp. If the gift is for someone in Lahore, paid and confirmed orders are delivered the same day."]
    ]
  },
  "super-soft-shawl-karhai-beige-bear": {
    meta: "Super Soft Shawl Karhai Beige Bear: a soft baby shawl in beige with white stars and teddy bear prints. Same-day delivery in Lahore.",
    about: ["The Super Soft Shawl Karhai Beige Bear is a soft baby shawl in beige with white stars and teddy bear prints.", "It folds small, so it fits in a bag or pram, and it is large enough to wrap a baby for naps and outings."],
    features: ["Super soft feel", "Design: beige bear", "Easy to fold and carry"],
    suits: "A useful wrap for outings and naps, and a gift that parents will use every day.",
    fit: "One size. Message us on WhatsApp if you would like the exact measurements.",
    faq: [
      ["Is this design always available?", "This listing is for one design. Message us on WhatsApp and we will confirm stock before dispatch, since orders are confirmed with you before they ship."],
      ["Can I send it as a gift?", "Yes. Tell us the delivery address on WhatsApp. If the gift is for someone in Lahore, paid and confirmed orders are delivered the same day."]
    ]
  },
  "super-soft-shawl-karhai-navy-rabbit": {
    meta: "Super Soft Shawl Karhai Navy Rabbit: a soft baby shawl in navy blue with a white rabbit print and a hooded corner. Same-day delivery in Lahore.",
    about: ["The Super Soft Shawl Karhai Navy Rabbit is a soft baby shawl in navy blue with a white rabbit print and a hooded corner.", "It folds small, so it fits in a bag or pram, and it is large enough to wrap a baby for naps and outings."],
    features: ["Super soft feel", "Design: navy rabbit", "Easy to fold and carry"],
    suits: "A useful wrap for outings and naps, and a gift that parents will use every day.",
    fit: "One size. Message us on WhatsApp if you would like the exact measurements.",
    faq: [
      ["Is this design always available?", "This listing is for one design. Message us on WhatsApp and we will confirm stock before dispatch, since orders are confirmed with you before they ship."],
      ["Can I send it as a gift?", "Yes. Tell us the delivery address on WhatsApp. If the gift is for someone in Lahore, paid and confirmed orders are delivered the same day."]
    ]
  },
  "super-soft-shawl-karhai-cars": {
    meta: "Super Soft Shawl Karhai Cars: a soft baby shawl in tan with a colourful cars print and a hooded corner. Same-day delivery in Lahore.",
    about: ["The Super Soft Shawl Karhai Cars is a soft baby shawl in tan with a colourful cars print and a hooded corner.", "It folds small, so it fits in a bag or pram, and it is large enough to wrap a baby for naps and outings."],
    features: ["Super soft feel", "Design: cars", "Easy to fold and carry"],
    suits: "A useful wrap for outings and naps, and a gift that parents will use every day.",
    fit: "One size. Message us on WhatsApp if you would like the exact measurements.",
    faq: [
      ["Is this design always available?", "This listing is for one design. Message us on WhatsApp and we will confirm stock before dispatch, since orders are confirmed with you before they ship."],
      ["Can I send it as a gift?", "Yes. Tell us the delivery address on WhatsApp. If the gift is for someone in Lahore, paid and confirmed orders are delivered the same day."]
    ]
  },
  "bath-towel-pata-pink": {
    meta: "Bath Towel Pata Pink: a hooded baby towel in pink with simple pink and white stripes, a matching pata (border) and an embroidered bear on the hood. Soft cotton terry. Same-day delivery in Lahore after advance payment.",
    about: ["The Bath Towel Pata Pink is a hooded baby towel in pink with simple pink and white stripes, a matching pata (border) and an embroidered bear on the hood. It comes folded in a clear pack with the Rose label, so it is easy to give as a gift or keep ready for the first bath.", "The hood covers the baby's head while you dry the rest of the body, and the soft terry feel is gentle after a wash. Keep a second towel in rotation so one is always clean and dry."],
    features: ["Simple single-colour stripes", "Matching colour border (pata)", "Embroidered bear on the hood", "Soft cotton terry feel", "Packed and ready to gift"],
    suits: "Good for the first bath, as a baby shower gift and for the hospital bag.",
    fit: "One size. Message us on WhatsApp if you would like the exact measurements.",
    faq: [
      ["Is this colour always available?", "This listing is for one colour. Message us on WhatsApp and we will confirm stock before dispatch, since orders are confirmed with you before they ship."],["Can I send it as a gift?", "Yes. Tell us the delivery address on WhatsApp. If the gift is for someone in Lahore, paid and confirmed orders are delivered the same day."]
    ]
  },
  "bath-towel-pata-purple": {
    meta: "Bath Towel Pata Purple: a hooded baby towel in purple with simple purple and white stripes, a matching pata (border) and an embroidered bear on the hood. Soft cotton terry. Same-day delivery in Lahore after advance payment.",
    about: ["The Bath Towel Pata Purple is a hooded baby towel in purple with simple purple and white stripes, a matching pata (border) and an embroidered bear on the hood. It comes folded in a clear pack with the Rose label, so it is easy to give as a gift or keep ready for the first bath.", "The hood covers the baby's head while you dry the rest of the body, and the soft terry feel is gentle after a wash. Keep a second towel in rotation so one is always clean and dry."],
    features: ["Simple single-colour stripes", "Matching colour border (pata)", "Embroidered bear on the hood", "Soft cotton terry feel", "Packed and ready to gift"],
    suits: "Good for the first bath, as a baby shower gift and for the hospital bag.",
    fit: "One size. Message us on WhatsApp if you would like the exact measurements.",
    faq: [
      ["Is this colour always available?", "This listing is for one colour. Message us on WhatsApp and we will confirm stock before dispatch, since orders are confirmed with you before they ship."],["Can I send it as a gift?", "Yes. Tell us the delivery address on WhatsApp. If the gift is for someone in Lahore, paid and confirmed orders are delivered the same day."]
    ]
  },
  "bath-towel-pata-orange": {
    meta: "Bath Towel Pata Orange: a hooded baby towel in orange with simple orange and white stripes, a matching pata (border) and an embroidered bear on the hood. Soft cotton terry. Same-day delivery in Lahore after advance payment.",
    about: ["The Bath Towel Pata Orange is a hooded baby towel in orange with simple orange and white stripes, a matching pata (border) and an embroidered bear on the hood. It comes folded in a clear pack with the Rose label, so it is easy to give as a gift or keep ready for the first bath.", "The hood covers the baby's head while you dry the rest of the body, and the soft terry feel is gentle after a wash. Keep a second towel in rotation so one is always clean and dry."],
    features: ["Simple single-colour stripes", "Matching colour border (pata)", "Embroidered bear on the hood", "Soft cotton terry feel", "Packed and ready to gift"],
    suits: "Good for the first bath, as a baby shower gift and for the hospital bag.",
    fit: "One size. Message us on WhatsApp if you would like the exact measurements.",
    faq: [
      ["Is this colour always available?", "This listing is for one colour. Message us on WhatsApp and we will confirm stock before dispatch, since orders are confirmed with you before they ship."],["Can I send it as a gift?", "Yes. Tell us the delivery address on WhatsApp. If the gift is for someone in Lahore, paid and confirmed orders are delivered the same day."]
    ]
  },
  "bath-towel-pata-green": {
    meta: "Bath Towel Pata Green: a hooded baby towel in green with simple green and white stripes, a matching pata (border) and an embroidered bear on the hood. Soft cotton terry. Same-day delivery in Lahore after advance payment.",
    about: ["The Bath Towel Pata Green is a hooded baby towel in green with simple green and white stripes, a matching pata (border) and an embroidered bear on the hood. It comes folded in a clear pack with the Rose label, so it is easy to give as a gift or keep ready for the first bath.", "The hood covers the baby's head while you dry the rest of the body, and the soft terry feel is gentle after a wash. Keep a second towel in rotation so one is always clean and dry."],
    features: ["Simple single-colour stripes", "Matching colour border (pata)", "Embroidered bear on the hood", "Soft cotton terry feel", "Packed and ready to gift"],
    suits: "Good for the first bath, as a baby shower gift and for the hospital bag.",
    fit: "One size. Message us on WhatsApp if you would like the exact measurements.",
    faq: [
      ["Is this colour always available?", "This listing is for one colour. Message us on WhatsApp and we will confirm stock before dispatch, since orders are confirmed with you before they ship."],["Can I send it as a gift?", "Yes. Tell us the delivery address on WhatsApp. If the gift is for someone in Lahore, paid and confirmed orders are delivered the same day."]
    ]
  },
  "bath-towel-multi-light-green": {
    meta: "Bath Towel Multi Light Green: a hooded baby towel with a green border and soft multi-colour stripes in pink, green, orange and purple, with an embroidered bear on the hood. Soft cotton terry. Same-day delivery in Lahore after advance payment.",
    about: ["The Bath Towel Multi Light Green is a hooded baby towel with a green border and soft multi-colour stripes in pink, green, orange and purple, with an embroidered bear on the hood. It comes folded in a clear pack with the Rose label, so it is easy to give as a gift or keep ready for the first bath.", "The hood covers the baby's head while you dry the rest of the body, and the soft terry feel is gentle after a wash. Keep a second towel in rotation so one is always clean and dry."],
    features: ["Soft multi-colour stripes", "Matching border colour", "Embroidered bear on the hood", "Soft cotton terry feel", "Packed and ready to gift"],
    suits: "Good for the first bath, as a baby shower gift and for the hospital bag.",
    fit: "One size. Message us on WhatsApp if you would like the exact measurements.",
    faq: [
      ["Is this colour always available?", "This listing is for one colour. Message us on WhatsApp and we will confirm stock before dispatch, since orders are confirmed with you before they ship."],["Can I send it as a gift?", "Yes. Tell us the delivery address on WhatsApp. If the gift is for someone in Lahore, paid and confirmed orders are delivered the same day."]
    ]
  },
  "bath-towel-multi-light-purple": {
    meta: "Bath Towel Multi Light Purple: a hooded baby towel with a purple border and soft multi-colour stripes in pink, green, orange and purple, with an embroidered bear on the hood. Soft cotton terry. Same-day delivery in Lahore after advance payment.",
    about: ["The Bath Towel Multi Light Purple is a hooded baby towel with a purple border and soft multi-colour stripes in pink, green, orange and purple, with an embroidered bear on the hood. It comes folded in a clear pack with the Rose label, so it is easy to give as a gift or keep ready for the first bath.", "The hood covers the baby's head while you dry the rest of the body, and the soft terry feel is gentle after a wash. Keep a second towel in rotation so one is always clean and dry."],
    features: ["Soft multi-colour stripes", "Matching border colour", "Embroidered bear on the hood", "Soft cotton terry feel", "Packed and ready to gift"],
    suits: "Good for the first bath, as a baby shower gift and for the hospital bag.",
    fit: "One size. Message us on WhatsApp if you would like the exact measurements.",
    faq: [
      ["Is this colour always available?", "This listing is for one colour. Message us on WhatsApp and we will confirm stock before dispatch, since orders are confirmed with you before they ship."],["Can I send it as a gift?", "Yes. Tell us the delivery address on WhatsApp. If the gift is for someone in Lahore, paid and confirmed orders are delivered the same day."]
    ]
  },
  "bath-towel-multi-dark-blue": {
    meta: "Bath Towel Multi Dark Blue: a hooded baby towel with a blue border and bold blue, red and black stripes, with an embroidered bear on the hood. Soft cotton terry. Same-day delivery in Lahore after advance payment.",
    about: ["The Bath Towel Multi Dark Blue is a hooded baby towel with a blue border and bold blue, red and black stripes, with an embroidered bear on the hood. It comes folded in a clear pack with the Rose label, so it is easy to give as a gift or keep ready for the first bath.", "The hood covers the baby's head while you dry the rest of the body, and the soft terry feel is gentle after a wash. Keep a second towel in rotation so one is always clean and dry."],
    features: ["Bold multi-colour stripes", "Hides everyday marks well", "Blue border and embroidered bear", "Soft cotton terry feel", "Packed and ready to gift"],
    suits: "Good for the first bath, as a baby shower gift and for the hospital bag.",
    fit: "One size. Message us on WhatsApp if you would like the exact measurements.",
    faq: [
      ["Is this colour always available?", "This listing is for one colour. Message us on WhatsApp and we will confirm stock before dispatch, since orders are confirmed with you before they ship."],["Can I send it as a gift?", "Yes. Tell us the delivery address on WhatsApp. If the gift is for someone in Lahore, paid and confirmed orders are delivered the same day."]
    ]
  },
  "bath-towel-multi-dark-pink": {
    meta: "Bath Towel Multi Dark Pink: a hooded baby towel with a pink border and bold pink, red and black stripes, with an embroidered bear on the hood. Soft cotton terry. Same-day delivery in Lahore after advance payment.",
    about: ["The Bath Towel Multi Dark Pink is a hooded baby towel with a pink border and bold pink, red and black stripes, with an embroidered bear on the hood. It comes folded in a clear pack with the Rose label, so it is easy to give as a gift or keep ready for the first bath.", "The hood covers the baby's head while you dry the rest of the body, and the soft terry feel is gentle after a wash. Keep a second towel in rotation so one is always clean and dry."],
    features: ["Bold multi-colour stripes", "Hides everyday marks well", "Pink border and embroidered bear", "Soft cotton terry feel", "Packed and ready to gift"],
    suits: "Good for the first bath, as a baby shower gift and for the hospital bag.",
    fit: "One size. Message us on WhatsApp if you would like the exact measurements.",
    faq: [
      ["Is this colour always available?", "This listing is for one colour. Message us on WhatsApp and we will confirm stock before dispatch, since orders are confirmed with you before they ship."],["Can I send it as a gift?", "Yes. Tell us the delivery address on WhatsApp. If the gift is for someone in Lahore, paid and confirmed orders are delivered the same day."]
    ]
  },
  "baby-towel-karhai-sky-blue": {
    meta: "Baby Towel Karhai Sky Blue: soft baby towel in light blue cotton terry with a gold jacquard border band. Rs. 700. Same-day delivery in Lahore after advance payment.",
    about: ["The Baby Towel Karhai Sky Blue is a soft baby towel in light blue cotton terry with a gold jacquard border band.", "Its simple design suits both boys and girls, and the towelling feel is gentle for bath time and drying after a wash."],
    features: ["Cotton terry", "a gold jacquard border band", "Suits boys and girls"],
    suits: "A nice towel for after bath time and an easy gift for a baby shower.",
    fit: "One size. Message us on WhatsApp if you would like the exact measurements.",
    faq: [["Can I send it as a gift?", "Yes. Tell us the delivery address on WhatsApp. If the gift is for someone in Lahore, paid and confirmed orders are delivered the same day."]]
  },
  "baby-towel-karhai-rose": {
    meta: "Baby Towel Karhai Rose: soft baby towel in dusty rose cotton terry with an embroidered teddy. Rs. 700. Same-day delivery in Lahore after advance payment.",
    about: ["The Baby Towel Karhai Rose is a soft baby towel in dusty rose cotton terry with an embroidered teddy.", "Its simple design suits both boys and girls, and the towelling feel is gentle for bath time and drying after a wash."],
    features: ["Cotton terry", "an embroidered teddy", "Suits boys and girls"],
    suits: "A nice towel for after bath time and an easy gift for a baby shower.",
    fit: "One size. Message us on WhatsApp if you would like the exact measurements.",
    faq: [["Can I send it as a gift?", "Yes. Tell us the delivery address on WhatsApp. If the gift is for someone in Lahore, paid and confirmed orders are delivered the same day."]]
  },
  "baby-suit-yellow-striped": {
    meta: "Baby Suit Yellow Striped 5 Pcs from MBG: a 5 pcs set from the Born Baby Collection in yellow stripes, on a hanger card. Rs. 1,700. Same-day delivery in Lahore after advance payment.",
    about: ["The Baby Suit Yellow Striped 5 Pcs is a 5 pcs set from MBG's Born Baby Collection, in yellow stripes. It comes on a hanger card, ready to gift.", "A complete set in one pack is an easy choice for a baby shower, a hospital visit or a welcome-home outfit."],
    features: ["MBG Born Baby Collection", "5 pcs set in one pack", "Yellow stripes", "On a hanger card, ready to gift"],
    suits: "A ready-made set for the first outfit, a baby shower gift or a hospital visit.",
    fit: "Sizes: message us on WhatsApp and we will confirm the sizes available before you order.",
    faq: [["Which sizes are available?", "Message us on WhatsApp and we will confirm the available sizes before you order."], ["Can I send it as a gift?", "Yes. Tell us the delivery address on WhatsApp. If the gift is for someone in Lahore, paid and confirmed orders are delivered the same day."]]
  },
  "baby-suit-blue-striped": {
    meta: "Baby Suit Blue Striped 5 Pcs from MBG: a 5 pcs set from the Born Baby Collection in blue stripes, on a hanger card. Rs. 1,700. Same-day delivery in Lahore after advance payment.",
    about: ["The Baby Suit Blue Striped 5 Pcs is a 5 pcs set from MBG's Born Baby Collection, in blue stripes. It comes on a hanger card, ready to gift.", "A complete set in one pack is an easy choice for a baby shower, a hospital visit or a welcome-home outfit."],
    features: ["MBG Born Baby Collection", "5 pcs set in one pack", "Blue stripes", "On a hanger card, ready to gift"],
    suits: "A ready-made set for the first outfit, a baby shower gift or a hospital visit.",
    fit: "Sizes: message us on WhatsApp and we will confirm the sizes available before you order.",
    faq: [["Which sizes are available?", "Message us on WhatsApp and we will confirm the available sizes before you order."], ["Can I send it as a gift?", "Yes. Tell us the delivery address on WhatsApp. If the gift is for someone in Lahore, paid and confirmed orders are delivered the same day."]]
  },
  "baby-suit-mint-prince": {
    meta: "Baby Suit Mint Prince 5 Pcs from MBG: a 5 pcs set from the Born Baby Collection in mint with a Prince design, on a hanger card. Rs. 1,700. Same-day delivery in Lahore after advance payment.",
    about: ["The Baby Suit Mint Prince 5 Pcs is a 5 pcs set from MBG's Born Baby Collection, in mint with a Prince design. It comes on a hanger card, ready to gift.", "A complete set in one pack is an easy choice for a baby shower, a hospital visit or a welcome-home outfit."],
    features: ["MBG Born Baby Collection", "5 pcs set in one pack", "Mint with a Prince design", "On a hanger card, ready to gift"],
    suits: "A ready-made set for the first outfit, a baby shower gift or a hospital visit.",
    fit: "Sizes: message us on WhatsApp and we will confirm the sizes available before you order.",
    faq: [["Which sizes are available?", "Message us on WhatsApp and we will confirm the available sizes before you order."], ["Can I send it as a gift?", "Yes. Tell us the delivery address on WhatsApp. If the gift is for someone in Lahore, paid and confirmed orders are delivered the same day."]]
  },
  "baby-suit-beige-prince": {
    meta: "Baby Suit Beige Prince 5 Pcs from MBG: a 5 pcs set from the Born Baby Collection in beige with a Prince design, on a hanger card. Rs. 1,700. Same-day delivery in Lahore after advance payment.",
    about: ["The Baby Suit Beige Prince 5 Pcs is a 5 pcs set from MBG's Born Baby Collection, in beige with a Prince design. It comes on a hanger card, ready to gift.", "A complete set in one pack is an easy choice for a baby shower, a hospital visit or a welcome-home outfit."],
    features: ["MBG Born Baby Collection", "5 pcs set in one pack", "Beige with a Prince design", "On a hanger card, ready to gift"],
    suits: "A ready-made set for the first outfit, a baby shower gift or a hospital visit.",
    fit: "Sizes: message us on WhatsApp and we will confirm the sizes available before you order.",
    faq: [["Which sizes are available?", "Message us on WhatsApp and we will confirm the available sizes before you order."], ["Can I send it as a gift?", "Yes. Tell us the delivery address on WhatsApp. If the gift is for someone in Lahore, paid and confirmed orders are delivered the same day."]]
  }
};
