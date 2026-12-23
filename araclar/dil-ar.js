/* Arapça arayüz sözlüğünü denetler: node araclar/dil-ar.js
   Kaynak: dil/ar.js ({"Türkçe metin": "Arapça"}). Yer tutucusu ({n} gibi) eksik ya da fazla olan satırları yazar. */
const fs = require("fs"), path = require("path"); let A = {}, bad = 0;
new Function("PROVA_DIL", fs.readFileSync(path.join(__dirname, "../dil/ar.js"), "utf8"))((l, o) => { A = o; });
const ph = s => (s.match(/\{\w+\}/g) || []).sort().join();
for (const k in A) if (ph(k) !== ph(A[k])) { bad++; console.log("HATA", k, "→", A[k]); }
console.log(Object.keys(A).length, "metin,", bad, "hata");
/* Kelime ve kurallar: Arapçası olmayanları sayar */
const R = path.join(__dirname, "../"), W = { PROVA_DECKS: [] };
fs.readdirSync(R + "words").forEach(f => new Function("window", "_", "_add", fs.readFileSync(R + "words/" + f, "utf8"))(W, x => x, () => {}));
["ar-kelime", "ar-kural"].forEach(f => new Function("window", fs.readFileSync(R + "dil/" + f + ".js", "utf8"))(W));
const P = W.PROVA_AR; let kw = 0, kr = 0;
W.PROVA_DECKS.forEach(d => d.topics.forEach(t => t.w.forEach(x => { if (!(d.lang === "en" ? P.en[x[0]] : P.g[x[2]])) { kw++; console.log("kelime eksik", d.id, x[0], "·", x[2]); } })));
[W.PROVA_SENT, W.PROVA_GRAM].forEach(S => Object.keys(S).forEach(l => Object.values(S[l]).forEach(v => [].concat(v).forEach(y => [y.ge, y.en].forEach(s => { if (s && !P.r[s]) { kr++; console.log("kural eksik", l, s.slice(0, 70)); } })))));
console.log("eksik kelime:", kw, "· eksik kural:", kr);
