/* Prova taslak oynatıcı: bir konunun 10 dersi. Ses cihazın kendi sesidir. İlerleme yalnızca bu taslağa ait anahtarda saklanır, Akademi'ye dokunmaz. */
(() => {
"use strict";
/* Konu dosyaları K({...}) ile gelir (kısa biçim, bak: README-ders.md); seviye listesi seviyeler.js içinde. */
const app = document.getElementById("app"), live = document.getElementById("live"), LV = window.SEVIYE;
const KEY = "prova.ders", OPEN = /[?&]acik=1/.test(location.search);
let DB = { t: {}, rev: {}, ex: {}, days: {} }, D = null, W = null, P = null, V0 = null, VK = "", TOP = {}, EXM = {};
try { DB = Object.assign(DB, JSON.parse(localStorage.getItem(KEY) || "{}")); } catch (e) {}
const save = () => { try { localStorage.setItem(KEY, JSON.stringify(DB)); } catch (e) {} };
const pOf = id => DB.t[id] || (DB.t[id] = { done: {}, test: null });
const rows = s => s.trim().split("\n").map(l => l.split("|").map(x => x.trim()));
const qrows = s => rows(s).map(q => [q[0], q[1], q[2].split(";").map(x => x.trim()), q[3]]);
const lineRows = s => rows(s).map(l => { const m = l[0].match(/^(.+?) (f2|m2|f|m): (.+)$/); return [m[1], m[2], m[3], l[1] || ""]; });
function expand(x) { /* kısa biçim -> dersler */
  const words = {}, les = [], groups = x.w.trim().split(/\n\s*\n/).map(g => { const R = rows(g), h = R.shift(); R.forEach(q => { words[q[0]] = q; }); return { type: "kelime", title: h[0], scene: h[1], min: 8, w: R.map(q => q[0]) }; });
  const g = Object.assign({ type: "gramer", min: 10 }, x.g), c = { type: "cumle", title: x.c.title, scene: x.c.scene, min: 10, build: rows(x.c.b), write: rows(x.c.y).map(q => [q[0], q[1].split(";").map(z => z.trim()), q[2]]) };
  const rd = Object.assign({}, x.r, { type: "okuma", min: x.r.min || 8, gloss: x.r.gloss.split(";").map(z => z.split("=")), qs: qrows(x.r.qs) }), ln = lineRows(x.l.lines);
  const li = { type: "dinleme", title: x.l.title, scene: x.l.scene, min: x.l.min || 9, lines: ln, qs: qrows(x.l.qs).map(q => [q[0], q[1], q[2], +q[3]]), intro: x.l.intro || (V0.listen === "acik" ? "Dinlerken metni takip et, okunan cümle işaretlenir. Bir cümleyi tek başına dinlemek için yanındaki hoparlöre dokun." : "Önce metne bakmadan dinle. Takılırsan metni aç.") };
  const s0 = x.s, sp = { type: "konusma", title: s0.title, scene: s0.scene, min: 12, repeat: rows(s0.rep), role: { who: s0.me, other: s0.other, g: s0.g || "f", say: rows(s0.role) }, own: { task: s0.own[0], points: s0.own[1], starts: s0.own[2], sample: s0.own[3] } };
  const wr = { type: "yazma", title: x.y.title, scene: x.y.scene, min: x.y.min || 12, order: x.y.order && { task: "Isınma: Karışan mesajın cümlelerini sırayla seç.", lines: x.y.order }, task: x.y.task, points: x.y.points, starts: x.y.starts, must: x.y.must, sample: x.y.sample, min_w: x.y.min_w || V0.words, min_s: x.y.min_s || 5 };
  const clip = z => z.split("~").map(k => { const m = k.trim().match(/^(f2|m2|f|m): (.+)$/); return [m[1], m[2].trim()]; });
  const te = { type: "test", title: "Konu testi", scene: x.t.scene, min: 5, pass: 60, per: V0.per, parts: { okuma: { qs: rows(x.t.r).map(q => [q[1], q[2], q[3].split(";").map(z => z.trim()), [q[0]]]) }, dinleme: rows(x.t.l).map(q => ({ say: clip(q[0]), q: q[1], o: q[2], x: q[3].split(";").map(z => z.trim()) })), yazma: rows(x.t.y).map(q => [q[0], q[1].split(";").map(z => z.trim())]), konusma: rows(x.t.s) } };
  groups.forEach((z, n) => { if (n) z.review = shuf(groups.slice(0, n).flatMap(q => q.w)).slice(0, 3); });
  les.push(groups[0], g, c); if (groups[1]) les.push(groups[1]); les.push(rd, li, ...groups.slice(2), sp, wr, te);
  return { id: VK + "-" + x.k, k: x.k, name: x.name, story: x.story, can: { okuma: x.can[0], dinleme: x.can[1], konusma: x.can[2], yazma: x.can[3] }, words, lessons: les };
}
window.K = x => { TOP[x.k] = expand(x); };
window.KX = x => { const g = x.lessons.find(l => l.type === "gramer"); if (g.gaps) { g.rules[0].gaps = g.gaps.slice(0, 6); g.rules[1].gaps = g.gaps.slice(6); } x.lessons.forEach(l => { if (l.type === "yazma") l.must = [["\\bmy name\\b", "Kendini tanıttın"], ["\\b(mother|father|parents|brother|sister|husband|wife|son|daughter|children|uncle|aunt|cousin|grandmother|grandfather)\\b", "Ailenden söz ettin"]]; }); TOP[x.k] = x; };
window.E = x => { EXM[x.n] = Object.assign(x, { r: x.r.map(z => ({ t: z.t, q: qrows(z.q) })), l: x.l.map(z => ({ t: lineRows(z.t), q: qrows(z.q) })), y: rows(x.y).map(q => [q[0], q[1].split(";").map(z => z.trim())]), s: rows(x.s) }); };
const esc = s => String(s).replace(/[&<>"]/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));
const shuf = a => { a = a.slice(); for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; };
const $ = (s, r = app) => r.querySelector(s), $$ = (s, r = app) => [...r.querySelectorAll(s)];
const I = (() => { const s = p => `<svg viewBox="0 0 24 24" aria-hidden="true">${p}</svg>`; return {
  kelime: s('<path d="M4 5h11v14H4zM15 8l5 1-2 11-3-.5"/>'), gramer: s('<path d="M4 19 10 5l6 14M6.2 14h7.6M18 8v8M15.5 12h5"/>'), cumle: s('<path d="M4 7h7v4H4zM13 7h7v4h-7zM4 14h10v4H4z"/>'),
  okuma: s('<path d="M12 6c-2-1.5-5-2-8-2v14c3 0 6 .5 8 2 2-1.5 5-2 8-2V4c-3 0-6 .5-8 2zM12 6v14"/>'), dinleme: s('<path d="M4 15v-3a8 8 0 0 1 16 0v3M4 14h3v6H5a1 1 0 0 1-1-1zM20 14h-3v6h2a1 1 0 0 0 1-1z"/>'),
  konusma: s('<rect x="9" y="3" width="6" height="11" rx="3"/><path d="M5.5 11a6.5 6.5 0 0 0 13 0M12 17.5V21"/>'), yazma: s('<path d="m4 20 1-4L16 5l3 3L8 19zM14 7l3 3"/>'), test: s('<path d="M6 21V4h11l-2 4 2 4H6"/>'),
  ok: s('<path d="m5 12.5 4.5 4.5L19 7.5"/>'), no: s('<path d="M6 6l12 12M18 6 6 18"/>'), spk: s('<path d="M4 9v6h4l5 4V5L8 9zM16.5 9a4 4 0 0 1 0 6M19 6.5a8 8 0 0 1 0 11"/>'), x: s('<path d="M6 6l12 12M18 6 6 18"/>'), right: s('<path d="M5 12h14M13 6l6 6-6 6"/>') }; })();
const TN = { kelime: "Kelime", gramer: "Gramer", cumle: "Cümle kurma", okuma: "Okuma", dinleme: "Dinleme", konusma: "Konuşma", yazma: "Yazma", test: "Konu testi", tekrar: "Günlük tekrar", deneme: "Seviye denemesi" };
const SK = ["okuma", "dinleme", "konusma", "yazma"];

/* ---------- ses ---------- */
let voices = [], tok = 0;
const lv = () => { try { voices = speechSynthesis.getVoices().filter(v => /^en/i.test(v.lang)).sort((a, b) => /gb/i.test(b.lang) - /gb/i.test(a.lang)); } catch (e) {} };
if ("speechSynthesis" in window) { lv(); speechSynthesis.onvoiceschanged = lv; }
const FEM = /female|zira|hazel|susan|libby|sonia|samantha|karen|moira|tessa|fiona|kate|serena|martha|aria|jenny|google uk english female|google us/i, MAL = /\bmale|daniel|george|ryan|david|mark|arthur|oliver|guy|alex|fred|thomas/i;
const pick = g => { const m = voices.filter(v => MAL.test(v.name) && !FEM.test(v.name)), f = voices.filter(v => FEM.test(v.name)), two = /2/.test(g);
  if (g[0] === "m") return two ? (m[1] ? [m[1], 1] : [m[0] || voices[0], m[0] ? .82 : .62]) : m[0] ? [m[0], 1] : [voices[0], .74];
  return two ? (f[1] ? [f[1], 1] : [f[0] || voices[0], 1.3]) : f[0] ? [f[0], 1.02] : [voices[0], 1.15]; };
const hush = () => { tok++; try { speechSynthesis.cancel(); } catch (e) {} };
function say(lines, rate = 1, on) { /* lines: [[g, metin]] */
  hush(); const my = tok;
  return new Promise(res => {
    if (!("speechSynthesis" in window)) return res(false);
    let i = 0; const next = () => {
      if (my !== tok) return res(false); if (i >= lines.length) { on && on(-1); return res(true); }
      const [g, t] = lines[i], u = new SpeechSynthesisUtterance(t), [v, p] = pick(g); if (v) { u.voice = v; u.lang = v.lang; } else u.lang = "en-GB";
      u.pitch = p; u.rate = rate * .92; on && on(i); i++; let fin = false; const go = () => { if (!fin) { fin = true; setTimeout(next, 380); } };
      u.onend = go; u.onerror = go; window.__u = u; speechSynthesis.speak(u);
    }; next();
  });
}
const spk = (t, l) => `<button class="rnd" type="button" data-say="${esc(t)}" aria-label="Dinle${l ? "" : ": " + esc(t)}">${I.spk}</button>`;

/* ---------- konuşma tanıma ve kayıt ---------- */
const SR = window.SpeechRecognition || window.webkitSpeechRecognition;
const NUM = { 1: "one", 2: "two", 3: "three", 4: "four", 5: "five", 10: "ten", 20: "twenty" }, NAMES = /^(mert|elif|tom|emre|luna|anna|filip|bursa|adam|paul|lucy|sam|deniz|amy|kate|eva|brighton|izmir|istanbul|ankara|antalya)$/;
const norm = s => s.replace(/İ/g, "i").toLowerCase().replace(/[’`]/g, "'").replace(/\b(what|who|where|how|he|she|it|that)'s\b/g, "$1 is").replace(/\bi'm\b/g, "i am").replace(/\b(you|we|they)'re\b/g, "$1 are").replace(/\blet's\b/g, "let us").replace(/\b(i|you|he|she|we|they|it)'d\b/g, "$1 would").replace(/'ll\b/g, " will").replace(/'ve\b/g, " have").replace(/\bcan't\b|\bcannot\b/g, "can not").replace(/\bwon't\b/g, "will not").replace(/n't\b/g, " not").replace(/\bmum\b|\bmom\b/g, "mother").replace(/\bdad\b/g, "father").replace(/türkiye/g, "turkey").replace(/\b\d+\b/g, n => NUM[n] || n).replace(/[^a-z' ]+/g, " ").replace(/\s+/g, " ").trim();
function marks(target, heard) { /* hedef cümlenin hangi kelimeleri sırayla duyuldu */
  const a = norm(target).split(" "), b = norm(heard).split(" "), n = a.length, m = b.length, L = Array.from({ length: n + 1 }, () => new Array(m + 1).fill(0));
  for (let i = n - 1; i >= 0; i--) for (let j = m - 1; j >= 0; j--) L[i][j] = a[i] === b[j] ? 1 + L[i + 1][j + 1] : Math.max(L[i + 1][j], L[i][j + 1]);
  const hit = a.map(x => NAMES.test(x)); let i = 0, j = 0; while (i < n && j < m) { if (a[i] === b[j]) { hit[i] = true; i++; j++; } else if (L[i + 1][j] >= L[i][j + 1]) i++; else j++; }
  const real = a.map((x, k) => [x, hit[k]]).filter(([x]) => !NAMES.test(x)); return { w: a.map((x, k) => [x, hit[k]]), pct: real.filter(r => r[1]).length / (real.length || 1) };
}
let rec = null;
const stopRec = () => { if (rec) { const r = rec; rec = null; try { r.abort ? r.abort() : r.stop(); } catch (e) {} } };
function hear(target) {
  return new Promise(res => {
    hush(); stopRec(); const r = new SR(); rec = r; r.lang = "en-GB"; r.maxAlternatives = 5; r.interimResults = false; let done = false; const end = x => { if (!done) { done = true; if (rec === r) rec = null; clearTimeout(tm); res(x); } };
    const tm = setTimeout(() => { try { r.stop(); } catch (e) {} setTimeout(() => end({ err: "no-speech" }), 1500); }, 9000);
    r.onresult = e => { let best = null; for (const alt of e.results[0]) { const m = marks(target, alt.transcript); if (!best || m.pct > best.pct) best = Object.assign(m, { heard: alt.transcript }); } end(best); };
    r.onerror = e => end({ err: e.error }); r.onend = () => end({ err: "no-speech" }); try { r.start(); } catch (e) { end({ err: "start" }); }
  });
}
const ERR = { "not-allowed": "Mikrofona izin verilmedi. Adres çubuğundan izin ver ya da bu adımı geç.", "service-not-allowed": "Bu tarayıcı konuşma tanımaya izin vermiyor. Chrome'da dene ya da geç.", network: "Konuşma tanıma için internet gerekiyor.", "audio-capture": "Mikrofon bulunamadı.", "no-speech": "Ses duyulmadı. Düğmeye basıp biraz daha yüksek sesle söyle." };

/* ---------- ders kurulumu ---------- */
let S = null;
const parts = k => W[k][1].replace(/\(.*?\)/g, "").split(/[,;]/).map(z => z.trim());
const near = (a, b) => parts(a).some(z => parts(b).includes(z)); /* aynı anlama gelen iki kelime aynı soruda şık olmasın */
const wq = (k, pool, dir) => { const others = shuf(pool.filter(x => x !== k && !near(x, k))).slice(0, 3); const x = W[k];
  if (dir === "e") return { t: "mc", k: "Ne demek?", q: x[0], sayq: x[0], o: x[1], x: others.map(o => W[o][1]), key: k, big: 1 };
  if (dir === "l") return { t: "mc", k: "Dinle, hangisi?", listen: x[0], o: x[0], x: others.map(o => W[o][0]), key: k, after: x[1] };
  return { t: "mc", k: "İngilizcesi hangisi?", q: x[1], o: x[0], x: others.map(o => W[o][0]), key: k, big: 1, sayo: 1 }; };
const gapStep = (g, tr) => ({ t: "gap", k: "Boşluğu doldur", s: g[0], o: g[1], x: g[2], tr: g[3], why: g[4] });
function build(i) {
  const L = D.lessons[i], a = [];
  if (!V0) return a;
  if (L.type === "kelime") {
    if (L.review) L.review.forEach((k, n) => a.push(Object.assign(wq(k, D.lessons.slice(0, i).flatMap(l => l.w || []), n % 2 ? "t" : "e"), { k: "Tekrar: önceki kelimeler" })));
    for (let n = 0; n < L.w.length; n += 4) { const part = L.w.slice(n, n + 4); part.forEach(k => a.push({ t: "card", w: k })); shuf(part).forEach((k, m) => a.push(wq(k, L.w, ["e", "l", "t"][m % 3]))); }
    shuf(L.w).slice(0, 5).forEach(k => { const s = W[k][2], re = new RegExp("\\b" + W[k][0].replace(/[.*+?^${}()|[\]\\]/g, "\\$&") + "\\b", "i"); if (re.test(s)) a.push({ t: "gap", k: "Cümlede kullan", s: s.replace(re, "___"), o: W[k][0], x: shuf(L.w.filter(o => o !== k && !near(o, k))).slice(0, 2).map(o => W[o][0]), tr: W[k][3] }); });
  } else if (L.type === "gramer") { L.rules.forEach(r => { a.push({ t: "rule", r }); r.gaps.forEach(g => a.push(gapStep(g))); }); }
  else if (L.type === "cumle") { L.build.forEach(b => a.push({ t: "build", s: b[0], tr: b[1] })); L.write.forEach(b => a.push({ t: "type", tr: b[0], ok: b[1], hint: b[2] })); }
  else if (L.type === "okuma") { a.push({ t: "read", L }); L.qs.forEach(q => a.push({ t: "mc", k: "Metne göre cevapla", q: q[0], o: q[1], x: q[2], text: L.text.filter(t => t.includes(q[3])), full: L.text, proof: q[3], sk: "okuma" })); }
  else if (L.type === "dinleme") { a.push({ t: "listen", L }); L.qs.forEach(q => a.push({ t: "mc", k: "Dinlediğine göre cevapla", q: q[0], o: q[1], x: q[2], lines: L.lines, line: q[3], sk: "dinleme" })); }
  else if (L.type === "konusma") { L.repeat.forEach((r, n) => a.push({ t: "rep", s: r[0], tr: r[1], n: n + 1, of: L.repeat.length, sk: "konusma" })); L.role.say.forEach((r, n) => a.push({ t: "role", p: r[0], s: r[1], tr: r[2], who: L.role, n: n + 1, of: L.role.say.length, sk: "konusma" })); a.push({ t: "own", o: L.own }); }
  else if (L.type === "yazma") { if (L.order) a.push({ t: "order", o: L.order }); a.push({ t: "write", L }); }
  else { const p = L.parts, T = x => Object.assign(x, { test: 1 }), few = x => shuf(x).slice(0, L.per);
    few(p.okuma.qs).forEach(q => a.push(T({ t: "mc", k: "Okuma", q: q[0], o: q[1], x: q[2], text: q[3], sk: "okuma" })));
    few(p.dinleme).forEach(q => a.push(T({ t: "mc", k: "Dinleme", q: q.q, o: q.o, x: q.x, clip: q.say, sk: "dinleme" })));
    few(p.yazma).forEach(q => a.push(T({ t: "type", tr: q[0], ok: q[1], sk: "yazma" })));
    few(p.konusma).forEach(q => a.push(T({ t: "rep", tr: q[0], s: q[1], hide: 1, sk: "konusma" }))); }
  return a;
}
function start(i) { S = { i, L: D.lessons[i], q: build(i), n: 0, r: [] }; draw(); }

/* ---------- günlük tekrar: 1, 3, 7, 14, 30 gün aralıkla ---------- */
const DAY = 864e5, GAP = [1, 3, 7, 14, 30], today = () => new Date(new Date().setHours(0, 0, 0, 0)).getTime();
const revKeys = () => Object.keys(DB.rev).filter(k => k.startsWith(VK + "/") && TOP[k.split("/")[1]]);
const due = () => revKeys().filter(k => DB.rev[k].d <= today()).sort((a, b) => DB.rev[a].d - DB.rev[b].d);
const learn = (kind, ids) => ids.forEach(x => { const k = `${VK}/${D.k}/${kind}/${x}`; if (!DB.rev[k]) DB.rev[k] = { b: 0, d: today() + DAY }; });
const revMark = (k, ok) => { const x = DB.rev[k]; if (!x) return; x.b = ok ? Math.min(x.b + 1, GAP.length - 1) : 0; x.d = today() + GAP[x.b] * DAY; };
function startReview() {
  const all = due(), list = (all.length ? all : shuf(revKeys())).slice(0, 25), q = [];
  list.forEach((k, n) => { const [, tk, kind, ...r] = k.split("/"), id = r.join("/"), T = TOP[tk]; W = T.words;
    if (kind === "w") { if (W[id]) q.push(Object.assign(wq(id, Object.keys(W), ["e", "t", "l"][n % 3]), { rk: k, W: T.words })); }
    else { const c = T.lessons.find(l => l.type === "cumle"), b = c.build[+id]; if (b) q.push({ t: "build", s: b[0], tr: b[1], rk: k }); } });
  S = { rev: 1, L: { type: "tekrar" }, q: shuf(q), n: 0, r: [] }; draw();
}
/* ---------- seviye sonu denemesi ---------- */
function startExam(n) {
  const x = EXM[n], a = [], T = z => Object.assign(z, { test: 1, exam: 1 }); W = {};
  x.r.forEach(p => p.q.forEach(q => a.push(T({ t: "mc", k: "Okuma", q: q[0], o: q[1], x: q[2], text: p.t, sk: "okuma" }))));
  x.l.forEach(p => p.q.forEach(q => a.push(T({ t: "mc", k: "Dinleme", q: q[0], o: q[1], x: q[2], clip: p.t.map(l => [l[1], l[2]]), sk: "dinleme" }))));
  x.y.forEach(q => a.push(T({ t: "type", tr: q[0], ok: q[1], sk: "yazma" }))); a.push(T({ t: "write", L: Object.assign({ title: "Mesaj yaz", starts: [], min_s: 5, min_w: V0.words }, x.m), sk: "yazma" }));
  x.s.forEach(q => a.push(T({ t: "rep", tr: q[0], s: q[1], hide: 1, sk: "konusma" })));
  S = { ex: n, L: { type: "deneme", title: x.title, scene: x.scene }, q: a, n: 0, r: [], t0: Date.now() }; draw();
}

/* ---------- görünüm ---------- */
function skillState(k) { const t = P.test && P.test.sk[k]; if (t) return t.n ? { pct: Math.round(t.ok / t.n * 100), test: 1 } : { none: 1 }; return null; }
const head = `<header><a class="brand" href="../">Prova<i>.</i></a><a class="btn gh" style="margin-inline-start:auto" href="../#k-en-a1">Akademi</a></header>`;
const passed = k => { const p = DB.t[VK + "-" + k]; return !!(p && p.pass); };
const tOpen = n => OPEN || n === 0 || passed(V0.topics[n - 1]);
const lOpen = i => OPEN || i === 0 || P.pass || !!P.done[i - 1];
const lockI = '<svg viewBox="0 0 24 24" aria-hidden="true"><rect x="5" y="11" width="14" height="9" rx="2"/><path d="M8 11V8a4 4 0 0 1 8 0v3"/></svg>';
function level() {
  S = null; D = null; hush(); stopRec(); const T = V0.topics, n = T.filter(passed).length, cur = T.findIndex(k => !passed(k)), d = due().length, rk = revKeys().length, exOpen = OPEN || n === T.length;
  const lv = Object.keys(LV);
  app.innerHTML = head + `<main class="home"><div><p class="k">Akademi · İngilizce</p><h1>İngilizce <mark>${V0.level}</mark></h1><p>${esc(V0.lead)}</p>
    <p style="margin-top:14px"><label class="sr" for="lv">Seviye</label><select id="lv" class="sel">${lv.map(k => `<option value="${k}"${k === VK ? " selected" : ""}>İngilizce ${LV[k].level}</option>`).join("")}</select></p>
    <p style="margin-top:18px"><button class="btn" data-topic="${T[cur < 0 ? 0 : cur]}">${cur < 0 ? "Konulara dön" : n || DB.t[VK + "-" + T[0]] ? "Kaldığın yerden devam et" : "İlk konuya başla"}${I.right}</button></p>
    <div class="dr"><h2>Günlük tekrar</h2><p>${!rk ? "İlk kelime dersini bitirince burada her gün kısa bir tekrar çıkar." : d ? `Bugün ${Math.min(d, 25)} tekrarın var, yaklaşık 10 dakika. Kelimeler ve cümleler unutmadan hemen önce geri gelir.` : "Bugünün tekrarı bitti. İstersen serbest tekrar yapabilirsin."}</p>${rk ? `<button class="btn${d ? "" : " gh"}" data-rev>${d ? "Tekrara başla" : "Serbest tekrar"}</button>` : ""}</div>
    <p class="mut sm" style="margin-top:18px">${n} / ${T.length} konu bitti. Giriş yaptıysan ilerlemen hesabına da kaydedilir.</p></div>
    <nav aria-label="Konular"><ol class="path">${T.map((k, i) => { const t = TOP[k], p = DB.t[VK + "-" + k], dn = p ? Object.keys(p.done).length : 0, op = tOpen(i), ok = passed(k); return `<li><button class="les${i === cur ? " now" : ""}" data-topic="${k}"${op ? "" : " disabled"}><span class="ic${ok ? " ok" : ""}">${ok ? I.ok : op ? i + 1 : lockI}</span><span><b>${esc(t.name)}</b><span>${ok ? "Tamamlandı" : op ? `${dn} / ${t.lessons.length} ders` : "Önceki konuyu bitirince açılır"}</span></span><span class="go">${i === cur ? "Şimdi" : ""}</span></button></li>`; }).join("")}</ol>
    <h2 style="font-size:26px;margin:26px 14px 8px">${V0.level} sonu denemeleri</h2><ol class="path">${Object.keys(EXM).map(x => { const e = EXM[x], r = DB.ex[VK + "-" + x]; return `<li><button class="les" data-exam="${x}"${exOpen ? "" : " disabled"}><span class="ic${r && r.pass ? " ok" : ""}">${r && r.pass ? I.ok : exOpen ? I.test : lockI}</span><span><b>Deneme ${x}: ${esc(e.title)}</b><span>${r ? `En iyi: %${r.best}` : exOpen ? "Dört beceri, yaklaşık 45 dakika" : "Bütün konular bitince açılır"}</span></span><span class="go"></span></button></li>`; }).join("")}</ol></nav></main>`;
  $("#lv").onchange = e => { location.hash = e.target.value; };
}
function home() {
  if (!D) return level(); S = null; W = D.words; hush(); stopRec(); const N = D.lessons.length, nx = D.lessons.findIndex((_, i) => !P.done[i]), all = SK.every(k => { const s = skillState(k); return s && s.pct >= 50; }), ti = V0.topics.indexOf(D.k), [a, ...b] = D.name.split(" ");
  app.innerHTML = head + `<main class="home"><div><p class="k"><button class="lnk" data-level>İngilizce ${V0.level}</button> · ${ti + 1}. konu</p><h1>${esc(a)} <mark>${esc(b.join(" "))}</mark></h1><p>${esc(D.story)}</p>
    <p style="margin-top:22px" class="row"><button class="btn" data-go="${nx < 0 ? N - 1 : nx}">${nx === 0 ? "İlk derse başla" : nx < 0 ? "Testi yeniden çöz" : "Devam et: " + esc(D.lessons[nx].title)}${I.right}</button><button class="btn gh" data-level>Bütün konular</button></p>
    <section class="sk"><h2>${all ? "Dört beceriyi de kazandın" : "Konu bitince kazanacağın 4 beceri"}</h2><ul class="sk" style="margin:0">${SK.map(k => { const s = skillState(k), ok = s && s.pct >= 50; return `<li><span class="ic${ok ? " ok" : ""}">${ok ? I.ok : I[k]}</span><b>${TN[k]}</b><span class="st${ok ? " ok" : s && !s.none ? " no" : ""}">${!s ? "Testte ölçülür" : s.none ? "Ölçülmedi" : "%" + s.pct}</span><p>${esc(D.can[k])}</p></li>`; }).join("")}</ul></section>
    </div><nav aria-label="Dersler"><ol class="path">${D.lessons.map((l, i) => { const d = P.done[i], op = lOpen(i); return `<li><button class="les${i === nx ? " now" : ""}" data-go="${i}"${op ? "" : " disabled"}><span class="ic${d ? " ok" : ""}">${d ? I.ok : op ? I[l.type] : lockI}</span><span><b>${i + 1}. ${esc(l.title)}</b><span>${TN[l.type]} · yaklaşık ${l.min} dk</span></span><span class="go">${d ? "Tekrar" : i === nx ? "Başla" : ""}</span></button></li>`; }).join("")}</ol></nav></main>`;
}
function shell(html) {
  app.innerHTML = `<div class="top"><button class="rnd" data-home aria-label="Dersten çık">${I.x}</button><div class="bar" role="progressbar" aria-label="Ders ilerlemesi" aria-valuemin="0" aria-valuemax="100" aria-valuenow="${Math.round(S.n / S.q.length * 100)}"><i style="width:${S.n / S.q.length * 100}%"></i></div><span class="k">${TN[S.L.type]}</span></div><main class="stage">${S.n === 0 && S.L.scene ? `<p class="scene">${esc(S.L.scene)}</p>` : ""}${html}</main>`;
  scrollTo(0, 0);
}
const nextBtn = (t = "Devam et") => `<div class="row"><button class="btn" data-next>${t}${I.right}</button></div>`;
function next() { hush(); stopRec(); const c = S.q[S.n]; if (c && c.exam && c.t === "write") { const k = Math.round((c.sc || 0) * 4); for (let z = 0; z < 4; z++) S.r.push({ ok: z < k, sk: "yazma" }); } S.n++; S.n >= S.q.length ? finish() : draw(); }
function result(ok, html, st) {
  if (st.rk && !st.again) revMark(st.rk, ok);
  if (!st.again) S.r.push({ ok, sk: st.sk, t: st.t }); if (!ok && !st.test && !st.again2 && ["mc", "gap", "build", "type"].includes(st.t)) S.q.push(Object.assign({}, st, { again: 1, again2: st.again }));
  const f = $("#fb"); f.innerHTML = `<div class="fb ${ok ? "ok" : "bad"}"><b>${ok ? "Doğru" : "Yanlış"}</b>${html || ""}</div>${nextBtn()}`; live.textContent = ok ? "Doğru" : "Yanlış"; $("[data-next]").focus({ preventScroll: true }); $("#fb").scrollIntoView({ block: "nearest" });
}
const paper = (t, proof) => `<div class="paper" lang="en">${t.map(x => { let h = esc(x); if (proof) { const p = esc(proof); h = h.replace(p, `<mark>${p}</mark>`); } return `<p>${h}</p>`; }).join("")}</div>`;
const fill = (s, w) => esc(s).replace("___", `<u>${w ? esc(w) : "&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;"}</u>`);

const dlg = ls => `<ul class="dlg">${ls.map((l, i) => `<li class="${l[1] === "m" ? "r" : ""}" data-l="${i}"><button class="rnd" data-say="${esc(l[2])}" data-g="${l[1]}" aria-label="Dinle: ${esc(l[2])}">${I.spk}</button><div><small>${l[0]}</small><b lang="en">${esc(l[2])}</b><small class="tr">${esc(l[3])}</small></div></li>`).join("")}</ul>`;
/* okunan satırı işaretle ve ekranda tut */
const mark = n => { $$(".dlg li").forEach(x => x.classList.toggle("on", +x.dataset.l === n)); const c = $(".dlg li.on"); if (c && c.offsetParent) c.scrollIntoView({ block: "center", behavior: matchMedia("(prefers-reduced-motion:reduce)").matches ? "auto" : "smooth" }); };

function draw() {
  const s = S.q[S.n]; if (s.W) W = s.W; const V = {
    card() { const x = W[s.w]; shell(`<p class="k">Yeni kelime</p><div class="big"><div><p class="w" lang="en">${esc(x[0])}</p><p style="font-size:21px;margin-top:6px">${esc(x[1])}</p></div>${spk(x[0])}</div><div class="ex"><li style="display:flex;gap:12px;align-items:center">${spk(x[2])}<span><b lang="en">${esc(x[2])}</b><span>${esc(x[3])}</span></span></li></div>${nextBtn("Öğrendim")}`); say([["f", x[0]]]); },
    rule() { const r = s.r; shell(`<p class="k">Kural</p><h2>${esc(r.h)}</h2><p>${esc(r.p)}</p><table lang="en"><tbody>${r.t.map(x => `<tr>${x.filter(Boolean).map((c, i, a) => `<td${i === a.length - 1 ? ' lang="tr"' : ""}>${esc(c)}</td>`).join("")}</tr>`).join("")}</tbody></table><ul class="ex">${r.ex.map(e => `<li>${spk(e[0])}<span><b lang="en">${esc(e[0])}</b><span>${esc(e[1])}</span></span></li>`).join("")}</ul>${nextBtn("Alıştırmaya geç")}`); },
    mc() {
      const o = shuf([s.o, ...s.x]);
      shell(`${s.text ? paper(s.text) : ""}${s.full ? `<details><summary>Bütün mesajı göster</summary>${paper(s.full)}</details>` : ""}${s.lines ? `<div class="row"><button class="btn gh" data-play="1">${I.spk}Diyaloğu dinle</button><button class="btn gh" data-play="0.7">Yavaş dinle</button></div><details><summary>Metni göster</summary>${dlg(s.lines)}</details>` : ""}${s.clip ? `<div class="row"><button class="btn gh" data-clip>${I.spk}Dinle</button></div>` : ""}
      <p class="k">${esc(s.k)}</p>${s.listen ? `<div class="big"><p class="w">?</p>${spk(s.listen, 1)}</div>` : s.big ? `<div class="big"><p class="w">${esc(s.q)}</p>${s.sayq ? spk(s.sayq) : ""}</div>` : `<h2 style="font-size:30px">${esc(s.q)}</h2>`}
      <div class="opts">${o.map(x => `<button class="opt" data-o="${esc(x)}">${esc(x)}</button>`).join("")}</div><div id="fb" class="ex"></div>`);
      if (s.listen) say([["f", s.listen]]); else if (s.sayq) say([["f", s.sayq]]); else if (s.clip) say(s.clip);
      $$(".opt").forEach(b => b.onclick = () => { const ok = b.dataset.o === s.o; $$(".opt").forEach(x => { x.disabled = true; if (x.dataset.o === s.o) { x.classList.add("ok"); x.insertAdjacentHTML("beforeend", I.ok); } else if (x === b) { x.classList.add("bad"); x.insertAdjacentHTML("beforeend", I.no); } });
        if (s.proof) $(".paper").outerHTML = paper(s.text, s.proof); if (s.sayo) say([["f", s.o]]);
        const ln = s.line != null && s.lines[s.line], ex = ln ? `<p lang="en">“${esc(ln[2])}”</p><p class="mut">${esc(ln[3])}</p>` : s.proof ? `<p>Metinde sarıyla işaretli.</p>` : s.clip ? `<p lang="en">${s.clip.map(c => esc(c[1])).join(" – ")}</p>` : s.after ? `<p>${esc(s.o)}: ${esc(s.after)}</p>` : s.key ? `<p lang="en">${esc(W[s.key][2])}</p>` : ""; result(ok, ex, s); });
    },
    gap() { const o = shuf([s.o, ...s.x]); shell(`<p class="k">${esc(s.k)}</p><div class="big s"><p class="w" lang="en" id="gs">${fill(s.s)}</p></div><p class="mut">${esc(s.tr || "")}</p><div class="opts">${o.map(x => `<button class="opt" data-o="${esc(x)}" lang="en">${esc(x)}</button>`).join("")}</div><div id="fb" class="ex"></div>`);
      $$(".opt").forEach(b => b.onclick = () => { const ok = b.dataset.o === s.o; $$(".opt").forEach(x => { x.disabled = true; if (x.dataset.o === s.o) x.classList.add("ok"); else if (x === b) x.classList.add("bad"); }); $("#gs").innerHTML = fill(s.s, s.o); say([["f", s.s.replace("___", s.o)]]); result(ok, s.why ? `<p>${esc(s.why)}</p>` : "", s); }); },
    build() { const words = s.s.replace(/[.,?!]/g, "").split(" "), end = /\?$/.test(s.s) ? "?" : "."; let T = shuf(words.map((w, i) => ({ w, i }))), A = []; if (T.map(x => x.w).join() === words.join()) T.reverse();
      shell(`<p class="k">Kelimelere sırayla dokun</p><h2>${esc(s.tr)}</h2><div class="slot" id="sl" aria-label="Cümlen"></div><div class="tiles" id="tl"></div><div id="fb" class="ex"><div class="row"><button class="btn" id="ck" disabled>Kontrol et</button></div></div>`);
      const paint = () => { $("#sl").innerHTML = A.map(x => `<button class="tile" lang="en" data-i="${x.i}">${esc(x.w)}</button>`).join("") + (A.length === words.length ? `<b style="font-size:22px">${end}</b>` : ""); $("#tl").innerHTML = T.map(x => `<button class="tile" lang="en" data-i="${x.i}">${esc(x.w)}</button>`).join(""); $("#ck").disabled = !!T.length;
        $$("#sl .tile").forEach(b => b.onclick = () => { const k = A.findIndex(x => x.i == b.dataset.i); T.push(A.splice(k, 1)[0]); paint(); }); $$("#tl .tile").forEach(b => b.onclick = () => { const k = T.findIndex(x => x.i == b.dataset.i); A.push(T.splice(k, 1)[0]); paint(); }); }; paint();
      $("#ck").onclick = () => { const ok = A.map(x => x.w).join(" ") === words.join(" "); $("#sl").classList.add(ok ? "ok" : "bad"); $$(".tile").forEach(b => b.disabled = true); say([["f", s.s]]); result(ok, `<p lang="en">${esc(s.s)}</p>`, s); }; },
    type() { shell(`<p class="k">${s.test ? "Cümleyi İngilizce yaz · Yazma" : "İngilizcesini kendin yaz"}</p><h2>${esc(s.tr)}</h2>${s.test && !s.exam && V0.show === 2 ? `<div class="big s"><p class="w" lang="en">${esc(s.ok[0])}</p>${spk(s.ok[0])}</div>` : ""}<label class="sr" for="ty">Cümlen</label><input type="text" id="ty" lang="en" autocomplete="off" autocapitalize="off" autocorrect="off" spellcheck="false" placeholder="Cümleni yaz">${s.hint && !s.test ? `<details><summary>İpucu</summary><p>${esc(s.hint)}</p></details>` : ""}<div id="fb" class="ex"><div class="row"><button class="btn" id="ck">Kontrol et</button></div></div>`);
      const t = $("#ty"); t.focus({ preventScroll: true }); const go = () => { if (!t.value.trim()) return; const v = t.value.trim(), ok = s.ok.some(x => norm(x) === norm(v)); t.readOnly = true; const nit = ok && (/^[a-zışğçöü]/.test(v) || /(^|\s)i(\s|')/.test(v) || !/[.?!]$/.test(v)); say([["f", s.ok[0]]]); result(ok, `<p lang="en"><b>${esc(s.ok[0])}</b></p>${nit ? "<p>Cümle büyük harfle başlar, sonuna nokta ya da soru işareti konur.</p>" : ""}`, s); };
      $("#ck").onclick = go; t.onkeydown = e => { if (e.key === "Enter") { e.preventDefault(); if (!t.readOnly) { e.stopPropagation(); go(); } } }; },
    read() { const L = s.L; shell(`<p>${esc(L.intro)}</p>${paper(L.text)}<details><summary>Yardımcı kelimeler</summary><ul class="gl">${L.gloss.map(g => `<li><b lang="en">${esc(g[0])}</b> ${esc(g[1])}</li>`).join("")}</ul></details><div class="row"><button class="btn" data-next>Sorulara geç${I.right}</button><button class="btn gh" data-text>${I.spk}Sesli dinle</button></div>`); $("[data-text]").onclick = () => say(L.text.map(t => ["m", t])); },
    listen() { const L = s.L; s.lines = L.lines; shell(`<p>${esc(L.intro)}</p><div class="row stick"><button class="btn" data-play="1">${I.spk}Dinle</button><button class="btn gh" data-play="0.7">Yavaş dinle</button><button class="btn gh" data-stop>Durdur</button><button class="btn gh" id="trb" aria-pressed="true">Türkçesini gizle</button></div>${V0.listen === "acik" ? dlg(L.lines) : `<details><summary>Metni göster</summary>${dlg(L.lines)}</details>`}${nextBtn("Sorulara geç")}`);
      if (V0.level !== "A1") { $(".dlg").classList.add("notr"); $("#trb").textContent = "Türkçesini göster"; }
      $("#trb").onclick = e => { const h = $(".dlg").classList.toggle("notr"); e.currentTarget.textContent = h ? "Türkçesini göster" : "Türkçesini gizle"; e.currentTarget.setAttribute("aria-pressed", String(!h)); }; },
    rep() { speakStep(s, `<p class="k">${s.hide ? "Cümleyi sesli söyle · Konuşma" : `Dinle ve tekrar et · ${s.n}/${s.of}`}</p>${s.hide ? `<h2>${esc(s.tr)}</h2>${!s.exam && V0.show === 2 ? `<div class="big s"><p class="w" lang="en">${esc(s.s)}</p>${spk(s.s)}</div>` : V0.show ? `<details id="peek"><summary>Cümleyi göster (puan yarıya iner)</summary><p class="wd" lang="en">${esc(s.s)}</p></details>` : ""}` : `<div class="big s"><p class="w" lang="en">${esc(s.s)}</p>${spk(s.s)}</div><p class="mut">${esc(s.tr)}</p>`}`); if (!s.hide) say([["f", s.s]]); const pk = $("#peek"); if (pk) pk.ontoggle = () => { if (pk.open) s.half = 1; }; },
    role() { speakStep(s, `<p class="k">Rolün: ${esc(s.who.who)} · ${s.n}/${s.of}</p><ul class="dlg"><li><small>${s.who.other}</small><b lang="en">${esc(s.p)}</b></li><li class="r"><small>Sen</small>${esc(s.tr)}</li></ul><div class="row"><button class="btn gh" data-say="${esc(s.p)}" data-g="${s.who.g || "f"}">${I.spk}Yeniden dinle</button><button class="btn gh" id="tip">Cümleyi göster</button></div><p class="wd" id="tipt" hidden lang="en">${esc(s.s)}</p>`); $("#tip").onclick = () => { $("#tipt").hidden = false; }; say([[s.who.g || "f", s.p]]); },
    own() { const o = s.o; shell(`<h2>Kendini tanıt</h2><p>${esc(o.task)}</p><ul class="pts">${o.points.map((p, i) => `<li><label><input type="checkbox" id="c${i}">${esc(p)}</label></li>`).join("")}</ul><details><summary>Cümle başlangıçları</summary><ul class="gl" lang="en">${o.starts.map(x => `<li>${esc(x)}</li>`).join("")}</ul></details><div class="row"><button class="btn" id="rc">${I.konusma}Kaydet</button></div><p id="rs" class="mut"></p><div id="ra"></div><details><summary>Örnek tanıtımı dinle ve oku</summary><p lang="en">${esc(o.sample)}</p><p style="margin-top:10px"><button class="btn gh" data-say="${esc(o.sample)}">${I.spk}Dinle</button></p></details>${nextBtn("Dersi bitir")}`); recorder($("#rc"), $("#rs"), $("#ra"), "Kaydını dinle ve söylediklerini yukarıda işaretle."); },
    order() { const L = s.o.lines; let T = shuf(L.map((w, i) => i)), A = []; if (T.join() === L.map((_, i) => i).join()) T.reverse();
      shell(`<h2>Mesajı sırala</h2><p>${esc(s.o.task)}</p><div class="paper" id="sl" lang="en"></div><div class="opts" id="tl" lang="en"></div><div id="fb" class="ex"></div>`);
      const paint = () => { $("#sl").innerHTML = A.length ? A.map(i => `<p>${esc(L[i])}</p>`).join("") : `<p class="mut" lang="tr">Mesaj burada oluşacak.</p>`; $("#tl").innerHTML = T.map(i => `<button class="opt" data-i="${i}">${esc(L[i])}</button>`).join("");
        $$("#tl .opt").forEach(b => b.onclick = () => { const i = +b.dataset.i; if (i !== A.length) { b.classList.add("bad"); live.textContent = "Bu cümle sıradaki değil."; $("#fb").innerHTML = `<p class="mut">Bu cümle sıradaki değil. Selam başta, isim sonda olur.</p>`; return; } A.push(i); T = T.filter(x => x !== i); $("#fb").innerHTML = ""; paint(); if (!T.length) { $("#fb").innerHTML = nextBtn("Kendi mesajına geç"); } }); }; paint(); },
    write() { const L = s.L, tk = S.ex ? "e" + S.ex : D.id, txt = DB.txt || (DB.txt = {}); shell(`<h2>${esc(L.title)}</h2><p>${esc(L.task)}</p><ul class="pts">${L.points.map(p => `<li>${I.right}${esc(p)}</li>`).join("")}</ul><details><summary>Cümle başlangıçları</summary><ul class="gl" lang="en">${L.starts.map(x => `<li>${esc(x)}</li>`).join("")}</ul></details>${s.exam ? "" : ""}<label class="sr" for="wr">Mesajın</label><textarea id="wr" lang="en" spellcheck="false" placeholder="Buraya yaz">${esc(txt[tk] || "")}</textarea><p class="mut" id="wc"></p><div id="fb" class="ex"><div class="row"><button class="btn" id="ck">Kontrol et</button></div></div>`);
      const t = $("#wr"), cnt = () => (t.value.match(/[A-Za-zÇĞİÖŞÜçğıöşü']+/g) || []).length, up = () => { txt[tk] = t.value; save(); $("#wc").textContent = cnt() + " kelime"; }; t.oninput = up; up();
      $("#ck").onclick = () => { const v = t.value.trim(), sen = v.replace(/\n+/g, " ").match(/[^.?!]+[.?!]/g) || [], low = sen.filter(x => /^\s*[a-zçğıöşü]/.test(x));
        const c = [[sen.length >= L.min_s, `En az ${L.min_s} cümle (sende ${sen.length})`], [cnt() >= L.min_w * .8, `${L.min_w} kelime civarı (sende ${cnt()})`], ...(L.must || []).map(m => [new RegExp(m[0], "i").test(v), m[1]]), ...((L.points || []).some(p => /soru/i.test(p)) ? [[/\?/.test(v), "Bir soru sordun"]] : []), [!!v && !low.length && !/(^|\s)i(\s|')/.test(v), "Cümleler ve “I” büyük harfle"]];
        S.wr = c.filter(x => x[0]).length / c.length; s.sc = S.wr; $("#fb").innerHTML = `<h3 style="font-size:26px">Kontrol listesi</h3><ul class="pts">${c.map(x => `<li><span class="${x[0] ? "y" : "n"}">${x[0] ? I.ok : I.no}</span>${esc(x[1])}</li>`).join("")}</ul><p class="mut">Bu liste gramer hatalarını yakalamaz. Mesajını aşağıdaki örnekle karşılaştır.</p><div class="row"><button class="btn gh" id="ck2">Yeniden kontrol et</button></div><p id="ais" class="mut"></p><h3 style="font-size:26px">Örnek</h3><p class="pre paper" lang="en">${esc(L.sample)}</p>${nextBtn("Dersi bitir")}`; $("#ck2").onclick = ck; }; const ck = $("#ck").onclick; }
  }; V[s.t]();
}
function recorder(btn, st, out, msg) {
  if (!navigator.mediaDevices || !window.MediaRecorder) { btn.disabled = true; st.textContent = "Bu tarayıcı ses kaydedemiyor. Yine de sesli söyle, sonra örnekle karşılaştır."; return; }
  let mr = null; btn.onclick = async () => {
    if (mr && mr.state === "recording") return mr.stop(); hush();
    try { const str = await navigator.mediaDevices.getUserMedia({ audio: true }), ch = []; mr = new MediaRecorder(str); rec = mr; mr.ondataavailable = e => ch.push(e.data);
      mr.onstop = () => { str.getTracks().forEach(t => t.stop()); if (rec === mr) rec = null; if (!btn.isConnected) return; btn.className = "btn gh"; btn.innerHTML = I.konusma + "Yeniden kaydet"; out.innerHTML = `<audio controls src="${URL.createObjectURL(new Blob(ch, { type: mr.mimeType }))}"></audio>`; st.textContent = msg; };
      mr.start(); btn.className = "btn rec"; btn.innerHTML = "Kaydı bitir"; st.textContent = "Kayıt sürüyor. Kayıt yalnızca bu cihazda kalır, sayfayı kapatınca silinir."; } catch (e) { st.textContent = ERR["not-allowed"]; } };
}
function speakStep(s, html) {
  let tries = 0; const scored = x => S.r.push({ ok: x ? (s.half ? .5 : 1) : 0, sk: s.sk, t: s.t });
  shell(`${html}<div id="out" class="ex" aria-live="polite"></div><div class="row" id="ac"></div>${SR && S.n < 1 ? `<p class="mut sm">Konuşma tanımayı tarayıcın yapar, sesin onun hizmetine gönderilebilir.</p>` : ""}`);
  const ac = $("#ac"), out = $("#out"), skip = `<button class="btn gh" id="sk">${s.test ? "Mikrofonsuz geç" : "Geç"}</button>`;
  if (!SR) { ac.innerHTML = `<button class="btn" id="rc">${I.konusma}Kaydet</button><button class="btn gh" data-next>Devam et${I.right}</button>`; out.innerHTML = `<p id="rs" class="mut">Bu tarayıcıda konuşma tanıma yok. Kendini kaydet ve asıl cümleyle karşılaştır. Puan verilmez.</p><div id="ra"></div>`; recorder($("#rc"), $("#rs"), $("#ra"), `Asıl cümle: ${s.s}`); return; }
  const idle = () => { ac.innerHTML = `<button class="btn" id="mc">${I.konusma}${tries ? "Yeniden söyle" : "Konuş"}</button>${skip}`; $("#mc").onclick = go; $("#sk").onclick = next; };
  const go = async () => { ac.innerHTML = `<button class="btn rec" disabled>Dinliyorum…</button>`; const r = await hear(s.s); if (!ac.isConnected) return;
    if (r.err) { out.innerHTML = `<p class="fb bad">${ERR[r.err] || "Konuşma tanıma çalışmadı. Yeniden dene ya da geç."}</p>`; return idle(); }
    tries++; const ok = r.pct >= .7, wd = `<p class="wd" lang="en">${r.w.map(([w, h]) => `<span class="${h ? "y" : "n"}">${esc(w === "i" ? "I" : w)}</span>`).join("")}</p><p class="mut">Duyulan: <span lang="en">${esc(r.heard)}</span></p>`;
    out.innerHTML = `<div class="fb ${ok ? "ok" : "bad"}"><b>${ok ? "Anlaşıldı" : "Tam anlaşılmadı"}</b>${ok || !s.test || tries > 1 ? wd : `<p>Bir hakkın daha var.</p>`}</div>`;
    if (ok || tries >= (s.test ? 2 : 3)) { scored(ok); ac.innerHTML = `<button class="btn" data-next>Devam et${I.right}</button>${spk(s.s)}`; if (!ok) out.insertAdjacentHTML("beforeend", `<p>Doğrusu: <b lang="en">${esc(s.s)}</b></p>`); } else idle(); };
  idle();
}
function finish() {
  const L = S.L, i = S.i, r = S.r, n = r.length, ok = r.reduce((a, x) => a + +x.ok, 0), pct = n ? Math.round(ok / n * 100) : 0; let html = ""; DB.days[today()] = (DB.days[today()] || 0) + 1;
  const board = sk => `<ul class="sk">${SK.map(k => { const s = sk[k], p = s.n ? Math.round(s.ok / s.n * 100) : null, g = p >= 50 && p !== null; return `<li><span class="ic${g ? " ok" : ""}">${g ? I.ok : I[k]}</span><b>${TN[k]}</b><span class="st ${p === null ? "" : g ? "ok" : "no"}">${p === null ? "Ölçülmedi" : "%" + p}</span><p>${p === null ? "Mikrofonla çözersen ölçülür." : g ? (S.ex ? "" : esc(D.can[k])) : "Bu becerinin derslerini tekrar et."}</p></li>`; }).join("")}</ul>`;
  const sum = () => { const sk = {}; SK.forEach(k => { const a = r.filter(x => x.sk === k); sk[k] = { n: a.length, ok: a.reduce((q, x) => q + +x.ok, 0) }; }); return sk; };
  if (S.rev) html = `<span class="ic ok" style="width:72px;height:72px">${I.ok}</span><h2>Tekrar bitti</h2><p>${n} tekrarın ${ok} tanesini ilk denemede bildin. Yanlışlar yarın yeniden gelir.</p><div class="row"><button class="btn" data-level>Konulara dön${I.right}</button></div>`;
  else if (S.ex) {
    const sk = sum(), low = SK.filter(k => sk[k].n && sk[k].ok / sk[k].n < .5), none = SK.filter(k => !sk[k].n), pass = pct >= 60 && !low.length && !none.length, id = VK + "-" + S.ex, o = DB.ex[id] || { best: 0 }; DB.ex[id] = { best: Math.max(o.best, pct), pass: o.pass || pass };
    html = `<h2>${pass ? `${V0.level} denemesini geçtin` : "Bu denemede geçme sınırının altındasın"}</h2><p>Toplam <b>%${pct}</b>, süre ${Math.max(1, Math.round((Date.now() - S.t0) / 6e4))} dakika. Geçmek için toplamda %60 ve dört becerinin her birinde en az %50 gerekir.</p>${board(sk)}<p class="mut">Bu, Prova'nın kendi seviye denemesidir, resmî bir sınav sonucu değildir. Yazmada yalnızca uzunluk, noktalama ve istenen konular ölçülür.</p><div class="row"><button class="btn" data-level>Konulara dön${I.right}</button><button class="btn gh" data-exam="${S.ex}">Yeniden çöz</button></div>`;
  } else if (L.type === "test") {
    const sk = sum(); P.test = { pct, sk }; const low = SK.filter(k => sk[k].n && sk[k].ok / sk[k].n < .5), none = SK.filter(k => !sk[k].n), pass = pct >= L.pass && !low.length; if (pass) { P.done[i] = 1; P.pass = 1; }
    const nt = V0.topics[V0.topics.indexOf(D.k) + 1];
    html = `<h2>${pass && !none.length ? "Konuyu dört beceriyle bitirdin" : pass ? "Testi geçtin, bir beceri eksik" : "Konu henüz bitmedi"}</h2><p>Toplam <b>%${pct}</b>. Geçmek için toplamda en az %${L.pass}, her beceride en az %50 gerekir.</p>${board(sk)}<div class="row">${pass && nt ? `<button class="btn" data-topic="${nt}">Sıradaki konu: ${esc(TOP[nt].name)}${I.right}</button>` : ""}${low.concat(none).map(k => `<button class="btn${pass ? " gh" : ""}" data-go="${D.lessons.findIndex(l => l.type === k)}">${TN[k]} dersine dön</button>`).join("")}<button class="btn gh" data-go="${i}">Testi yeniden çöz</button><button class="btn gh" data-home>Derslere dön</button></div>`;
  } else { P.done[i] = 1; const nx = D.lessons[i + 1]; if (L.type === "kelime") learn("w", L.w); if (L.type === "cumle") learn("c", L.build.map((_, q) => q));
    html = `<span class="ic ok" style="width:72px;height:72px">${I.ok}</span><h2>Ders bitti</h2><p>${n ? `${n} adımın ${ok} tanesini ilk denemede bildin.` : L.type === "yazma" ? `Kontrol listesinin %${Math.round((S.wr || 0) * 100)}'i tamam.` : "Konuşma adımları puanlanmadı."}</p><div class="row"><button class="btn" data-go="${i + 1}">Sıradaki: ${esc(nx.title)}${I.right}</button><button class="btn gh" data-home>Derslere dön</button></div><p class="mut">${TN[nx.type]} dersi, yaklaşık ${nx.min} dakika.</p>`; }
  save(); S.n = S.q.length; shell(html);
}
app.addEventListener("click", e => {
  const b = e.target.closest("button"); if (!b) return; const d = b.dataset;
  if (d.topic) { D = TOP[d.topic]; P = pOf(D.id); home(); scrollTo(0, 0); } else if ("level" in d) { level(); scrollTo(0, 0); } else if (d.exam) startExam(d.exam); else if ("rev" in d) startReview(); else if (d.go != null) start(+d.go); else if ("home" in d) home(); else if ("next" in d) next();
  else if (d.say) { mark(-1); say([[d.g || "f", d.say]]); } else if (d.play) { const s = S.q[S.n]; say(s.lines.map(l => [l[1], l[2]]), +d.play, mark); }
  else if ("clip" in d) say(S.q[S.n].clip); else if ("stop" in d) { hush(); mark(-1); }
});
/* Seviye dosyalarını yükle */
async function load() {
  const k = location.hash.slice(1); VK = LV[k] ? k : Object.keys(LV)[0]; V0 = LV[VK]; TOP = {}; EXM = {}; D = null; S = null;
  app.innerHTML = head + `<main class="stage"><p class="mut">Dersler yükleniyor…</p></main>`; const my = VK;
  try { await V0.topics.concat(Array.from({ length: V0.exams }, (_, i) => "deneme" + (i + 1))).reduce((p, f) => p.then(() => new Promise((ok, no) => { const s = document.createElement("script"); s.src = VK + "/" + f + ".js"; s.onload = ok; s.onerror = no; document.head.appendChild(s); })), Promise.resolve()); }
  catch (e) { app.innerHTML = head + `<main class="stage"><h2>Dersler yüklenemedi</h2><p>İnternet bağlantını kontrol edip sayfayı yenile.</p></main>`; return; }
  if (my !== VK) return; document.title = `Prova · İngilizce ${V0.level} dersleri`; level();
  setTimeout(() => { lv(); if (!voices.length && !S) { const m = $(".home .mut.sm"); if (m) m.insertAdjacentHTML("afterend", `<p class="fb bad" style="margin-top:12px">Bu cihazda İngilizce ses bulunamadı. Dinleme için Chrome ya da Edge'de aç.</p>`); } }, 2500);
}
addEventListener("hashchange", load); window.PD = { get s() { return S && S.q[S.n]; }, get top() { return TOP; }, get ex() { return EXM; } };
load();
})();
