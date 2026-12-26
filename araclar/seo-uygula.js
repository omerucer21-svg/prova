/* Prova Panel'de kaydedilen SEO ayarlarını (Supabase site_seo) sayfalara işler. .github/workflows/seo.yml çalıştırır.
   Başlık, açıklama ve sayfanın sonundaki ek metin değişir; başka hiçbir şeye dokunmaz. Elle: node araclar/seo-uygula.js [ayar.json] */
const fs = require("fs"), path = require("path"), root = path.join(__dirname, "..");
const e = s => String(s).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");
const B = "<!-- seo-ek -->", E = "<!-- /seo-ek -->";
async function rows() {
  if (process.argv[2]) return JSON.parse(fs.readFileSync(process.argv[2], "utf8"));
  const c = fs.readFileSync(root + "/config.js", "utf8"), url = c.match(/url: "(https:[^"]+)"/)[1], key = c.match(/anonKey: "([^"]+)"/)[1];
  const r = await fetch(url + "/rest/v1/site_seo?select=path,title,descr,extra_h,extra", { headers: { apikey: key } });
  if (!r.ok) throw new Error("Supabase " + r.status + " " + await r.text());
  return r.json();
}
function apply(h, s) {
  /* değiştirme metni fonksiyonla verilir: içindeki $ işareti özel anlam kazanmasın */
  const attr = (re, v) => { h = h.replace(re, (m, a, z) => a + e(v) + z); };
  if (s.title) attr(/(<title>)[^<]*(<\/title>)/, s.title);
  if (s.descr) { attr(/(<meta name="description" content=")[^"]*(")/, s.descr); attr(/(<meta property="og:description" content=")[^"]*(")/, s.descr); }
  const i = h.indexOf(B), j = h.indexOf(E);
  if (i >= 0 && j > i) h = h.slice(0, i) + h.slice(j + E.length).replace(/^\n/, "");
  const t = (s.extra || "").trim();
  if (t && s.path) h = h.replace('<section class="end">', m => `${B}<section>${s.extra_h ? `<h2>${e(s.extra_h)}</h2>` : ""}${t.split(/\n+/).map(p => `<p>${e(p.trim())}</p>`).join("")}</section>${E}\n${m}`);
  return h;
}
(async () => {
  const day = new Date().toISOString().slice(0, 10), mapf = root + "/sitemap.xml"; let map = fs.readFileSync(mapf, "utf8"), n = 0;
  for (const s of await rows()) {
    if (!/^([a-z0-9-]+\/)?$/.test(s.path)) continue;
    const loc = `<loc>https://provaday.com/${s.path}</loc>`, f = path.join(root, s.path, "index.html");
    if (!map.includes(loc) || !fs.existsSync(f)) continue; /* yalnızca site haritasındaki sayfalar */
    const old = fs.readFileSync(f, "utf8"), yeni = apply(old, s);
    if (yeni === old) continue;
    fs.writeFileSync(f, yeni); n++; console.log("güncellendi: /" + s.path);
    map = map.replace(new RegExp(loc.replace(/[.*+?^${}()|[\]\\]/g, "\\$&") + "<lastmod>[^<]*"), () => loc + "<lastmod>" + day);
  }
  if (n) fs.writeFileSync(mapf, map); else console.log("değişiklik yok");
})().catch(x => { console.error(x); process.exit(1); });
