(() => {
const S = SITE, P = PRODUCTS, C = CATEGORIES;
const $ = (s, r = document) => r.querySelector(s), $$ = (s, r = document) => [...r.querySelectorAll(s)];
const BASE = window.BASE || "/";
P.forEach((p) => { p.images = (p.images || []).map((u) => (/^(https?:|\/|data:)/.test(u) ? u : BASE + u)); });
const rt = (u) => { const m = /^([^?#]*)([?#].*)?$/.exec(u); const k = m[1].replace(/^\.?\//, ""); if (!(window.ROUTES && ROUTES[k])) return u; const r = ROUTES[k]; return (window.LOCAL ? BASE + (r === "/" ? "index.html" : r === "/404.html" ? "404.html" : r.slice(1) + "index.html") : r) + (m[2] || ""); };
const fixAnchors = (root = document) => !root ? 0 : $$('a[href*=".html"]', root).forEach((a) => { const h = a.getAttribute("href"); if (h && !/^(https?:|mailto:|tel:|#)/.test(h)) a.setAttribute("href", rt(h)); });
new MutationObserver((ms) => ms.forEach((m) => m.addedNodes.forEach((n) => { if (n.nodeType === 1) { if (n.matches && n.matches('a[href*=".html"]')) fixAnchors(n.parentNode); else fixAnchors(n); } }))).observe(document.documentElement, { childList: true, subtree: true });
const fmt = (n) => `${S.currency} ${String(n).replace(/\B(?=(\d{3})+(?!\d))/g, ",")}`;
const load = (k, d) => { try { return JSON.parse(localStorage.getItem(k)) ?? d; } catch { return d; } };
const save = (k, v) => localStorage.setItem(k, JSON.stringify(v));
const unit = (p) => p.sale || p.price, getP = (s) => P.find((p) => p.slug === s), getC = (s) => C.find((c) => c.slug === s);
const esc = (s) => String(s).replace(/[&<>"']/g, (m) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[m]));
const MAXQ = 20; const _rawCart = Array.isArray(load("lb_cart", [])) ? load("lb_cart", []) : []; let cart = _rawCart.filter((i) => i && typeof i.slug === "string" && getP(i.slug)).map((i) => ({ ...i, qty: Math.min(MAXQ, Math.max(1, Math.floor(+i.qty) || 1)) })), wish = load("lb_wish", []);
["lb_contact", "lb_last_order", "lb_seq"].forEach((k) => localStorage.removeItem(k)); // privacy: older versions kept these in shared storage
const sget = (k) => { try { return JSON.parse(sessionStorage.getItem(k)); } catch { return null; } }, sset = (k, v) => { try { sessionStorage.setItem(k, JSON.stringify(v)); } catch (x) {} };
const PHD = S.phoneDisplay || S.phone;
const detail = (list = cart) => list.map((i) => ({ ...i, p: getP(i.slug) })).filter((i) => i.p);
const totals = (list = cart) => { const d = detail(list), subtotal = d.reduce((s, i) => s + unit(i.p) * i.qty, 0), savings = d.reduce((s, i) => s + (i.p.price - unit(i.p)) * i.qty, 0), delivery = !subtotal || subtotal >= S.freeOver ? 0 : S.delivery; return { subtotal, savings, delivery, total: subtotal + delivery, count: d.reduce((s, i) => s + i.qty, 0) }; };
const toast = (m) => { let c = $("#toasts"); if (!c) { document.body.insertAdjacentHTML("beforeend", '<div id="toasts" class="toast-container position-fixed bottom-0 start-50 translate-middle-x p-3" style="z-index:2000"></div>'); c = $("#toasts"); }
  const el = document.createElement("div"); el.className = "toast align-items-center text-bg-dark border-0"; el.setAttribute("role", "status"); el.innerHTML = `<div class="d-flex"><div class="toast-body">${esc(m)}</div><button type="button" class="btn-close btn-close-white me-2 m-auto" data-bs-dismiss="toast" aria-label="Close"></button></div>`;
  c.append(el); el.addEventListener("hidden.bs.toast", () => el.remove()); new bootstrap.Toast(el, { delay: 2200 }).show(); };
const persist = () => { save("lb_cart", cart); save("lb_wish", wish); badges(); }; if (_rawCart.length !== cart.length) setTimeout(() => { persist(); toast("Some items in your bag are no longer available and were removed"); }, 900);
function fly(src) {
  const t = $("#cartBtn"); if (!src || !t || !src.getBoundingClientRect || !src.animate) return Promise.resolve();
  const a = src.getBoundingClientRect(), b = t.getBoundingClientRect(), f = document.createElement("div"); f.className = "fly";
  f.style.cssText = `left:${a.left}px;top:${a.top}px;width:${a.width}px;height:${a.height}px`; f.innerHTML = src.innerHTML; document.body.append(f);
  const an = f.animate([{ transform: "translate(0,0) scale(1)", opacity: 1 }, { transform: `translate(${b.left + b.width / 2 - a.left - a.width / 2}px,${b.top + b.height / 2 - a.top - a.height / 2}px) scale(.06)`, opacity: .5 }], { duration: 650, easing: "cubic-bezier(.55,0,.7,.1)" });
  return an.finished.then(() => f.remove(), () => f.remove());
}
const addToCart = (slug, size, color, qty = 1, src) => {
  const i = cart.find((x) => x.slug === slug && x.size === size && x.color === color); i ? (i.qty = Math.min(MAXQ, i.qty + qty)) : cart.push({ slug, size, color, qty: Math.min(MAXQ, qty) }); persist();
  if (!src) return toast("Added to your bag");
  fly(src).then(() => { const b = $("#cartBadge"); if (b) { b.classList.remove("bump"); void b.offsetWidth; b.classList.add("bump"); } if (!["cart", "checkout"].includes(document.body.dataset.page)) bootstrap.Offcanvas.getOrCreateInstance($("#cartDrawer")).show(); });
};
document.addEventListener("submit", (e) => { if (e.target.hasAttribute && e.target.hasAttribute("data-nosubmit")) e.preventDefault(); });
window.LB = { rt, fmt, unit, getP, esc, addToCart, matches: (p, q) => matches(p, q) };
function drawCart() {
  const el = $("#cartDrawerBody"); if (!el) return; const d = detail(), t = totals();
  el.innerHTML = d.length ? `<div class="fs-bar ${t.subtotal >= S.freeOver ? "done" : ""}"><div class="fs-msg"><i class="bi ${t.subtotal >= S.freeOver ? "bi-gift-fill" : "bi-gift"}"></i><span>${t.subtotal >= S.freeOver ? "This order gets free delivery" : `Add <b>${fmt(S.freeOver - t.subtotal)}</b> more for free delivery`}</span></div><div class="fs-track"><span style="width:${Math.min(100, (t.subtotal / S.freeOver) * 100)}%"></span><i class="bi bi-truck"></i></div></div>`
    + '<ul class="list-group list-group-flush">' + d.map((i, k) => `<li class="list-group-item dr-item d-flex gap-3"><div style="width:72px;flex:none">${img(i.p)}</div><div class="flex-grow-1 small"><a href="product-${i.slug}.html" class="fw-semibold text-dark">${esc(i.p.name)}</a><div class="text-muted">${i.size} · ${i.color}</div>
      <div class="d-flex align-items-center justify-content-between mt-2"><div class="input-group input-group-sm" style="width:96px"><button class="btn btn-outline-dark px-2" data-dq="${k}:-1">−</button><span class="form-control text-center px-0">${i.qty}</span><button class="btn btn-outline-dark px-2" data-dq="${k}:1">+</button></div><strong>${fmt(unit(i.p) * i.qty)}</strong></div>
      <button class="btn btn-link btn-sm text-muted p-0 mt-1" data-drm="${k}">Remove</button></div></li>`).join("") + "</ul>"
    : `<div class="text-center py-4 text-muted">${window.WinterArt ? WinterArt.emptyBag() : '<i class="bi bi-bag fs-1"></i>'}<p class="mt-3 mb-1 fw-semibold text-dark">Your bag is empty</p><p class="small mb-3">Warm towels and soft sets are waiting for you.</p><a href="shop.html" class="btn btn-dark">Start shopping</a></div>`;
  $("#cartDrawerFoot").innerHTML = d.length ? `<div class="d-flex justify-content-between mb-1"><span>Subtotal</span><strong>${fmt(t.subtotal)}</strong></div><p class="small text-muted">Delivery calculated at checkout.</p><a class="btn btn-dark w-100 mb-2" href="checkout.html">Checkout</a><a class="btn btn-outline-dark w-100" href="cart.html">View bag</a>${S.phone ? `<p class="small text-muted text-center mt-3 mb-0">Prefer to call? <a href="tel:${S.phone}" class="text-dark">${PHD}</a></p>` : ""}` : "";
}
document.addEventListener("click", (e) => {
  if (e.target.closest("#copyOrd")) { const t = $("#ordId").textContent; (navigator.clipboard ? navigator.clipboard.writeText(t) : Promise.reject()).then(() => toast("Order reference copied"), () => toast("Select and copy the reference manually")); return; }
  if (e.target.closest("#clearOrder")) { sessionStorage.removeItem("lb_last_order"); location.reload(); return; }
  if (e.target.closest("[data-qo]")) return quickOrder(cart.slice(), true);
  const q = e.target.closest("[data-dq]"), r = e.target.closest("[data-drm]");
  if (q) { const [k, v] = q.dataset.dq.split(":"); cart[k].qty = Math.min(MAXQ, Math.max(1, cart[k].qty + +v)); persist(); }
  if (r) { cart.splice(+r.dataset.drm, 1); persist(); }
});
const toggleWish = (slug) => { wish = wish.includes(slug) ? wish.filter((x) => x !== slug) : [...wish, slug]; persist(); $$(`[data-wish="${slug}"]`).forEach((b) => { const on = wish.includes(slug); b.classList.toggle("on", on); b.setAttribute("aria-pressed", on); const i = $("i", b); if (i) i.className = `bi ${on ? "bi-heart-fill" : "bi-heart"}`; }); };
function badges() { if (typeof drawCart === 'function') drawCart(); const n = totals().count; [["#cartBadge", n], ["#cartBadgeM", n], ["#wishBadge", wish.length]].forEach(([s, v]) => { const e = $(s); if (e) { e.textContent = v; e.classList.toggle("d-none", !v); } }); }

/* ---------- shared UI ---------- */
const img = FX.img;
const waAsk = (p) => (S.whatsapp ? `https://wa.me/${S.whatsapp}?text=${encodeURIComponent("Hello! Please share the price and available sizes of: " + p.name)}` : "contact.html");
const price = (p) => p.ask ? "<strong>Price on request</strong>" : p.sale ? `<strong>${fmt(p.sale)}</strong> <s class="text-muted small ms-1">${fmt(p.price)}</s>` : `<strong>${fmt(p.price)}</strong>`;
const off = (p) => (p.sale ? Math.round((1 - p.sale / p.price) * 100) : 0);
const waProd = (p) => (S.whatsapp ? `https://wa.me/${S.whatsapp}?text=${encodeURIComponent("Hello! I want to order: " + p.name)}` : "contact.html");
const swatches = (p) => { const f = (typeof FAMILIES !== "undefined" ? FAMILIES : []).find((x) => x.label === "Colour" && x.items.some((i) => i[0] === p.slug)); if (!f || f.items.length < 2) return ""; return `<div class="pc-sw" role="group" aria-label="Other colours">${f.items.filter((i) => i[1] !== "Assorted").slice(0, 6).map(([sl, lb]) => { const q = getP(sl); if (!q) return ""; const c = lb === "Multi stripe" ? "conic-gradient(#3F6FC4,#D8342F,#222,#3F6FC4)" : (COLORS[q.colors[0]] || "#ddd"); return `<a class="pc-dot ${sl === p.slug ? "on" : ""}" href="product-${sl}.html" title="${esc(lb)}" aria-label="${esc(lb)}" style="background:${c}"></a>`; }).join("")}</div>`; };
const card = (p, eager) => { const one = p.sizes.length === 1, off = p.sale ? Math.round((1 - p.sale / p.price) * 100) : 0, cat = (getC(p.category) || {}).name || "";
  return `<div class="col rv"><article class="pcard h-100"><div class="pc-img"><a href="product-${p.slug}.html" aria-label="${esc(p.name)}"><div class="ratio ratio-45"><div>${FX.art(p, 0, 640, { eager: eager === true })}</div>${p.images[1] ? `<div class="alt">${FX.art(p, 1, 640, { defer: true })}</div>` : ""}</div></a>
  ${off ? `<span class="pc-badge sale">-${off}%</span>` : p.isNew ? '<span class="pc-badge">New</span>' : ""}${!p.stock ? '<span class="pc-out">Sold out</span>' : ""}
  <button class="heart ${wish.includes(p.slug) ? "on" : ""}" data-wish="${p.slug}" aria-label="Save ${esc(p.name)} to wishlist" aria-pressed="${wish.includes(p.slug)}"><i class="bi ${wish.includes(p.slug) ? "bi-heart-fill" : "bi-heart"}"></i></button>
  ${p.stock && !p.ask ? `<button type="button" class="pc-qv" data-qv="${p.slug}" aria-label="Quick view ${esc(p.name)}"><i class="bi bi-eye me-1"></i>Quick view</button>` : ""}</div>
  <div class="pc-b"><span class="pc-cat">${p.brand ? esc(p.brand) + " · " : ""}${esc(cat)}</span><h3 class="pc-n"><a href="product-${p.slug}.html" class="pname">${esc(p.name)}</a></h3>
  <div class="pc-meta">${esc(p.material)} · ${one ? (p.sizes[0] === "One Size" ? "One size" : esc(p.sizes[0])) : p.sizes.join(" / ")}</div>${swatches(p)}
  <div class="pc-price">${p.ask ? "<strong>Price on request</strong>" : p.sale ? `<strong>${fmt(p.sale)}</strong><s>${fmt(p.price)}</s><em>Save ${fmt(p.price - p.sale)}</em>` : `<strong>${fmt(p.price)}</strong>`}</div>
  <div class="pc-act">${p.ask ? `<a class="pc-btn" href="${waAsk(p)}" target="_blank" rel="noopener"><i class="bi bi-whatsapp me-1"></i>Ask for price</a>` : p.stock ? (one && p.colors.length === 1 ? `<button class="pc-btn" data-qa="${p.slug}|${p.sizes[0]}"><i class="bi bi-bag-plus me-1"></i>Add to cart</button>` : `<a class="pc-btn" href="product-${p.slug}.html">Choose options</a>`) : '<button class="pc-btn" disabled>Sold out</button>'}<a class="pc-wa" href="${waProd(p)}" target="_blank" rel="noopener" aria-label="Order ${esc(p.name)} on WhatsApp"><i class="bi bi-whatsapp"></i></a></div></div></article></div>`; };
const grid = (list, eagerN = 0) => list.map((p, i) => card(p, i < eagerN)).join("");
const by = (g) => C.filter((c) => c.group === g), links = (a) => a.map((c) => `<a href="category-${c.slug}.html">${c.name}</a>`).join("");
const mega = (label, href, groups) => `<li class="nav-item dropdown mega-dd"><a href="${href}" class="nav-link-x dropdown-toggle" data-bs-display="static" aria-expanded="false">${label} <i class="bi bi-chevron-down small"></i></a><ul class="dropdown-menu mega simple border-0 shadow list-unstyled">${groups.map((g) => getC(g)).filter(Boolean).map((c) => `<li><a class="dropdown-item" href="category-${c.slug}.html">${c.name}</a></li>`).join("")}<li><hr class="dropdown-divider"></li><li><a class="dropdown-item fw-semibold" href="${href}">View all</a></li></ul></li>`;
const megaCols = () => { const col = (title, parent, slugs, more) => `<div class="mc-col"><div class="mc-h">${parent ? `<a href="category-${parent}.html">${title}</a>` : title}</div>${slugs.map((g) => getC(g)).filter(Boolean).map((c) => `<a class="dropdown-item" href="category-${c.slug}.html">${c.name}</a>`).join("")}${more ? `<a class="dropdown-item mc-all" href="category-${parent}.html">View all</a>` : ""}</div>`; return `<li class="nav-item dropdown mega-dd"><a href="shop.html" class="nav-link-x dropdown-toggle" data-bs-display="static" aria-expanded="false">Collections <i class="bi bi-chevron-down small"></i></a><div class="dropdown-menu mega-wide border-0 shadow">${col("Baby Towels", "baby-towels", ["bath-towels", "roll-towels", "embroidered-towels", "multicolor-towels"], true)}${col("Baby Vests", "baby-vests", ["colour-vests", "xl-xxl-vests"], true)}${col("Clothing", null, ["baby-rompers", "baby-clothing", "newborn-essentials", "hospital-bag"])}${col("More", null, ["gift-sets", "bath-essentials", "summer-collection", "new-arrivals", "sale"])}</div></li>`; };
const mega2 = (label, parent, subs) => `<li class="nav-item dropdown mega-dd"><a href="category-${parent}.html" class="nav-link-x dropdown-toggle" data-bs-display="static" aria-expanded="false">${label} <i class="bi bi-chevron-down small"></i></a><ul class="dropdown-menu mega simple border-0 shadow list-unstyled">${subs.map((g) => getC(g)).filter(Boolean).map((c) => `<li><a class="dropdown-item" href="category-${c.slug}.html">${c.name}</a></li>`).join("")}<li><hr class="dropdown-divider"></li><li><a class="dropdown-item fw-semibold" href="category-${parent}.html">View all ${label.toLowerCase()}</a></li></ul></li>`;
/* Picture shown for a collection tile. Without this, every collection that starts with the 5 Pcs Gift Pack repeats the same photo. */
const TILE_ART = { "baby-towels": "baby-towel-embroidery", "baby-rompers": "bodysuit-rose-white", "bath-essentials": "baby-towel-karhai-brown", "baby-clothing": "baby-suit-yellow-striped", "newborn-essentials": "super-soft-shawl-karhai-pink-bear", "gift-sets": "gift-pack-5pc-mbg" };
function fillArt(root = document) { $$("[data-cat-art]", root).forEach((e) => { if (e.dataset.done) return; const s = e.dataset.catArt, p = (TILE_ART[s] && P.find((x) => x.slug === TILE_ART[s] && x.images && x.images.length)) || P.find((x) => inCat(x, s) && x.images && x.images.length); e.dataset.done = 1; if (p) { e.innerHTML = e.classList.contains("cc-img") ? FX.art(p, 0, 400) : `<div>${FX.art(p, 0, 640)}</div>`; return; } if (e.classList.contains("cc-img")) return; e.innerHTML = ""; const ba = e.closest(".banner-art"); if (ba) { ba.remove(); return; } const t = e.closest("a"); if (t) t.classList.add("noimg"); }); }
function fillProd(root = document) { /* retained for compatibility */ return; $$("[data-prod-art]", root).forEach((e) => { if (e.dataset.done) return; const p = getP(e.dataset.prodArt); if (p) { e.innerHTML = `<div>${FX.art(p, 0, 640, "meet")}</div>`; e.dataset.done = 1; } }); }
function chrome() {
  document.body.insertAdjacentHTML("afterbegin", FX.defs);
  const top = [["Home", "index.html"], ["Shop All", "shop.html"], ["Delivery all over Pakistan", "delivery-areas.html"], ["New Arrivals", "category-new-arrivals.html"], ["Sale", "category-sale.html"], ["Our Story", "info-our-story.html"], ["Blog", "blog.html"], ["Size Guide", "size-guide.html"]];
  $("#site-header").innerHTML = `<div class="annc" aria-label="Store announcements"><div class="annc-track">${[1, 2, 3, 4].map(() => [S.tagline, "The Winter Edit: warm towels and sets for first snow", `Free delivery over ${S.currency} ${S.freeOver}`, "Same-day delivery in Lahore", "Order WhatsApp par karein", "7-day exchange"].concat(S.phone ? [`Call or WhatsApp ${PHD}`] : []).map((x) => `<span>${x}</span>`).join("")).join("")}</div></div>
  <header class="sticky-nav site-h"><div class="container h-inner">
    <button class="icon-btn d-lg-none" data-bs-toggle="offcanvas" data-bs-target="#mnav" aria-label="Open menu"><i class="bi bi-list fs-3"></i></button>
    <a href="index.html" class="logo" aria-label="${S.name} – home"><img class="logo-img" src="${BASE}assets/images/logo-mark.png" width="48" height="48" alt=""><span class="logo-t">${S.name}</span></a>
    <ul class="main-menu list-unstyled d-none d-lg-flex mb-0 align-items-center"><li><a class="nav-link-x" href="index.html">Home</a></li>${megaCols()}<li><a class="nav-link-x" href="delivery-areas.html">Delivery</a></li><li><a class="nav-link-x nav-sale" href="category-sale.html">Sale</a></li><li><a class="nav-link-x" href="blog.html">Blog</a></li><li><a class="nav-link-x" href="info-our-story.html">About</a></li><li><a class="nav-link-x" href="contact.html">Contact</a></li></ul>
    <form class="search-form d-none d-xxl-flex ms-auto"><div class="search-pill"><i class="bi bi-search"></i><input name="q" placeholder="Search products" aria-label="Search products"></div></form>
    <div class="h-icons">${S.phone ? `<a class="icon-btn d-none d-md-grid" href="tel:${S.phone}" aria-label="Call us" title="Call ${PHD}"><i class="bi bi-telephone"></i></a>` : ""}<button class="icon-btn d-xxl-none" id="searchBtn" aria-label="Search"><i class="bi bi-search"></i></button>
      <a class="icon-btn d-none d-sm-block" href="track-order.html" aria-label="Track order" title="Track order"><i class="bi bi-box-seam"></i></a>
      <a class="icon-btn" href="shop.html?wishlist=1" aria-label="Wishlist"><i class="bi bi-heart"></i><span id="wishBadge" class="badge rounded-pill text-bg-dark d-none"></span></a>
      <button class="icon-btn cart-btn" id="cartBtn" data-bs-toggle="offcanvas" data-bs-target="#cartDrawer" aria-label="Open bag"><i class="bi bi-bag"></i><span id="cartBadge" class="badge rounded-pill text-bg-dark d-none"></span></button></div></div>
    <div id="searchBar" class="d-none"><form class="container pb-3 search-form"><div class="input-group"><input name="q" class="form-control" placeholder="Search for products"><button class="btn btn-dark">Search</button></div></form></div></header>
  <div class="offcanvas offcanvas-start" id="mnav" style="max-width:340px"><div class="offcanvas-header"><span class="serif fs-5"><img src="${BASE}assets/images/logo-mark.png" width="36" height="36" alt="" class="me-2 rounded-circle">${S.name}</span><button class="btn-close" data-bs-dismiss="offcanvas"></button></div><div class="offcanvas-body">
    <form class="mb-3 search-form"><input name="q" class="form-control" placeholder="Search"></form>
    <div class="list-group list-group-flush mb-3"><a class="list-group-item bg-transparent" href="index.html">Home</a><button class="list-group-item bg-transparent mnav-tg collapsed" type="button" data-bs-toggle="collapse" data-bs-target="#mnavCol" aria-expanded="false" aria-controls="mnavCol"><span>Collections</span><i class="bi bi-chevron-down" aria-hidden="true"></i></button><div class="collapse mnav-sub" id="mnavCol"><a href="shop.html">All products</a><small>Shop by product</small>${C.filter((c) => !c.sub && c.group !== "collections").map((c) => `<a href="category-${c.slug}.html">${c.name}</a>`).join("")}<small>Shop by collection</small>${by("collections").filter((c) => !["new-arrivals", "sale"].includes(c.slug)).map((c) => `<a href="category-${c.slug}.html">${c.name}</a>`).join("")}</div>${top.slice(2).map(([l, h]) => `<a class="list-group-item bg-transparent" href="${h}">${l}</a>`).join("")}<a class="list-group-item bg-transparent" href="track-order.html">Track Order</a><a class="list-group-item bg-transparent" href="contact.html">Contact</a></div>
    </div></div>
  <div class="offcanvas offcanvas-end" id="cartDrawer" tabindex="-1" style="max-width:400px"><div class="offcanvas-header border-bottom"><h5 class="serif mb-0">Your bag</h5><button class="btn-close" data-bs-dismiss="offcanvas"></button></div><div class="offcanvas-body" id="cartDrawerBody"></div><div class="p-3 border-top" id="cartDrawerFoot"></div></div>`;
  const L = (a) => a.map(([t, h]) => `<a href="${h}">${t}</a>`).join("");
  $("#site-footer").innerHTML = `<section class="cta-band"><div class="container"><h3>Need help choosing a size?</h3><a class="btn btn-dark px-4" ${S.whatsapp ? `target="_blank" rel="noopener"` : ""} href="${S.whatsapp ? `https://wa.me/${S.whatsapp}?text=${encodeURIComponent("Hi! I need help choosing a size.")}` : "contact.html"}"><i class="bi bi-whatsapp me-2"></i>Chat with us</a></div></section><footer class="footer"><div class="container"><div class="foot-brand"><img src="${BASE}assets/images/logo-mark.png" width="64" height="64" alt=""><div><b>${S.name}</b><span>${S.tagline}</span></div></div><div class="row g-4 pb-4">
    <div class="col-lg-3 col-6"><h5 class="serif">Shop</h5>${L([["Shop All", "shop.html"]].concat(C.filter((c) => !c.sub).map((c) => [c.name, `category-${c.slug}.html`])))}</div>
    <div class="col-lg-3 col-6"><h5 class="serif">Help</h5>${L([["Contact Us", "contact.html"], ["Track Your Order", "track-order.html"], ["Size Guide", "size-guide.html"], ["FAQs", "info-faqs.html"], ["Delivery all over Pakistan", "delivery-areas.html"], ["Same-Day Delivery Lahore", "same-day-delivery.html"], ["Shipping Policy", "info-shipping.html"], ["Return Policy", "info-returns.html"]])}</div>
    <div class="col-lg-3 col-6"><h5 class="serif">About</h5>${L([["Our Story", "info-our-story.html"], ["Fabric & Care", "info-quality.html"], ["Blog", "blog.html"], ["Reviews", "reviews.html"], ["Privacy Policy", "info-privacy.html"], ["Terms & Conditions", "info-terms.html"]])}</div>
    <div class="col-lg-3 col-6"><h5 class="serif">Contact</h5><a href="${S.whatsapp ? `https://wa.me/${S.whatsapp}` : "contact.html"}"><i class="bi bi-whatsapp me-2"></i>WhatsApp</a>${S.phone ? `<a href="tel:${S.phone}"><i class="bi bi-telephone me-2"></i>${PHD}</a>` : ""}${S.email ? `<a href="mailto:${S.email}"><i class="bi bi-envelope me-2"></i>${S.email}</a>` : ""}${S.instagram ? `<a href="${S.instagram}" target="_blank" rel="noopener"><i class="bi bi-instagram me-2"></i>Instagram</a>` : ""}${S.facebook ? `<a href="${S.facebook}" target="_blank" rel="noopener"><i class="bi bi-facebook me-2"></i>Facebook</a>` : ""}${S.tiktok ? `<a href="${S.tiktok}" target="_blank" rel="noopener"><i class="bi bi-tiktok me-2"></i>TikTok</a>` : ""}${S.youtube ? `<a href="${S.youtube}" target="_blank" rel="noopener"><i class="bi bi-youtube me-2"></i>YouTube</a>` : ""}</div></div>
    <div class="border-top border-secondary py-3 d-flex flex-wrap justify-content-between gap-2 small opacity-75"><span>© ${new Date().getFullYear()} ${S.name}. All rights reserved.</span><span class="pay">${(S.payments || ["Advance Payment"]).map((x) => `<b>${x}</b>`).join("")}</span></div></div></footer>`;
  const go = (e) => { e.preventDefault(); const q = e.target.q.value.trim(); if (q) location.href = rt("shop.html") + `?q=${encodeURIComponent(q)}`; };
  $("#searchBtn").onclick = () => { $("#searchBar").classList.toggle("d-none"); $("#searchBar input").focus(); };
  document.body.insertAdjacentHTML("beforeend", `<nav class="bottom-nav d-lg-none"><a href="index.html"><i class="bi bi-house"></i>Home</a><a href="shop.html"><i class="bi bi-grid"></i>Shop</a><button id="bnSearch"><i class="bi bi-search"></i>Search</button><a href="shop.html?wishlist=1"><i class="bi bi-heart"></i>Wishlist</a><button data-bs-toggle="offcanvas" data-bs-target="#cartDrawer"><i class="bi bi-bag"></i>Bag<span id="cartBadgeM" class="badge rounded-pill text-bg-dark d-none"></span></button></nav>`);
  $("#bnSearch").onclick = () => { scrollTo({ top: 0, behavior: "smooth" }); $("#searchBar").classList.remove("d-none"); $("#searchBar input").focus(); };
  $$(".search-form").forEach((f) => f.addEventListener("submit", go)); fillArt(); fillProd(); drawCart();
}
document.addEventListener("click", (e) => {
  const qv = e.target.closest("[data-qv]"); if (qv) { e.preventDefault(); return quickView(getP(qv.dataset.qv)); }
  const qa = e.target.closest("[data-qa]"); if (qa) { const [sl, sz] = qa.dataset.qa.split("|"), pp = getP(sl); return addToCart(sl, sz, pp.colors[0], 1, qa.closest(".pcard").querySelector(".pc-img")); }
  const w = e.target.closest("[data-wish]"); if (w) return toggleWish(w.dataset.wish);
});
function quickView(p) {
  if (!p) return;
  let m = $("#qv"); if (!m) { document.body.insertAdjacentHTML("beforeend", '<div class="modal fade" id="qv" tabindex="-1" aria-labelledby="qvT" aria-hidden="true"><div class="modal-dialog modal-lg modal-dialog-centered"><div class="modal-content qv-c"><button type="button" class="btn-close qv-x" data-bs-dismiss="modal" aria-label="Close"></button><div class="modal-body p-0" id="qvb"></div></div></div></div>'); m = $("#qv"); }
  const one = p.sizes.length === 1, imgs = (p.images || []).slice(0, 4), st = { size: one ? p.sizes[0] : "", color: p.colors.length === 1 ? p.colors[0] : "", qty: 1 }, cat = (getC(p.category) || {}).name || "", d = p.desc || "";
  const sw = (c) => `<button type="button" class="qv-sw" data-c="${esc(c)}" title="${esc(c)}" aria-label="${esc(c)}" style="--c:${(typeof COLORS !== "undefined" && COLORS[c]) || "#ddd"}"></button>`;
  $("#qvb").innerHTML = `<div class="qv-grid"><div class="qv-gal"><div class="qv-main ratio ratio-45"><div>${FX.art(p, 0, 1000)}</div></div>${imgs.length > 1 ? `<div class="qv-th">${imgs.map((u, i) => `<button type="button" class="${i ? "" : "on"}" data-i="${i}" aria-label="Photo ${i + 1}"><img src="${u}" alt=""></button>`).join("")}</div>` : ""}</div>
    <div class="qv-info"><span class="pc-cat">${esc(cat)}</span><h3 id="qvT">${esc(p.name)}</h3><div class="qv-price">${p.sale ? `<strong>${fmt(p.sale)}</strong><s>${fmt(p.price)}</s><em>-${off(p)}%</em>` : `<strong>${fmt(p.price)}</strong>`}</div>
    <p class="qv-desc">${esc(d.slice(0, 170))}${d.length > 170 ? "…" : ""}</p>
    ${p.colors.length > 1 ? `<div class="qv-l">Colour <b id="qvCl"></b></div><div class="qv-sws">${p.colors.map(sw).join("")}</div>` : ""}
    ${!one ? `<div class="qv-l">Size <b id="qvSl"></b></div><div class="qv-sz">${p.sizes.map((s) => `<button type="button" data-s="${esc(s)}">${esc(s)}</button>`).join("")}</div>` : ""}
    <div class="qv-buy"><div class="qv-qty"><button type="button" data-q="-1" aria-label="Fewer">−</button><span id="qvQ">1</span><button type="button" data-q="1" aria-label="More">+</button></div><button type="button" class="btn btn-navy flex-grow-1" id="qva"><i class="bi bi-bag-plus me-2"></i>Add to bag</button></div>
    <p class="qv-err" id="qvE" role="alert" hidden></p>
    <div class="qv-links"><a href="product-${p.slug}.html">View full details <i class="bi bi-arrow-right"></i></a><a href="${waProd(p)}" target="_blank" rel="noopener"><i class="bi bi-whatsapp"></i> Ask on WhatsApp</a></div></div></div>`;
  const body = $("#qvb"), err = (t) => { const e = $("#qvE"); e.textContent = t || ""; e.hidden = !t; };
  body.onclick = (e) => {
    const th = e.target.closest("[data-i]"), c = e.target.closest("[data-c]"), s = e.target.closest("[data-s]"), q = e.target.closest("[data-q]");
    if (th) { $$(".qv-th button", body).forEach((b) => b.classList.toggle("on", b === th)); $(".qv-main > div", body).innerHTML = FX.art(p, +th.dataset.i, 1000); }
    if (c) { st.color = c.dataset.c; $$(".qv-sw", body).forEach((b) => b.classList.toggle("on", b === c)); $("#qvCl").textContent = st.color; err(); }
    if (s) { st.size = s.dataset.s; $$(".qv-sz button", body).forEach((b) => b.classList.toggle("on", b === s)); $("#qvSl").textContent = st.size; err(); }
    if (q) { st.qty = Math.min(MAXQ, Math.max(1, st.qty + +q.dataset.q)); $("#qvQ").textContent = st.qty; }
  };
  $("#qva").onclick = () => { if (!st.color) return err("Please choose a colour."); if (!st.size) return err("Please choose a size."); const src = $(".qv-main", body); addToCart(p.slug, st.size, st.color, st.qty, src); bootstrap.Modal.getOrCreateInstance(m).hide(); };
  bootstrap.Modal.getOrCreateInstance(m).show();
}

/* ---------- listing (shop + category) ---------- */
const KW = { "bath-towels": "bath towel towels pata multi light dark terry", "roll-towels": "roll towel towels terry gift", "baby-towels": "baby towel towels embroidery jacquard jay card terry", "baby-vests": "vest vests baby colour white xl xxl clothes clothing", "baby-rompers": "romper rompers baby colour clothes clothing" };
const hay = (p) => `${p.name} ${(getC(p.category) || {}).name} ${KW[p.category] || ""} ${p.material} ${p.gender}`.toLowerCase();
const matches = (p, q) => q.toLowerCase().split(/\s+/).filter(Boolean).every((w) => hay(p).includes(w));

function listing() {
  const root = $("#listing"), cat = root.dataset.category, base = cat ? P.filter((p) => inCat(p, cat)) : P, sp = new URLSearchParams(location.search), wishOnly = !!sp.get("wishlist");
  const PER = 12, MAXP = Math.max(2000, Math.ceil(Math.max(...P.map(unit)) / 100) * 100), st = { q: sp.get("q") || "", sort: "new", max: MAXP, sale: sp.get("sale") === "1", size: sp.get("size") || "", color: "", stock: false, cols: 3, gender: ({ boys: "Boys", girls: "Girls" })[sp.get("for")] || "" }; let page = 1, lastKey = "";
  const sizes = [...new Set(base.flatMap((p) => p.sizes))];
  $("#pills").innerHTML = `<a class="pill ${cat ? "" : "on"}" href="shop.html">All</a>` + C.map((c) => `<a class="pill ${c.slug === cat ? "on" : ""}" href="category-${c.slug}.html">${c.name}</a>`).join("");
  const po = $("#pills .on"); if (po && po.offsetLeft > 240) $("#pills").scrollLeft = po.offsetLeft - 40;
  const fa = (id, t, body, open = true) => `<div class="accordion-item bg-transparent"><h3 class="accordion-header"><button class="accordion-button ${open ? "" : "collapsed"} py-3 px-0 bg-transparent shadow-none" type="button" data-bs-toggle="collapse" data-bs-target="#${id}" aria-expanded="${open}">${t}</button></h3><div id="${id}" class="accordion-collapse collapse ${open ? "show" : ""}"><div class="accordion-body px-0 pt-0">${body}</div></div></div>`;
  $("#filters").innerHTML = `<div class="accordion accordion-flush" id="facc">
   ${fa("fa1", "Search", '<input class="form-control" id="fq" placeholder="Search products" aria-label="Search products">')}
   ${fa("fa2", "Price", `<label class="form-label small d-flex justify-content-between mb-1">Up to <span id="fpv"></span></label><input type="range" class="form-range" id="fp" aria-label="Maximum price" min="300" max="${MAXP}" step="50">`)}
   ${fa("fa3", "Size", `<select class="form-select" id="fs" aria-label="Size"><option value="">All sizes</option>${sizes.map((s) => `<option>${s}</option>`).join("")}</select>`)}
   ${fa("fa4", "Offers", '<div class="form-check"><input class="form-check-input" type="checkbox" id="fsale"><label class="form-check-label" for="fsale">On sale only</label></div>')}
   ${fa("fa6", "Categories", `<div class="list-group list-group-flush">${C.map((c) => `<a class="list-group-item list-group-item-action d-flex justify-content-between align-items-center px-0 bg-transparent ${c.slug === cat ? "fw-bold" : ""}" href="category-${c.slug}.html">${c.name}<span class="badge text-bg-light rounded-pill">${P.filter((p) => inCat(p, c.slug)).length}</span></a>`).join("")}</div>`, false)}</div>`;
  const gb = $("#genderBar"); if (gb && base.some((p) => p.gender === "Boys") && base.some((p) => p.gender === "Girls")) { gb.classList.remove("d-none"); gb.innerHTML = `<div class="btn-group" role="group" aria-label="Shop for">${[["", "All"], ["Boys", "Boys"], ["Girls", "Girls"]].map(([v, t]) => `<button type="button" class="btn btn-outline-dark" data-for="${v}">${t}</button>`).join("")}</div>`; gb.onclick = (e) => { const b = e.target.closest("[data-for]"); if (!b) return; st.gender = b.dataset.for; sync(); draw(); }; }
  const sync = () => { $$("[data-for]").forEach((x) => x.classList.toggle("active", x.dataset.for === st.gender)); $("#fq").value = st.q; $("#fp").value = st.max; $("#fpv").textContent = "Rs. " + st.max; $("#fs").value = st.size; { const fsl = $("#fsale"); if (fsl) fsl.checked = st.sale; } $$("[data-c]").forEach((x) => x.classList.toggle("on", x.dataset.c === st.color)); };
  const pager = (pages) => { if (pages <= 1) return ""; const li = (n, l, dis, act, aria) => `<li class="page-item ${dis ? "disabled" : ""} ${act ? "active" : ""}"><button class="page-link" data-pg="${n}" aria-label="${aria || "Page " + l}" ${act ? 'aria-current="page"' : ""}>${l}</button></li>`; let h = li(page - 1, "‹", page === 1, false, "Previous page"); for (let i = 1; i <= pages; i++) h += li(i, i, false, i === page); return h + li(page + 1, "›", page === pages, false, "Next page"); };
  const draw = () => {
    const sz = st.size ? st.size.split(",") : null;
    const l = base.filter((p) => (!wishOnly || wish.includes(p.slug)) && unit(p) <= st.max && (!sz || p.sizes.some((s) => sz.includes(s))) && (!st.gender || p.gender === st.gender || p.gender === "Unisex") && (!st.color || p.colors.includes(st.color)) && (!st.stock || p.stock) && (!st.sale || p.sale) && matches(p, st.q));
    l.sort({ new: (a, b) => b.date - a.date, best: (a, b) => b.best - a.best || b.reviews - a.reviews, lo: (a, b) => (unit(a) || 1e9) - (unit(b) || 1e9), hi: (a, b) => unit(b) - unit(a) }[st.sort]);
    l.sort((a, b) => (b.stock > 0) - (a.stock > 0)); // sold-out items last
    const key = JSON.stringify([st.q, st.size, st.color, st.max, st.stock, st.sale, st.sort, st.gender]); if (key !== lastKey) { page = 1; lastKey = key; }
    const pages = Math.max(1, Math.ceil(l.length / PER)); if (page > pages) page = pages;
    $("#count").innerHTML = `<b>${l.length}</b> products`;
    $("#grid").className = "row g-3 g-md-4 row-cols-2 row-cols-md-3" + (st.cols === 4 ? " row-cols-xl-4" : "");
    $("#grid").innerHTML = l.length ? grid(l.slice((page - 1) * PER, page * PER), 2) : `<div class="col-12 text-center py-5"><i class="bi bi-search fs-1 text-muted"></i><h5 class="mt-3">${wishOnly ? "Your wishlist is empty" : "No products found"}</h5><p class="text-muted">Try removing a filter or searching for something else.</p><button class="btn btn-dark" data-x="all">Clear filters</button></div>`;
    $("#pager ul").innerHTML = pager(pages); $("#shown").textContent = l.length ? `Showing ${(page - 1) * PER + 1}–${Math.min(page * PER, l.length)} of ${l.length}` : "";
    const ch = []; if (st.q) ch.push(["q", `“${st.q}”`]); if (st.size) ch.push(["size", "Size: " + st.size]); if (st.color) ch.push(["color", st.color]); if (st.max < MAXP) ch.push(["max", `Under Rs. ${st.max}`]); if (st.stock) ch.push(["stock", "In stock"]); if (st.sale) ch.push(["sale", "On sale"]); if (st.gender) ch.push(["gender", "For: " + st.gender]);
    $("#chips").innerHTML = ch.map(([k, t]) => `<button class="chip-x" data-x="${k}">${esc(t)} <i class="bi bi-x"></i></button>`).join("") + (ch.length > 1 ? '<button class="btn btn-link btn-sm text-dark" data-x="all">Clear all</button>' : "");
  };
  root.addEventListener("click", (e) => {
    const g = e.target.closest("[data-pg]"); if (g) { page = +g.dataset.pg; draw(); scrollTo({ top: $("#grid").getBoundingClientRect().top + scrollY - 150, behavior: "smooth" }); return; }
    const x = e.target.closest("[data-x]"); if (!x) return; const k = x.dataset.x, R = { q: ["q", ""], size: ["size", ""], color: ["color", ""], max: ["max", MAXP], stock: ["stock", false], sale: ["sale", false], gender: ["gender", ""] };
    (k === "all" ? Object.values(R) : [R[k]]).forEach(([a, b]) => (st[a] = b)); sync(); draw(); });
  $("#fq").oninput = (e) => { st.q = e.target.value; draw(); };
  $("#fp").oninput = (e) => { st.max = +e.target.value; $("#fpv").textContent = "Rs. " + st.max; draw(); };
  $("#fs").onchange = (e) => { st.size = e.target.value; draw(); }; $("#fsale").onchange = (e) => { st.sale = e.target.checked; draw(); };
  $$("[data-c]").forEach((b) => b.onclick = () => { st.color = st.color === b.dataset.c ? "" : b.dataset.c; sync(); draw(); });
  $("#sort").onchange = (e) => { st.sort = e.target.value; draw(); };
  $$("[data-cols]").forEach((b) => b.onclick = () => { st.cols = +b.dataset.cols; $$("[data-cols]").forEach((x) => x.classList.toggle("active", x === b)); draw(); });
  sync(); draw();
}

/* ---------- product page ---------- */
const szTable = `<p class="mb-2">Not sure which size to choose? If your baby is between sizes, take the larger one.</p><p class="mb-0">Message your baby's age and weight on WhatsApp and we will suggest the right size.</p><p class="mt-2 mb-0"><a href="size-guide.html">Open the full size guide</a></p>`;
function eta() {
  const add = (d, n) => { const x = new Date(d); let k = 0; while (k < n) { x.setDate(x.getDate() + 1); if (x.getDay() !== 0) k++; } return x; };
  const f = (x) => x.toLocaleDateString("en-GB", { weekday: "short", day: "numeric", month: "short" }), t = new Date();
  return `${f(add(t, 2))} – ${f(add(t, 5))}`;
}
function pdp() {
  const root = $("#pdp"), p = getP(root.dataset.slug), out = !p.stock, st = { img: 0, size: p.sizes.length === 1 ? p.sizes[0] : "", color: p.colors[0], qty: 1 }, pc = off(p);
  const brand = p.brand || ({ honey: "Honey", rose: "Rose", mbg: "MBG" })[(p.slug.match(/(?:^|-)(honey|rose|mbg)(?:-|$)/) || [])[1]] || ""; const acc = (id, t, body, open) => `<div class="accordion-item"><h2 class="accordion-header"><button class="accordion-button ${open ? "" : "collapsed"}" data-bs-toggle="collapse" data-bs-target="#${id}">${t}</button></h2><div id="${id}" class="accordion-collapse collapse ${open ? "show" : ""}"><div class="accordion-body small">${body}</div></div></div>`;
  root.innerHTML = `<div class="row g-4 g-xl-5"><div class="col-lg-6"><div class="gal" id="gal"></div></div><div class="col-lg-6"><div class="pinfo">
    <h1 class="h3 mb-2 pd-title">${esc(p.title || p.name)}</h1><div class="small text-muted mb-2">${S.showRatings ? `<span class="text-warning">★</span> ${p.rating.toFixed(1)} (${p.reviews} reviews) · ` : ""}<span class="${out ? "text-danger" : "text-success"}"><i class="bi ${out ? "bi-x-circle" : "bi-check-circle"}"></i> ${out ? "Out of stock" : "In stock"}</span></div>
    <div class="small text-muted mb-2">SKU: ${p.sku} · <a class="text-muted text-decoration-underline" href="category-${p.category}.html">${esc((getC(p.category) || {}).name)}</a></div>
    <div class="pd-price d-flex align-items-baseline gap-2 flex-wrap"><span class="pd-now">${p.ask ? "Price on request" : fmt(unit(p))}</span>${p.sale ? `<s class="text-muted">${fmt(p.price)}</s><span class="badge-off static">-${pc}%</span><span class="small text-success">You save ${fmt(p.price - p.sale)}</span>` : ""}</div>
    <p class="pd-desc">${esc(p.desc)}</p><ul class="pd-chips list-unstyled"><li><i class="bi bi-lightning-charge"></i>Same-day in Lahore</li><li><i class="bi bi-arrow-repeat"></i>7-day exchange</li><li><i class="bi bi-truck"></i>Delivery all over Pakistan</li></ul><div id="vers"></div><div id="opts"></div>
    <div class="eta"><i class="bi bi-truck"></i><div><b>${S.sameDayCity || "Lahore"}: same-day delivery</b><div class="small text-muted">Other cities: ${eta()} · ${S.currency} ${S.delivery} flat, free over ${fmt(S.freeOver)} · Advance payment</div></div></div>
    <div class="accordion accordion-flush mt-3" id="pacc">${acc("c1", "Description", `<p>${esc(p.long || p.desc)}</p>${(p.points || []).length ? `<ul class="ps-3">${p.points.map((x) => `<li>${esc(x)}</li>`).join("")}</ul>` : ""}<p class="mb-0">Material: ${esc(p.material)}</p>`, true)}${acc("c2", "Specifications", `<table class="table table-sm mb-0"><tbody>${brand ? `<tr><th>Brand</th><td>${brand}</td></tr>` : ""}<tr><th>For</th><td>${p.gender === "Unisex" ? "Boys &amp; girls" : p.gender}</td></tr><tr><th>Material</th><td>${esc(p.material)}</td></tr><tr><th>Sizes</th><td>${p.sizes.join(", ")}</td></tr><tr><th>Colour</th><td>${p.colors.join(", ")}</td></tr><tr><th>Care</th><td>${esc(p.care)}</td></tr></tbody></table>`)}${p.sizes.length > 1 ? acc("c3", "Size guide", szTable) : ""}${acc("c4", "Shipping & Returns", `<p>Delivery in 2–5 working days. Free delivery over ${fmt(S.freeOver)}.</p><p class="mb-0">Unused items with tags can be returned within 7 days - <a href="info-returns.html">return policy</a>.</p>`)}${acc("c5", S.showRatings ? `Reviews (${p.reviews})` : "Reviews", S.showRatings ? `★ ${p.rating.toFixed(1)} average (sample data).` : `No reviews on this product yet. Bought it? <a href="https://wa.me/${S.whatsapp}?text=${encodeURIComponent("Hello! I would like to share my review of " + p.name)}" target="_blank" rel="noopener">Share your review on WhatsApp</a>.`)}</div>
    </div></div></div>
    <div class="modal fade" id="fsm" tabindex="-1"><div class="modal-dialog modal-lg modal-dialog-centered"><div class="modal-content"><div class="modal-header border-0"><button class="btn-close" data-bs-dismiss="modal"></button></div><div class="modal-body pt-0" id="fsb"></div></div></div></div>
    <div class="modal fade" id="szm" tabindex="-1"><div class="modal-dialog modal-dialog-centered"><div class="modal-content"><div class="modal-header"><h5 class="modal-title">Size guide</h5><button class="btn-close" data-bs-dismiss="modal"></button></div><div class="modal-body">${szTable}</div></div></div></div>`;
  const fam = (typeof FAMILIES !== "undefined" ? FAMILIES : []).find((f) => f.items.some((i) => i[0] === p.slug));
  if (fam && fam.items.length > 1) { const cur = (fam.items.find((i) => i[0] === p.slug) || [])[1]; $("#vers").innerHTML = `<div class="vers-wrap"><div class="small mb-2"><b>${fam.label}:</b> ${esc(cur)}</div><div class="vers">${fam.items.map(([sl, lb]) => { const q = getP(sl); if (!q) return ""; const on = sl === p.slug; return `<a class="ver ${on ? "on" : ""}" href="product-${sl}.html" aria-label="${esc(fam.label + ": " + lb)}"${on ? ' aria-current="true"' : ""}><span class="ver-i">${q.images[0] ? `<img src="${q.images[0]}" alt="" loading="lazy" width="64" height="80">` : `<i style="background:${COLORS[q.colors[0]] || "#eee"}"></i>`}</span><span class="ver-t">${esc(lb)}</span></a>`; }).join("")}</div></div>`; }
  const drawGal = () => {
    const N = Math.max(1, p.images.length); if (st.img >= N) st.img = 0;
    $("#gal").innerHTML = `${N > 1 ? `<div class="th">${Array.from({ length: N }, (_, i) => i).map((i) => `<button class="thumb-btn ${i === st.img ? "on" : ""}" data-img="${i}" aria-label="View ${i + 1}">${img(p, i)}</button>`).join("")}</div>` : ""}<div class="main"><div class="zoomable" id="zm" data-bs-toggle="modal" data-bs-target="#fsm">${img(p, st.img, true, { eager: st.img === 0 })}</div>${pc ? `<span class="badge-off">-${pc}%</span>` : ""}${N > 1 ? `<button class="g-nav prev" aria-label="Previous photo"><i class="bi bi-chevron-left"></i></button><button class="g-nav next" aria-label="Next photo"><i class="bi bi-chevron-right"></i></button><span class="g-count">${st.img + 1} / ${N}</span>` : ""}</div>`;
    $("#fsb").innerHTML = img(p, st.img, true);
    const z = $("#zm"); z.onmouseenter = () => z.classList.add("zoom"); z.onmouseleave = () => z.classList.remove("zoom");
    z.onmousemove = (e) => { const r = z.getBoundingClientRect(); z.style.setProperty("--x", ((e.clientX - r.left) / r.width) * 100 + "%"); z.style.setProperty("--y", ((e.clientY - r.top) / r.height) * 100 + "%"); };
    $$("[data-img]").forEach((b) => b.onclick = () => { st.img = +b.dataset.img; drawGal(); });
    $$(".g-nav", $("#gal")).forEach((b) => b.onclick = (e) => { e.stopPropagation(); st.img = (st.img + (b.classList.contains("next") ? 1 : N - 1)) % N; drawGal(); });
    let x0 = null; z.addEventListener("pointerdown", (e) => (x0 = e.clientX)); z.addEventListener("pointerup", (e) => { if (x0 !== null && Math.abs(e.clientX - x0) > 45) { z._sw = true; st.img = (st.img + (e.clientX < x0 ? 1 : N - 1)) % N; setTimeout(drawGal, 0); } x0 = null; });
    z.addEventListener("click", (e) => { if (z._sw || e.target.closest(".g-nav")) { e.stopImmediatePropagation(); e.preventDefault(); z._sw = false; } }, true);
  };
  let io; const stick = (() => { let s = $("#stick"); if (!s) { document.body.insertAdjacentHTML("beforeend", '<div id="stick" class="stick-atc d-lg-none"></div>'); s = $("#stick"); } return s; })();
  const need = () => { if (st.size) return true; const e = $("#szerr"); e.classList.remove("d-none", "shake"); void e.offsetWidth; e.classList.add("shake"); $("#szrow").scrollIntoView({ block: "center", behavior: "smooth" }); return false; };
  const drawOpts = () => {
    const multi = p.sizes.length > 1, oneCol = p.colors.length === 1; const famColour = (typeof FAMILIES !== "undefined" ? FAMILIES : []).some((f) => f.label === "Colour" && f.items.some((i) => i[0] === p.slug));
    $("#opts").innerHTML = `${multi ? `<div id="szrow" class="mb-3"><div class="d-flex justify-content-between"><span class="fw-bold small">Size${st.size ? `: <span class="fw-normal">${st.size}</span>` : ""}</span><button class="btn btn-link p-0 small" data-bs-toggle="modal" data-bs-target="#szm"><i class="bi bi-rulers me-1"></i>Size guide</button></div>
      <div class="d-flex flex-wrap gap-2 mt-2">${p.sizes.map((s) => `<input type="radio" class="btn-check" name="sz" id="sz-${s}" data-size="${s}" autocomplete="off" ${s === st.size ? "checked" : ""}><label class="btn btn-outline-dark szl" for="sz-${s}">${s}</label>`).join("")}</div><div id="szerr" class="small text-danger mt-2 d-none"><i class="bi bi-exclamation-circle"></i> Please select a size</div></div>` : `<div id="szrow" class="mb-2 small"><span class="fw-bold">Size:</span> ${p.sizes[0]}<div id="szerr" class="d-none"></div></div>`}
      ${oneCol ? `<div class="mb-3 small${famColour ? " d-none" : ""}"><span class="fw-bold">Colour:</span> ${p.colors[0]}</div>` : `<div class="mb-3"><span class="fw-bold small">Colour: <span class="fw-normal">${st.color}</span></span><div class="d-flex gap-2 mt-2">${p.colors.map((c) => `<button class="sw ${c === st.color ? "on" : ""}" data-color="${c}" title="${c}" aria-label="${c}" style="background:${COLORS[c]}"></button>`).join("")}</div></div>`}
      ${p.ask ? `<div class="d-flex gap-2 mb-2"><a class="btn btn-navy flex-grow-1" id="atc" target="_blank" rel="noopener" href="${waAsk(p)}"><i class="bi bi-whatsapp me-2"></i>Ask price on WhatsApp</a><button class="btn btn-outline-dark" data-wish="${p.slug}" aria-label="Save ${esc(p.name)} to wishlist" aria-pressed="${wish.includes(p.slug)}"><i class="bi ${wish.includes(p.slug) ? "bi-heart-fill" : "bi-heart"}"></i></button></div><div class="small text-muted mb-2">We share the price and confirm sizes and stock on WhatsApp before you order.</div>` : `<div class="d-flex gap-2 mb-2"><div class="input-group" style="width:120px;flex:none"><button class="btn btn-outline-dark px-2" data-q="-1" aria-label="Decrease">−</button><span class="form-control text-center px-0">${st.qty}</span><button class="btn btn-outline-dark px-2" data-q="1" aria-label="Increase">+</button></div>
        <button class="btn btn-navy flex-grow-1" id="atc" ${out ? "disabled" : ""}><i class="bi bi-bag me-2"></i>Add to Cart</button><button class="btn btn-outline-dark" data-wish="${p.slug}" aria-label="Save ${esc(p.name)} to wishlist" aria-pressed="${wish.includes(p.slug)}"><i class="bi ${wish.includes(p.slug) ? "bi-heart-fill" : "bi-heart"}"></i></button></div>
      <button class="btn btn-outline-dark w-100" id="buy" ${out ? "disabled" : ""}>Buy it now</button>`}<a class="d-block text-center small mt-2 text-dark" target="_blank" rel="noopener" href="${waProd(p)}"><i class="bi bi-whatsapp me-1 text-success"></i>Or order this item directly on WhatsApp</a>
      <div class="d-flex flex-wrap gap-3 small mt-3"><a class="text-dark" target="_blank" rel="noopener" href="${S.whatsapp ? `https://wa.me/${S.whatsapp}?text=${encodeURIComponent("Hi! Please share a real photo of: " + p.name)}` : "contact.html"}"><i class="bi bi-camera me-1"></i>Ask for a real photo</a><a class="text-dark" target="_blank" rel="noopener" href="https://wa.me/?text=${encodeURIComponent(p.name + " " + location.href)}"><i class="bi bi-share me-1"></i>Share</a>${S.phone ? `<a class="text-dark" href="tel:${S.phone}"><i class="bi bi-telephone me-1"></i>Call to order</a>` : ""}</div>`;
    $$("[data-size]").forEach((b) => b.onchange = () => { st.size = b.dataset.size; drawOpts(); });
    $$("[data-color]").forEach((b) => b.onclick = () => { st.color = b.dataset.color; drawOpts(); });
    $$("[data-q]").forEach((b) => b.onclick = () => { st.qty = Math.min(MAXQ, Math.max(1, st.qty + +b.dataset.q)); drawOpts(); });
    if (!out && !p.ask) { $("#atc").onclick = () => need() && addToCart(p.slug, st.size, st.color, st.qty, $("#zm")); $("#buy").onclick = () => { if (need()) quickOrder([{ slug: p.slug, size: st.size, color: st.color, qty: st.qty }], false); }; }
    stick.innerHTML = `<div class="flex-grow-1" style="min-width:0"><div class="small text-muted text-truncate">${esc(p.name)}</div><b>${p.ask ? "Price on request" : fmt(unit(p))}</b></div><button class="btn btn-dark" id="satc" ${out ? "disabled" : ""}>${p.ask ? "Ask price" : "Add to Cart"}</button>`;
    $("#satc").onclick = () => $("#atc").click();
    if (io) io.disconnect(); io = new IntersectionObserver(([e]) => stick.classList.toggle("show", !e.isIntersecting && e.boundingClientRect.top < 0)); io.observe($("#atc"));
  };
  drawGal(); drawOpts();
  const rel = P.filter((x) => x.category === p.category && x.slug !== p.slug).concat(P.filter((x) => x.category !== p.category)).slice(0, 4);
  $("#related").innerHTML = grid(rel);
  const r = load("lb_recent", []), rec = r.filter((s) => s !== p.slug).map(getP).filter(Boolean).slice(0, 4);
  if (rec.length) { $("#recent").classList.remove("d-none"); $("#recentGrid").innerHTML = grid(rec); }
  save("lb_recent", [p.slug, ...r.filter((s) => s !== p.slug)].slice(0, 8));
}

/* ---------- cart ---------- */
function cartPage() {
  $("#cartRel").innerHTML = grid(P.filter((x) => x.best && x.stock).slice(0, 4));
  const root = $("#cart"), draw = () => {
    const d = detail(), t = totals();
    if (!d.length) { root.innerHTML = `<div class="text-center py-5"><i class="bi bi-bag fs-1 text-muted"></i><h2 class="my-3">Your bag is empty</h2><a class="btn btn-dark" href="shop.html">Continue shopping</a></div>`; return; }
    root.innerHTML = `<div class="row g-4 g-lg-5"><div class="col-lg-8">${d.map((i, k) => `<div class="cart-card row g-3 align-items-center mx-0 mb-3"><div class="col-3 col-md-2">${img(i.p)}</div>
      <div class="col-9 col-md-6"><a href="product-${i.slug}.html" class="fw-semibold text-dark">${esc(i.p.name)}</a><div class="small text-muted">Size: ${esc(i.size)} · Colour: ${esc(i.color)}</div><div class="small">${fmt(unit(i.p))}</div></div>
      <div class="col-6 col-md-2"><div class="input-group input-group-sm"><button class="btn btn-outline-dark" data-d="${k}:-1" aria-label="Decrease">−</button><span class="form-control text-center">${i.qty}</span><button class="btn btn-outline-dark" data-d="${k}:1" aria-label="Increase">+</button></div></div>
      <div class="col-6 col-md-2 text-end"><strong class="d-block">${fmt(unit(i.p) * i.qty)}</strong><button class="btn btn-link btn-sm text-muted p-0" data-rm="${k}"><i class="bi bi-trash me-1"></i>Remove</button></div></div>`).join("")}
      <a href="shop.html" class="d-inline-block mt-4 text-dark text-decoration-underline">← Continue shopping</a></div>
      <aside class="col-lg-4"><div class="bg-cream sum-card p-4 sticky-side"><h4 class="mb-3">Order summary</h4><div class="small mb-1">${t.subtotal >= S.freeOver ? "You get free delivery" : `Add ${fmt(S.freeOver - t.subtotal)} more for free delivery`}</div><div class="progress mb-3" style="height:5px"><div class="progress-bar bg-dark" style="width:${Math.min(100, (t.subtotal / S.freeOver) * 100)}%"></div></div><div class="d-flex justify-content-between mb-2"><span>Subtotal</span><span>${fmt(t.subtotal)}</span></div>
      ${t.savings ? `<div class="d-flex justify-content-between mb-2 text-success"><span>Discount (applied)</span><span>−${fmt(t.savings)}</span></div>` : ""}<div class="d-flex justify-content-between mb-2"><span>Delivery</span><span>${t.delivery ? fmt(t.delivery) : "Free"}</span></div>
      <div class="d-flex justify-content-between border-top pt-3 mt-3 fs-5"><strong>Total</strong><strong>${fmt(t.total)}</strong></div><a class="btn btn-dark btn-lg w-100 mt-4" href="checkout.html">Checkout</a><p class="small text-muted text-center mt-2 mb-0"><i class="bi bi-whatsapp text-success me-1"></i>You confirm your order on WhatsApp in the next step.</p></div></aside></div>`;
    $$("[data-d]").forEach((b) => b.onclick = () => { const [k, v] = b.dataset.d.split(":"); cart[k].qty = Math.min(MAXQ, Math.max(1, cart[k].qty + +v)); persist(); draw(); });
    $$("[data-rm]").forEach((b) => b.onclick = () => { cart.splice(+b.dataset.rm, 1); persist(); draw(); });
  };
  draw();
}

/* ---------- checkout + WhatsApp ---------- */
const orderId = () => { const d = new Date(), p2 = (n) => String(n).padStart(2, "0"), al = "ABCDEFGHJKLMNPQRSTUVWXYZ23456789", r = new Uint8Array(4); (window.crypto || {}).getRandomValues ? crypto.getRandomValues(r) : r.forEach((_, k) => (r[k] = Math.random() * 255)); return "LB-" + String(d.getFullYear()).slice(2) + p2(d.getMonth() + 1) + p2(d.getDate()) + "-" + [...r].map((x) => al[x % 32]).join(""); }; // e.g. LB-261128-K7QM (date + 4 random characters, no confusing 0/O/1/I)
const waUrl = (m) => `https://wa.me/${S.whatsapp}?text=${encodeURIComponent(m)}`;
function message(id, c, pay, list = cart) {
  const t = totals(list), L = detail(list).map((i, k) => `${k + 1}. ${i.p.name}\nSize: ${i.size}\nColour: ${i.color}\nQuantity: ${i.qty}\nPrice: ${fmt(unit(i.p) * i.qty)}\n`);
  return [`NEW ORDER - ${S.name}`, `Order ID: ${id}`, "", "CUSTOMER DETAILS:", `Name: ${c.name}`, `WhatsApp: ${c.phone}`, c.alt ? `Alt Phone: ${c.alt}` : null, c.email ? `Email: ${c.email}` : null, `Address: ${c.address}`, `Area: ${c.area}`, `City: ${c.city}`, c.postal ? `Postal Code: ${c.postal}` : null, c.notes ? `Instructions: ${c.notes}` : null, "", "ORDER ITEMS:", ...L, `Subtotal: ${fmt(t.subtotal)}`, `Delivery: ${t.delivery ? fmt(t.delivery) : "Free"}`, `TOTAL: ${fmt(t.total)}`, `Payment Method: ${pay}`, new RegExp(S.sameDayCity || "Lahore", "i").test(c.city) ? `Delivery: same-day ${S.sameDayCity || "Lahore"} delivery requested (after payment is confirmed)` : null, "", "Please confirm this order and share the payment details."].filter((x) => x !== null).join("\n");
}
function checkout() {
  const d = detail(), t = totals(), f = $("#cform");
  if (!d.length) { $("#checkout").innerHTML = `<div class="text-center py-5"><h1 class="h2">Nothing to check out</h1><a class="btn btn-dark mt-3" href="shop.html">Shop now</a></div>`; return; }
  { const sc = load("lb_saved_contact", null); if (sc) { Object.entries(sc).forEach(([k, v]) => { const el = f.elements[k]; if (el) el.value = v; }); const cb = $("#clearSaved"); if (cb) { cb.classList.remove("d-none"); cb.onclick = () => { localStorage.removeItem("lb_saved_contact"); f.reset(); cb.classList.add("d-none"); toast("Saved details cleared"); }; } } }
  $("#sum").innerHTML = d.map((i) => `<div class="d-flex justify-content-between mb-2 small"><span>${esc(i.p.name)}<br><span class="text-muted">${esc(i.size)} · ${esc(i.color)} × ${i.qty}</span></span><span>${fmt(unit(i.p) * i.qty)}</span></div>`).join("") + `<div class="d-flex justify-content-between border-top pt-2 mt-2"><span>Subtotal</span><span>${fmt(t.subtotal)}</span></div><div class="d-flex justify-content-between"><span>Delivery</span><span>${t.delivery ? fmt(t.delivery) : "Free"}</span></div><div class="d-flex justify-content-between border-top pt-3 mt-3 fs-5"><strong>Total payable</strong><strong>${fmt(t.total)}</strong></div>`;
  const sd = () => { const el = $("#sdnote"); if (el) el.classList.toggle("d-none", !new RegExp(S.sameDayCity || "Lahore", "i").test(f.elements.city.value)); }; f.elements.city.addEventListener("input", sd); sd();
  $("#place").onclick = () => {
    const c = Object.fromEntries(new FormData(f).entries()), pay = $("[name=pay]:checked").value, ph = /^\+?[0-9\s-]{10,15}$/, e = {};
    if (!c.name.trim()) e.name = "Enter your full name"; if (!validPhone(c.phone)) e.phone = "Enter a valid mobile number, e.g. 0300 1234567"; if (c.alt && !ph.test(c.alt.trim())) e.alt = "Invalid number";
    if (c.email && !/^\S+@\S+\.\S+$/.test(c.email)) e.email = "Invalid email"; if (c.address.trim().length < 10) e.address = "Enter your complete address"; if (!c.city.trim()) e.city = "Enter your city"; if (!c.area.trim()) e.area = "Enter your area";
    $$("#cform .form-control").forEach((i) => { i.classList.toggle("is-invalid", !!e[i.name]); const fb = i.parentElement.querySelector(".invalid-feedback"); if (fb) fb.textContent = e[i.name] || ""; });
    const g = !S.whatsapp ? "Store WhatsApp number is not configured (edit assets/js/config.js)" : ""; $("#gerr").textContent = g; $("#gerr").classList.toggle("d-none", !g);
    if (Object.keys(e).length || g) return;
    $("#place").disabled = true; $("#place").innerHTML = '<span class="spinner-border spinner-border-sm me-2"></span>Opening WhatsApp…';
    finishOrder(c, pay, cart.slice(), true, !!($("#rem") && $("#rem").checked));
  };
}
const PH = /^\+?[0-9\s-]{10,15}$/; function validPhone(v) { const t = String(v || "").replace(/[\s-]/g, ""); return /^(\+92|0092|92|0)3\d{9}$/.test(t) || /^\+(?!92)\d{10,15}$/.test(t); }
function validateContact(c) {
  const e = {}; if (!c.name.trim()) e.name = "Enter your full name"; if (!validPhone(c.phone)) e.phone = "Enter a valid mobile number, e.g. 0300 1234567"; if (c.alt && !PH.test(c.alt.trim())) e.alt = "Invalid number";
  if (c.email && !/^\S+@\S+\.\S+$/.test(c.email)) e.email = "Invalid email"; if (c.address.trim().length < 10) e.address = "Enter your complete address"; if (!c.city.trim()) e.city = "Enter your city"; if (!c.area.trim()) e.area = "Enter your area"; return e;
}
function finishOrder(c, pay, list, fromCart, remember) {
  const t = totals(list), id = orderId(), msg = message(id, c, pay, list), items = list.map((i) => ({ slug: i.slug, size: i.size, color: i.color, qty: i.qty }));
  if (remember) save("lb_saved_contact", { name: c.name, phone: c.phone, alt: c.alt, email: c.email, address: c.address, city: c.city, area: c.area, postal: c.postal }); else localStorage.removeItem("lb_saved_contact"); sset("lb_last_order", { id, c, pay, items, total: t.total, msg, ts: Date.now() });
  if (S.orderWebhook) { try { fetch(S.orderWebhook, { method: "POST", mode: "no-cors", keepalive: true, headers: { "Content-Type": "text/plain" }, body: JSON.stringify({ orderId: id, createdAt: new Date().toISOString(), customer: c, payment: pay, items: detail(list).map((i) => ({ name: i.p.name, size: i.size, color: i.color, qty: i.qty, unitPrice: unit(i.p) })), subtotal: t.subtotal, delivery: t.delivery, total: t.total, message: msg }) }); } catch (x) {} }
  const w = window.open(waUrl(msg), "_blank"); if (!w) { location.href = waUrl(msg); return; } try { w.opener = null; } catch (x) {} if (fromCart) { cart = []; persist(); } location.href = rt("thank-you.html");
}
const qf = (n, l, col = "col-12", extra = "", area = false) => `<div class="${col}"><div class="form-floating">${area ? `<textarea name="${n}" id="q-${n}" class="form-control" placeholder="${l}" style="height:84px"></textarea>` : `<input name="${n}" id="q-${n}" class="form-control" placeholder="${l}" ${extra}>`}<label for="q-${n}">${l}</label><div class="invalid-feedback"></div></div></div>`;
function quickOrder(list, fromCart) {
  const d = detail(list); if (!d.length) return; const t = totals(list), sc = load("lb_saved_contact", {}) || {};
  const oc = bootstrap.Offcanvas.getInstance($("#cartDrawer")); const wasOpen = oc && $("#cartDrawer").classList.contains("show"); if (wasOpen) oc.hide();
  const old = $("#qo"); if (old) { bootstrap.Modal.getInstance(old)?.dispose(); old.remove(); }
  document.body.insertAdjacentHTML("beforeend", `<div class="modal fade" id="qo" tabindex="-1" aria-labelledby="qot"><div class="modal-dialog modal-dialog-centered modal-lg modal-dialog-scrollable"><div class="modal-content">
  <div class="modal-header"><div><h5 class="modal-title" id="qot">Order on WhatsApp</h5><div class="small text-muted">Add your details - we will prepare your order message.</div></div><button class="btn-close" data-bs-dismiss="modal" aria-label="Close"></button></div>
  <div class="modal-body"><div class="row g-4"><div class="col-lg-7"><form id="qof" class="row g-3" data-nosubmit>${qf("name", "Full name *", "col-12", 'autocomplete="name"')}${qf("phone", "WhatsApp number *", "col-12", 'inputmode="tel" autocomplete="tel"')}${qf("address", "Complete delivery address *", "col-12", "", true)}${qf("city", "City *", "col-6", 'list="cities" autocomplete="address-level2"')}${qf("area", "Area *", "col-6")}
  <div class="col-12"><button class="btn btn-link btn-sm p-0 text-dark" type="button" data-bs-toggle="collapse" data-bs-target="#qmore">More details (optional)</button><div class="collapse" id="qmore"><div class="row g-3 mt-0">${qf("alt", "Alternative phone", "col-6", 'inputmode="tel"')}${qf("postal", "Postal code", "col-6", 'inputmode="numeric"')}${qf("email", "Email", "col-12", 'type="email"')}${qf("notes", "Delivery instructions", "col-12", "", true)}</div></div></div></form>
  <div class="mt-3">${(S.payments || ["Advance Payment"]).map((m, i) => `<div class="form-check form-check-inline"><input class="form-check-input" type="radio" name="qpay" id="qp${i}" value="${m}" ${i ? "" : "checked"}><label class="form-check-label" for="qp${i}">${m}</label></div>`).join("")}</div>
  <div class="form-check mt-3"><input class="form-check-input" type="checkbox" id="qrem"><label class="form-check-label small" for="qrem">Save my details on this device for next time</label></div>${Object.keys(sc).length ? '<button type="button" class="btn btn-link btn-sm p-0 text-muted" id="qclear">Not you? Clear saved details</button>' : ""}</div>
  <div class="col-lg-5"><div class="bg-cream p-3 rounded-3"><h6 class="mb-3">Your order</h6>${d.map((i) => `<div class="d-flex gap-2 mb-2 small"><div style="width:44px;flex:none">${img(i.p)}</div><div class="flex-grow-1"><b>${esc(i.p.name)}</b><div class="text-muted">${i.size} · ${i.color} × ${i.qty}</div></div><span>${fmt(unit(i.p) * i.qty)}</span></div>`).join("")}
  <div class="d-flex justify-content-between border-top pt-2 mt-2 small"><span>Subtotal</span><span>${fmt(t.subtotal)}</span></div><div class="d-flex justify-content-between small"><span>Delivery</span><span>${t.delivery ? fmt(t.delivery) : "Free"}</span></div><div class="d-flex justify-content-between fs-5 border-top pt-2 mt-2"><strong>Total</strong><strong>${fmt(t.total)}</strong></div></div></div></div></div>
  <div class="modal-footer flex-column align-items-stretch"><div id="qoerr" class="alert alert-danger py-2 small d-none mb-2"></div><button class="btn btn-dark btn-lg" id="qoPlace"><i class="bi bi-whatsapp me-2"></i>Place order on WhatsApp</button><p class="small text-muted mb-0 text-center">WhatsApp opens with your order ready - press <b>Send</b> to confirm it with our team.${S.phone ? ` Prefer to call? <a href="tel:${S.phone}">${PHD}</a>` : ""}</p></div></div></div></div>`);
  const m = $("#qo"), f = $("#qof"); const qc = $("#qclear"); if (qc) qc.onclick = () => { localStorage.removeItem("lb_saved_contact"); f.reset(); qc.classList.add("d-none"); }; Object.entries(sc).forEach(([k, v]) => { const el = f.elements[k]; if (el) el.value = v; });
  $("#qoPlace").onclick = () => {
    const c = Object.fromEntries(new FormData(f).entries()), e = validateContact(c);
    $$("#qof .form-control").forEach((i) => { i.classList.toggle("is-invalid", !!e[i.name]); const fb = i.parentElement.querySelector(".invalid-feedback"); if (fb) fb.textContent = e[i.name] || ""; });
    if (e.alt || e.postal || e.email) $("#qmore").classList.add("show");
    const g = !S.whatsapp ? "Store WhatsApp number is not configured (edit assets/js/config.js)" : ""; $("#qoerr").textContent = g; $("#qoerr").classList.toggle("d-none", !g);
    if (Object.keys(e).length || g) return;
    $("#qoPlace").disabled = true; $("#qoPlace").innerHTML = '<span class="spinner-border spinner-border-sm me-2"></span>Opening WhatsApp…';
    finishOrder(c, $("[name=qpay]:checked").value, list, fromCart, $("#qrem").checked);
  };
  setTimeout(() => bootstrap.Modal.getOrCreateInstance(m).show(), wasOpen ? 350 : 0);
}
function thanks() {
  let o = sget("lb_last_order"); if (o && Date.now() - (o.ts || 0) > 3600000) { sessionStorage.removeItem("lb_last_order"); o = null; } const r = $("#thanks");
  if (!o) { r.innerHTML = `<div class="text-center"><h2 class="h1">No recent order found</h2><a class="btn btn-dark mt-3" href="shop.html">Continue Shopping</a></div>`; return; }
  r.innerHTML = `<div class="check mx-auto mb-3"><svg viewBox="0 0 52 52"><circle cx="26" cy="26" r="24"/><path d="M14 27l8 8 16-17"/></svg></div><h2 class="text-center h1">Thank You for Choosing Us!</h2>
  <p class="lead text-center text-muted">Your little one's happiness means everything to us. Your order details are ready to be shared with our team on WhatsApp.</p>
  <div class="alert alert-warning"><b>One last step:</b> your order is only received once you send the pre-filled WhatsApp message. We confirm and dispatch after your advance payment is received. Haven't sent it yet? <a class="alert-link" target="_blank" rel="noopener" href="${waUrl(o.msg)}">Open WhatsApp again</a>.</div>
  <div class="bg-cream p-4"><p class="mb-1"><b>Order reference:</b> <span class="ord-id" id="ordId">${o.id}</span> <button class="btn btn-link btn-sm p-0 ms-1 align-baseline" id="copyOrd" type="button"><i class="bi bi-clipboard me-1"></i>Copy</button></p><p class="small text-muted">Keep this reference to <a href="track-order.html">track your order</a>. It is also in your WhatsApp message.</p><p class="mb-1"><b>Name:</b> ${esc(o.c.name)}</p><p class="mb-1"><b>Deliver to:</b> ${esc(o.c.address)}, ${esc(o.c.area)}, ${esc(o.c.city)}</p><p><b>Payment:</b> ${o.pay}</p>
  ${o.items.map((i) => `<div class="small text-muted">${esc((getP(i.slug) || {}).name || i.slug)} - ${i.size}, ${i.color} × ${i.qty}</div>`).join("")}<div class="border-top mt-3 pt-3 fs-5"><b>Total: ${fmt(o.total)}</b></div></div>
  <div class="next3">${["Send the WhatsApp message", "Pay in advance (details on WhatsApp)", "We dispatch after payment"].map((t, i) => `<div><span>${i + 1}</span>${t}</div>`).join("")}</div><p class="text-center small text-muted mt-3 mb-0"><i class="bi bi-shield-lock me-1"></i>These details are shown only in this browser tab. <button class="btn btn-link btn-sm p-0 align-baseline" id="clearOrder">Clear them now</button></p><div class="d-flex flex-wrap gap-2 justify-content-center mt-4"><a class="btn btn-dark" href="shop.html">Continue Shopping</a><a class="btn btn-outline-dark" href="index.html">Return to Homepage</a></div>`;
}

document.addEventListener("DOMContentLoaded", () => {
  chrome(); badges(); fixAnchors();
  const pg = document.body.dataset.page;
  if (pg !== "home") $$("[data-grid-slugs]").forEach((el) => { el.innerHTML = grid(el.dataset.gridSlugs.split(",").map(getP).filter(Boolean)); });
  if (pg === "home") { const rv = (S.reviews || []); if (rv.length && $("#revGrid")) { $("#reviews").classList.remove("d-none"); $("#revGrid").innerHTML = rv.map((r) => `<div class="col-md-4 rv"><div class="bg-white p-4 h-100"><div class="gold">★★★★★</div><h6 class="mt-2">${esc(r.title || "")}</h6><p class="small text-muted">${esc(r.text)}</p><div class="small"><b>${esc(r.name)}</b> · ${esc(r.date || "")}</div></div></div>`).join(""); } $$("[data-wa-news]").forEach((f) => (f.onsubmit = (e) => { e.preventDefault(); const v = f.querySelector("input").value.trim(); if (!S.whatsapp) return; open(`https://wa.me/${S.whatsapp}?text=${encodeURIComponent("Hello! Please send me new arrival and offer updates." + (v ? " My number: " + v : ""))}`, "_blank"); }));
    $$("[data-grid-slugs]").forEach((el) => { el.innerHTML = grid(el.dataset.gridSlugs.split(",").map(getP).filter(Boolean)); });
    $$("[data-grid-cat]").forEach((el) => { el.innerHTML = grid(P.filter((x) => x.stock && (!el.dataset.gridCat || x.category === el.dataset.gridCat))); });
    if (S.instagram && $("#igLink")) { const l = $("#igLink"); l.href = S.instagram; l.classList.remove("d-none"); } }
  if (pg === "listing") { listing(); }
  if (pg === "product") pdp();
  if (pg === "cart") cartPage();
  if (pg === "checkout") checkout();
  if (pg === "thanks") thanks();
  if (pg === "track") { const f = $("#tf"); $("#tsend").onclick = () => { const c = Object.fromEntries(new FormData(f).entries()); f.id.classList.toggle("is-invalid", !c.id.trim()); f.phone.classList.toggle("is-invalid", !PH.test(c.phone.trim())); if (!c.id.trim() || !PH.test(c.phone.trim())) return; if (!S.whatsapp) return $("#tnote").classList.remove("d-none"); window.open(waUrl(`Hello! Please share the status of my order ${c.id.trim().replace(/^#/, "").toUpperCase()}. My number: ${c.phone.trim()}`), "_blank", "noopener"); }; }
  if (pg === "contact") {
    const wa = (t) => (S.whatsapp ? `https://wa.me/${S.whatsapp}?text=${encodeURIComponent(t)}` : ""); $$("[data-wa] span").forEach((x) => { if (PHD) x.textContent = "Chat on " + PHD + " - fastest reply"; });
    $$("[data-wa]").forEach((a) => { const u = wa("Hello! I have a question."); if (u) { a.href = u; a.target = "_blank"; a.rel = "noopener"; } else a.href = "#wanote"; });
    $$("[data-phone]").forEach((a) => (S.phone ? (a.href = "tel:" + S.phone, $("span", a).textContent = PHD) : a.parentElement.classList.add("d-none")));
    $$("[data-email]").forEach((a) => (S.email ? (a.href = "mailto:" + S.email, $("span", a).textContent = S.email) : a.parentElement.classList.add("d-none")));
    const f = $("#cf"); $("#cfsend").onclick = () => { const c = Object.fromEntries(new FormData(f).entries()); f.name.classList.toggle("is-invalid", !c.name.trim()); f.msg.classList.toggle("is-invalid", !c.msg.trim()); if (!c.name.trim() || !c.msg.trim()) return; if (!S.whatsapp) return $("#wanote").classList.remove("d-none"); window.open(wa(`Hello! I'm ${c.name}${c.phone ? " (" + c.phone + ")" : ""}.\n${c.topic ? "Topic: " + c.topic + "\n" : ""}${c.msg}`), "_blank", "noopener"); };
  }
  fillArt(); const nf = $("#newsForm"); if (nf) nf.onsubmit = (e) => { e.preventDefault(); localStorage.setItem("lb_news", nf.email.value); nf.outerHTML = '<p class="fw-semibold">Thank you for subscribing!</p>'; };
});
})();
