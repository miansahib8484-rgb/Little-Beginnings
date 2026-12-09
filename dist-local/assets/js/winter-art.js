/* Winter illustrations: babies in snow, snowman, night scene. Pure SVG strings (no images to load).
   Used by build.js (home page) and by winter.js (footer, empty bag). Colours match the brand: plum, blush, champagne gold.
   No blue anywhere: snow shadows are soft lilac. */
(function (root, make) { if (typeof module === "object" && module.exports) module.exports = make(); else root.WinterArt = make(); })(typeof self !== "undefined" ? self : this, function () {
  const SKIN = "#F8D8C6", CHEEK = "#F2A29B", INK = "#3A2A33";
  const PAL = {
    blush: { hood: "#F2B8B0", dark: "#E39A94", trim: "#FFF4EC", body: "#F6CBC4" },
    gold: { hood: "#EBCB8B", dark: "#D9A84E", trim: "#FFF8EA", body: "#F2DDAE" },
    lilac: { hood: "#D6C3EC", dark: "#B99DDA", trim: "#FBF6FF", body: "#E3D6F3" },
    cream: { hood: "#FFF1E0", dark: "#EBCFAE", trim: "#FFFFFF", body: "#FBE6CF" },
    rose: { hood: "#E8A3B5", dark: "#CE7F95", trim: "#FFF1F4", body: "#F0BCCB" },
  };

  /* A sitting baby. (0,0) is the point where it touches the snow. kind: "bear" hood or "beanie". */
  function baby({ x = 0, y = 0, s = 1, tone = "blush", kind = "bear", flip = false, wave = false, peek = false } = {}) {
    const c = PAL[tone] || PAL.blush;
    const eyes = `<path d="M-19 -116q7 7 14 0M5 -116q7 7 14 0" stroke="${INK}" stroke-width="3.2" fill="none" stroke-linecap="round"/>`;
    const face = `<circle cx="0" cy="-112" r="36" fill="${SKIN}"/><circle cx="-23" cy="-102" r="7.5" fill="${CHEEK}" opacity=".55"/><circle cx="23" cy="-102" r="7.5" fill="${CHEEK}" opacity=".55"/>${eyes}<ellipse cx="0" cy="-108" rx="3.2" ry="2.4" fill="#EDB9A3"/><path d="M-6 -98q6 6 12 0" stroke="${INK}" stroke-width="2.6" fill="none" stroke-linecap="round"/>`;
    const head = kind === "beanie"
      ? `<path d="M-44 -122C-44 -168 -24 -184 0 -184S44 -168 44 -122Z" fill="${c.hood}"/><rect x="-47" y="-136" width="94" height="22" rx="11" fill="${c.dark}"/><path d="M-30 -136v22M-10 -136v22M10 -136v22M30 -136v22" stroke="${c.hood}" stroke-width="3" opacity=".75"/><circle cx="0" cy="-190" r="14" fill="#fff"/><circle cx="-5" cy="-194" r="5" fill="#F3EAF3"/>${face}`
      : `<circle cx="-40" cy="-166" r="17" fill="${c.hood}"/><circle cx="-40" cy="-166" r="9" fill="${c.dark}"/><circle cx="40" cy="-166" r="17" fill="${c.hood}"/><circle cx="40" cy="-166" r="9" fill="${c.dark}"/><circle cx="0" cy="-120" r="54" fill="${c.hood}"/><circle cx="0" cy="-113" r="41" fill="${c.trim}"/>${face}`;
    const snowCap = kind === "beanie"
      ? `<ellipse cx="-14" cy="-176" rx="13" ry="4.5" fill="#fff" opacity=".95"/>`
      : `<ellipse cx="-40" cy="-181" rx="9" ry="3.4" fill="#fff"/><ellipse cx="40" cy="-181" rx="9" ry="3.4" fill="#fff"/><ellipse cx="2" cy="-171" rx="16" ry="4.5" fill="#fff" opacity=".95"/>`;
    const body = peek ? "" : `<ellipse cx="-24" cy="-8" rx="18" ry="11" fill="${c.dark}"/><ellipse cx="24" cy="-8" rx="18" ry="11" fill="${c.dark}"/>
      <path d="M-50 -14C-58 -62 -38 -92 0 -92S58 -62 50 -14C38 0 -38 0 -50 -14Z" fill="${c.body}"/>
      <path d="M-38 -40c10 8 66 8 76 0" stroke="${c.hood}" stroke-width="5" fill="none" stroke-linecap="round" opacity=".8"/>
      <circle cx="-35" cy="-46" r="11" fill="${c.trim}"/>${wave ? `<path d="M42 -56Q70 -58 74 -92" stroke="${c.body}" stroke-width="15" fill="none" stroke-linecap="round"/><circle cx="74" cy="-98" r="12" fill="${c.trim}"/>` : `<circle cx="35" cy="-46" r="11" fill="${c.trim}"/>`}`;
    return `<g transform="translate(${x} ${y}) scale(${flip ? -s : s} ${s})">${peek ? "" : `<ellipse cx="0" cy="2" rx="64" ry="9" fill="#6B4C7A" opacity=".16"/>`}${body}${head}${snowCap}</g>`;
  }

  function snowman(id, { x = 0, y = 0, s = 1 } = {}) {
    return `<g transform="translate(${x} ${y}) scale(${s})"><ellipse cx="0" cy="2" rx="62" ry="9" fill="#6B4C7A" opacity=".16"/>
      <circle cx="0" cy="-50" r="50" fill="url(#${id}sn)"/><circle cx="0" cy="-124" r="37" fill="url(#${id}sn)"/><circle cx="0" cy="-184" r="27" fill="url(#${id}sn)"/>
      <path d="M-24 -154q24 18 48 0l4 12q-28 20-56 0Z" fill="#D9A84E"/><path d="M8 -146l8 36q6 4 12-2l-8-34Z" fill="#D9A84E"/><path d="M-22 -150q22 14 44 0M12 -128l5 18" stroke="#8A5F16" stroke-width="2.6" fill="none" opacity=".55" stroke-linecap="round"/>
      <path d="M-26 -200C-26 -224 26 -224 26 -200Z" fill="#E8A3B5"/><rect x="-29" y="-206" width="58" height="13" rx="6.5" fill="#CE7F95"/><circle cx="0" cy="-228" r="9" fill="#fff"/>
      <circle cx="-9" cy="-186" r="3.4" fill="${INK}"/><circle cx="9" cy="-186" r="3.4" fill="${INK}"/><path d="M0 -180l14 4-14 4Z" fill="#E7983F"/>
      <circle cx="0" cy="-132" r="3.6" fill="${INK}"/><circle cx="0" cy="-116" r="3.6" fill="${INK}"/><circle cx="0" cy="-60" r="4" fill="${INK}"/><circle cx="0" cy="-42" r="4" fill="${INK}"/>
      <path d="M-34 -118q-34 -14 -52 -40M-44 -134l-12 -14M34 -118q34 -14 50 -38M44 -134l10 -14" stroke="#6B4C58" stroke-width="5" fill="none" stroke-linecap="round"/></g>`;
  }

  function tree(x, y, s, shade) {
    return `<g transform="translate(${x} ${y}) scale(${s})"><rect x="-6" y="-14" width="12" height="16" fill="#2A1D27"/>
      <path d="M0 -150L34 -88H-34Z" fill="${shade}"/><path d="M0 -118L44 -48H-44Z" fill="${shade}"/><path d="M0 -84L54 -8H-54Z" fill="${shade}"/>
      <path d="M0 -150L13 -128q-13 7 -26 0ZM0 -118l16 24q-16 8 -32 0ZM0 -84l20 28q-20 9 -40 0Z" fill="#fff" opacity=".9"/></g>`;
  }

  /* Wide night scene (viewBox 760 x 440). id keeps gradient ids unique when used more than once. */
  function scene(id = "w1") {
    const stars = [[60, 50], [150, 110], [260, 40], [340, 95], [430, 30], [520, 80], [610, 36], [700, 90], [95, 190], [690, 175], [560, 150], [220, 160]].map(([a, b], i) => `<circle class="tw t${i % 4}" cx="${a}" cy="${b}" r="${i % 3 ? 1.6 : 2.4}" fill="#fff"/>`).join("");
    const sparkle = (a, b, r) => `<path class="tw t1" d="M${a} ${b - r}L${a + r * .22} ${b - r * .22}L${a + r} ${b}L${a + r * .22} ${b + r * .22}L${a} ${b + r}L${a - r * .22} ${b + r * .22}L${a - r} ${b}L${a - r * .22} ${b - r * .22}Z" fill="#F4D58D"/>`;
    return `<svg class="w-scene" viewBox="0 0 760 440" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Three babies in soft hooded towels and beanies playing in the snow beside a snowman" preserveAspectRatio="xMidYMax slice">
<defs>
<linearGradient id="${id}sky" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#241A21"/><stop offset=".55" stop-color="#4A2F44"/><stop offset="1" stop-color="#7A4E63"/></linearGradient>
<radialGradient id="${id}moon" cx=".5" cy=".5" r=".5"><stop offset="0" stop-color="#FFF1CF" stop-opacity=".95"/><stop offset=".4" stop-color="#F4D58D" stop-opacity=".35"/><stop offset="1" stop-color="#F4D58D" stop-opacity="0"/></radialGradient>
<linearGradient id="${id}h1" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#E9DAEA"/><stop offset="1" stop-color="#D9C4DC"/></linearGradient>
<linearGradient id="${id}h2" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#FFFFFF"/><stop offset="1" stop-color="#F3E8F2"/></linearGradient>
<radialGradient id="${id}sn" cx=".38" cy=".3" r=".8"><stop offset="0" stop-color="#fff"/><stop offset=".7" stop-color="#F7EEF6"/><stop offset="1" stop-color="#E4D3E6"/></radialGradient>
</defs>
<rect width="760" height="440" fill="url(#${id}sky)"/>
<circle cx="560" cy="108" r="120" fill="url(#${id}moon)"/><circle cx="560" cy="108" r="34" fill="#FFF3D6"/><circle cx="548" cy="100" r="34" fill="#4A2F44" opacity=".0"/>
${stars}${sparkle(300, 70, 9)}${sparkle(660, 150, 7)}${sparkle(120, 140, 6)}
<path d="M0 300C90 262 170 270 250 288C330 304 380 270 470 262C570 254 660 282 760 270V440H0Z" fill="url(#${id}h1)"/>
${tree(70, 292, 1.05, "#3B2735")}${tree(130, 300, .8, "#4A3243")}${tree(655, 280, 1.15, "#3B2735")}${tree(712, 292, .85, "#4A3243")}${tree(600, 286, .7, "#53394A")}
<path d="M0 352C110 316 210 322 320 342C420 360 520 330 640 326C700 324 735 332 760 338V440H0Z" fill="url(#${id}h2)"/>
<path d="M0 352C110 316 210 322 320 342C420 360 520 330 640 326C700 324 735 332 760 338" fill="none" stroke="#fff" stroke-width="3" opacity=".7"/>
${snowman(id, { x: 175, y: 372, s: .98 })}
${baby({ x: 360, y: 408, s: 1.02, tone: "blush", kind: "bear", wave: true })}
${baby({ x: 505, y: 396, s: .86, tone: "gold", kind: "beanie", flip: true })}
${baby({ x: 612, y: 418, s: .74, tone: "lilac", kind: "bear" })}
<g fill="#fff" opacity=".9"><circle cx="250" cy="388" r="4"/><circle cx="262" cy="396" r="2.6"/><circle cx="440" cy="400" r="3"/><circle cx="590" cy="412" r="3.4"/><circle cx="430" cy="425" r="2.4"/><circle cx="60" cy="400" r="3"/><circle cx="706" cy="400" r="2.6"/></g>
</svg>`;
  }

  /* A row of small babies peeking over a snow drift (hero bottom + footer top). */
  function peekRow(tones = ["blush", "gold", "lilac"]) {
    const spots = [[90, 1.0, 0], [250, .86, 1], [380, .94, 2]];
    return tones.map((t, i) => baby({ x: spots[i][0], y: 150, s: spots[i][1] * .62, tone: t, kind: i % 2 ? "beanie" : "bear", peek: true })).join("");
  }
  function drift(cls = "") {
    return `<svg class="w-drift ${cls}" viewBox="0 0 1440 120" preserveAspectRatio="none" aria-hidden="true" focusable="false"><path d="M0 70C140 18 260 30 380 62C520 98 640 74 760 48C900 18 1040 26 1160 58C1280 88 1370 70 1440 44V120H0Z" fill="#EADCEB" opacity=".9"/><path d="M0 92C150 52 290 60 430 86C570 112 700 96 840 72C980 48 1120 58 1250 84C1330 98 1390 94 1440 82V120H0Z" fill="var(--snow,#FCF6F3)"/></svg>`;
  }
  function mounds() { return [90, 250, 380].map((x, i) => `<ellipse cx="${x}" cy="${118 + (i === 1 ? 2 : 0)}" rx="${[46, 40, 44][i]}" ry="17" fill="#fff"/><ellipse cx="${x}" cy="${123 + (i === 1 ? 2 : 0)}" rx="${[46, 40, 44][i]}" ry="12" fill="#EADCEB" opacity=".55"/>`).join(""); }
  function peekers(cls = "", withMounds = false) {
    return `<svg class="w-peek ${cls}" viewBox="0 0 520 150" aria-hidden="true" focusable="false">${peekRow()}${withMounds ? mounds() : ""}<path d="M0 118C70 98 150 100 230 112C320 126 410 110 520 100V150H0Z" fill="var(--snow,#FCF6F3)"/></svg>`;
  }

  /* One baby + snowflakes for the empty bag. */
  function emptyBag() {
    return `<svg class="w-empty" viewBox="0 0 240 230" aria-hidden="true" focusable="false"><defs><radialGradient id="eb" cx=".4" cy=".3" r=".8"><stop offset="0" stop-color="#fff"/><stop offset="1" stop-color="#EADCEB"/></radialGradient></defs><ellipse cx="120" cy="206" rx="104" ry="20" fill="url(#eb)"/>${baby({ x: 120, y: 214, s: .8, tone: "blush", kind: "bear", wave: true })}<g fill="#D9C4DC"><circle cx="30" cy="40" r="4"/><circle cx="208" cy="62" r="3"/><circle cx="196" cy="22" r="2.4"/><circle cx="52" cy="92" r="2.6"/></g></svg>`;
  }

  return { baby, snowman, scene, drift, peekers, emptyBag };
});
