# Tonmix: VO + Musik pro Kapitel (geduckt) + Geräusche -> mix_raw.wav (48 kHz Stereo)
import numpy as np, subprocess, os
D=os.path.dirname(os.path.abspath(__file__)); SR=48000
def load(f):
    r=subprocess.run(['ffmpeg','-v','error','-i',f,'-ac','2','-ar',str(SR),'-f','f32le','-'],capture_output=True,check=True)
    return np.frombuffer(r.stdout,np.float32).reshape(-1,2).astype(np.float64)
def rms(x): return np.sqrt(np.mean(x**2)+1e-12)
def fade(x,fi,fo):
    x=x.copy();n=len(x);a=min(int(fi*SR),n);b=min(int(fo*SR),n)
    if a: x[:a]*=np.linspace(0,1,a)[:,None]
    if b: x[n-b:]*=np.linspace(1,0,b)[:,None]
    return x
def loop(x,dur,xf=.6):
    n=int(dur*SR);k=int(xf*SR);out=x.copy()
    while len(out)<n:
        r=np.linspace(0,1,k)[:,None];j=out[-k:]*(1-r)+x[:k]*r
        out=np.concatenate([out[:-k],j,x[k:]])
    return out[:n]
END=382.16; N=int((END+1.5)*SR)
vo=load(f'{D}/../../vo/vo_full.wav'); VO=np.zeros((N,2)); VO[:len(vo)]=vo[:N]
# --- Musik: Kapitelstarts, Quelle, nutzbare Länge (Ausblend-Schwänze abgeschnitten) ---
CH=[0,32.36,112.96,162.27,209.1,278.51,338.37,END+1.5]
MUS=[('331874_5829171',None),('194374_2697535',None),('529008_11030713',50),('650939_10334845',None),
     ('331874_5829171',None),('520931_10962806+122741_2140699',None),('194374_2697535',None)]
M=np.zeros((N,2))
for i,(name,cut) in enumerate(MUS):
    parts=[load(f'{D}/{p}.mp3') for p in name.split('+')]
    x=parts[0]
    for p in parts[1:]:
        k=int(1.0*SR);r=np.linspace(0,1,k)[:,None];x=np.concatenate([x[:-k],x[-k:]*(1-r)+p[:k]*r,p[k:]])
    if cut: x=x[:int(cut*SR)]
    x=x/rms(x)*10**(-27/20)
    a=max(0,CH[i]-.4);b=min(CH[i+1]+.9,END+1.5) if i<6 else END+1.5
    seg=fade(loop(x,b-a),.5 if i else .05,1.2 if i<6 else 3.0)
    M[int(a*SR):int(a*SR)+len(seg)]+=seg
# --- Ducking: Musik -11 dB, solange die Stimme spricht ---
hop=int(.02*SR);env=np.array([rms(VO[j:j+hop]) for j in range(0,N,hop)])
act=(20*np.log10(env+1e-9)>-42).astype(float)
w=int(.2/.02);act=np.convolve(act,np.ones(2*w+1),'same')>0
g=np.where(act,10**(-11/20),1.0);s=np.zeros_like(g);s[0]=g[0]
for j in range(1,len(g)):
    c=.35 if g[j]<s[j-1] else .06   # schnell runter, langsam hoch
    s[j]=s[j-1]+(g[j]-s[j-1])*c
G=np.repeat(s,hop)[:N];M*=G[:,None]
# --- Geräusche: (Zeit des Einschlags, Datei, dB, Länge) ---
SFX=[(29.6,'stamp',-6,1.2),(42.06,'door',-8,1.6),(43.85,'door',-12,1.2),(44.45,'door',-14,1.0),(45.66,'stamp',-8,1),(46.49,'stamp',-8,1),
     (90.46,'stamp',-8,1),(99.31,'stamp',-6,1),(144.1,'coins',-14,1.7),(169.4,'march',-12,3.8),(190.7,'march',-13,2.5),
     (193.25,'whistle',-16,1.4),(194.68,'train',-14,2.6),(234.6,'coins',-14,3.2),(245.7,'pen',-14,3.0),(250.6,'horse',-15,7.0),
     (276.2,'train',-15,2.3),(280.7,'laugh',-13,2.0),(306.95,'cheer',-14,2.2),(315.05,'flash',-12,1.2),(365.95,'train',-18,3.0)]
S=np.zeros((N,2));cache={}
for t,f,db,ln in SFX:
    x=cache.get(f);
    if x is None: x=cache[f]=load(f'{D}/{f}.mp3')
    m=np.abs(x).max(1);on=int(np.argmax(m>.3*m.max()))      # erster deutlicher Einsatz
    y=x[max(0,on-int(.03*SR)):][:int(ln*SR)];y=fade(y,.005,min(.4,ln/3));y=y/(np.abs(y).max()+1e-9)*10**(db/20)
    p=int((t-.03)*SR);S[p:p+len(y)]+=y[:N-p]
mix=VO+M+S
print('peaks VO/M/S',[round(float(np.abs(z).max()),2) for z in (VO,M,S)])
subprocess.run(['ffmpeg','-v','error','-y','-f','f64le','-ar',str(SR),'-ac','2','-i','-','-c:a','pcm_s24le',f'{D}/mix_raw.wav'],input=mix.astype(np.float64).tobytes(),check=True)
a=np.repeat(act,hop)[:N]
db=lambda x:round(20*np.log10(rms(x)),1)
print('VO aktiv',db(VO[a]),'| Musik unter Stimme',db(M[a]),'| Musik in Pausen',db(M[~a]))
