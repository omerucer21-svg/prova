/* Arapça arayüz sözlüğünü denetler: node araclar/dil-ar.js
   Kaynak: dil/ar.js ({"Türkçe metin": "Arapça"}). Yer tutucusu ({n} gibi) eksik ya da fazla olan satırları yazar. */
const fs = require("fs"), path = require("path"); let A = {}, bad = 0;
new Function("PROVA_DIL", fs.readFileSync(path.join(__dirname, "../dil/ar.js"), "utf8"))((l, o) => { A = o; });
const ph = s => (s.match(/\{\w+\}/g) || []).sort().join();
for (const k in A) if (ph(k) !== ph(A[k])) { bad++; console.log("HATA", k, "→", A[k]); }
console.log(Object.keys(A).length, "metin,", bad, "hata");
