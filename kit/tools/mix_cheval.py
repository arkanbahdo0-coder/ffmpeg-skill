# Tonspur Cheval: Stimme + CC0-Geräusche + Musik (freesound.org), offline gemischt, Ducking unter Sprache.
import numpy as np, subprocess, json, pyloudnorm as pyln, os, sys
import soundfile as sf
SR=44100; ROOT='/home/user/cheval'; END=61.56; TAIL=0.0
meter=pyln.Meter(SR)
def load(f):
    b=subprocess.run(['ffmpeg','-v','error','-i',f,'-f','f32le','-ac','2','-ar',str(SR),'-'],capture_output=True).stdout
    return np.frombuffer(b,np.float32).reshape(-1,2).copy()
C={}
def sfx(n):
    if n not in C: C[n]=load(f'{ROOT}/audio/sfx/{n}.mp3')
    return C[n]
N=int((END+TAIL)*SR)
bus={'amb':np.zeros((N,2)),'fx':np.zeros((N,2)),'mus':np.zeros((N,2))}
def lufs(x):
    try: v=meter.integrated_loudness(x)
    except Exception: v=-70
    if not np.isfinite(v): v=20*np.log10(np.sqrt(np.mean(x**2))+1e-9)-.7
    return v
MISSING=set()
def place(name,t,dur,lu,off=0.,fi=.03,fo=.08,b='fx',loop=False):
    if not os.path.exists(f'{ROOT}/audio/sfx/{name}.mp3'): MISSING.add(name);return
    src=sfx(name);n=int(dur*SR);o=int(off*SR)
    if o+n>len(src):
        if loop: src=np.concatenate([src]*(int(np.ceil((o+n)/len(src)))+1))
        else: o=max(0,len(src)-n)
    seg=src[o:o+n].copy()
    if len(seg)<10: return
    seg*=10**((lu-lufs(seg))/20)
    k=len(seg);a=min(int(fi*SR),k//2);z=min(int(fo*SR),k//2);env=np.ones(k)
    if a: env[:a]=np.linspace(0,1,a)
    if z: env[-z:]=np.minimum(env[-z:],np.linspace(1,0,z))
    seg*=env[:,None];s=int(t*SR);e=min(N,s+k);bus[b][s:e]+=seg[:e-s]
# ---- Hook / Dorf (Tag) ----
place('gasp_f',0.0,.7,-22,0,fi=.005,fo=.15)
place('village',0,3.55,-33,5,fi=.01,fo=.3,b='amb')
place('pebbles',.35,1.2,-27,0,fi=.01,fo=.2)
place('mailbox',2.05,.8,-26,0,fi=.005,fo=.15)
place('village',6.95,3.1,-33,25,fi=.2,fo=.3,b='amb')
place('tear',9.25,.9,-24,0,fi=.005,fo=.15)
place('pebbles',9.6,.8,-25,0,fi=.002,fo=.2)
# ---- Landstraße (Tag/Abend) ----
place('cicadas',3.55,3.4,-32,3,fi=.1,fo=.2,b='amb')
place('steps_gravel',3.6,3.35,-30,2,fi=.05,fo=.2)
place('cicadas',10.05,1.75,-33,20,fi=.1,fo=.2,b='amb')

place('barrow',10.95,.85,-27,0,fi=.02,fo=.2)
# ---- Nacht ----
place('crickets',11.8,3.9,-31,5,fi=.2,fo=.3,b='amb')
place('trowel',13.7,1.8,-29,0,fi=.05,fo=.3)
# ---- Morgen / Stolpern / Traum ----
place('birds_morning',15.7,6.65,-32,10,fi=.2,fo=.4,b='amb')
place('steps_gravel',15.75,2.2,-31,10,fi=.05,fo=.2)
place('stumble',18.4,.9,-23,0,fi=.003,fo=.2)
place('chimes',24.45,3.0,-30,0,fi=.3,fo=.8)
# ---- Bau ----
place('birds_morning',25.3,3.3,-34,40,fi=.2,fo=.2,b='amb')
place('trowel',27.75,.85,-29,2,fi=.03,fo=.2)
place('chisel',28.6,3.8,-30,0,fi=.05,fo=.3)
place('wind',31.4,6.45,-33,5,fi=.3,fo=.3,b='amb')
place('pebbles',35.3,1.1,-28,0,fi=.02,fo=.2)
place('laugh',37.85,.95,-26,0,fi=.01,fo=.2)
place('gate',38.8,1.0,-28,0,fi=.02,fo=.2)
place('shutter',39.35,.5,-25,0,fi=.002,fo=.1)
place('crowd',38.75,1.15,-36,10,fi=.1,fo=.2,b='amb')
# ---- Rathaus / Friedhof ----
place('stamp',43.02,.6,-21,0,fi=.002,fo=.15)
place('crows',43.9,9.05,-33,0,fi=.4,fo=.4,b='amb')
place('chisel',47.8,2.3,-31,6,fi=.05,fo=.3)
place('wind',47.8,5.15,-35,20,fi=.3,fo=.4,b='amb')
# ---- Heute ----
place('crowd',52.95,6.35,-33,30,fi=.5,fo=.6,b='amb')
place('wind',59.3,2.26,-35,40,fi=.3,fo=.3,b='amb')
place('chimes',59.9,1.66,-31,4,fi=.2,fo=.4)
# ---- Musik ----
MUS=sys.argv[1] if len(sys.argv)>1 else 'music'
place(MUS,0,END+TAIL,-27,float(sys.argv[2]) if len(sys.argv)>2 else 0,fi=1.2,fo=.5,b='mus')
voice=load(f'{ROOT}/audio/voice_final_clean.wav')[:N];voice=np.pad(voice,((0,N-len(voice)),(0,0)))
env=np.abs(voice).max(1);w=int(.12*SR);env=np.convolve(env,np.ones(w)/w,mode='same')
act=np.clip(env/(np.percentile(env[env>1e-4],50)+1e-9),0,1);k=int(.25*SR);act=np.convolve(act,np.ones(k)/k,mode='same')
mus=bus['mus']*(10**(-8*act/20))[:,None]
tt=np.arange(N)/SR;mus*=(10**((2.5*np.clip((tt-60.4)/.6,0,1))/20))[:,None]
amb=bus['amb']*(10**(-7*act/20))[:,None]
fx=bus['fx']*(10**(-5*act/20))[:,None];fx=.35*np.tanh(fx/.35)
mix=voice+mus+amb+fx
fo=int(.3*SR);mix[-fo:]*=np.linspace(1,0,fo)[:,None]
sf.write(f'{ROOT}/audio/mix_pre.wav',mix.astype(np.float32),SR,subtype='FLOAT')
print('missing',sorted(MISSING))
print('LUFS voice %.1f  mus %.1f  amb %.1f  fx %.1f  mix %.1f'%(lufs(voice),lufs(mus),lufs(amb),lufs(fx),lufs(mix)))
