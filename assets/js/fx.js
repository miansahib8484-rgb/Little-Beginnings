/* Custom vanilla-JS interaction layer: reveal, hero slider, rails, header, transitions */
(() => {
const $ = (s, r = document) => r.querySelector(s), $$ = (s, r = document) => [...r.querySelectorAll(s)], S = SITE;
const calm = matchMedia("(prefers-reduced-motion: reduce)").matches;
/* scroll reveal (also picks up elements added later by app.js) */
const io = new IntersectionObserver((es) => { let i = 0; es.forEach((e) => { if (e.isIntersecting) { e.target.style.setProperty("--d", (i++ % 6) * 0.08 + "s"); e.target.classList.add("in"); io.unobserve(e.target); } }); }, { threshold: 0.12, rootMargin: "0px 0px -40px 0px" });
const watch = (r) => $$(".rv:not(.in)", r).forEach((el) => (calm ? el.classList.add("in") : io.observe(el)));
new MutationObserver((ms) => ms.forEach((m) => m.addedNodes.forEach((n) => { if (n.nodeType === 1) { if (n.classList.contains("rv")) (calm ? n.classList.add("in") : io.observe(n)); watch(n); } }))).observe(document.documentElement, { childList: true, subtree: true });
/* rotating announcement */
function annc() {
  const el = $("#annc"); if (!el) return;
  const m = [S.tagline, `Flat ${S.currency} ${S.delivery} delivery · Free over ${S.currency} ${S.freeOver}`, "Same-day delivery in Lahore"];
  el.innerHTML = m.map((t, k) => `<span style="transform:${k ? "translateY(100%)" : "none"};opacity:${k ? 0 : 1}">${t}</span>`).join(""); if (calm) return;
  const sp = $$("span", el); let i = 0;
  setInterval(() => { const a = sp[i], b = sp[(i + 1) % sp.length]; a.style.transform = "translateY(-100%)"; a.style.opacity = 0; b.style.transition = "none"; b.style.transform = "translateY(100%)"; void b.offsetWidth; b.style.transition = ""; b.style.transform = "none"; b.style.opacity = 1; i = (i + 1) % sp.length; }, 3800);
}
/* hero slider */
/* product rails */
function rails() {
  $$(".rail-wrap").forEach((w) => { const r = $(".rail", w), p = $(".prev", w), n = $(".next", w);
    const upd = () => { p.style.opacity = r.scrollLeft > 4 ? 1 : 0; p.style.pointerEvents = r.scrollLeft > 4 ? "auto" : "none"; const end = r.scrollLeft + r.clientWidth >= r.scrollWidth - 4; n.style.opacity = end ? 0 : 1; n.style.pointerEvents = end ? "none" : "auto"; };
    p.onclick = () => r.scrollBy({ left: -r.clientWidth * 0.8, behavior: "smooth" }); n.onclick = () => r.scrollBy({ left: r.clientWidth * 0.8, behavior: "smooth" });
    r.addEventListener("scroll", upd, { passive: true }); new MutationObserver(upd).observe(r, { childList: true }); setTimeout(upd, 300); addEventListener("resize", upd); });
}
/* header hides on scroll down, returns on scroll up */
function header() {
  let last = 0; const h = () => $(".sticky-nav");
  addEventListener("scroll", () => { const y = scrollY, el = h(); if (!el) return; el.classList.toggle("hide", y > last && y > 220 && !$(".mega-dd:hover")); el.classList.toggle("scrolled", y > 8); last = y; }, { passive: true });
}
/* floating WhatsApp button */
function wa() {
  const url = S.whatsapp ? `https://wa.me/${S.whatsapp}?text=${encodeURIComponent("Hello! I have a question about your products.")}` : "contact.html";
  const box = document.createElement("div"); box.className = "wa-wrap";
  box.innerHTML = `<div class="wa-panel" id="waPanel" hidden><div class="wa-h"><i class="bi bi-whatsapp"></i><div><b>Chat with us</b><small>We reply on WhatsApp</small></div><button class="wa-x" aria-label="Close chat">×</button></div><div class="wa-b"><p><b>Assalam o Alaikum!</b></p><p>Kisi product, size ya delivery ke baare mein poochna hai? Hamein WhatsApp par message karein.</p><a class="btn btn-whatsapp w-100" href="${url}" ${S.whatsapp ? 'target="_blank" rel="noopener"' : ""}><i class="bi bi-whatsapp me-2"></i>Start WhatsApp Chat</a></div></div><button class="wa-float" aria-label="Chat on WhatsApp" aria-expanded="false" aria-controls="waPanel"><i class="bi bi-whatsapp"></i></button>`;
  document.body.append(box); const btn = box.querySelector(".wa-float"), panel = box.querySelector(".wa-panel");
  const set = (o) => { panel.hidden = !o; btn.setAttribute("aria-expanded", o); }; btn.onclick = () => set(panel.hidden); box.querySelector(".wa-x").onclick = () => set(false);
  addEventListener("keydown", (e) => { if (e.key === "Escape") set(false); });
  if (S.phone) { const k = document.createElement("a"); k.className = "call-float"; k.href = "tel:" + S.phone; k.setAttribute("aria-label", "Call us"); k.title = "Call " + (S.phoneDisplay || S.phone); k.innerHTML = '<i class="bi bi-telephone-fill"></i>'; document.body.append(k); }
}
/* soft page transition */
document.addEventListener("click", (e) => {
  const a = e.target.closest("a[href]"); if (!a || e.defaultPrevented || e.metaKey || e.ctrlKey || e.shiftKey || a.target === "_blank" || a.hasAttribute("download") || calm) return;
  let u; try { u = new URL(a.href, location.href); } catch { return; }
  if (!/^(https?:|file:)$/.test(u.protocol) || u.origin !== location.origin || !/(\.html|\/)$/.test(u.pathname) || (u.pathname === location.pathname && u.hash)) return;
  e.preventDefault(); document.body.classList.add("leaving"); setTimeout(() => (location.href = a.href), 220);
});
addEventListener("pageshow", () => document.body.classList.remove("leaving"));
function top() { const b = document.createElement("button"); b.className = "to-top"; b.setAttribute("aria-label", "Back to top"); b.innerHTML = '<i class="bi bi-arrow-up"></i>'; b.onclick = () => scrollTo({ top: 0, behavior: "smooth" }); document.body.append(b); const t = () => b.classList.toggle("show", scrollY > 900); addEventListener("scroll", t, { passive: true }); }
function megaMenus() {
  $$(".mega-dd").forEach((li) => { const t = $(".dropdown-toggle", li), d = () => bootstrap.Dropdown.getOrCreateInstance(t); let to;
    li.addEventListener("mouseenter", () => { clearTimeout(to); $$(".mega-dd .dropdown-toggle.show").forEach((o) => o !== t && bootstrap.Dropdown.getOrCreateInstance(o).hide()); d().show(); });
    li.addEventListener("mouseleave", () => { to = setTimeout(() => d().hide(), 140); }); li.addEventListener("focusin", () => d().show()); });
}
function parallax() {
  const h = $("#hero"); if (!h) return;
  h.addEventListener("slid.bs.carousel", (e) => { const c = $("#hc"); if (c) c.textContent = String(e.to + 1).padStart(2, "0"); });
  if (calm || !matchMedia("(hover:hover)").matches) return;
  const mv = [[".h3-circle", 28, 20], [".h3-arch", -12, -8], [".h3-tiny", 18, -14], [".h3-sticker", -20, 12]];
  h.addEventListener("mousemove", (e) => { const r = h.getBoundingClientRect(), x = (e.clientX - r.left) / r.width - 0.5, y = (e.clientY - r.top) / r.height - 0.5; mv.forEach(([s, a, b]) => $$(".carousel-item.active " + s, h).forEach((el) => { el.style.setProperty("--px", x * a + "px"); el.style.setProperty("--py", y * b + "px"); })); });
  h.addEventListener("mouseleave", () => mv.forEach(([s]) => $$(s, h).forEach((el) => { el.style.setProperty("--px", "0px"); el.style.setProperty("--py", "0px"); })));
}
document.addEventListener("DOMContentLoaded", () => { top(); rails(); header(); wa(); megaMenus(); parallax(); watch(document); $$(".seo-more").forEach((btn) => { const t = $("#seoMore"); if (t) { t.addEventListener("shown.bs.collapse", () => (btn.textContent = "Show less")); t.addEventListener("hidden.bs.collapse", () => (btn.textContent = "Read more")); } }); if (window.bootstrap) new bootstrap.Tooltip(document.body, { selector: ".sw[title], .dots i[title]" }); });
})();

