// Akademi'nin seslendirdiği bütün [g, metin] çiftlerini çıkarır
const fs=require('fs'),vm=require('vm'),root='/home/claude/prova_src/repo/';
const src=fs.readFileSync(root+'ders/ders.js','utf8');
const i=src.indexOf('let voices = [], tok = 0;');if(i<0)throw 1;
const out={};
const cy=s=>{let a=0xdeadbeef,b=0x41c6ce57;for(let i=0;i<s.length;i++){const c=s.charCodeAt(i);a=Math.imul(a^c,2654435761);b=Math.imul(b^c,1597334677)}a=Math.imul(a^a>>>16,2246822507)^Math.imul(b^b>>>13,3266489909);b=Math.imul(b^b>>>16,2246822507)^Math.imul(a^a>>>13,3266489909);return(4294967296*(2097151&b)+(a>>>0)).toString(36)};
for(const lv of ['en-a1','en-a2','en-b1','en-b2','en-c1']){
  const el=()=>new Proxy(function(){},{get:(t,k)=>k===Symbol.toPrimitive?()=>'':el(),apply:()=>el(),set:()=>true});
  const w={SEVIYE:null,PROVA_DECKS:[],addEventListener(){}};w.window=w;
  const c=vm.createContext(Object.assign(w,{console,document:{documentElement:{lang:'tr',dataset:{}},addEventListener(){},querySelector:()=>null,createElement:el},localStorage:{getItem:()=>null,setItem(){}},navigator:{userAgent:'',language:'tr'},location:{search:'',hash:'',pathname:'/'},_:x=>x,PLT:{},setTimeout}));
  vm.runInContext(fs.readFileSync(root+'ders/seviyeler.js','utf8'),c);
  const head=src.slice(0,i)+`;VK=${JSON.stringify(lv)};LG="en";V0=window.SEVIYE[VK];window.__g=()=>({TOP,EXM,V0});`;
  // baş kısımdaki açık (function(){ kapat
  let ok=false;for(const tail of ['})();','})()','}','']){try{vm.runInContext(head+tail,c);ok=true;break}catch(e){if(!(e instanceof c.SyntaxError||e.name==='SyntaxError'))throw e}}
  if(!ok)throw new Error('sarma');
  for(const f of fs.readdirSync(root+'ders/'+lv).filter(f=>f.endsWith('.js')))vm.runInContext(fs.readFileSync(root+`ders/${lv}/${f}`,'utf8'),c);
  const {TOP,EXM}=w.__g(),M=new Map(),add=(g,t,k)=>{if(!t)return;t=String(t);const key=g+'|'+t;if(!M.has(key))M.set(key,{g,t,k})};
  const F=(t,k)=>add('f',t,k);
  for(const T of Object.values(TOP)){for(const x of Object.values(T.words)){F(x[0],'w');F(x[2],'s')}
    for(const L of T.lessons){
      if(L.type==='gramer')L.rules.forEach(r=>{r.ex.forEach(e=>F(e[0],'s'));(r.gaps||[]).forEach(g=>F(g[0].replace('___',g[1]),'s'))});
      if(L.type==='kelime')L.w.forEach(k=>F(T.words[k][2],'s'));
      if(L.type==='cumle'){L.build.forEach(b=>F(b[0],'s'));L.write.forEach(b=>F(b[1][0],'s'))}
      if(L.type==='okuma'){L.gloss.forEach(g=>F(g[0],'w'));L.text.forEach(t=>add('m',t,'p'))}
      if(L.type==='dinleme')L.lines.forEach(l=>add(l[1],l[2],'d'));
      if(L.type==='konusma'){L.repeat.forEach(r=>F(r[0],'s'));L.role.say.forEach(r=>{add(L.role.g||'f',r[0],'d')});F(L.own.sample,'p')}
      if(L.type==='test'){const p=L.parts;p.dinleme.forEach(q=>q.say.forEach(z=>add(z[0],z[1],'d')));p.yazma.forEach(q=>F(q[1][0],'s'));p.konusma.forEach(q=>F(q[1].split(';')[0].trim(),'s'))}
    }}
  for(const x of Object.values(EXM)){x.l.forEach(p=>p.t.forEach(l=>add(l[1],l[2],'d')));x.y.forEach(q=>F(q[1][0],'s'));x.s.forEach(q=>F(q[1].split(';')[0].trim(),'s'))}
  out[lv]=[...M.values()].map(o=>({...o,h:cy(o.g+'|'+o.t)}));
  const n=out[lv],hs=new Set(n.map(o=>o.h));if(hs.size!==n.length)throw new Error('çakışma');
  const by=(f)=>n.reduce((a,o)=>(a[o[f]]=(a[o[f]]||0)+1,a),{});
  console.log(lv,'konu',Object.keys(TOP).length,'deneme',Object.keys(EXM).length,'parça',n.length,'karakter',n.reduce((a,o)=>a+o.t.length,0),JSON.stringify(by('g')),JSON.stringify(by('k')));
}
fs.writeFileSync('liste.json',JSON.stringify(out));
const all=Object.values(out).flat();
console.log('toplam',all.length,all.reduce((a,o)=>a+o.t.length,0));
const ch={};all.forEach(o=>[...o.t].forEach(c=>{if(!/[A-Za-z0-9 .,?!'’“”:;\-]/.test(c))ch[c]=(ch[c]||0)+1}));console.log(JSON.stringify(ch));
console.log(all.filter(o=>/[\/()…€$%&#@+=*]|\d/.test(o.t)).map(o=>o.t).filter((_,i)=>i%9==0).slice(0,45).join('\n'));
