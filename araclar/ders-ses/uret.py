import warnings;warnings.filterwarnings('ignore')
import sys,os,json,re,time,numpy as np,lameenc,onnxruntime as ort
part,parts=int(sys.argv[1]),int(sys.argv[2])
_S=ort.InferenceSession
def S(p,sess_options=None,**k):
    o=ort.SessionOptions();o.intra_op_num_threads=1;o.inter_op_num_threads=1;return _S(p,sess_options=o,**k)
ort.InferenceSession=S
from piper_tts import PiperVoice,SynthesisConfig
V={n:PiperVoice.load(f'model/vits-piper-{m}/{m}.onnx') for n,m in dict(cori='en_GB-cori-high',john='en_US-john-medium',norman='en_US-norman-medium').items()}
LEN={'en-a1':1.18,'en-a2':1.12,'en-b1':1.06,'en-b2':1.02,'en-c1':1.0}
D='zero one two three four five six seven eight nine'.split()
ONE='zero one two three four five six seven eight nine ten eleven twelve thirteen fourteen fifteen sixteen seventeen eighteen nineteen'.split();TEN='x x twenty thirty forty fifty sixty seventy eighty ninety'.split()
def two(n):return ONE[n] if n<20 else TEN[n//10]+('-'+ONE[n%10] if n%10 else '')
def year(m):
    n=int(m[0]);a,b=divmod(n,100)
    if 2000<=n<2010:return 'two thousand'+(' and '+ONE[b] if b else '')
    return two(a)+' '+('hundred' if b==0 else 'oh '+ONE[b] if b<10 else two(b))
ORD={1:'first',2:'second',3:'third',5:'fifth',8:'eighth',9:'ninth',12:'twelfth',20:'twentieth',30:'thirtieth'}
def ordn(n):return ORD.get(n) or (two(n)+'th' if n<20 else TEN[n//10]+'-'+ordn(n%10))
MON='January|February|March|April|May|June|July|August|September|October|November|December'
def norm(t,k):
    t=t.translate(str.maketrans({'ş':'sh','ı':'i','ğ':'g','ç':'ch','ö':'o','ü':'u','Ş':'Sh','İ':'I','Ç':'Ch','Ö':'O','Ü':'U','’':"'",'‘':"'",'“':'"','”':'"'}))
    t=re.sub(r'\s*\([^)]*\)','',t)
    t=re.sub(r'\b0\d{2,}(?: \d{2,})+',lambda m:', '.join(' '.join(D[int(c)] for c in g) for g in m[0].split()),t)
    t=re.sub(r'£(\d+)\.(\d\d)\b',lambda m:f'{m[1]} pounds {m[2]}',t);t=re.sub(r'£([\d,]*\d)( (?:million|billion))?',lambda m:m[1]+(m[2] or '')+' pounds',t)
    t=re.sub(r'\b900 124\b','nine hundred, one two four',t);t=t.replace('No, 123. One, two, three.','No, one two three. One, two, three.')
    t=re.sub(r'(?:\bthe )?\b(\d{1,2}) (?=(?:'+MON+r')\b)',lambda m:'the '+ordn(int(m[1]))+' of ',t);t=re.sub(r'\b('+MON+r') (\d{1,2})\b(?!:)',lambda m:m[1]+' the '+ordn(int(m[2])),t)
    t=re.sub(r'(?<![£\d,.])\b(?:1[1-9]|20)\d\d\b(?![,.]?\d)',year,t)
    t=re.sub(r'\s*…\s*',lambda m:', ' if m.end()<len(m.string) and m.start()>0 else ' ',t).strip()
    if k=='w' and t[-1] not in '.?!':t+='.'
    return t
def voice(o):
    if o['k']=='p' and o['g']=='m':return 'norman',1
    return {'f':('cori',1),'f2':('cori',.92),'m':('john',1),'m2':('norman',1)}[o['g']]
def make(o,lv,extra=1,ns=None,nw=None,car=None):
    n,p=voice(o);v=V[n];w=o['k']=='w'
    cfg=SynthesisConfig(length_scale=LEN[lv]*extra*(1.08 if w else 1)*p,noise_scale=ns if ns is not None else (.45 if w else .6),noise_w_scale=nw if nw is not None else (.55 if w else .75))
    cs=[c.audio_float_array for c in v.synthesize((car+norm(o['t'],o['k'])) if car else norm(o['t'],o['k']),cfg)];sr=v.config.sample_rate;assert sr==22050
    L=[]
    for c in cs:L+=[c,np.zeros(int(sr*.22),'float32')]
    a=np.concatenate(L)
    if car: # taşıyıcı sözcükten sonraki en uzun sessizlikten kes
        hh=110;q=np.sqrt((a[:len(a)//hh*hh].reshape(-1,hh)**2).mean(1));z=q<q.max()*.03;best=(0,0);st=None;N=len(z)
        lo=int(N*.1);hi=N-int(.35*sr/hh)
        for i in range(lo,hi):
            if z[i]:st=i if st is None else st;best=max(best,(i-st+1,i))
            else:st=None
        if best[0]<8:return None
        a=a[max(0,best[1]*hh-600):]
    if p!=1:a=np.interp(np.arange(0,len(a)-1,p),np.arange(len(a)),a).astype('float32')
    e=np.abs(a);th=max(.012,e.max()*.02);ix=np.flatnonzero(e>th);a=a[max(0,ix[0]-1300):ix[-1]+3300]
    h=1102;f=a[:len(a)//h*h].reshape(-1,h) if len(a)>h else a[None];r=np.sqrt((f**2).mean(1));r=r[r>r.max()*.15];a=a*(.1/np.sqrt((r**2).mean()))
    m=np.abs(a).max();a=a*(.93/m) if m>.93 else a
    k=int(sr*.012);a[:k]*=np.linspace(0,1,k);a[-k:]*=np.linspace(1,0,k);return a
def enc(a):
    e=lameenc.Encoder();e.silence();e.set_bit_rate(48);e.set_in_sample_rate(22050);e.set_channels(1);e.set_quality(2)
    return bytes(e.encode((a*32767).astype('<i2').tobytes())+e.flush())
if __name__=='__main__':
    L=json.load(open('liste.json'));J=[(lv,o) for lv in L for o in L[lv]][part::parts];t0=time.time();sec=0;n=0
    for lv,o in J:
        f=f'out/{lv}/{o["h"]}.mp3'
        if os.path.exists(f):continue
        os.makedirs(os.path.dirname(f),exist_ok=True);a=make(o,lv);open(f+'.t','wb').write(enc(a));os.rename(f+'.t',f);sec+=len(a)/22050;n+=1
        if n%200==0:print(lv,n,'/',len(J),round(sec/60,1),'dk ses',round(time.time()-t0),'sn',flush=True)
    print('BITTI',n,round(sec/60,1),round(time.time()-t0),flush=True)
