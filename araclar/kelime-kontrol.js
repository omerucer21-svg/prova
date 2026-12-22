/* Kelime Akademisi denetimi: node araclar/kelime-kontrol.js fr-a1
   Tekrarlanan kelime, alt seviyeyle çakışma, eksik alan, konu anahtarları, cümlede bilinmeyen kelimeler, İngilizce karşılıklar. */
const fs = require("fs"), R = require("path").join(__dirname, "..") + "/", ID = process.argv[2] || "fr-a1", [L, LV] = ID.split("-");
global.window = global; const EN = {}, U = new Set(); global._add = (l, o) => Object.assign(EN, o); global._ = x => { U.add(x); return x; };
const LS = ["a1", "a2", "b1", "b2", "c1"], low = LS.slice(0, LS.indexOf(LV) + 1).map(v => `${L}-${v}`).filter(x => fs.existsSync(R + "words/" + x + ".js"));
low.forEach(x => ["", "-cumle"].forEach(e => { if (fs.existsSync(R + "words/" + x + e + ".js")) (0, eval)(fs.readFileSync(R + "words/" + x + e + ".js", "utf8")); }));
const i18 = fs.readFileSync(R + "i18n.js", "utf8"); let bad = 0; const E = x => { bad++; console.log("HATA", x); };
U.forEach(x => { if (!(x in EN) && !i18.includes(JSON.stringify(x))) E("EN yok: " + x); });
const D = PROVA_DECKS.find(d => d.id === ID), S = PROVA_SENT[ID], seen = {}, kw = new Set(); let n = 0;
const tok = s => s.toLowerCase().replace(/[’']/g, "’ ").replace(/[^\p{L}’-]+/gu, " ").trim().split(/\s+/);
for (const d of PROVA_DECKS) for (const t of d.topics) for (const w of t.w) {
  if (d === D) { n++; if (w.length !== 4 || w.some(x => !x || x !== x.trim())) E("alan: " + w[0]); if (seen[w[0]]) E(`tekrar: ${w[0]} (${seen[w[0]]}, ${t.k})`); }
  seen[w[0]] = d.id + "/" + t.k; [w[0], w[3]].forEach(x => tok(x).forEach(y => kw.add(y)));
}
const a = D.topics.map(t => t.k), b = Object.keys(S); a.filter(k => !b.includes(k)).forEach(k => E("cümle dersi yok: " + k)); b.filter(k => !a.includes(k)).forEach(k => E("konu yok: " + k));
const norm = s => s.toLowerCase().replace(/\|/g, " ").replace(/[.,?!¿¡^\u00a0]/g, " ").replace(/\s+/g, " ").trim(), bag = s => norm(s).split(" ").sort().join(" "), unk = new Set(), dup = {};
for (const [k, x] of Object.entries(S)) {
  if (!x.g || !x.ge || !x.tr || !x.en || x.ex.length < (LV === "a1" ? 3 : 2) || x.s.length !== (LV === "b2" || LV === "c1" ? 5 : 6)) E("eksik alan: " + k);
  x.s.forEach(r => { if (r.length < 2) E("çeviri yok: " + r[0]); r.slice(2).forEach(y => { if (bag(y) !== bag(r[0])) E("alternatif kelimeleri farklı: " + y); if (norm(y) === norm(r[0])) E("alternatif aynı: " + y); });
    if (dup[norm(r[0])]) E("cümle tekrar: " + r[0]); dup[norm(r[0])] = 1; const c = norm(r[0]).split(" ").length; if (c < 3 || c > 11) E("uzunluk " + c + ": " + r[0]); tok(norm(r[0])).forEach(y => { if (!kw.has(y)) unk.add(y); }); });
}
if (L === "fr") { const raw = JSON.stringify([D.topics.map(t => t.w.map(w => [w[0], w[3]])), Object.values(S).map(x => [x.ex.map(r => r[0]), x.s.map(r => r[0])])]); if (/'/.test(raw)) E("düz kesme işareti"); if (/ [?!:;]/.test(raw)) E("bölünmez boşluk eksik"); }
console.log(ID, n, "kelime,", D.topics.length, "konu,", Object.values(S).reduce((m, x) => m + x.s.length, 0), "cümle"); console.log("destede geçmeyen cümle kelimeleri (seviyeye uygun mu bak):", [...unk].join(", ") || "yok"); console.log("hata", bad); process.exit(bad ? 1 : 0);
