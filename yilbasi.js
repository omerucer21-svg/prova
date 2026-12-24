/* Prova · yılbaşı süsü. Mevcut tasarıma dokunmaz, üstüne eklenir; 15 Aralık – 7 Ocak arası kendiliğinden çıkar, sonra kaybolur.
   Sınav ve ders ekranlarında hiç görünmez. Kaldırmak için index.html'deki tek <script> satırını silmek yeter. */
(function () {
  "use strict";
  const n = new Date(), md = (n.getMonth() + 1) * 100 + n.getDate();
  if (!(md >= 1215 || md <= 107) && !window.PROVA_YILBASI) return;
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
.yb-kizak{position:fixed;left:0;top:0;width:clamp(300px,42vw,600px);z-index:41;visibility:hidden;will-change:transform}
.ustbar{position:relative}.ustbar .dilsec{z-index:1}
.yb-ip{position:absolute;inset-inline:0;top:0;height:74px;overflow:hidden}
.yb-ip svg{position:absolute;top:0;left:0;width:1380px;height:74px}
.brand{position:relative}
.yb-sapka{position:absolute;left:-13px;top:-17px;width:35px;transform:rotate(-16deg)}
.hero>.yb-sahne{grid-area:1/1;align-self:end;justify-self:end;width:min(46%,340px);margin:0 -10px -14px 0;z-index:2}
.yb-sacak{position:absolute;inset:0 0 auto;height:34px;z-index:1;background:url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 420 34'%3E%3Cpath fill='%23fff' d='M0 0H420V11C408 11 407 20 397 20S386 12 374 12 362 30 349 30 337 13 322 13 309 22 297 22 286 11 270 11 256 26 242 26 229 14 214 14 202 33 188 33 176 13 160 13 148 21 136 21 124 11 110 11 98 28 84 28 71 13 56 13 45 20 34 20 14 11 0 11Z'/%3E%3C/svg%3E") 0 0/420px 34px repeat-x}
.ldband{position:relative;overflow:clip}
.ldvis>.yb-sahne{position:absolute;left:-7%;bottom:-34px;width:45%;z-index:2}
.yb-mob{display:none}
@keyframes yb-yan{0%,100%{opacity:1}50%{opacity:.35}}
.yb .is{animation:yb-yan 2.6s ease-in-out infinite}.yb .is:nth-of-type(3n){animation-delay:-.9s}.yb .is:nth-of-type(3n+1){animation-delay:-1.7s}
@keyframes yb-sal{0%,100%{transform:rotate(-4deg)}50%{transform:rotate(4deg)}}
.yb .sal{animation:yb-sal 4.5s ease-in-out infinite;transform-box:fill-box;transform-origin:50% 0}.yb .sal.b{animation-delay:-2s}
@media(max-width:1020px){.hero>.yb-sahne{position:absolute;inset:14px 14px auto;align-self:auto;justify-self:stretch;width:auto;margin:0;aspect-ratio:16/9;display:flex;align-items:flex-end;justify-content:flex-end}.hero>.yb-sahne svg{width:min(42%,300px);margin:0 -6px -14px 0}}
@media(max-width:700px){
.yb-mob{display:block;width:210px;margin:26px auto 0;flex:none}
.hero>.yb-sahne{aspect-ratio:auto;height:240px}.hero>.yb-sahne svg{width:138px}
.yb-ip{inset-inline-end:132px}
.ldav{position:relative}.yb-avs{position:absolute;left:50%;top:-27px;width:66px;margin-left:-41px;z-index:3;transform:rotate(-10deg)}
.yb-ip svg{left:-70px}}
@media(min-width:701px){.yb-avs{display:none}}`;
  document.head.append(css);
  const mk = (cls, html, tag) => { const e = document.createElement(tag || "div"); e.className = "yb " + cls; e.setAttribute("aria-hidden", "true"); e.innerHTML = html || ""; return e; };

  /* ---------- çizimler ---------- */
  const R = "#d3273e", RD = "#a81830", W = "#fff", WS = "#dbe6fa", G = "#1f7a55", GD = "#14593f", GL = "#2f9a6d", Y = "#ffe14d", N = "#1d3fa8", SK = "#f3c3a0";
  const HAT = `<svg viewBox="0 0 80 58"><path d="M12 44C14 20 32 4 50 6c14 2 21 14 22 27-8-9-14-10-18-7 6 5 9 11 10 18z" fill="${R}"/><path d="M54 26c6 5 9 11 10 18H50c2-8 2-13 4-18z" fill="${RD}"/><rect x="5" y="40" width="65" height="15" rx="7.5" fill="${W}" stroke="${WS}" stroke-width="1.5"/><circle cx="72" cy="36" r="7.5" fill="${W}" stroke="${WS}" stroke-width="1.5"/></svg>`;
  /* eldiven: 30x40, bilek üstte */
  const mitten = (c, d) => `<path d="M7 9h17v11c4-3 9-1 8 3-1 5-6 6-8 10-2 5-15 6-17-3C6 25 7 17 7 9z" fill="${c}"/><rect x="5" y="2" width="21" height="9" rx="4" fill="${W}" stroke="${WS}"/><path d="M11 22l4 4 4-4" fill="none" stroke="${d}" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"/>`;
  const scarf = `<path d="M3 0h17v44H3z" fill="${R}"/><path d="M3 8h17v6H3zM3 22h17v6H3z" fill="${W}"/><path d="M3 36h17v6H3z" fill="${Y}"/><path d="M5 44v7M9 44v7M14 44v7M18 44v7" stroke="${R}" stroke-width="2.4" stroke-linecap="round"/>`;

  function garland() { /* ampuller + eldiven + atkı aynı ipte */
    let rope = "", items = ""; const seg = 230, cols = [R, Y, N, GL];
    for (let s = 0; s < 6; s++) {
      const x0 = s * seg; rope += `M${x0} -2Q${x0 + seg / 2} 40 ${x0 + seg} -2`;
      for (let i = 1; i < 8; i++) {
        const t = i / 8, x = x0 + seg * t, y = -2 + 84 * t * (1 - t);
        if (i === 4) {
          const k = s % 3;
          if (k === 0) items += `<g transform="translate(${x - 34} ${y - 2})"><g class="sal">${mitten(R, W)}</g></g><g transform="translate(${x + 2} ${y - 2})"><g class="sal b">${mitten(R, W)}</g></g>`;
          else if (k === 1) items += `<g transform="translate(${x - 11} ${y - 2})"><g class="sal">${scarf}</g></g>`;
          else items += `<g transform="translate(${x - 34} ${y - 2})"><g class="sal b">${mitten(G, Y)}</g></g><g transform="translate(${x + 2} ${y - 2})"><g class="sal">${mitten(G, Y)}</g></g>`;
        } else if (!(i === 3 || i === 5) || s % 3 === 1) items += `<rect x="${x - 2.5}" y="${y - 1}" width="5" height="6" rx="1.5" fill="#33415f"/><path class="is" d="M${x} ${y + 4}c6 5 6 14 0 17-6-3-6-12 0-17z" fill="${cols[(s * 7 + i) % 4]}"/>`;
      }
    }
    return `<svg viewBox="0 0 1380 74"><path d="${rope}" fill="none" stroke="#33415f" stroke-width="2"/>${items}</svg>`;
  }

  function scene() { /* çam ağacı, atkılı eldivenli kardan adam, hediyeler */
    const tier = (y, w, h, c) => { const l = 150 - w, r = 150 + w, s = w * 2 / 5; let d = `M150 ${y}C${150 + w * .28} ${y + h * .55} ${150 + w * .62} ${y + h * .82} ${r} ${y + h}`; for (let i = 0; i < 5; i++) d += `q${-s / 2} ${15} ${-s} 0`; return `<path d="${d}C${150 - w * .62} ${y + h * .82} ${150 - w * .28} ${y + h * .55} 150 ${y}z" fill="${c}"/>`; };
    const shade = (y, w, h) => `<path d="M150 ${y}C${150 + w * .28} ${y + h * .55} ${150 + w * .62} ${y + h * .82} ${150 + w} ${y + h}q${-w / 5} 15 ${-w * .4} 0q${-w / 5} 15 ${-w * .4} 0C${150 + w * .22} ${y + h * .6} ${150 + w * .1} ${y + h * .4} 150 ${y}z" fill="${GD}" opacity=".45"/>`;
    const snow = (y, w, h) => `<path d="M${150 - w} ${y + h}C${150 - w * .62} ${y + h * .82} ${150 - w * .42} ${y + h * .66} ${150 - w * .32} ${y + h * .52}c4 12-2 16-8 20s-4 12-${w * .2} 15-12 10-${w * .28} 12z" fill="${W}"/>`;
    const ball = (x, y, c, r) => `<circle cx="${x}" cy="${y}" r="${r || 7.5}" fill="${c}"/><circle cx="${x - 2.4}" cy="${y - 2.6}" r="2" fill="#fff" opacity=".75"/>`;
    const lamp = (x, y) => `<circle class="is" cx="${x}" cy="${y}" r="3.6" fill="#fff3b0"/>`;
    return `<svg viewBox="0 0 370 330">
<path d="M4 318C20 286 70 280 120 284c50-10 120-12 170-2 44-4 70 12 76 36-60 14-300 14-362 0z" fill="${W}"/><path d="M4 318c60-12 110-6 170-8s140-6 192 8c-60 14-300 14-362 0z" fill="${WS}"/>
<rect x="138" y="262" width="24" height="34" rx="3" fill="#7a4a2b"/><rect x="150" y="262" width="12" height="34" rx="3" fill="#5f3820"/>
${tier(160, 104, 104, G)}${shade(160, 104, 104)}${snow(160, 104, 104)}
${tier(104, 84, 90, GL)}${shade(104, 84, 90)}${snow(104, 84, 90)}
${tier(50, 62, 80, G)}${shade(50, 62, 80)}${snow(50, 62, 80)}
<path d="M106 124q44 26 92-2M84 186q66 36 138-6M66 252q84 38 172-10" fill="none" stroke="${Y}" stroke-width="3" stroke-linecap="round" stroke-dasharray=".1 8"/>
${ball(136, 112, R)}${ball(170, 104, Y, 6.5)}${ball(120, 172, Y)}${ball(160, 176, R, 8.5)}${ball(198, 172, "#8fb0ff")}${ball(96, 240, "#8fb0ff")}${ball(134, 238, R, 8.5)}${ball(176, 246, Y, 8.5)}${ball(216, 240, R)}
${lamp(152, 88)}${lamp(142, 146)}${lamp(182, 146)}${lamp(112, 212)}${lamp(154, 212)}${lamp(194, 214)}
<path d="M150 16l8.500 18.500 20 2.500-14.800 13.800 3.900 20L150 61l-17.600 9.800 3.900-20L121.500 37l20-2.500z" fill="${Y}" stroke="#f0b400" stroke-width="2" stroke-linejoin="round"/>
<g><rect x="36" y="262" width="52" height="42" rx="4" fill="${N}"/><rect x="32" y="254" width="60" height="13" rx="4" fill="#2b52c8"/><path d="M57 254h10v50H57z" fill="${Y}"/><path d="M62 254c-20-2-22-20-10-18 6 1 9 10 10 18zm0 0c20-2 22-20 10-18-6 1-9 10-10 18z" fill="none" stroke="${Y}" stroke-width="5" stroke-linejoin="round"/></g>
<g><rect x="92" y="280" width="38" height="28" rx="4" fill="${R}"/><path d="M107 280h8v28h-8z" fill="${W}"/><path d="M111 280c-14-1-16-14-8-13 5 1 7 7 8 13zm0 0c14-1 16-14 8-13-5 1-7 7-8 13z" fill="none" stroke="${W}" stroke-width="4"/></g>
<g><circle cx="276" cy="262" r="45" fill="${W}"/><path d="M276 307a45 45 0 0 0 38-69c0 34-26 52-66 59 8 6 17 10 28 10z" fill="${WS}"/>
<circle cx="276" cy="190" r="31" fill="${W}"/><path d="M276 221a31 31 0 0 0 26-48c0 24-18 37-46 41 5 4 12 7 20 7z" fill="${WS}"/>
<path d="M236 244L212 222M316 244l26-26" stroke="#6b4327" stroke-width="5" stroke-linecap="round"/>
<g transform="translate(222 232) rotate(152)">${mitten(R, W)}</g><g transform="translate(352 226) rotate(-148) scale(-1 1) translate(-32 0)">${mitten(R, W)}</g>
<circle cx="265" cy="184" r="3.600" fill="#1c2438"/><circle cx="288" cy="184" r="3.600" fill="#1c2438"/><path d="M276 191l-24 7c-3 1-2 4 1 4l23-2z" fill="#f5862e"/><path d="M268 205q9 6 18-1" fill="none" stroke="#1c2438" stroke-width="2.600" stroke-linecap="round"/>
<circle cx="276" cy="252" r="3.800" fill="#1c2438"/><circle cx="276" cy="270" r="3.800" fill="#1c2438"/>
<path d="M292 218l24 6-9 46-19-4z" fill="${RD}"/><path d="M312 236l-22-4M309 252l-20-4" stroke="${W}" stroke-width="5"/><path d="M289 266l-2 9M295 268l-2 9M301 269l-2 9M306 270l-2 9" stroke="${RD}" stroke-width="3" stroke-linecap="round"/>
<path d="M246 208c18 14 42 14 60 0l6 13c-20 17-52 17-72 0z" fill="${R}"/><path d="M258 215l-5 14M276 219v14M294 215l5 14" stroke="${W}" stroke-width="5"/>
<path d="M254 160h44l-3-36c-10-5-28-5-38 0z" fill="#1c2438"/><path d="M255 146c12 4 30 4 42 0l1 12h-44z" fill="${R}"/><rect x="240" y="156" width="72" height="8" rx="4" fill="#1c2438"/><path d="M257 124c10-9 28-9 38 0-10 5-28 5-38 0z" fill="${W}"/></g></svg>`;
  }

  const deer = lead => `<path d="M46 72L36 92l-16 6M92 70l14 20 13-2" fill="none" stroke="#6d4123" stroke-width="7" stroke-linecap="round" stroke-linejoin="round"/>
<path d="M31 56c-9-3-11-10-8-16 7 1 12 6 13 12z" fill="#f2e3cf"/><path d="M29 58c0-12 10-16 24-14 14 3 24 2 31-4 7-6 8-14 14-20 6-5 14-4 18 1l11 9c4 5 0 9-5 9l-9 1c-3 13-6 21-13 28-8 8-20 9-30 7-11-2-18 3-28 1-9-2-13-9-13-18z" fill="#9a6238"/>
<path d="M50 73c10-6 24-4 34-6 8-2 14-8 18-16-1 8-4 13-8 17-8 8-20 9-30 7-5-1-9 0-14-2z" fill="#c08a5a"/>
<path d="M38 70L24 82 9 80M86 72l18 8 13-9" fill="none" stroke="#85522d" stroke-width="7" stroke-linecap="round" stroke-linejoin="round"/>
<path d="M97 21c-7-3-8-9-5-13 6 1 10 5 10 11z" fill="#85522d"/>
<path d="M104 18C96 8 99-4 106-12M101 5c-7-1-11-6-12-12M108 17c1-10 8-16 17-19M113 5c-1-6 1-11 5-15" fill="none" stroke="#5b371e" stroke-width="3.600" stroke-linecap="round"/>
<circle cx="112" cy="25" r="2.500" fill="#1c1410"/><circle cx="127" cy="32" r="${lead ? 5.5 : 3.8}" fill="${lead ? "#ff3b4e" : "#2c1a10"}"/>
<path d="M88 36c4 8 11 12 18 12" fill="none" stroke="${R}" stroke-width="6" stroke-linecap="round"/><circle cx="104" cy="54" r="4" fill="${Y}"/><path d="M58 43c-3 12-3 22 0 33" fill="none" stroke="${R}" stroke-width="5"/>`;
  const sleigh = `<svg viewBox="0 0 680 210">
<path d="M150 104C230 122 300 96 352 86S540 66 590 58" fill="none" stroke="#7a4a2b" stroke-width="2.600"/>
<g transform="translate(224 58)"><g class="dr">${deer()}</g></g><g transform="translate(368 44)"><g class="dr b">${deer()}</g></g><g transform="translate(512 28)"><g class="dr">${deer(1)}</g></g>
<path d="M26 98C16 66 28 40 52 38c26-2 40 22 36 62z" fill="#8a5a34"/><path d="M42 42c6 6 16 6 22-1" fill="none" stroke="${Y}" stroke-width="5" stroke-linecap="round"/><rect x="28" y="24" width="24" height="22" rx="3" fill="${GL}" transform="rotate(-14 40 35)"/><path d="M38 23l5 22" stroke="${W}" stroke-width="5"/>
<path d="M84 112c-4-30 8-48 30-48s36 18 32 48z" fill="${R}"/><path d="M110 66h11v46h-11z" fill="${W}"/>
<path d="M126 76c10 4 18 12 26 24" stroke="${R}" stroke-width="17" stroke-linecap="round"/><path d="M144 91l9 10" stroke="${W}" stroke-width="18"/><circle cx="158" cy="104" r="9" fill="${G}"/>
<circle cx="116" cy="46" r="18" fill="${SK}"/><path d="M96 46c-4 22 6 38 24 38s24-16 19-32c-6 5-12 4-17 0-8 5-18 4-26-6z" fill="${W}"/><path d="M118 54c6-5 13-4 17 0-5 5-12 5-17 0z" fill="${WS}"/><circle cx="133" cy="47" r="4" fill="#eb9b7c"/><circle cx="124" cy="42" r="2.200" fill="#1c1410"/>
<path d="M96 36C96 14 112 6 122 10c9 4 14 12 14 24z" fill="${R}"/><path d="M104 20C92 10 78 12 72 24c10-2 18 0 25 8z" fill="${RD}"/><circle cx="71" cy="25" r="7" fill="${W}"/><rect x="92" y="30" width="49" height="10" rx="5" fill="${W}"/>
<path d="M14 92c-6-22 6-34 18-30 9 3 6 14 0 14 2 14 16 22 34 22h74c20 0 28-10 30-24 16 2 18 14 16 28-4 30-22 44-50 44H62c-30 0-42-22-48-54z" fill="${R}"/>
<path d="M22 112c10 14 24 18 42 18h76c22 0 36-6 45-20-6 24-23 36-49 36H62c-24 0-34-14-40-34z" fill="${RD}"/>
<path d="M14 92c-6-22 6-34 18-30 9 3 6 14 0 14 2 14 16 22 34 22h74c20 0 28-10 30-24" fill="none" stroke="${Y}" stroke-width="5" stroke-linecap="round"/>
<path d="M64 146v18M132 146v18M24 166h140c22 0 34-10 32-28-1-8-12-8-12 0" fill="none" stroke="#e9b800" stroke-width="6" stroke-linecap="round" stroke-linejoin="round"/></svg>`;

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
  const born = top => { const k = Math.random() < .34, z = Math.random(); return { k, x: Math.random() * WD, y: top ? -20 : Math.random() * HT, r: k ? 7 + z * 9 : 1.6 + z * 2.8, v: 22 + z * 34, a: Math.random() * 6.3, w: (Math.random() - .5) * .7, p: Math.random() * 6.3 }; };
  function size() { const d = Math.min(2, devicePixelRatio || 1); WD = innerWidth; HT = innerHeight; cv.width = WD * d; cv.height = HT * d; cx.setTransform(d, 0, 0, d, 0, 0); const c = Math.round(Math.min(90, 26 + WD / 22)); fl = Array.from({ length: c }, () => born()); }
  function crystal(f) {
    cx.save(); cx.translate(f.x, f.y); cx.rotate(f.a); cx.lineWidth = Math.max(1.1, f.r / 8); cx.beginPath();
    for (let i = 0; i < 6; i++) { cx.rotate(Math.PI / 3); const r = f.r; cx.moveTo(0, 0); cx.lineTo(0, -r); for (const [q, l] of [[.45, .28], [.72, .24]]) { cx.moveTo(-r * l, -r * (q + l * .75)); cx.lineTo(0, -r * q); cx.lineTo(r * l, -r * (q + l * .75)); } }
    cx.stroke(); cx.restore();
  }
  function paint(c, col, alpha) {
    cx = c; cx.strokeStyle = cx.fillStyle = col; cx.lineCap = "round"; cx.globalAlpha = alpha;
    for (const f of fl) if (f.k) crystal(f); else { cx.beginPath(); cx.arc(f.x, f.y, f.r, 0, 6.3); cx.fill(); }
  }
  function draw(dt) {
    const dark = document.documentElement.dataset.theme === "dark";
    for (const f of fl) {
      f.y += f.v * dt; f.p += dt; f.x += Math.sin(f.p) * 12 * dt; f.a += f.w * dt;
      if (f.y > HT + 20) Object.assign(f, born(true));
    }
    c1.clearRect(0, 0, WD, HT); paint(c1, dark ? "#dfe8ff" : "#9db7f2", dark ? .42 : .7);
    const b = hero && hero.getBoundingClientRect();
    if (b && b.width && b.bottom > 0 && b.top < HT) {
      const d = Math.min(2, devicePixelRatio || 1), w = Math.round(b.width * d), h = Math.round(b.height * d);
      if (hv.width !== w || hv.height !== h) { hv.width = w; hv.height = h; }
      c2.setTransform(d, 0, 0, d, 0, 0); c2.clearRect(0, 0, b.width, b.height); c2.translate(-b.left, -b.top); paint(c2, "#dfe8ff", .42);
    }
  }
  const loop = t => { draw(Math.min(.05, (t - last) / 1000)); last = t; raf = requestAnimationFrame(loop); };

  /* ---------- kızak: açılışta bir kez, sonra 40 saniyede bir geçer ---------- */
  const kz = mk("yb-kizak", sleigh); document.body.append(kz); let tm = 0, an = null;
  function fly() {
    if (!on || document.hidden || still) return;
    const w = kz.offsetWidth, y = HT * (WD < 700 ? .1 : .07), P = (x, dy, r) => ({ transform: `translate(${x}px,${y + dy}px) rotate(${r}deg)` });
    kz.style.visibility = "visible";
    an = kz.animate([P(-w, 90, -9), P(WD * .2, 20, -5), P(WD * .5, 0, 1), P(WD + 40, 50, 5)], { duration: 13000, easing: "linear" });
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
