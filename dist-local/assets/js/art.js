/* Image helper. Shows the product photo if one exists; otherwise a plain placeholder tile. */
window.FX = (() => {
  const esc = (s) => String(s).replace(/[&<>"']/g, (m) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[m]));
  const shade = (h) => h;
  const photo = (u, w) => (/^https?:/.test(u) && !u.includes("?") ? `${u}?auto=format&fit=crop&w=${w}&q=75` : u);
  const art = (p, i = 0, w = 640, o = {}) => {
    const src = p.images && p.images[i];
    if (src) return `<img ${o.defer ? `data-src="${photo(src, w)}"` : `src="${photo(src, w)}"`} alt="${esc(p.name)}${i ? " - photo " + (i + 1) : ""}" ${o.eager ? 'fetchpriority="high"' : o.defer ? "" : 'loading="lazy"'} decoding="async" class="pimg">`;
    return i === 0 ? `<div class="ph" role="img" aria-label="${esc(p.name)}"><i class="bi bi-image"></i><span>${esc(p.name)}</span></div>` : "";
  };
  const img = (p, i = 0, big = false, o) => `<div class="ratio ratio-45"><div>${art(p, i, big ? 1000 : 640, o)}</div></div>`;
  return { art, img, defs: "", shade, esc, photo, colorOf: (n) => (typeof COLORS !== "undefined" && COLORS[n]) || "#fff" };
})();
/* Images fade in once loaded. Done with capture listeners (not inline onload attributes), so the Content-Security-Policy can stay strict. */
(() => { const done = (e) => { const t = e.target; if (t && t.classList && t.classList.contains("pimg")) t.classList.add("ld"); }; document.addEventListener("load", done, true); document.addEventListener("error", done, true); })();
