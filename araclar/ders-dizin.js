/* ders/dizin.js dosyasını üretir: sol yolda görünen konu ve ders adları (konu dosyaları yüklenmeden önce gerekir).
   Yeni konu ya da seviye ekleyince çalıştır: node araclar/ders-dizin.js */
const fs = require("fs"), path = require("path"), root = path.join(__dirname, "..", "ders");
const w = {}; new Function("window", fs.readFileSync(root + "/seviyeler.js", "utf8"))(w);
const out = {};
for (const [lv, L] of Object.entries(w.SEVIYE)) {
  const o = out[lv] = { t: {}, ex: [] };
  const K = x => { const g = x.w.trim().split(/\n\s*\n/).map(z => { const r = z.trim().split("\n"); return { h: r[0].split("|")[0].trim(), w: r.slice(1).map(q => q.split("|")[0].trim()) }; });
    const kel = z => ["kelime", z.h, 8, z.w], l = [kel(g[0]), ["gramer", x.g.title, 10], ["cumle", x.c.title, 10]]; if (g[1]) l.push(kel(g[1]));
    l.push(["okuma", x.r.title, x.r.min || 8], ["dinleme", x.l.title, x.l.min || 9], ...g.slice(2).map(kel), ["konusma", x.s.title, 12], ["yazma", x.y.title, x.y.min || 12]); o.t[x.k] = { n: x.name, l }; };
  const KX = x => { o.t[x.k] = { n: x.name, l: x.lessons.filter(l => l.type !== "test").map(l => [l.type, l.title, l.min].concat(l.w ? [l.w] : [])) }; };
  const E = x => { o.ex[x.n - 1] = x.title; };
  for (const f of L.topics.concat(Array.from({ length: L.exams }, (_, i) => "deneme" + (i + 1)))) new Function("K", "KX", "E", fs.readFileSync(`${root}/${lv}/${f}.js`, "utf8"))(K, KX, E);
}
/* İngilizce (en.json) ve Arapça (ar.json) anlatımı hazır seviyeler: aynı dizin, adlar o dilde */
const { isaret } = require("./ders-ar.js");
const dilli = d => { const o = {}; for (const lv of Object.keys(out)) { const f = `${root}/${lv}/${d}.json`; if (!fs.existsSync(f)) continue; const T = JSON.parse(fs.readFileSync(f, "utf8")), tr = (k, s) => (T[k] || {})[s] || s;
  const m = `${root}/${lv}/${d}-isaret.json`, G = fs.existsSync(m) ? JSON.parse(fs.readFileSync(m, "utf8")) : {}, im = s => G[s] || (d === "ar" && isaret(s) !== s ? isaret(s) : null);
  o[lv] = { t: Object.fromEntries(Object.entries(out[lv].t).map(([k, t]) => [k, { n: tr(k, t.n), l: t.l.map(l => [l[0], tr(k, l[1]), ...l.slice(2)]) }])), g: Object.fromEntries(Object.entries(out[lv].t).flatMap(([k, t]) => t.l.map(l => tr(k, l[1]))).filter(im).map(s => [s, im(s)])), ex: out[lv].ex.map((n, i) => tr("deneme" + (i + 1), n)) }; } return o; };
fs.writeFileSync(root + "/dizin.js", "/* araclar/ders-dizin.js üretir, elle değiştirme */\nwindow.DIZIN = " + JSON.stringify(out) + ";\nwindow.DIZIN_EN = " + JSON.stringify(dilli("en")) + ";\nwindow.DIZIN_AR = " + JSON.stringify(dilli("ar")) + ";\n");
console.log(Object.entries(out).map(([k, v]) => `${k}: ${Object.keys(v.t).length} konu, ${Object.values(v.t).reduce((n, t) => n + t.l.length + 1, 0)} ders, ${v.ex.length} deneme`).join("\n"));
