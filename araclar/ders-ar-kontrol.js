/* Arapça (ya da başka dil) anlatımı denetler: node araclar/ders-ar-kontrol.js <seviye> [ar]
   Eksik metin, Arapçası olmayan satır, İngilizcede farklıyken çeviride aynı olan şık, değişen sayı. */
const fs = require("fs"), path = require("path"), R = path.join(__dirname, ".."), lv = process.argv[2], dil = process.argv[3] || "ar";
const T = JSON.parse(fs.readFileSync(`${R}/ders/${lv}/${dil}.json`)), en = `${R}/ders/${lv}/en.json`, E = fs.existsSync(en) ? JSON.parse(fs.readFileSync(en)) : null; let hata = 0; const H = m => { hata++; console.log("HATA", m); };
if (E) for (const k in E) for (const s in E[k]) if (!(T[k] || {})[s]) H(`${k}: eksik: ${s}`);
for (const k in T) for (const s in T[k]) { const a = T[k][s]; if (dil === "ar" && a !== s && !/[\u0600-\u06FF]/.test(a)) H(`${k}: Arapça yok: ${s} → ${a}`); if (/[ğışİĞŞ]/.test(a)) H(`${k}: Türkçe harf: ${a}`); }
/* şıklar: konu dosyasındaki ; ile ayrılmış listeler ve dizi şıklar */
const w = {}; new Function("window", fs.readFileSync(R + "/ders/seviyeler.js", "utf8"))(w); const L = w.SEVIYE[lv];
for (const f of L.topics.concat(Array.from({ length: L.exams }, (_, i) => "deneme" + (i + 1)))) {
  const M = T[f] || {}, bak = o => { const c = o.map(x => M[x] || x); if (new Set(c).size !== new Set(o).size) H(`${f}: aynı şık: ${o.join(" ; ")} → ${c.join(" ; ")}`); };
  const gez = o => { if (typeof o === "string") o.split("\n").forEach(r => r.split("|").forEach(z => { const p = z.split(";").map(x => x.trim()); if (p.length > 1) bak(p); })); else if (Array.isArray(o)) { if (o.length > 1 && o.every(x => typeof x === "string")) bak(o); o.forEach(gez); } else if (o && typeof o === "object") Object.values(o).forEach(gez); };
  new Function("K", "KX", "E", fs.readFileSync(`${R}/ders/${lv}/${f}.js`, "utf8"))(gez, gez, gez);
  const v = {}; for (const s in M) (v[M[s]] = v[M[s]] || []).push(s); if (process.env.TUM) for (const a in v) if (v[a].length > 1) console.log("aynı", f, v[a].join(" / "), "→", a);
}
console.log(lv, "HATA", hata);
