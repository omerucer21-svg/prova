/* Bir seviyenin çevrilecek Türkçe metinlerini çıkarır ve numaralı çeviriyi ar.json'a birleştirir (başka dil için sona dil kodu eklenir).
   1) node araclar/ders-cikar.js liste <seviye> [ar]            -> /tmp/<seviye>.txt : "numara|Türkçe" (başka seviyede çevrilmiş metinler listeye girmez)
   2) çeviriyi aynı numaralarla /tmp/<seviye>.ar.txt'ye yaz ("numara|العربية"); öğretilen dildeki satırları atla
   3) node araclar/ders-cikar.js birlestir <seviye> [ar]        -> ders/<seviye>/ar.json */
const fs=require("fs"),R=require("path").join(__dirname,"..");const w={};new Function("window",fs.readFileSync(R+"/ders/seviyeler.js","utf8"))(w);
exports.SEV=w.SEVIYE;
exports.cikar=lv=>{const L=w.SEVIYE[lv],out={},topics=L.topics.concat(Array.from({length:L.exams},(_,i)=>"deneme"+(i+1)));
 const rows=s=>s.trim().split("\n").map(l=>l.split("|").map(x=>x.trim())), S={},maybe=[],tgt=new Map(),tr=new Map();
 const tok=s=>(s.toLowerCase().match(/[\p{L}']+/gu)||[]);
 const T=k=>s=>{if(typeof s==="string"&&s.trim()){(S[k]=S[k]||new Map()).set(s,1);tok(s).forEach(t=>tr.set(t,(tr.get(t)||0)+1))}};
 const F=s=>{if(typeof s==="string")tok(s).forEach(t=>tgt.set(t,(tgt.get(t)||0)+1))};
 const M=(k,q,o)=>maybe.push([k,o]);
 const rules=(t,g)=>{t(g.title);t(g.scene);g.rules.forEach(r=>{t(r.h);t(r.p);(r.t||[]).forEach(x=>{const y=x.filter(Boolean);y.slice(0,-1).forEach(z=>maybe.push([t.k,[z]]));t(y[y.length-1])});(r.ex||[]).forEach(e=>{F(e[0]);t(e[1])});(r.gaps||[]).forEach(z=>{F(z[0]);t(z[3]);t(z[4])})})};
 const q=(t,a)=>{t(a[0]);M(t.k,a[0],[a[1],...a[2]])};
 const K=x=>{const t=T(x.k);t.k=x.k;t(x.name);t(x.story);x.can.forEach(t);
  x.w.trim().split(/\n\s*\n/).forEach(g=>{const r=rows(g),h=r.shift();t(h[0]);t(h[1]);r.forEach(z=>{F(z[0]);F(z[2]);t(z[3])})});
  rules(t,x.g);t(x.c.title);t(x.c.scene);rows(x.c.b).forEach(z=>{F(z[0]);t(z[1])});rows(x.c.y).forEach(z=>{t(z[0]);F(z[1]);t(z[2])});
  const r=x.r;t(r.title);t(r.scene);t(r.intro);r.gloss.split(";").forEach(z=>t(z.split("=").slice(1).join("=")));r.text.forEach(F);rows(r.qs).forEach(z=>q(t,[z[0],z[1],z[2].split(";").map(y=>y.trim())]));
  const l=x.l;t(l.title);t(l.scene);if(l.intro)t(l.intro);rows(l.lines).forEach(z=>{F(z[0].replace(/^.+?: /,""));t(z[1]);const m=z[0].match(/^(.+?) (f2|m2|f|m): /);if(m)maybe.push([x.k,[m[1]]])});rows(l.qs).forEach(z=>q(t,[z[0],z[1],z[2].split(";").map(y=>y.trim())]));
  const s=x.s;t(s.title);t(s.scene);rows(s.rep).forEach(z=>{F(z[0]);t(z[1])});t(s.me);t(s.other);rows(s.role).forEach(z=>{F(z[0]);F(z[1]);t(z[2])});t(s.own[0]);s.own[1].forEach(t);s.own[2].forEach(F);F(s.own[3]);
  const y=x.y;t(y.title);t(y.scene);t(y.task);y.points.forEach(t);(y.must||[]).forEach(z=>t(z[1]));F(y.sample);(y.order||[]).forEach(F);
  const e=x.t;t(e.scene);rows(e.r).forEach(z=>{F(z[0]);q(t,[z[1],z[2],z[3].split(";").map(y=>y.trim())])});rows(e.l).forEach(z=>{F(z[0]);q(t,[z[1],z[2],z[3].split(";").map(y=>y.trim())])});rows(e.y).forEach(z=>{t(z[0]);F(z[1])});rows(e.s).forEach(z=>{t(z[0]);F(z[1])})};
 const KX=x=>{const t=T(x.k);t.k=x.k;t(x.name);t(x.story);Object.values(x.can).forEach(t);Object.values(x.words).forEach(z=>{F(z[0]);F(z[2]);t(z[3])});t("Kendini tanıttın");t("Ailenden söz ettin");
  x.lessons.forEach(l=>{t(l.title);t(l.scene);if(l.intro)t(l.intro);
   if(l.type==="gramer")rules(t,Object.assign({},l,{rules:l.rules.map((r,i)=>i?r:Object.assign({},r,{gaps:l.gaps||r.gaps}))}));
   if(l.build)l.build.forEach(z=>{F(z[0]);t(z[1])});if(l.write)l.write.forEach(z=>{t(z[0]);z[1].forEach(F);t(z[2])});
   if(l.gloss)l.gloss.forEach(z=>t(z[1]));(l.text||[]).forEach(F);if(l.type!=="test")(l.qs||[]).forEach(z=>q(t,z));
   (l.lines||[]).forEach(z=>{F(z[2]);t(z[3]);maybe.push([x.k,[z[0]]])});(l.repeat||[]).forEach(z=>{F(z[0]);t(z[1])});
   if(l.role){t(l.role.who);t(l.role.other);l.role.say.forEach(z=>{F(z[0]);F(z[1]);t(z[2])})}
   if(l.own){t(l.own.task);l.own.points.forEach(t);l.own.starts.forEach(F)}
   if(l.type==="yazma"){t(l.task);l.points.forEach(t);t(l.order.task);l.order.lines.forEach(F);F(l.sample)}
   if(l.type==="test"){const p=l.parts;p.okuma.qs.forEach(z=>{q(t,z);z[3].forEach(F)});p.dinleme.forEach(z=>{z.say.forEach(c=>F(c[1]));q(t,[z.q,z.o,z.x])});p.yazma.forEach(z=>{t(z[0]);z[1].forEach(F)});p.konusma.forEach(z=>{t(z[0]);F(z[1])})}
  })};
 const E=x=>{const k="deneme"+x.n,t=T(k);t.k=k;t(x.title);x.r.forEach(z=>{z.t.forEach(F);rows(z.q).forEach(a=>q(t,[a[0],a[1],a[2].split(";").map(y=>y.trim())]))});x.l.forEach(z=>{rows(z.t).forEach(a=>{F(a[0].replace(/^.+?: /,""));t(a[1]);const m=a[0].match(/^(.+?) (f2|m2|f|m): /);if(m)maybe.push([k,[m[1]]])});rows(z.q).forEach(a=>q(t,[a[0],a[1],a[2].split(";").map(y=>y.trim())]))});
  rows(x.y).forEach(z=>{t(z[0]);F(z[1])});rows(x.s).forEach(z=>{t(z[0]);F(z[1])});
  for(const a of ["wr","w","write","msg","task","scene","points","must","m"]){const v=x[a];if(!v)continue;const g=(o,key)=>{if(typeof o==="string"){if(!["sample","min_w"].includes(key))t(o)}else if(Array.isArray(o)){if(key==="must")o.forEach(z=>t(z[1]));else if(key==="starts"||key==="sample")o.forEach(F);else o.forEach(z=>g(z,key))}else if(o&&typeof o==="object")Object.entries(o).forEach(([b,c])=>g(c,b))};g(v,a)}
  exports.ekeys=Object.keys(x)};
 for(const f of topics)new Function("K","KX","E",fs.readFileSync(`${R}/ders/${lv}/${f}.js`,"utf8"))(K,KX,E);
 // belirsizler: şıkların tümü birlikte sınıflanır
 const nTr=[...tr.values()].reduce((a,b)=>a+b,0),nF=[...tgt.values()].reduce((a,b)=>a+b,0);exports.bel=[];
 for(const [k,o] of maybe){let sc=0,known=0;for(const s of o)for(const t of tok(s)){const a=(tr.get(t)||0)/nTr,b=(tgt.get(t)||0)/nF;if(a||b){sc+=Math.log((a+1e-6)/(b+1e-6));known++}if(/[ığş]/.test(t))sc+=6}
  if(sc>0&&/\p{L}/u.test(o.join("")))o.forEach(s=>{if(s)(S[k]=S[k]||new Map()).set(s,2)});if(Math.abs(sc)<3)exports.bel.push(o.join(";")+(sc>0?"  TR":"  -"))}
 for(const k of topics)if(S[k])out[k]=[...S[k].keys()];return out};
if (require.main === module) {
  const [, , is, lv, dil = "ar"] = process.argv, TM = {};
  for (const l in w.SEVIYE) { const f = `${R}/ders/${l}/${dil}.json`; if (l !== lv && fs.existsSync(f)) Object.values(JSON.parse(fs.readFileSync(f))).forEach(o => Object.assign(TM, o)); }
  const o = exports.cikar(lv), L = [...new Set(Object.values(o).flat())].filter(s => !TM[s]);
  if (is === "liste") { fs.writeFileSync(`/tmp/${lv}.txt`, L.map((s, i) => i + "|" + s).join("\n") + "\n"); console.log(lv, L.length, "metin"); }
  if (is === "birlestir") { const A = {}, out = {}, yok = new Set(); fs.readFileSync(`/tmp/${lv}.${dil}.txt`, "utf8").split("\n").forEach(l => { const m = l.match(/^(\d+)\|(.+)$/); if (m) A[L[+m[1]]] = m[2].trim(); });
    for (const k in o) { out[k] = {}; for (const s of o[k]) { const a = A[s] || TM[s]; if (a) out[k][s] = a; else yok.add(s); } }
    fs.writeFileSync(`${R}/ders/${lv}/${dil}.json`, JSON.stringify(out, null, 1) + "\n"); console.log("çevrilmeyen", yok.size, [...yok]); }
}