/* banner slider */
(function () {
  const h = document.querySelector(".hb"); if (!h) return;
  const sl = [...h.querySelectorAll(".hb-s")], dots = [...h.querySelectorAll(".hb-dot")]; let i = 0, t = null, x0 = null;
  const rm = matchMedia("(prefers-reduced-motion: reduce)").matches;
  const go = (n) => { i = (n + sl.length) % sl.length; sl.forEach((s, k) => { s.classList.toggle("on", k === i); s.setAttribute("aria-hidden", k !== i); s.querySelectorAll("a,button").forEach((e) => (e.tabIndex = k === i ? 0 : -1)); }); dots.forEach((d, k) => { d.classList.toggle("on", k === i); d.setAttribute("aria-current", k === i); }); };
  const play = () => { if (!rm && !t) t = setInterval(() => go(i + 1), 6000); }, stop = () => { clearInterval(t); t = null; };
  h.querySelector(".hb-prev").onclick = () => go(i - 1); h.querySelector(".hb-next").onclick = () => go(i + 1);
  dots.forEach((d, k) => (d.onclick = () => go(k)));
  h.addEventListener("mouseenter", stop); h.addEventListener("mouseleave", play); h.addEventListener("focusin", stop); h.addEventListener("focusout", play);
  h.addEventListener("touchstart", (e) => (x0 = e.touches[0].clientX), { passive: true });
  h.addEventListener("touchend", (e) => { if (x0 === null) return; const dx = e.changedTouches[0].clientX - x0; if (Math.abs(dx) > 50) go(i + (dx < 0 ? 1 : -1)); x0 = null; });
  document.addEventListener("visibilitychange", () => (document.hidden ? stop() : play()));
  go(0); play();
})();

