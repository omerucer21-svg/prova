/* Gramer dersi denetimi: node araclar/gramer-kontrol.js
   Eksik alan, boşluk ve seçenek hataları, kabul edilen dizilişler, tekrar eden cümle, seviyede geçmeyen kelimeler. */
const fs = require("fs"), W = require("path").join(__dirname, "..", "words") + "/"; global.window = global; global._ = x => x; global._add = () => {};
fs.readdirSync(W).forEach(f => (0, eval)(fs.readFileSync(W + f, "utf8")));
let bad = 0; const E = x => { bad++; console.log("HATA", x); }, norm = s => s.toLowerCase().replace(/[.,?!¿¡“”–^]/g, " ").replace(/\s+/g, " ").trim(), bag = s => norm(s).split(" ").sort().join(" "), LV = ["a1", "a2", "b1", "b2", "c1"];
for (const [id, G] of Object.entries(PROVA_GRAM)) {
  const [l, v] = id.split("-"), D = PROVA_DECKS.find(d => d.id === id), tok = s => norm(s).split(/[\s’']+/), kw = new Set(), old = new Set(), unk = new Set(); let n = 0;
  PROVA_DECKS.filter(d => d.lang === l && LV.indexOf(d.level.toLowerCase()) <= LV.indexOf(v)).forEach(d => d.topics.forEach(t => t.w.forEach(w => [w[0], w[3]].forEach(x => tok(x).forEach(y => kw.add(y))))));
  LV.slice(0, LV.indexOf(v) + 1).forEach(x => Object.values(PROVA_SENT[l + "-" + x] || {}).forEach(y => y.s.concat(y.ex).forEach(r => { old.add(norm(r[0])); tok(r[0]).forEach(z => kw.add(z)); })));
  for (const [k, x] of Object.entries(G)) {
    n++; if (!D.topics.some(t => t.k === k)) E(id + " konu yok: " + k); if (!x.g || !x.ge || !x.tr || !x.en || x.ex.length !== 3 || x.q.length !== 6 || x.s.length !== 4) E(id + " eksik alan: " + k);
    x.q.forEach(r => { if (r.length !== 4 || r[0].split("___").length !== 2 || new Set([r[1]].concat(r[2])).size !== 3 || !r[3]) E(id + " boşluk: " + r[0]); });
    x.s.forEach(r => { r.slice(2).forEach(y => { if (bag(y) !== bag(r[0]) || norm(y) === norm(r[0])) E(id + " diziliş: " + y); }); });
    x.q.map(r => r[0].replace("___", r[1])).concat(x.s.map(r => r[0])).forEach(y => { if (old.has(norm(y))) E(id + " tekrar: " + y); old.add(norm(y)); tok(y).forEach(z => { if (!kw.has(z)) unk.add(z); }); });
  }
  console.log(id, n, "gramer dersi · seviyede geçmeyen kelimeler:", [...unk].join(", ") || "yok");
}
console.log("hata", bad); process.exit(bad ? 1 : 0);
