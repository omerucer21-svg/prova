/* Prova · Ramazan Bayramı ve Kurban Bayramı süsü. yilbasi.js / paskalya.js ile aynı düzen: mevcut tasarıma dokunmaz, üstüne eklenir.
   Bayramdan bir hafta önce açılır, bayramın son gününün sonunda kapanır. Sınav ve ders ekranlarında hiç görünmez.
   Yılbaşı ya da paskalyayla çakışırsa bayram gösterilir; bu yüzden index.html'de onlardan ÖNCE yüklenir. */
(function () {
  "use strict";
  /* Bayramların 1. günü. 2027 Diyanet takvimiyle aynı; sonrakiler hicri takvimden (Ümmülkura) hesaplandı, Diyanet o yılın takvimini yayımlayınca bir gün oynayabilir. */
  const RAMAZAN = "2027-03-09 2028-02-26 2029-02-14 2030-02-04 2031-01-24 2032-01-14 2033-01-03 2033-12-23 2034-12-12 2035-12-01 2036-11-19 2037-11-09 2038-10-29 2039-10-19 2040-10-07";
  const KURBAN = "2027-05-16 2028-05-05 2029-04-24 2030-04-13 2031-04-02 2032-03-22 2033-03-12 2034-03-01 2035-02-19 2036-02-08 2037-01-27 2038-01-16 2039-01-05 2039-12-26 2040-12-15";
  const n = new Date(), icinde = (liste, gun) => liste.split(" ").some(t => { const [y, m, d] = t.split("-").map(Number); return n >= new Date(y, m - 1, d - 7) && n < new Date(y, m - 1, d + gun); });
  const hangi = window.PROVA_BAYRAM || (icinde(RAMAZAN, 3) ? "ramazan" : icinde(KURBAN, 4) ? "kurban" : "");
  if (!hangi) return;
  window.PROVA_BAYRAM_ACIK = true;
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
.yb-kizak{position:fixed;left:0;bottom:0;width:@EN@;z-index:41;visibility:hidden;will-change:transform}
.ustbar{position:relative}.ustbar .dilsec{z-index:1}
.yb-ip{position:absolute;inset-inline:0;top:0;height:74px;overflow:hidden}
.yb-ip svg{position:absolute;top:0;left:0;width:1380px;height:74px}
.brand{position:relative}
.yb-sapka{position:absolute;left:-19px;top:-19px;width:27px}
.hero>.yb-sahne{grid-area:1/1;align-self:end;justify-self:end;width:min(46%,340px);margin:0 -10px -14px 0;z-index:2}
.yb-sacak{position:absolute;inset:0 0 auto;height:34px;z-index:1;background:@SACAK@ 0 0/420px 34px repeat-x}
.ldband{position:relative;overflow:clip}
.ldvis>.yb-sahne{position:absolute;left:-7%;bottom:-34px;width:45%;z-index:2}
.yb-mob{display:none}
@keyframes yb-yan{0%,100%{opacity:1}50%{opacity:.35}}
.yb .is{animation:yb-yan 2.6s ease-in-out infinite}.yb .is:nth-of-type(3n){animation-delay:-.9s}.yb .is:nth-of-type(3n+1){animation-delay:-1.7s}
@keyframes yb-hop{0%,100%{transform:translateY(0) rotate(4deg)}45%{transform:translateY(-13px) rotate(-5deg)}}.yb .hop{animation:yb-hop .62s ease-in-out infinite;transform-box:fill-box;transform-origin:50% 90%}.yb .hop.b{animation-delay:-.22s}.yb .hop.c{animation-delay:-.42s}
@keyframes yb-adim{0%,100%{transform:rotate(-17deg)}50%{transform:rotate(17deg)}}.yb .bac{animation:yb-adim 1s ease-in-out infinite;transform-box:fill-box;transform-origin:50% 0}.yb .bac.b{animation-delay:-.5s}
@keyframes yb-vur{0%,60%,100%{transform:rotate(0)}30%{transform:rotate(-38deg)}}.yb .vur{animation:yb-vur .5s ease-in-out infinite;transform-box:fill-box;transform-origin:8% 15%}
@keyframes yb-sal{0%,100%{transform:rotate(-4deg)}50%{transform:rotate(4deg)}}
.yb .sal{animation:yb-sal 4.5s ease-in-out infinite;transform-box:fill-box;transform-origin:50% 0}.yb .sal.b{animation-delay:-2s}
@media(max-width:1020px){.hero>.yb-sahne{position:absolute;inset:14px 14px auto;align-self:auto;justify-self:stretch;width:auto;margin:0;aspect-ratio:16/9;display:flex;align-items:flex-end;justify-content:flex-end}.hero>.yb-sahne svg{width:min(42%,300px);margin:0 -6px -14px 0}}
@media(max-width:700px){
.yb-mob{display:block;width:210px;margin:26px auto 0;flex:none}
.hero>.yb-sahne{aspect-ratio:auto;height:240px}.hero>.yb-sahne svg{width:138px}
.yb-ip{inset-inline-end:132px}
.ldav{position:relative}.yb-avs{position:absolute;left:50%;top:-42px;width:44px;margin-left:-22px;z-index:3}
.yb-ip svg{left:-70px}}
@media(min-width:701px){.yb-avs{display:none}}`;
  document.head.append(css);
  const mk = (cls, html, tag) => { const e = document.createElement(tag || "div"); e.className = "yb " + cls; e.setAttribute("aria-hidden", "true"); e.innerHTML = html || ""; return e; };

  /* ---------- çizimler ---------- */
  const N = "#1d3fa8", ND = "#17245a", Y = "#ffe14d", A = "#f2b92c", AD = "#cf9414", Q = "#1f9aa8", QD = "#13717d", QL = "#7fd0d6", R = "#d3273e", RD = "#a81830", W = "#fff", C = "#f8ecd6", CD = "#e2cfab", G = "#1f7a55", GL = "#3fa877", M = "#7ccf9f", SK = "#eebb93", K = "#2a2130";
  const YAZI = { tr: "İyi Bayramlar", en: "Eid Mubarak", ar: "عيد مبارك" };
  const yazi = () => YAZI[(document.documentElement.lang || "tr").slice(0, 2)] || YAZI.en;
  const star = (x, y, r, c, o) => { let d = ""; for (let i = 0; i < 10; i++) { const q = i % 2 ? r * .45 : r, a = i * Math.PI / 5 - Math.PI / 2; d += (i ? "L" : "M") + (x + Math.cos(a) * q).toFixed(1) + " " + (y + Math.sin(a) * q).toFixed(1); } return `<path d="${d}z" fill="${c}" stroke="${o || AD}" stroke-width="${r / 8}" stroke-linejoin="round"/>`; };
  const moon = (x, y, r, c, o) => `<g transform="translate(${x} ${y}) rotate(-24) scale(${r / 20})"><path d="M8-18.300A20 20 0 1 0 8 18.300 16.500 16.500 0 1 1 8-18.300z" fill="${c}" stroke="${o || AD}" stroke-width="1.600" stroke-linejoin="round"/></g>`;
  const flower = (x, y, r, c) => { let d = ""; for (let i = 0; i < 5; i++) { const a = i * 1.2566 - 1.5708; d += `<circle cx="${x + Math.cos(a) * r}" cy="${y + Math.sin(a) * r}" r="${r * .82}" fill="${c}"/>`; } return d + `<circle cx="${x}" cy="${y}" r="${r * .58}" fill="${Y}"/>`; };
  /* fener: 0,0 askı noktası, 40x70 */
  const lamp = (x, y, s, c, cd, cls) => `<g transform="translate(${x} ${y}) scale(${s})"><g class="${cls || ""}"><circle cx="0" cy="5" r="4" fill="none" stroke="${A}" stroke-width="2.500"/><path d="M-13 22C-11 12-4 10 0 8c4 2 11 4 13 14z" fill="${A}"/><path d="M-15 22h30l5 24-9 14h-22l-9-14z" fill="${c}"/><path class="is" d="M-8 26h16l3 19-5 10H-6l-5-10z" fill="#fff0a8"/><path d="M0 24v33M-13 40h26M-9 26L8 54M9 26L-8 54" stroke="${cd}" stroke-width="1.800"/><rect x="-17" y="20" width="34" height="5" rx="2.500" fill="${A}"/><path d="M-13 60h26l3 7h-32z" fill="${A}"/><path d="M0 67v7" stroke="${A}" stroke-width="3" stroke-linecap="round"/></g></g>`;
  /* bayram şekeri */
  const candy = (x, y, c, r, z) => `<g transform="translate(${x} ${y}) rotate(${r}) scale(${z || 1})"><path d="M-9 0l-10-7v14zM9 0l10-7v14z" fill="${c}" stroke="${c}" stroke-width="2" stroke-linejoin="round"/><circle r="10" fill="${c}"/><path d="M-5-8q6 8 0 16M4-9q6 9 0 18" stroke="#fff" stroke-width="3" fill="none"/></g>`;
  const bowl = (x, y) => `<g transform="translate(${x} ${y})">${candy(-22, -8, R, -18)}${candy(20, -9, "#7b5cd6", 14)}${candy(-4, -16, A, 40)}${candy(-10, -2, Q, 8)}${candy(12, -2, "#ff7fae", -20)}<path d="M-40 2h80c0 24-16 36-40 36S-40 26-40 2z" fill="${N}"/><path d="M-38 10h76" stroke="${Y}" stroke-width="4"/><path d="M-26 20l7 7 7-7 7 7 7-7 7 7 7-7 7 7" fill="none" stroke="${W}" stroke-width="2.600"/><path d="M-14 38h28l4 7h-36z" fill="${ND}"/></g>`;
  const HAT = `<svg viewBox="0 0 60 60">${moon(30, 32, 23, Y)}${star(38, 31, 10, Y)}</svg>`;
  /* koyun: 130x110, sağa bakar */
  const sheep = (o) => { const w = o.w || C, wd = CD, f = "#5a4640"; return `<path d="M36 78v24M52 82v22M78 82v22M92 78v24" stroke="${f}" stroke-width="9" stroke-linecap="round"/><g fill="${wd}"><circle cx="30" cy="60" r="19"/><circle cx="44" cy="74" r="19"/><circle cx="66" cy="78" r="19"/><circle cx="88" cy="72" r="19"/></g><g fill="${w}"><circle cx="28" cy="54" r="18"/><circle cx="42" cy="40" r="19"/><circle cx="64" cy="34" r="20"/><circle cx="86" cy="42" r="19"/><circle cx="96" cy="58" r="17"/><circle cx="46" cy="66" r="18"/><circle cx="72" cy="66" r="20"/><circle cx="60" cy="54" r="24"/><circle cx="12" cy="56" r="8"/></g><path d="M38 50q6-9 13-2M62 42q7-8 13-1M56 66q7-8 13-1" fill="none" stroke="${wd}" stroke-width="3" stroke-linecap="round"/>
<path d="M96 30c14-6 30 2 33 18 3 15-5 25-15 24-14-1-24-14-24-26 0-7 2-13 6-16z" fill="${f}"/><path d="M94 42c-12-5-20 0-22 8 9 4 18 2 24-3z" fill="${f}"/><g fill="${w}"><circle cx="98" cy="27" r="10"/><circle cx="111" cy="24" r="10"/><circle cx="122" cy="31" r="7"/></g><circle cx="113" cy="45" r="4.600" fill="#fff"/><circle cx="114.500" cy="45.500" r="2.800" fill="${K}"/><ellipse cx="123" cy="60" rx="3" ry="2" fill="${K}"/><path d="M112 65q5 3 9 0" fill="none" stroke="#e9d3c5" stroke-width="1.800" stroke-linecap="round"/><ellipse cx="108" cy="56" rx="5" ry="3.200" fill="#ff9d9d" opacity=".6"/>${o.ram ? `<path d="M100 24c-20-4-32 10-26 25 4 11 20 11 22 0 1-7-8-9-10-4" fill="none" stroke="${AD}" stroke-width="9" stroke-linecap="round"/><path d="M100 24c-20-4-32 10-26 25 4 11 20 11 22 0" fill="none" stroke="${A}" stroke-width="5" stroke-linecap="round" stroke-dasharray="7 4"/>` : ""}<path d="M88 66c6 10 14 15 26 13" fill="none" stroke="${o.c}" stroke-width="7" stroke-linecap="round"/><path d="M98 78h12l3 13H95z" fill="${A}" stroke="${AD}" stroke-width="1.500"/><circle cx="104" cy="93" r="3" fill="${AD}"/>`; };

  const SUS = {
    ramazan: {
      renk: ["#f2c230", "#8fd3d8", "#f7d774", "#a9bdf5"],
      sacak: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 420 34"><rect width="420" height="9" fill="${QD}"/>${[0, 1, 2, 3, 4, 5, 6].map(i => `<g transform="translate(${i * 60})"><path d="M0 8h60c0 8-10 9-14 13-5 5-9 11-16 12-7-1-11-7-16-12C10 17 0 16 0 8z" fill="${Q}"/><path d="M8 11h44c-5 3-9 5-12 9-3 3-6 6-10 7-4-1-7-4-10-7-3-4-7-6-12-9z" fill="${W}"/><path d="M30 11c5 4 5 8 0 13-5-5-5-9 0-13z" fill="${R}"/><path d="M27 21c-6 0-9-3-11-7 6-1 10 2 11 7zM33 21c6 0 9-3 11-7-6-1-10 2-11 7z" fill="${N}"/></g>`).join("")}<rect width="420" height="3" fill="${A}"/></svg>`,
      ip() {
        let rope = "", it = ""; const seg = 230;
        for (let s = 0; s < 6; s++) { const x0 = s * seg; rope += `M${x0} -2Q${x0 + seg / 2} 40 ${x0 + seg} -2`;
          for (let i = 1; i < 8; i++) { const t = i / 8, x = x0 + seg * t, y = -2 + 84 * t * (1 - t);
            if (i === 4) it += lamp(x, y, .53, s % 2 ? N : Q, s % 2 ? ND : QD, "sal");
            else if (i === 2 || i === 6) it += lamp(x, y, .47, (s + i / 2) % 2 ? R : "#7b5cd6", (s + i / 2) % 2 ? RD : "#5a3fb0", "sal b");
            else it += `<path d="M${x} ${y}v9" stroke="${AD}" stroke-width="1.500"/>` + (i === 3 || i === 5 ? star(x, y + 15, 8, Y) : moon(x, y + 17, 8.5, Y)); } }
        return `<svg viewBox="0 0 1380 74"><path d="${rope}" fill="none" stroke="${AD}" stroke-width="2"/>${it}</svg>`;
      },
      sahne() { /* mahyalı cami, hilal, fener, şeker kasesi */
        const min = x => `<path d="M${x - 9} 296V124h18v172z" fill="${C}"/><path d="M${x + 2} 296V124h7v172z" fill="${CD}"/><path d="M${x - 11} 124L${x} 82l11 42z" fill="${N}"/><path d="M${x} 82l11 42h-9z" fill="${ND}"/><circle cx="${x}" cy="79" r="3.500" fill="${A}"/><path d="M${x - 15} 160h30l-5 10h-20zM${x - 15} 212h30l-5 10h-20z" fill="${CD}"/><path d="M${x - 16} 153h32v7h-32zM${x - 16} 205h32v7h-32z" fill="${Q}"/>`;
        const win = (x, y) => `<path d="M${x - 7} ${y + 22}v-14a7 8 0 0 1 14 0v14z" fill="${N}"/><path class="is" d="M${x - 4} ${y + 20}v-11a4 5 0 0 1 8 0v11z" fill="#ffeaa0"/>`;
        return `<svg viewBox="0 0 370 330">${moon(312, 58, 34, Y)}${star(326, 58, 12, Y)}${star(28, 70, 8, Y)}${star(262, 34, 6, Y)}${star(104, 34, 6, Y)}
<path d="M4 316C24 288 80 282 130 284c60-6 120-6 164 2 40-2 66 10 72 30-60 14-302 14-362 0z" fill="${M}"/><path d="M4 316c60-12 110-6 170-8s140-6 192 8c-60 14-302 14-362 0z" fill="${G}"/>
${min(66)}${min(254)}
<path d="M88 296v-72h144v72z" fill="${C}"/><path d="M196 296v-72h36v72z" fill="${CD}"/><path d="M84 218h152v9H84z" fill="${Q}"/>
<path d="M82 220a24 23 0 0 1 48 0zM190 220a24 23 0 0 1 48 0z" fill="${QD}"/><path d="M106 220c-2-42 22-62 54-68 32 6 56 26 54 68z" fill="${Q}"/><path d="M160 152c32 6 56 26 54 68h-26c0-32-10-56-28-68z" fill="${QD}"/><path d="M122 208c0-22 10-36 24-42" fill="none" stroke="${QL}" stroke-width="5" stroke-linecap="round"/>
<path d="M160 152v-10" stroke="${A}" stroke-width="3"/><g transform="translate(160 136) rotate(-66)">${moon(0, 0, 7, A)}</g>
<path d="M140 296v-30c0-14 10-20 20-26 10 6 20 12 20 26v30z" fill="${N}"/><path class="is" d="M147 296v-28c0-9 7-14 13-18 6 4 13 9 13 18v28z" fill="#ffeaa0"/>${win(107, 240)}${win(126, 240)}${win(194, 240)}${win(214, 240)}
<path d="M66 128Q160 146 254 128" fill="none" stroke="${AD}" stroke-width="2"/><text class="yb-yazi" x="160" y="122" text-anchor="middle" font-family="'Barlow Condensed',Barlow,sans-serif" font-weight="700" font-size="31" fill="${Y}" stroke="${ND}" stroke-width="6" stroke-linejoin="round" paint-order="stroke">${yazi()}</text>
${bowl(58, 268)}${lamp(312, 186, 1.7, N, ND)}${candy(262, 306, R, -14, .9)}${candy(118, 310, A, 20, .85)}</svg>`;
      },
      gecen: { en: "clamp(120px,13vw,185px)", sure: 16, ciz: () => /* ramazan davulcusu */ `<svg viewBox="0 0 200 220"><g class="bac b"><path d="M88 142l-4 52" stroke="${ND}" stroke-width="21" stroke-linecap="round"/><path d="M76 200h24c6 0 9 4 9 9H74z" fill="#5b371e"/></g><g class="bac"><path d="M100 142l4 52" stroke="${N}" stroke-width="22" stroke-linecap="round"/><path d="M95 200h24c6 0 10 4 10 9H93z" fill="#7a4a2b"/></g>
<path d="M70 146c-5-26 0-58 14-66h26c14 8 18 40 14 66z" fill="${W}" stroke="${CD}" stroke-width="1.500"/><path d="M70 146c-5-26 0-58 14-66h8c-2 24-2 46 2 66z" fill="${Q}"/><path d="M78 88c-3 16-4 34-2 52" stroke="${Y}" stroke-width="3" fill="none"/><path d="M69 134h56v15H69z" fill="${R}"/><path d="M69 141h56" stroke="${Y}" stroke-width="3"/>
<circle cx="100" cy="56" r="21" fill="${SK}"/><circle cx="84" cy="60" r="5" fill="#dfa57c"/><circle cx="109" cy="54" r="2.800" fill="${K}"/><path d="M103 46q6-4 11 0" stroke="${K}" stroke-width="2.600" fill="none" stroke-linecap="round"/><path d="M121 58c6 1 6 7 0 7z" fill="${SK}"/><path d="M103 66c5-6 11-5 13-1 4-2 8 0 9 4-8 3-17 3-22-3z" fill="${K}"/><path d="M107 72q5 3 9 0" stroke="#a8553c" stroke-width="2.400" fill="none" stroke-linecap="round"/><circle cx="101" cy="64" r="4" fill="#f09a7c" opacity=".7"/>
<path d="M82 44c-2-16 6-26 20-26s20 10 19 24z" fill="${R}"/><path d="M79 46c12-9 30-10 44-3l-1 8c-13-6-28-5-42 3z" fill="${W}"/><path d="M80 48c12-8 28-9 42-3" stroke="${Q}" stroke-width="2.500" fill="none"/>
<path d="M88 84c14 8 28 24 40 42" stroke="#7a4a2b" stroke-width="5" fill="none"/>
<g transform="rotate(-10 142 128)"><path d="M116 98h52v60h-52z" fill="${R}"/><path d="M116 98l13 60 13-60 13 60 13-60" fill="none" stroke="${Y}" stroke-width="3.500"/><ellipse cx="116" cy="128" rx="10" ry="31" fill="${C}" stroke="#7a4a2b" stroke-width="4"/><ellipse cx="168" cy="128" rx="10" ry="31" fill="${W}" stroke="#7a4a2b" stroke-width="4"/></g>
<path d="M112 92c16 0 26 0 38 6" stroke="${W}" stroke-width="13" fill="none" stroke-linecap="round"/><path d="M112 92c16 0 26 0 38 6" stroke="${CD}" stroke-width="1" fill="none"/><g class="vur"><circle cx="153" cy="99" r="7.500" fill="${SK}"/><path d="M152 98l34 14" stroke="#7a4a2b" stroke-width="6" stroke-linecap="round"/><circle cx="188" cy="113" r="7" fill="#5b371e"/></g>
<path d="M140 74q6-5 4-12M172 70l8-10M188 82l12-5" stroke="${A}" stroke-width="3.500" stroke-linecap="round" fill="none" class="is"/></svg>` },
      tane(cx, f) { const r = f.r; cx.beginPath(); if (f.b) { cx.arc(0, 0, r * .85, .75, 5.53); cx.arc(r * .32, 0, r * .66, 5.2, 1.08, true); } else for (let i = 0; i < 10; i++) { const q = i % 2 ? r * .4 : r * .85, a = i * Math.PI / 5; cx[i ? "lineTo" : "moveTo"](Math.cos(a) * q, Math.sin(a) * q); } cx.closePath(); cx.fill(); },
      ufak(cx, f) { const r = f.r * 1.7; cx.beginPath(); for (let i = 0; i < 8; i++) { const q = i % 2 ? r * .3 : r, a = i * Math.PI / 4; cx[i ? "lineTo" : "moveTo"](Math.cos(a) * q, Math.sin(a) * q); } cx.closePath(); cx.fill(); }
    },
    kurban: {
      renk: ["#ffb199", "#9ad9b4", "#ffd76b", "#a9c3ff"],
      sacak: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 420 34"><rect width="420" height="24" fill="${RD}"/><rect width="420" height="4" fill="${Y}"/><rect y="20" width="420" height="4" fill="${Y}"/>${Array.from({ length: 14 }, (_, i) => `<g transform="translate(${i * 30})"><path d="M15 5l9 7-9 7-9-7z" fill="${i % 2 ? Q : C}"/><path d="M15 8.500l4.500 3.500-4.500 3.500-4.500-3.500z" fill="${i % 2 ? Y : N}"/><path d="M0 7l5 5-5 5zM30 7l-5 5 5 5z" fill="${W}"/><path d="M3 24v8M9 24v9M15 24v8M21 24v9M27 24v8" stroke="${i % 2 ? C : Y}" stroke-width="2.400" stroke-linecap="round"/></g>`).join("")}</svg>`,
      ip() {
        let rope = "", it = ""; const seg = 230, cs = [R, Y, Q, W, N, GL];
        for (let s = 0; s < 6; s++) { const x0 = s * seg; rope += `M${x0} -2Q${x0 + seg / 2} 40 ${x0 + seg} -2`;
          for (let i = 1; i < 8; i++) { const t = i / 8, x = x0 + seg * t, y = -2 + 84 * t * (1 - t), c = cs[(s * 7 + i) % 6], d = c === W || c === Y ? N : W;
            it += i === 4 ? `<g transform="translate(${x} ${y})"><g class="sal"><path d="M0 0v7" stroke="${RD}" stroke-width="3"/><path d="M-9 26c2-4 2-19 9-19s7 15 9 19z" fill="${A}" stroke="${AD}" stroke-width="1.500"/><circle cx="0" cy="29" r="4" fill="${AD}"/></g></g>`
              : `<g transform="translate(${x} ${y - 1}) rotate(${(.5 - t) * 24})"><path d="M-12 0h24L0 31z" fill="${c}" ${c === W ? `stroke="${CD}" stroke-width="1.500"` : ""}/>${i % 2 ? star(0, 9, 6, d, d) : `<path d="M-8 5h16M-5 12H5" stroke="${d}" stroke-width="3"/>`}</g>`; } }
        return `<svg viewBox="0 0 1380 74">${it}<path d="${rope}" fill="none" stroke="${RD}" stroke-width="3"/></svg>`;
      },
      sahne() { /* çayır, ağaç, süslü koç, tabela, şeker kasesi */
        return `<svg viewBox="0 0 370 330">${moon(300, 52, 30, Y)}${star(313, 52, 10, Y)}
<path d="M4 316C24 286 80 278 130 282c60-8 120-8 164 2 40-2 66 12 72 32-60 14-302 14-362 0z" fill="${M}"/><path d="M4 316c60-12 110-6 170-8s140-6 192 8c-60 14-302 14-362 0z" fill="${GL}"/>
<path d="M86 288c4-30 4-60 2-96h16c-2 36-2 66 4 96z" fill="#7a4a2b"/><path d="M96 238l24-24" stroke="#7a4a2b" stroke-width="8" stroke-linecap="round"/>
<g fill="${G}"><circle cx="60" cy="154" r="36"/><circle cx="128" cy="158" r="38"/><circle cx="96" cy="176" r="38"/></g><g fill="${GL}"><circle cx="68" cy="128" r="34"/><circle cx="118" cy="126" r="38"/><circle cx="92" cy="100" r="36"/><circle cx="90" cy="146" r="34"/></g><g fill="${M}" opacity=".7"><circle cx="80" cy="92" r="17"/><circle cx="60" cy="122" r="13"/><circle cx="110" cy="114" r="14"/></g>
${flower(66, 150, 5, W)}${flower(116, 98, 5, W)}${flower(134, 142, 5, "#ffb199")}${flower(92, 126, 5, "#ffb199")}${flower(56, 108, 5, W)}${flower(102, 170, 5, W)}
<path d="M176 188v100M298 188v100" stroke="#7a4a2b" stroke-width="9" stroke-linecap="round"/><rect x="156" y="120" width="164" height="58" rx="9" fill="#a8713f"/><rect x="162" y="126" width="152" height="46" rx="6" fill="${C}"/><path d="M176 178v14M298 178v14" stroke="#7a4a2b" stroke-width="9"/><text class="yb-yazi" x="238" y="160" text-anchor="middle" font-family="'Barlow Condensed',Barlow,sans-serif" font-weight="700" font-size="30" fill="${N}">${yazi()}</text>${flower(160, 124, 6, R)}${flower(316, 174, 6, R)}
<g transform="translate(160 176) scale(1.260)">${sheep({ ram: 1, c: R })}${flower(47, 34, 5.5, "#ff7fae")}<path d="M54 34c10 14 26 14 34 6" fill="none" stroke="${Q}" stroke-width="4" stroke-linecap="round"/>${flower(70, 45, 5.5, A)}</g>
${bowl(58, 266)}${candy(128, 304, R, -14, .9)}${flower(338, 300, 6, W)}${flower(150, 296, 5, "#ffd76b")}</svg>`;
      },
      gecen: { en: "clamp(250px,31vw,440px)", sure: 13, ciz: () => `<svg viewBox="0 0 440 130"><g transform="translate(4 26) scale(.86)"><g class="hop b">${sheep({ c: Q })}</g></g><g transform="translate(142 18) scale(.9)"><g class="hop c">${sheep({ c: N, w: "#fffaf0" })}</g></g><g transform="translate(290 6)"><g class="hop">${sheep({ ram: 1, c: R })}${flower(47, 34, 5.5, "#ff7fae")}${flower(66, 28, 5.5, A)}</g></g></svg>` },
      tane(cx, f) { for (let i = 0; i < 5; i++) { cx.rotate(1.2566); cx.beginPath(); cx.ellipse(0, -f.r * .58, f.r * .36, f.r * .5, 0, 0, 6.3); cx.fill(); } cx.fillStyle = "#fff3c4"; cx.beginPath(); cx.arc(0, 0, f.r * .26, 0, 6.3); cx.fill(); },
      ufak(cx, f) { const r = f.r * 2.1; cx.scale(1, .45 + .4 * Math.abs(Math.sin(f.p * .9))); cx.beginPath(); cx.moveTo(-r, 0); cx.quadraticCurveTo(0, -r, r, 0); cx.quadraticCurveTo(0, r, -r, 0); cx.fill(); }
    }
  }, S = SUS[hangi];
  css.textContent = css.textContent.replace("@SACAK@", `url("data:image/svg+xml,${encodeURIComponent(S.sacak)}")`).replace("@EN@", S.gecen.en);

  /* ---------- yerleştir ---------- */
  const put = (sel, el, first) => { const p = $(sel); if (p) first ? p.prepend(el) : p.append(el); };
  put(".ustbar", mk("yb-ip", S.ip()), true);
  put(".brand", mk("yb-sapka", HAT, "span"));
  put(".hero", mk("yb-sahne", S.sahne())); put(".hero", mk("yb-sacak"));
  put(".ldvis", mk("yb-sahne", S.sahne())); put(".ldband", mk("yb-sacak"));
  put(".ldcopy", mk("yb-mob", S.sahne())); put(".ldav", mk("yb-avs", HAT));

  /* ---------- süzülen süsler: zeminin üstünde, yazıların ve görsellerin arkasında ---------- */
  const cv = mk("", "", "canvas"); cv.id = "yb-kar"; put(".win", cv, true);
  const hero = $(".hero"), hv = mk("yb-karh", "", "canvas"); if (hero) hero.prepend(hv);
  const c1 = cv.getContext("2d"), c2 = hv.getContext("2d"); let cx = c1; let WD, HT, fl = [], raf = 0, last = 0;
  const born = top => { const k = Math.random() < .28, z = Math.random(); return { k, b: Math.random() < .5, x: Math.random() * WD, y: top ? -20 : Math.random() * HT, r: k ? 7 + z * 9 : 1.6 + z * 2.8, v: 22 + z * 34, a: Math.random() * 6.3, w: (Math.random() - .5) * 1.6, p: Math.random() * 6.3 }; };
  function size() { const d = Math.min(2, devicePixelRatio || 1); WD = innerWidth; HT = innerHeight; cv.width = WD * d; cv.height = HT * d; cx.setTransform(d, 0, 0, d, 0, 0); const c = Math.round(Math.min(90, 26 + WD / 22)); fl = Array.from({ length: c }, () => born()); }
  const tane = f => { cx.save(); cx.translate(f.x, f.y); cx.rotate(f.a); (f.k ? S.tane : S.ufak)(cx, f); cx.restore(); };
  function paint(c, col, alpha) {
    cx = c; cx.strokeStyle = cx.fillStyle = col; cx.lineCap = "round"; cx.globalAlpha = alpha;
    fl.forEach((f, i) => { cx.fillStyle = S.renk[i % 4]; tane(f); });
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

  /* ---------- geçen: açılışta bir kez, sonra 40 saniyede bir ---------- */
  const kz = mk("yb-kizak", S.gecen.ciz()); document.body.append(kz); let tm = 0, an = null;
  function fly() {
    if (!on || document.hidden || still) return;
    const w = kz.offsetWidth; kz.style.visibility = "visible";
    an = kz.animate([{ transform: `translateX(${-w}px)` }, { transform: `translateX(${WD + 40}px)` }], { duration: Math.max(S.gecen.sure * 850, WD * S.gecen.sure * .75), easing: "linear" });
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
  new MutationObserver(() => document.querySelectorAll(".yb-yazi").forEach(x => { x.textContent = yazi(); })).observe(document.documentElement, { attributes: true, attributeFilter: ["lang"] });
  size(); addEventListener("resize", () => { if (innerWidth !== WD || Math.abs(innerHeight - HT) > 120) { size(); if (still && on) draw(0); } });
  const mo = new MutationObserver(sync); document.querySelectorAll(".view").forEach(x => mo.observe(x, { attributes: true, attributeFilter: ["class"] }));
  document.addEventListener("visibilitychange", sync); sync();
})();