/* scroll progress + hero parallax */
(function () {
  const calm = matchMedia("(prefers-reduced-motion: reduce)").matches;
  const bar = document.createElement("div"); bar.className = "scroll-bar"; document.body.prepend(bar);
  const upd = () => { const h = document.documentElement; bar.style.transform = `scaleX(${Math.min(1, Math.max(0, h.scrollTop / ((h.scrollHeight - h.clientHeight) || 1)))})`; };
  addEventListener("scroll", upd, { passive: true }); upd();
  const h3 = document.querySelector(".hero4");
  if (h3 && !calm) h3.addEventListener("mousemove", (e) => { const r = h3.getBoundingClientRect(); h3.style.setProperty("--mx", ((e.clientX - r.left) / r.width - 0.5).toFixed(3)); h3.style.setProperty("--my", ((e.clientY - r.top) / r.height - 0.5).toFixed(3)); });
})();

/* Performance: a card's second (hover) photo is only downloaded when someone points at the card, never on phones. */
(() => {
  const warm = (card) => card.querySelectorAll("img[data-src]").forEach((im) => { im.src = im.dataset.src; im.removeAttribute("data-src"); });
  const on = (e) => { const c = e.target.closest && e.target.closest(".pc-img"); if (c && e.pointerType !== "touch") warm(c); };
  document.addEventListener("pointerover", on, { passive: true });
  document.addEventListener("focusin", on);
})();
