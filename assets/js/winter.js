/* Winter layer: snowfall, snow toggle, live (predictive) search, babies in the footer.
   Needs: config.js, data.js, app.js (exposes window.LB), winter-art.js. */
(() => {
  const $ = (s, r = document) => r.querySelector(s), $$ = (s, r = document) => [...r.querySelectorAll(s)];
  const calm = matchMedia("(prefers-reduced-motion: reduce)").matches;
  const KEY = "lb_snow";
  const store = { get: () => { try { return localStorage.getItem(KEY); } catch { return null; } }, set: (v) => { try { localStorage.setItem(KEY, v); } catch { /* private mode */ } } };

  /* ---------------------------------------------------------------- snowfall */
  function snowfall() {
    const cv = document.createElement("canvas"); cv.className = "snow-cv"; cv.setAttribute("aria-hidden", "true"); document.body.append(cv);
    const ctx = cv.getContext("2d"); if (!ctx) return;
    const weak = (navigator.hardwareConcurrency || 8) <= 2 || (navigator.deviceMemory || 8) <= 2 || !!(navigator.connection && navigator.connection.saveData);
    let ready = false, on = store.get() === null ? !(calm || weak) : store.get() === "1", W = 0, H = 0, dpr = 1, raf = 0, last = 0, wind = 0, wantWind = 0, flakes = [];
    /* sprites are drawn once; flakes only scale them (cheap even on phones) */
    const sprite = (draw) => { const c = document.createElement("canvas"); c.width = c.height = 64; draw(c.getContext("2d")); return c; };
    const soft = sprite((g) => { const r = g.createRadialGradient(32, 32, 0, 32, 32, 30); r.addColorStop(0, "rgba(255,255,255,1)"); r.addColorStop(.38, "rgba(255,255,255,.96)"); r.addColorStop(.62, "rgba(226,209,236,.85)"); r.addColorStop(1, "rgba(226,209,236,0)"); g.fillStyle = r; g.beginPath(); g.arc(32, 32, 30, 0, 7); g.fill(); });
    const crystal = sprite((g) => { g.translate(32, 32); g.lineCap = "round"; for (const [w, col] of [[6, "rgba(190,165,208,.5)"], [3, "rgba(255,255,255,.98)"]]) { g.strokeStyle = col; g.lineWidth = w; for (let i = 0; i < 6; i++) { g.rotate(Math.PI / 3); g.beginPath(); g.moveTo(0, 0); g.lineTo(0, -24); g.moveTo(0, -14); g.lineTo(7, -20); g.moveTo(0, -14); g.lineTo(-7, -20); g.stroke(); } } });
    const make = (init) => { const z = Math.pow(Math.random(), 1.6); return { x: Math.random() * W, y: init ? Math.random() * H : -30 - Math.random() * 80, z, sz: 5 + z * 15, vy: .22 + z * .95, sw: 8 + Math.random() * 22, ph: Math.random() * 6.28, a: .5 + z * .5, cr: z > .72 && Math.random() < .34, rot: Math.random() * 6.28, vr: (Math.random() - .5) * .02 }; };
    const fit = () => { W = innerWidth; H = innerHeight; dpr = W < 992 ? 1 : Math.min(2, devicePixelRatio || 1); cv.width = W * dpr; cv.height = H * dpr; ctx.setTransform(dpr, 0, 0, dpr, 0, 0); const n = W < 600 ? 22 : Math.round(Math.min(110, Math.max(34, (W * H) / 17000))); while (flakes.length < n) flakes.push(make(true)); flakes.length = n; };
    const step = (t) => {
      raf = requestAnimationFrame(step); if (W < 992 && t - last < 30) return; /* 30 fps on phones */ const dt = Math.min(40, t - last || 16) / 16.67; last = t;
      wind += (wantWind + Math.sin(t / 5200) * .22 - wind) * .02;
      ctx.clearRect(0, 0, W, H);
      for (const f of flakes) {
        f.y += f.vy * dt; f.ph += .012 * dt; f.x += (Math.sin(f.ph) * f.sw * .012 + wind * (.3 + f.z)) * dt;
        if (f.y > H + 24) Object.assign(f, make(false), { x: Math.random() * W });
        if (f.x > W + 30) f.x = -30; else if (f.x < -30) f.x = W + 30;
        ctx.globalAlpha = f.a;
        if (f.cr) { f.rot += f.vr * dt; ctx.save(); ctx.translate(f.x, f.y); ctx.rotate(f.rot); ctx.drawImage(crystal, -f.sz * .6, -f.sz * .6, f.sz * 1.2, f.sz * 1.2); ctx.restore(); }
        else ctx.drawImage(soft, f.x - f.sz / 2, f.y - f.sz / 2, f.sz, f.sz);
      }
    };
    const start = () => { if (raf || !on || !ready || document.hidden) return; cv.classList.add("on"); last = 0; raf = requestAnimationFrame(step); };
    const stop = () => { cancelAnimationFrame(raf); raf = 0; };
    const set = (v, persist = true) => { on = v; if (persist) store.set(v ? "1" : "0"); document.documentElement.classList.toggle("snow-on", v); btn.setAttribute("aria-pressed", v); btn.title = v ? "Turn snow off" : "Turn snow on"; $(".snow-lbl", btn).textContent = v ? "Snow on" : "Snow off"; if (v) start(); else { stop(); cv.classList.remove("on"); ctx.clearRect(0, 0, W, H); } };
    const btn = document.createElement("button"); btn.type = "button"; btn.className = "snow-toggle"; btn.innerHTML = '<i class="bi bi-snow2" aria-hidden="true"></i><span class="snow-lbl"></span>'; document.body.append(btn);
    btn.onclick = () => set(!on);
    fit(); addEventListener("resize", () => { clearTimeout(fit.t); fit.t = setTimeout(fit, 150); });
    addEventListener("pointermove", (e) => { wantWind = ((e.clientX / (W || 1)) - .5) * .9; }, { passive: true });
    document.addEventListener("visibilitychange", () => (document.hidden ? stop() : start()));
    set(on, false);
    /* start after the page has loaded, so snow never competes with the first paint */
    const go = () => setTimeout(() => { ready = true; start(); }, 1200);
    if (document.readyState === "complete") go(); else addEventListener("load", go, { once: true });
  }

  /* ----------------------------------------------------------- live search */
  function liveSearch() {
    const LB = window.LB; if (!LB || !window.PRODUCTS) return;
    const P = PRODUCTS, S = SITE, esc = LB.esc;
    const panel = document.createElement("div"); panel.className = "ps"; panel.setAttribute("role", "listbox"); panel.id = "psList"; panel.hidden = true; document.body.append(panel);
    let input = null, items = [], act = -1;
    const shop = (q) => LB.rt("shop.html") + (q ? "?q=" + encodeURIComponent(q) : "");
    const hit = (t, q) => { const w = q.split(/\s+/).filter(Boolean).sort((a, b) => b.length - a.length)[0]; if (!w) return esc(t); const i = t.toLowerCase().indexOf(w.toLowerCase()); return i < 0 ? esc(t) : esc(t.slice(0, i)) + "<mark>" + esc(t.slice(i, i + w.length)) + "</mark>" + esc(t.slice(i + w.length)); };
    const row = (p, q) => `<a class="ps-i" role="option" href="${LB.rt("product-" + p.slug + ".html")}"><span class="ps-img">${p.images[0] ? `<img src="${p.images[0]}" alt="" width="56" height="56" loading="lazy">` : ""}</span><span class="ps-t"><b>${hit(p.name, q)}</b><small>${esc(p.material || "")}${p.stock ? "" : " · Sold out"}</small></span><span class="ps-p">${p.sale && !p.ask ? `<s>${LB.fmt(p.price)}</s>` : ""}<strong>${p.ask ? "Ask price" : LB.fmt(LB.unit(p))}</strong></span></a>`;
    const place = () => { if (!input) return; const r = input.closest(".search-pill,.input-group,form") || input, b = r.getBoundingClientRect(), w = Math.max(b.width, 360); panel.style.top = b.bottom + scrollY + 8 + "px"; panel.style.left = Math.max(10, Math.min(innerWidth - w - 10, b.left + scrollX)) + "px"; panel.style.width = Math.min(w, innerWidth - 20) + "px"; };
    const draw = () => {
      const q = (input.value || "").trim();
      if (!q) { const pop = P.filter((p) => p.best && p.stock).slice(0, 4); items = pop; panel.innerHTML = `<div class="ps-h">Popular right now</div>${pop.map((p) => row(p, "")).join("")}<div class="ps-chips">${[["Hooded towels", "hooded"], ["Baby vests", "vest"], ["Rompers", "romper"], ["Gift pack", "gift"]].map(([l, k]) => `<a href="${shop(k)}">${l}</a>`).join("")}</div>`; return; }
      const r = P.filter((p) => LB.matches(p, q)).sort((a, b) => (b.stock > 0) - (a.stock > 0)).slice(0, 6); items = r;
      panel.innerHTML = r.length ? `<div class="ps-h">Products</div>${r.map((p) => row(p, q)).join("")}<a class="ps-all" href="${shop(q)}">See all results for “${esc(q)}” <i class="bi bi-arrow-right"></i></a>` : `<div class="ps-none"><i class="bi bi-search"></i><b>No match for “${esc(q)}”</b><span>Try “towel”, “vest” or “romper”, or ask us on WhatsApp.</span><a href="${shop("")}">Browse the shop</a></div>`;
    };
    const open = (el) => { input = el; act = -1; draw(); place(); panel.hidden = false; el.setAttribute("aria-expanded", "true"); el.setAttribute("aria-controls", "psList"); };
    const close = () => { panel.hidden = true; if (input) input.setAttribute("aria-expanded", "false"); act = -1; };
    const mark = () => { $$(".ps-i", panel).forEach((a, i) => { a.classList.toggle("on", i === act); if (i === act) a.scrollIntoView({ block: "nearest" }); }); };
    const wire = () => $$('.search-form input[name="q"]').forEach((el) => {
      if (el.dataset.ps) return; el.dataset.ps = 1; el.setAttribute("autocomplete", "off"); el.setAttribute("role", "combobox"); el.setAttribute("aria-expanded", "false");
      el.addEventListener("focus", () => open(el)); el.addEventListener("input", () => { input = el; act = -1; draw(); place(); panel.hidden = false; });
      el.addEventListener("keydown", (e) => { const n = $$(".ps-i", panel).length; if (e.key === "ArrowDown" && n) { e.preventDefault(); act = (act + 1) % n; mark(); } else if (e.key === "ArrowUp" && n) { e.preventDefault(); act = (act - 1 + n) % n; mark(); } else if (e.key === "Enter" && act >= 0) { e.preventDefault(); $$(".ps-i", panel)[act].click(); } else if (e.key === "Escape") { close(); el.blur(); } });
    });
    wire(); new MutationObserver(wire).observe($("#site-header") || document.body, { childList: true, subtree: true });
    document.addEventListener("pointerdown", (e) => { if (!panel.contains(e.target) && e.target !== input) close(); });
    addEventListener("resize", place); addEventListener("scroll", () => { if (!panel.hidden) close(); }, { passive: true });
    panel.addEventListener("pointerdown", (e) => e.preventDefault()); /* keep focus in the field while clicking a result */
  }

  /* ----------------------------------------------- babies peeking in footer */
  function footerBabies() {
    const f = $(".footer"); if (!f || !window.WinterArt || $(".w-peek", f)) return;
    f.insertAdjacentHTML("afterbegin", WinterArt.peekers("f-peek"));
  }

  const init = () => { snowfall(); liveSearch(); footerBabies(); };
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", init); else init();
})();
