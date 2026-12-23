/* Derslerin İngilizce anlatımını üretir. Kaynak: ders/<seviye>/en.json {"<konu>": {"Türkçe metin": "English"}}; kelime anlamı words/ destesinden gelir.
   Çıktı: ders/<seviye>/en.js (KT çağrısı). Çalıştır: node araclar/ders-en.js */
const fs = require("fs"), path = require("path"), R = path.join(__dirname, "..");
const kTek = w => /…/.test(w) ? w.replace(/ \([^)]*, [^)]*\)$/, "") : w.replace(/ \([^)]*\)$/, "").replace(/, .*$/, "");
for (const lv of fs.readdirSync(R + "/ders").filter(d => fs.existsSync(`${R}/ders/${d}/en.json`))) {
  const D = []; new Function("window", "_", fs.readFileSync(`${R}/words/${lv}.js`, "utf8"))({ PROVA_DECKS: D }, x => x);
  const w = {}; D[0].topics.forEach(t => t.w.forEach(x => { w[kTek(x[0])] = x[2]; }));
  fs.writeFileSync(`${R}/ders/${lv}/en.js`, "/* araclar/ders-en.js üretir, elle değiştirme */\nKT(" + JSON.stringify({ w, g: fs.existsSync(`${R}/ders/${lv}/en-isaret.json`) ? JSON.parse(fs.readFileSync(`${R}/ders/${lv}/en-isaret.json`, "utf8")) : {}, t: JSON.parse(fs.readFileSync(`${R}/ders/${lv}/en.json`, "utf8")) }) + ");\n");
  console.log(lv, Object.keys(w).length, "kelime");
}
