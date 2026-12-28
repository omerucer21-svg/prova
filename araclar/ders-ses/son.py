import sys,json,time,os
exec(open('duzelt.py').read().split("S=json.load(open('s.json'))")[0])
r=json.load(open('d.json'));B=[x for x in r if x[4]<.9 or x[5].lower().split()[:1] in(['is'],['listen'],['say']) and not x[2].lower().startswith(('is','listen','say'))]
print(len(B),flush=True);t0=time.time();out=[];ov=U.voice
for lv,k,t,old,cur,hyp,h in B:
    o=dict(I[h+lv][1]);bad=hyp.lower().startswith('is ') and not t.lower().startswith('is');best=(0 if bad else cur,None,hyp,'cori')
    vs=['cori','john','norman'] if o['g']=='f' and len(t)<26 else [ov(o)[0]]
    for vn in vs:
        U.voice=lambda q,vn=vn:(vn,1) if len(vs)>1 else ov(q)
        for e,ns,nw in((1.3,.1,.1),(1,.55,.55),(1.4,.45,.4),(1.15,.33,.6)) if vn=='cori' else ((1.1,.33,.4),(1.2,.5,.5),(1.3,.2,.2),(1,.667,.8),(1.15,.6,.3)):
            a=U.make(o,lv,e,ns,nw)
            if len(a)<4400:continue
            hy=k2.hear(a.astype('float32'));s=score(o,hy)
            if s>best[0]+.03:best=(s,a,hy,vn)
            if best[0]>=.985:break
        if best[0]>=.9:break
    f=f'out/{lv}/{h}.mp3'
    if best[1] is not None:open(f,'wb').write(U.enc(best[1]))
    if best[0]<.75 and k=='w' and os.path.exists(f):os.remove(f);best=(best[0],None,best[2],'SILINDI')
    out.append([t,round(best[0],2),best[2],best[3],lv,h])
json.dump(out,open('son.json','w'),ensure_ascii=False)
from collections import Counter
print(round(time.time()-t0),Counter(x[3] for x in out));print([x[:4] for x in out if x[1]<.9])
