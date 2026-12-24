/* Prova · paskalya süsü. yilbasi.js ile aynı düzen: mevcut tasarıma dokunmaz, üstüne eklenir.
   Paskalya pazarının tarihini her yıl kendisi hesaplar; iki hafta öncesinden paskalya pazartesisinin sonuna kadar görünür.
   Sınav ve ders ekranlarında hiç görünmez. Kaldırmak için index.html'deki tek <script> satırını silmek yeter. */
(function () {
  "use strict";
  function paskalya(y) { /* Batı (Gregoryen) paskalyası */
    const a = y % 19, b = y / 100 | 0, c = y % 100, d = b >> 2, e = b % 4, g = (8 * b + 13) / 25 | 0, h = (19 * a + b - d - g + 15) % 30, i = c >> 2, k = c % 4, l = (32 + 2 * e + 2 * i - h - k) % 7, m = (a + 11 * h + 22 * l) / 451 | 0, t = h + l - 7 * m + 114;
    return [(t / 31 | 0) - 1, t % 31 + 1];
  }
  const n = new Date(), [pa, pg] = paskalya(n.getFullYear());
  if (!(n >= new Date(n.getFullYear(), pa, pg - 14) && n < new Date(n.getFullYear(), pa, pg + 2)) && !window.PROVA_PASKALYA) return;
  if (window.PROVA_BAYRAM_ACIK) return; /* bayram.js açıksa öncelik onda */
  const VIEWS = ["hos", "start", "lvl", "profil"];
  const still = matchMedia("(prefers-reduced-motion:reduce)").matches;
  const $ = s => document.querySelector(s);

  const css = document.createElement("style");
  css.textContent = `
.yb{pointer-events:none;user-select:none}.yb svg{display:block;width:100%;height:auto;overflow:visible}
body:not(.yb-on) .yb{display:none!important}
body.yb-on .win{isolation:isolate}
#yb-kar{position:fixed;inset:0;width:100%;height:100%;z-index:-1}
.yb-karh{position:absolute;inset:0;width:100%;height:100%;z-index:-1}
.yb-kizak{position:fixed;left:0;bottom:0;width:clamp(210px,25vw,350px);z-index:41;visibility:hidden;will-change:transform}
.ustbar{position:relative}.ustbar .dilsec{z-index:1}
.yb-ip{position:absolute;inset-inline:0;top:0;height:74px;overflow:hidden}
.yb-ip svg{position:absolute;top:0;left:0;width:1380px;height:74px}
.brand{position:relative}
.yb-sapka{position:absolute;left:-6px;top:-25px;width:27px;transform:rotate(-12deg)}
.hero>.yb-sahne{grid-area:1/1;align-self:end;justify-self:end;width:min(46%,340px);margin:0 -10px -14px 0;z-index:2}
.yb-sacak{position:absolute;inset:0 0 auto;height:34px;z-index:1;background:url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 420 34'%3E%3Crect width='420' height='7' fill='%231f7a55'/%3E%3Cpath d='M4 -2c-10 8 -10 16 -3 24c7 -6 9 -14 4 -24z' fill='%232f9a6d'/%3E%3Cpath d='M19 -2c-2 8 -2 19 5 27c7 -6 9 -17 4 -27z' fill='%231f7a55'/%3E%3Cpath d='M34 -2c-11 8 -11 9 -4 17c7 -6 9 -7 4 -17z' fill='%232f9a6d'/%3E%3Cpath d='M49 -2c-13 8 -13 19 -6 27c7 -6 9 -17 4 -27z' fill='%2358b987'/%3E%3Cpath d='M64 -2c-9 8 -9 8 -2 16c7 -6 9 -6 4 -16z' fill='%232f9a6d'/%3E%3Cpath d='M79 -2c-5 8 -5 18 2 26c7 -6 9 -16 4 -26z' fill='%231f7a55'/%3E%3Cpath d='M94 -2c-1 8 -1 12 6 20c7 -6 9 -10 4 -20z' fill='%232f9a6d'/%3E%3Cpath d='M109 -2c-9 8 -9 13 -2 21c7 -6 9 -11 4 -21z' fill='%232f9a6d'/%3E%3Cpath d='M124 -2c-3 8 -3 15 4 23c7 -6 9 -13 4 -23z' fill='%231f7a55'/%3E%3Cpath d='M139 -2c-10 8 -10 12 -3 20c7 -6 9 -10 4 -20z' fill='%231f7a55'/%3E%3Cpath d='M154 -2c-9 8 -9 18 -2 26c7 -6 9 -16 4 -26z' fill='%232f9a6d'/%3E%3Cpath d='M169 -2c-4 8 -4 17 3 25c7 -6 9 -15 4 -25z' fill='%2358b987'/%3E%3Cpath d='M184 -2c-7 8 -7 23 0 31c7 -6 9 -21 4 -31z' fill='%232f9a6d'/%3E%3Cpath d='M199 -2c-11 8 -11 14 -4 22c7 -6 9 -12 4 -22z' fill='%231f7a55'/%3E%3Cpath d='M214 -2c-9 8 -9 9 -2 17c7 -6 9 -7 4 -17z' fill='%2358b987'/%3E%3Cpath d='M229 -2c-9 8 -9 7 -2 15c7 -6 9 -5 4 -15z' fill='%231f7a55'/%3E%3Cpath d='M244 -2c-4 8 -4 16 3 24c7 -6 9 -14 4 -24z' fill='%2358b987'/%3E%3Cpath d='M259 -2c-10 8 -10 20 -3 28c7 -6 9 -18 4 -28z' fill='%231f7a55'/%3E%3Cpath d='M274 -2c-4 8 -4 16 3 24c7 -6 9 -14 4 -24z' fill='%231f7a55'/%3E%3Cpath d='M289 -2c-6 8 -6 12 1 20c7 -6 9 -10 4 -20z' fill='%232f9a6d'/%3E%3Cpath d='M304 -2c-9 8 -9 15 -2 23c7 -6 9 -13 4 -23z' fill='%232f9a6d'/%3E%3Cpath d='M319 -2c-12 8 -12 8 -5 16c7 -6 9 -6 4 -16z' fill='%231f7a55'/%3E%3Cpath d='M334 -2c-3 8 -3 15 4 23c7 -6 9 -13 4 -23z' fill='%2358b987'/%3E%3Cpath d='M349 -2c-5 8 -5 22 2 30c7 -6 9 -20 4 -30z' fill='%2358b987'/%3E%3Cpath d='M364 -2c-8 8 -8 11 -1 19c7 -6 9 -9 4 -19z' fill='%2358b987'/%3E%3Cpath d='M379 -2c-10 8 -10 9 -3 17c7 -6 9 -7 4 -17z' fill='%231f7a55'/%3E%3Cpath d='M394 -2c-10 8 -10 21 -3 29c7 -6 9 -19 4 -29z' fill='%231f7a55'/%3E%3Cpath d='M409 -2c-11 8 -11 18 -4 26c7 -6 9 -16 4 -26z' fill='%231f7a55'/%3E%3Ccircle cx='34.0' cy='6.4' r='4' fill='%23ff9ec2'/%3E%3Ccircle cx='38.37' cy='9.574' r='4' fill='%23ff9ec2'/%3E%3Ccircle cx='36.714' cy='14.725999999999999' r='4' fill='%23ff9ec2'/%3E%3Ccircle cx='31.286' cy='14.725999999999999' r='4' fill='%23ff9ec2'/%3E%3Ccircle cx='29.630000000000003' cy='9.574' r='4' fill='%23ff9ec2'/%3E%3Ccircle cx='34' cy='11' r='2.8' fill='%23ffc928'/%3E%3Ccircle cx='92.0' cy='4.4' r='4' fill='%23fff'/%3E%3Ccircle cx='96.37' cy='7.574' r='4' fill='%23fff'/%3E%3Ccircle cx='94.714' cy='12.725999999999999' r='4' fill='%23fff'/%3E%3Ccircle cx='89.286' cy='12.725999999999999' r='4' fill='%23fff'/%3E%3Ccircle cx='87.63' cy='7.574' r='4' fill='%23fff'/%3E%3Ccircle cx='92' cy='9' r='2.8' fill='%23ffc928'/%3E%3Ccircle cx='150.0' cy='8.4' r='4' fill='%23c5a8ff'/%3E%3Ccircle cx='154.37' cy='11.574' r='4' fill='%23c5a8ff'/%3E%3Ccircle cx='152.714' cy='16.726' r='4' fill='%23c5a8ff'/%3E%3Ccircle cx='147.286' cy='16.726' r='4' fill='%23c5a8ff'/%3E%3Ccircle cx='145.63' cy='11.574' r='4' fill='%23c5a8ff'/%3E%3Ccircle cx='150' cy='13' r='2.8' fill='%23ffc928'/%3E%3Ccircle cx='214.0' cy='5.4' r='4' fill='%23ff9ec2'/%3E%3Ccircle cx='218.37' cy='8.574' r='4' fill='%23ff9ec2'/%3E%3Ccircle cx='216.714' cy='13.725999999999999' r='4' fill='%23ff9ec2'/%3E%3Ccircle cx='211.286' cy='13.725999999999999' r='4' fill='%23ff9ec2'/%3E%3Ccircle cx='209.63' cy='8.574' r='4' fill='%23ff9ec2'/%3E%3Ccircle cx='214' cy='10' r='2.8' fill='%23ffc928'/%3E%3Ccircle cx='276.0' cy='7.4' r='4' fill='%23fff'/%3E%3Ccircle cx='280.37' cy='10.574' r='4' fill='%23fff'/%3E%3Ccircle cx='278.714' cy='15.725999999999999' r='4' fill='%23fff'/%3E%3Ccircle cx='273.286' cy='15.725999999999999' r='4' fill='%23fff'/%3E%3Ccircle cx='271.63' cy='10.574' r='4' fill='%23fff'/%3E%3Ccircle cx='276' cy='12' r='2.8' fill='%23ffc928'/%3E%3Ccircle cx='332.0' cy='4.4' r='4' fill='%23c5a8ff'/%3E%3Ccircle cx='336.37' cy='7.574' r='4' fill='%23c5a8ff'/%3E%3Ccircle cx='334.714' cy='12.725999999999999' r='4' fill='%23c5a8ff'/%3E%3Ccircle cx='329.286' cy='12.725999999999999' r='4' fill='%23c5a8ff'/%3E%3Ccircle cx='327.63' cy='7.574' r='4' fill='%23c5a8ff'/%3E%3Ccircle cx='332' cy='9' r='2.8' fill='%23ffc928'/%3E%3Ccircle cx='390.0' cy='7.4' r='4' fill='%23ff9ec2'/%3E%3Ccircle cx='394.37' cy='10.574' r='4' fill='%23ff9ec2'/%3E%3Ccircle cx='392.714' cy='15.725999999999999' r='4' fill='%23ff9ec2'/%3E%3Ccircle cx='387.286' cy='15.725999999999999' r='4' fill='%23ff9ec2'/%3E%3Ccircle cx='385.63' cy='10.574' r='4' fill='%23ff9ec2'/%3E%3Ccircle cx='390' cy='12' r='2.8' fill='%23ffc928'/%3E%3C/svg%3E") 0 0/420px 34px repeat-x}
.ldband{position:relative;overflow:clip}
.ldvis>.yb-sahne{position:absolute;left:-7%;bottom:-34px;width:45%;z-index:2}
.yb-mob{display:none}
@keyframes yb-yan{0%,100%{opacity:1}50%{opacity:.35}}
.yb .is{animation:yb-yan 2.6s ease-in-out infinite}.yb .is:nth-of-type(3n){animation-delay:-.9s}.yb .is:nth-of-type(3n+1){animation-delay:-1.7s}
@keyframes yb-hop{0%,100%{transform:translateY(0) rotate(4deg)}45%{transform:translateY(-17px) rotate(-7deg)}}.yb .hop{animation:yb-hop .62s ease-in-out infinite;transform-box:fill-box;transform-origin:50% 90%}@keyframes yb-don{to{transform:rotate(360deg)}}.yb .tek{animation:yb-don 1.6s linear infinite;transform-box:fill-box;transform-origin:50% 50%}
@keyframes yb-sal{0%,100%{transform:rotate(-4deg)}50%{transform:rotate(4deg)}}
.yb .sal{animation:yb-sal 4.5s ease-in-out infinite;transform-box:fill-box;transform-origin:50% 0}.yb .sal.b{animation-delay:-2s}
@media(max-width:1020px){.hero>.yb-sahne{position:absolute;inset:14px 14px auto;align-self:auto;justify-self:stretch;width:auto;margin:0;aspect-ratio:16/9;display:flex;align-items:flex-end;justify-content:flex-end}.hero>.yb-sahne svg{width:min(42%,300px);margin:0 -6px -14px 0}}
@media(max-width:700px){
.yb-mob{display:block;width:210px;margin:26px auto 0;flex:none}
.hero>.yb-sahne{aspect-ratio:auto;height:240px}.hero>.yb-sahne svg{width:138px}
.yb-ip{inset-inline-end:132px}
.ldav{position:relative}.yb-avs{position:absolute;left:50%;top:-44px;width:58px;margin-left:-29px;z-index:3}
.yb-ip svg{left:-70px}}
@media(min-width:701px){.yb-avs{display:none}}`;
  document.head.append(css);
  const mk = (cls, html, tag) => { const e = document.createElement(tag || "div"); e.className = "yb " + cls; e.setAttribute("aria-hidden", "true"); e.innerHTML = html || ""; return e; };

  /* ---------- çizimler ---------- */
  const P = "#ff9ec2", PD = "#f06fa0", V = "#b999ff", B = "#7fb2ff", M = "#5cc79a", Y = "#ffe14d", O = "#ffab5e", G = "#1f7a55", GL = "#2f9a6d", W = "#fff", T = "#d0a47c", TD = "#b58559", TL = "#f4e3cf", K = "#2a2130";
  /* yumurta: 0,0 merkez, yaklaşık 26x34 */
  const egg = (x, y, c, k, s, rot, cls) => { const z = ["#fff", Y, P, W][k % 4]; const pat = k % 3 === 0 ? `<path d="M-11.500-1l4.600-5 4.600 5 4.600-5 4.600 5 4.500-4.500" fill="none" stroke="${z}" stroke-width="2.600" stroke-linejoin="round"/><path d="M-11 7.500h22" stroke="${z}" stroke-width="2.600"/>` : k % 3 === 1 ? `<g fill="${z}"><circle cx="-5" cy="-6" r="2.400"/><circle cx="4" cy="-9" r="2.400"/><circle cx="0" cy="1" r="2.400"/><circle cx="8" cy="2" r="2.400"/><circle cx="-8" cy="6" r="2.400"/><circle cx="4" cy="10" r="2.400"/></g>` : `<path d="M-10.500-4h21M-12.500 3h25M-11 10h22" stroke="${z}" stroke-width="2.800"/>`; return `<g transform="translate(${x} ${y}) rotate(${rot || 0}) scale(${s || 1})"><g class="${cls || ""}"><path d="M0-17C8-17 13-4 13 4S8 17 0 17-13 12-13 4-8-17 0-17z" fill="${c}"/>${pat}<path d="M-6-9q2-4 5-4" stroke="#fff" stroke-width="2" stroke-linecap="round" fill="none" opacity=".8"/></g></g>`; };
  const flower = (x, y, r, c) => { let d = ""; for (let i = 0; i < 5; i++) { const a = i * 1.2566 - 1.5708; d += `<circle cx="${x + Math.cos(a) * r}" cy="${y + Math.sin(a) * r}" r="${r * .82}" fill="${c}"/>`; } return d + `<circle cx="${x}" cy="${y}" r="${r * .58}" fill="#ffc928"/>`; };
  const tulip = (x, y, h, c) => `<path d="M${x} ${y}v${-h}" stroke="${GL}" stroke-width="4" stroke-linecap="round"/><path d="M${x} ${y}c-14-6-15-18-14-26 8 4 14 12 14 26zm0 0c13-4 14-13 14-20-8 3-13 9-14 20z" fill="${GL}"/><path d="M${x - 10} ${y - h - 16}l6 5 4-8 4 8 6-5c2 14-1 22-10 22s-12-8-10-22z" fill="${c}"/>`;
  const HAT = `<svg viewBox="0 0 60 60"><path d="M20 58C6 40 4 14 13 5c10 2 17 26 15 53z" fill="${T}"/><path d="M20 52C12 38 10 20 14 13c6 5 9 22 9 39z" fill="${P}"/><path d="M34 58C32 32 40 8 50 6c8 10 4 36-9 52z" fill="${T}"/><path d="M38 52c-1-18 4-33 10-38 3 9 0 26-7 38z" fill="${P}"/></svg>`;

  function garland() { /* ampul yerine boyalı yumurtalar ve çiçekler */
    let rope = "", items = ""; const seg = 230, cols = [P, B, Y, M, V, O];
    for (let s = 0; s < 6; s++) {
      const x0 = s * seg; rope += `M${x0} -2Q${x0 + seg / 2} 40 ${x0 + seg} -2`;
      for (let i = 1; i < 8; i++) {
        const t = i / 8, x = x0 + seg * t, y = -2 + 84 * t * (1 - t);
        if (i % 2) items += egg(x, y + 17, cols[(s * 4 + (i >> 1)) % 6], cols[(s * 4 + (i >> 1)) % 6] === Y ? 2 : (s + i >> 1) % 2 ? 0 : 1, .82, 0, "sal" + (i % 4 === 1 ? " b" : ""));
        else items += flower(x, y + 1, 5, i === 4 ? W : s % 2 ? V : P) + (i === 4 ? `<circle cx="${x}" cy="${y + 1}" r="10" fill="none" stroke="#dfe5f5" stroke-width="1"/>` : "");
      }
    }
    return `<svg viewBox="0 0 1380 74"><path d="${rope}" fill="none" stroke="${GL}" stroke-width="3"/>${items}</svg>`;
  }

  function scene() { /* çiçek açmış ağaç, yumurtalı tavşan, sepet, laleler */
    const cl = [[92, 118, 44], [140, 78, 50], [196, 104, 46], [118, 148, 38], [176, 146, 42], [146, 116, 46]];
    const bl = [[84, 104], [112, 78], [146, 48], [178, 76], [212, 96], [100, 142], [134, 110], [166, 124], [200, 140], [140, 156], [72, 130], [222, 122]];
    return `<svg viewBox="0 0 370 330">
<path d="M4 316C24 286 80 278 130 282c60-8 120-8 164 2 40-2 66 12 72 32-60 14-302 14-362 0z" fill="${M}"/><path d="M4 316c60-12 110-6 170-8s140-6 192 8c-60 14-302 14-362 0z" fill="${GL}"/>
<path d="M134 290c8-34 6-62-4-92l-26-34 8-5 26 28 4-56h12l2 60 26-30 8 6-28 38c-6 30-4 56 6 85z" fill="#8a5a3a"/><path d="M152 290c2-40 0-70 2-98l26-31 8 6-28 38c-6 30-4 56 6 85z" fill="#6f452b"/>
${cl.map(([x, y, r]) => `<circle cx="${x}" cy="${y}" r="${r}" fill="#ffc4da"/>`).join("")}
${cl.map(([x, y, r]) => `<circle cx="${x - 7}" cy="${y - 9}" r="${r * .66}" fill="#ffd9e7"/>`).join("")}
${bl.map(([x, y], i) => flower(x, y, 5.5, i % 3 ? W : PD)).join("")}
<path d="M104 160v22M196 146v26" stroke="${W}" stroke-width="2"/>${egg(104, 196, B, 1, .85, 0, "sal")}${egg(196, 186, Y, 2, .85, 0, "sal b")}
${tulip(206, 300, 34, PD)}${tulip(186, 304, 24, Y)}${tulip(352, 306, 30, V)}
<g>${egg(38, 262, P, 0, 1, -16)}${egg(62, 256, Y, 2, 1.05, 4)}${egg(86, 262, V, 1, 1, 16)}<path d="M22 268C26 200 98 200 102 268" fill="none" stroke="#b7793f" stroke-width="6"/>
<path d="M18 268h88l-10 40H28z" fill="#d79a56"/><path d="M22 282h80M25 295h74" stroke="#b7793f" stroke-width="3"/><path d="M36 270l4 37M54 270l1 38M72 270l-2 38M90 270l-5 37" stroke="#b7793f" stroke-width="3"/><rect x="14" y="263" width="96" height="10" rx="5" fill="#b7793f"/></g>
${egg(128, 300, O, 0, .9, -24)}
<g><path d="M262 172c-20-26-20-66-6-78 16 6 24 44 20 76z" fill="${T}"/><path d="M264 162c-11-20-12-46-6-56 8 8 13 34 11 54z" fill="${P}"/><path d="M296 170c-4-32 6-66 22-74 12 12 10 52-8 78z" fill="${T}"/><path d="M301 162c-2-24 5-46 15-55 5 14 1 38-8 56z" fill="${P}"/>
<path d="M286 210c34 0 46 34 44 62-2 24-20 36-44 36s-42-12-44-36c-2-28 10-62 44-62z" fill="${T}"/><ellipse cx="286" cy="268" rx="26" ry="34" fill="${TL}"/>
<ellipse cx="258" cy="306" rx="22" ry="10" fill="${TD}"/><ellipse cx="314" cy="306" rx="22" ry="10" fill="${TD}"/>
<ellipse cx="286" cy="192" rx="39" ry="34" fill="${T}"/><ellipse cx="286" cy="206" rx="21" ry="15" fill="${TL}"/>
<circle cx="270" cy="188" r="5" fill="${K}"/><circle cx="302" cy="188" r="5" fill="${K}"/><circle cx="271.800" cy="186" r="1.700" fill="#fff"/><circle cx="303.800" cy="186" r="1.700" fill="#fff"/><ellipse cx="260" cy="201" rx="6.500" ry="4" fill="${P}" opacity=".7"/><ellipse cx="312" cy="201" rx="6.500" ry="4" fill="${P}" opacity=".7"/>
<path d="M281 198h10l-5 6z" fill="${PD}" stroke="${PD}" stroke-width="2" stroke-linejoin="round"/><path d="M286 204v4m-7 0q3.500 5 7 0 3.500 5 7 0" fill="none" stroke="${K}" stroke-width="2.200" stroke-linecap="round"/>
<path d="M286 228l-20-9v19zM286 228l20-9v19z" fill="#1d3fa8"/><circle cx="286" cy="228" r="5" fill="${Y}"/>
${egg(286, 264, P, 1, 1.35)}<ellipse cx="264" cy="266" rx="13" ry="8" fill="${TD}" transform="rotate(18 264 266)"/><ellipse cx="308" cy="266" rx="13" ry="8" fill="${TD}" transform="rotate(-18 308 266)"/></g></svg>`;
  }

  const sleigh = `<svg viewBox="0 0 400 170"><path d="M186 118C210 126 232 116 252 108" fill="none" stroke="#8a5a3a" stroke-width="3"/>
${egg(50, 74, P, 0, 1.15, -14)}${egg(82, 66, B, 1, 1.2, 4)}${egg(116, 66, Y, 2, 1.2, -4)}${egg(148, 74, V, 1, 1.15, 14)}${egg(66, 88, M, 1, 1, 8)}${egg(100, 88, O, 0, 1.05)}${egg(134, 90, PD, 0, 1, -8)}
<path d="M24 92h154l-12 44H36z" fill="#1d3fa8"/><path d="M29 110h144" stroke="#2f56c9" stroke-width="5"/><rect x="18" y="86" width="166" height="11" rx="5.500" fill="${Y}"/>${flower(101, 117, 7, W)}
${[60, 142].map(x => `<g class="tek"><circle cx="${x}" cy="144" r="20" fill="#8a5a3a"/><circle cx="${x}" cy="144" r="14" fill="#f0d3a8"/><path d="M${x - 14} 144h28M${x} 130v28" stroke="#8a5a3a" stroke-width="4"/><circle cx="${x}" cy="144" r="5" fill="#8a5a3a"/></g>`).join("")}
<g transform="translate(244 40)"><g class="hop"><circle cx="16" cy="74" r="12" fill="${TL}"/><path d="M30 104l-20 14M86 104l20 12" stroke="${TD}" stroke-width="12" stroke-linecap="round"/><ellipse cx="54" cy="82" rx="42" ry="28" fill="${T}"/><path d="M22 98c18 16 50 16 68-2-8 18-54 22-68 2z" fill="${TL}"/><ellipse cx="34" cy="90" rx="22" ry="20" fill="${TD}" opacity=".55"/><path d="M38 108l-18 14M78 106l22 14" stroke="${T}" stroke-width="12" stroke-linecap="round"/>
<path d="M94 42C76 34 56 14 60 2c16-2 38 16 44 34z" fill="${TD}"/><path d="M104 38C94 22 86-2 96-10c14 6 22 28 20 48z" fill="${T}"/><path d="M107 32c-6-12-10-28-7-34 8 6 12 20 11 33z" fill="${P}"/>
<ellipse cx="108" cy="56" rx="25" ry="21" fill="${T}"/><ellipse cx="121" cy="64" rx="13" ry="10" fill="${TL}"/><circle cx="112" cy="50" r="4" fill="${K}"/><circle cx="113.400" cy="48.600" r="1.400" fill="#fff"/><circle cx="133" cy="59" r="4" fill="${PD}"/><ellipse cx="104" cy="63" rx="5.500" ry="3.500" fill="${P}" opacity=".8"/><path d="M82 66c4 8 12 14 22 14" stroke="#1d3fa8" stroke-width="7" fill="none" stroke-linecap="round"/><circle cx="96" cy="80" r="5" fill="${Y}"/></g></g></svg>`;

  /* ---------- yerleştir ---------- */
  const put = (sel, el, first) => { const p = $(sel); if (p) first ? p.prepend(el) : p.append(el); };
  put(".ustbar", mk("yb-ip", garland()), true);
  put(".brand", mk("yb-sapka", HAT, "span"));
  put(".hero", mk("yb-sahne", scene())); put(".hero", mk("yb-sacak"));
  put(".ldvis", mk("yb-sahne", scene())); put(".ldband", mk("yb-sacak"));
  put(".ldcopy", mk("yb-mob", scene())); put(".ldav", mk("yb-avs", HAT));

  /* ---------- kar ve kristaller: zeminin üstünde, yazıların ve görsellerin arkasında. Mavi alan (.hero) kendi zeminini çizdiği için aynı kar oraya ikinci tuvalle basılır. ---------- */
  const cv = mk("", "", "canvas"); cv.id = "yb-kar"; put(".win", cv, true);
  const hero = $(".hero"), hv = mk("yb-karh", "", "canvas"); if (hero) hero.prepend(hv);
  const c1 = cv.getContext("2d"), c2 = hv.getContext("2d"); let cx = c1; let WD, HT, fl = [], raf = 0, last = 0;
  const born = top => { const k = Math.random() < .28, z = Math.random(); return { k, x: Math.random() * WD, y: top ? -20 : Math.random() * HT, r: k ? 7 + z * 9 : 1.6 + z * 2.8, v: 22 + z * 34, a: Math.random() * 6.3, w: (Math.random() - .5) * 1.6, p: Math.random() * 6.3 }; };
  function size() { const d = Math.min(2, devicePixelRatio || 1); WD = innerWidth; HT = innerHeight; cv.width = WD * d; cv.height = HT * d; cx.setTransform(d, 0, 0, d, 0, 0); const c = Math.round(Math.min(90, 26 + WD / 22)); fl = Array.from({ length: c }, () => born()); }
  const PC = ["#ffb3cf", "#ffd0e1", "#cdb8ff", "#bfe8d3"];
  function crystal(f) {
    cx.save(); cx.translate(f.x, f.y); cx.rotate(f.a);
    for (let i = 0; i < 5; i++) { cx.rotate(1.2566); cx.beginPath(); cx.ellipse(0, -f.r * .58, f.r * .36, f.r * .5, 0, 0, 6.3); cx.fill(); }
    cx.fillStyle = "#ffd23f"; cx.beginPath(); cx.arc(0, 0, f.r * .26, 0, 6.3); cx.fill(); cx.restore();
  }
  function petal(f) { cx.save(); cx.translate(f.x, f.y); cx.rotate(f.a); cx.scale(1, .45 + .4 * Math.abs(Math.sin(f.p * .9))); const r = f.r * 2.1; cx.beginPath(); cx.moveTo(-r, 0); cx.quadraticCurveTo(-r * .2, -r, r, -r * .25); cx.quadraticCurveTo(r * .7, 0, r, r * .25); cx.quadraticCurveTo(-r * .2, r, -r, 0); cx.fill(); cx.restore(); }
  function paint(c, col, alpha) {
    cx = c; cx.strokeStyle = cx.fillStyle = col; cx.lineCap = "round"; cx.globalAlpha = alpha;
    fl.forEach((f, i) => { cx.fillStyle = PC[i % 4]; f.k ? crystal(f) : petal(f); });
  }
  function draw(dt) {
    const dark = document.documentElement.dataset.theme === "dark";
    for (const f of fl) {
      f.y += f.v * dt; f.p += dt; f.x += Math.sin(f.p) * 12 * dt; f.a += f.w * dt;
      if (f.y > HT + 20) Object.assign(f, born(true));
    }
    c1.clearRect(0, 0, WD, HT); paint(c1, dark ? "#dfe8ff" : "#9db7f2", dark ? .45 : .85);
    const b = hero && hero.getBoundingClientRect();
    if (b && b.width && b.bottom > 0 && b.top < HT) {
      const d = Math.min(2, devicePixelRatio || 1), w = Math.round(b.width * d), h = Math.round(b.height * d);
      if (hv.width !== w || hv.height !== h) { hv.width = w; hv.height = h; }
      c2.setTransform(d, 0, 0, d, 0, 0); c2.clearRect(0, 0, b.width, b.height); c2.translate(-b.left, -b.top); paint(c2, "#dfe8ff", .5);
    }
  }
  const loop = t => { draw(Math.min(.05, (t - last) / 1000)); last = t; raf = requestAnimationFrame(loop); };

  /* ---------- kızak: açılışta bir kez, sonra 40 saniyede bir geçer ---------- */
  const kz = mk("yb-kizak", sleigh); document.body.append(kz); let tm = 0, an = null;
  function fly() {
    if (!on || document.hidden || still) return;
    const w = kz.offsetWidth; kz.style.visibility = "visible";
    an = kz.animate([{ transform: `translateX(${-w}px)` }, { transform: `translateX(${WD + 40}px)` }], { duration: Math.max(11000, WD * 10), easing: "linear" });
    an.onfinish = () => { kz.style.visibility = "hidden"; };
    tm = setTimeout(fly, 40000);
  }

  let on = false;
  function sync() {
    const v = $(".view.on"), want = !!v && VIEWS.includes(v.dataset.view), run = want && !document.hidden;
    document.body.classList.toggle("yb-on", want);
    if (run === on) return; on = run; cancelAnimationFrame(raf); clearTimeout(tm);
    if (!run) { if (an) an.cancel(); kz.style.visibility = "hidden"; return; }
    if (still) draw(0); else { last = performance.now(); raf = requestAnimationFrame(loop); tm = setTimeout(fly, 1500); }
  }
  size(); addEventListener("resize", () => { if (innerWidth !== WD || Math.abs(innerHeight - HT) > 120) { size(); if (still && on) draw(0); } });
  const mo = new MutationObserver(sync); document.querySelectorAll(".view").forEach(x => mo.observe(x, { attributes: true, attributeFilter: ["class"] }));
  document.addEventListener("visibilitychange", sync); sync();
})();
