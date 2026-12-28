import sherpa_onnx,json,re,difflib,soundfile as sf,numpy as np,time,glob
from scipy.signal import resample_poly
d=glob.glob('pk/*')[0]+'/'
R=sherpa_onnx.OfflineRecognizer.from_transducer(encoder=d+'encoder.int8.onnx',decoder=d+'decoder.int8.onnx',joiner=d+'joiner.int8.onnx',tokens=d+'tokens.txt',num_threads=2,model_type='nemo_transducer')
def nz(s):return re.sub(r'[^a-z0-9]+',' ',re.sub(r"\([^)]*\)",'',s.lower().replace('’',"'").replace("'",'')))
def rat(t,h):return difflib.SequenceMatcher(None,nz(t).replace(' ',''),nz(h).replace(' ',''),autojunk=False).ratio()
CAR=None
def hear(a,car=None):
    a=resample_poly(a,320,441).astype('float32');z=np.zeros(6400,'float32')
    x=np.concatenate([z,a,z]) if car is None else np.concatenate([z,car,np.zeros(5600,'float32'),a,z])
    s=R.create_stream();s.accept_waveform(16000,x);R.decode_stream(s);return s.result.text.strip()
if __name__=='__main__':
    a=json.load(open('k0.json'))+json.load(open('k1.json'))
    for x in a:x[6]=rat(x[4],x[5])
    S=[x for x in a if x[6]<.9 or x[3]=='w' and x[6]<.99];print('supheli',len(S),flush=True);t=time.time()
    for n,x in enumerate(S):
        b,_=sf.read(f'out/{x[0]}/{x[1]}.mp3',dtype='float32');h=hear(b);x+= [h,rat(x[4],h)]
        if n%200==199:print(n+1,round(time.time()-t),flush=True)
    json.dump(S,open('s.json','w'),ensure_ascii=False)
    for k in 'wsdp':
        z=[x for x in S if x[3]==k];print(k,len(z),'temiz',sum(x[9]>=.9 for x in z),'<.8',sum(x[9]<.8 for x in z))
    for k in 'dsp':
        for x in sorted([x for x in S if x[3]==k and x[9]<.85],key=lambda x:x[9])[:22]:print(k,x[2],round(x[9],2),x[4][:80],'=>',x[8][:80])
    print(' ; '.join(f'{x[4]}=>{x[8]}' for x in S if x[3]=='w' and x[9]<.99)[:4500])
