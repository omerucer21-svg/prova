/* Derslerin Arapça anlatımını üretir. Kaynak: ders/<seviye>/ar.json {"<konu>": {"Türkçe metin": "العربية"}}; kelime anlamı words/ destesindeki İngilizce karşılıktan dil/ar-kelime.js ile gelir.
   Metnin içindeki Latin harfli parçalar öğretilen dildir: burada ⟦…⟧ ile işaretlenir, ekranda soldan sağa ve çevrilmeden gösterilir.
   Çıktı: ders/<seviye>/ar.js (KT çağrısı). Çalıştır: node araclar/ders-ar.js, sonra node araclar/ders-dizin.js */
const fs = require("fs"), path = require("path"), R = path.join(__dirname, "..");
const kTek = w => /…/.test(w) ? w.replace(/ \([^)]*, [^)]*\)$/, "") : w.replace(/ \([^)]*\)$/, "").replace(/, .*$/, "");
const H = "A-Za-zÀ-ÖØ-öø-ÿŒœ", W = `(?:-|'(?=s))?[${H}](?:[${H}'’…]|-(?=[${H}]))*-?`, RUN = new RegExp(`${W}(?:(?: → | / |: |, |[.?!] |/| \\+ | \\d+ | )${W})*[?!]?`, "g");
const isaret = s => s.replace(RUN, m => /^[ABC]$/.test(m) ? m : `⟦${m}⟧`);
const arKelime = () => { const w = {}; new Function("window", fs.readFileSync(R + "/dil/ar-kelime.js", "utf8"))(w); return w.PROVA_AR; };
if (require.main === module) {
  const AR = arKelime();
  for (const lv of fs.readdirSync(R + "/ders").filter(d => fs.existsSync(`${R}/ders/${d}/ar.json`))) {
    const D = []; new Function("window", "_", fs.readFileSync(`${R}/words/${lv}.js`, "utf8"))({ PROVA_DECKS: D }, x => x);
    const w = {}, yok = []; D[0].topics.forEach(t => t.w.forEach(x => { const a = (lv.startsWith("en-") && (AR.en[x[0]] || AR.en[kTek(x[0])])) || AR.g[x[2]]; if (a) w[kTek(x[0])] = a; else yok.push(x[0]); }));
    const t = JSON.parse(fs.readFileSync(`${R}/ders/${lv}/ar.json`, "utf8")), g = {};
    Object.values(t).flatMap(Object.values).concat(Object.values(w)).forEach(s => { const m = isaret(s); if (m !== s) g[s] = m; });
    fs.writeFileSync(`${R}/ders/${lv}/ar.js`, "/* araclar/ders-ar.js üretir, elle değiştirme */\nKT(" + JSON.stringify({ w, g, t }) + ");\n");
    console.log(lv, Object.keys(w).length, "kelime", yok.length ? "ANLAMI YOK: " + yok.join(", ") : "");
  }
}
module.exports = { isaret };
