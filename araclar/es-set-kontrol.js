/* DELE seti denetimi: node araclar/es-set-kontrol.js es-a1-2
   Kanıt metinde birebir mi, numara ve anahtarlar, İngilizce karşılıklar, kelime sayıları, eski setlerle özel ad çakışması. */
const fs=require('fs'),ID=process.argv[2]||'es-a1-1';global.window=global;global.EN={};global._add=(l,o)=>Object.assign(EN,o);const u=new Set();global._=x=>{u.add(x);return x};
const R=require('path').join(__dirname,'..')+'/';const i18=fs.readFileSync(R+'i18n.js','utf8')+fs.readFileSync(R+'app.js','utf8');
if(ID!='es-a1-1'){(0,eval)(fs.readFileSync(R+'sets/es-a1-1.js','utf8'));if(/^es-a2-(?!1$)/.test(ID))(0,eval)(fs.readFileSync(R+'sets/es-a2-1.js','utf8'));PROVA_SETS.length=0;u.clear()} /* ortak metinlerin İngilizcesi */
(0,eval)(fs.readFileSync(R+'sets/'+ID+'.js','utf8'));const s=PROVA_SETS[0];const W=t=>t.trim().split(/\s+/).filter(x=>/[\wáéíóúñ¿]/i.test(x)).length;let bad=0;const E=x=>{bad++;console.log('HATA',x)};
for(const x of u)if(!(x in EN)&&!i18.includes(JSON.stringify(x)))E('EN yok: '+x);
for(const m of['lesen','hoeren']){let n=0,pts=0,k='';for(const p of s[m].parts){const its=p.layout=='clips'?p.clips.flatMap(c=>c.items.map(i=>[i,c])):p.items.map(i=>[i,p.clips&&p.clips[0]]);
 for(const[i,c]of its){n++;pts+=p.pts;k+=i.a;if(i.n!=n)E('no '+i.n);const src=(c?c.lines.map(l=>l.t).join(' '):p.ads?p.ads.find(a=>a.k==i.a).body:(p.layout=='perText'?p.texts.find(t=>t.forItems.includes(i.n)):p.who?p.texts[Object.keys(p.who).indexOf(i.a)]:p.texts[0]).body.join(' '));
  for(const e of i.ev.split(/ … | – /))if(!src.includes(e))E(m+i.n+' kanıt: '+e);const ks=i.o?Object.keys(i.o):p.who?Object.keys(p.who):p.ads?p.ads.map(a=>a.k):p.list.items.map(a=>a[0]);if(!ks.includes(i.a))E('anahtar '+i.n);if(!i.why||!i.tags)E('why '+i.n)}
 if(p.ads||p.list){const a=its.map(x=>x[0].a).concat(p.example?p.example.a:[]);if(new Set(a).size!=a.length)E('tekrar anahtar')}
 const wc=p.ads?p.ads.map(a=>W(a.body)):p.clips?p.clips.map(c=>p.layout=='clip'&&p.n==3?c.lines.map(l=>W(l.t)).join(','):W(c.lines.map(l=>l.t).join(' '))):p.texts.map(t=>W(t.body.join(' ')));console.log(m,p.n,'kelime',wc.join(' '), p.n==3&&m=='lesen'?'kişi '+p.items.map(i=>W(i.q)):'');
 for(const v of p.vocab)if(!(v[1] in EN)&&!i18.includes(JSON.stringify(v[1])))E('vocab EN '+v[1])}
 console.log(m,n,pts,k)}
const ad=t=>new Set((t.match(/(?<![.!?¿¡:«"] ?|^)\b[A-ZÁÉÍÓÚÑ][a-záéíóúñ]{2,}/gm)||[]));const me=ad(JSON.stringify([s.lesen,s.hoeren]));
for(const f of fs.readdirSync(R+'sets').filter(f=>/^es-/.test(f)&&f!==ID+'.js')){const o=ad(fs.readFileSync(R+'sets/'+f,'utf8'));console.log('ortak özel ad ('+f+'):',[...me].filter(x=>o.has(x)).join(', ')||'yok')}
console.log('hata',bad);
