import sys,json,re,difflib,time,os
a0=sys.argv[:];sys.argv=['x','0','1']
import uret as U,k2,numpy as np,soundfile as sf
import re as _r
L=json.load(open('liste.json'));I={o['h']+lv:(lv,o) for lv in L for o in L[lv]}
ph=lambda s:''.join(sum(U.V['cori'].phonemize(re.sub(r"\([^)]*\)",'',s)),[])) if s.strip() else ''
_c={}
def P(s):
    if s not in _c:_c[s]=_r.sub(r"[ˈˌː .,?!'\"“”;:-]",'',''.join(sum(U.V['cori'].phonemize(s),[]))) if s.strip() else ''
    return _c[s]
def score(o,h):return difflib.SequenceMatcher(None,P(U.norm(o['t'],o['k']).lower().replace('-',' ')),P(U.norm(h,'s').lower().replace('-',' ')),autojunk=False).ratio()
S=json.load(open('s.json'));todo={};yr=0
for x in S:
    lv,o=I[x[1]+x[0]];s=score(o,x[8]);short=len(o['t'])<26
    if s<(.985 if o['k']=='w' or short else .93):todo[x[1]+x[0]]=s
for k,(lv,o) in I.items():
    if re.search(r'\d',o['t']) and re.search(r'(?<![£\d,.])\b(1[1-9]|20)\d\d\b|\d{1,2} ('+U.MON+r')|('+U.MON+r') \d|900 124|No, 123',o['t']):todo[k]=0;yr+=1
print('düzeltilecek',len(todo),'tarihli',yr,flush=True);t0=time.time();res=[]
W=[(1,.33,.33,None),(1.12,.2,.2,None),(1,.45,.5,'Listen, '),(1.1,.3,.3,'The word is, '),(1.2,.667,.6,None),(1.05,.5,.4,'Now say, '),(1.15,.4,.4,'Listen, '),(1.25,.3,.3,None),(1,.667,.8,None)]
C=[(1.05,.4,.5,None),(1.12,.5,.6,None),(1.1,.25,.3,None),(1.15,.667,.8,None)]
for n,(k,old) in enumerate(todo.items()):
    lv,o=I[k];short=o['k']=='w' or len(o['t'])<26;best=(old,None,'')
    for e,ns,nw,car in(W if short else C):
        try:a=U.make(o,lv,e,ns,nw,car)
        except Exception as ex:continue
        if a is None or len(a)<4400:continue
        h=k2.hear(a.astype('float32'));s=score(o,h)
        if s>best[0]+.001 or best[1] is None and old==0:best=(s,a,h)
        if best[0]>=.985:break
    if best[1] is not None:open(f"out/{lv}/{o['h']}.mp3",'wb').write(U.enc(best[1]))
    res.append([lv,o['k'],o['t'],round(old,2),round(best[0],2),best[2],o['h']])
    if n%50==49:print(n+1,round(time.time()-t0),flush=True)
json.dump(res,open('d.json','w'),ensure_ascii=False)
print('BITTI',round(time.time()-t0),'temiz',sum(r[4]>=.985 for r in res),'>=.8',sum(r[4]>=.8 for r in res),'kalan',sum(r[4]<.8 for r in res))
