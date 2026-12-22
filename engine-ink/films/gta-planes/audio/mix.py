# Musik (eigene Komposition: träger Wüsten-Funk, Synthese), Geräusche (sfx-kit CC0 + eigene Synthese) und Stimme -> mix_raw.wav
# Zeiten der Geräusche kommen aus events.json (make_film.py). Aufruf: python3 mix.py, danach ../encode.sh (-14 LUFS)
import json,subprocess,numpy as np,wave
SR=48000;F=json.load(open('../film.json'));DUR=F['duration'];N=int(DUR*SR);T={s['id']:s['t0'] for s in F['shots']};EV=json.load(open('events.json'));R=np.random.default_rng(7)
KIT='/home/user/arkanbahdo0-coder/sfx-kit/sounds/'
def load(p):return np.frombuffer(subprocess.run(['ffmpeg','-v','error','-i',p,'-ac','1','-ar',str(SR),'-f','f32le','-'],capture_output=True,check=True).stdout,np.float32).astype(float)
def wr(p,x):
    with wave.open(p,'wb') as f:f.setnchannels(2);f.setsampwidth(2);f.setframerate(SR);f.writeframes((np.clip(x,-1,1)*32767).astype('<i2').tobytes())
hz=lambda m:440*2**((m-69)/12);db=lambda d:10**(d/20)
def add(b,t,x,g=1,pan=0):
    i=int(t*SR);x=x[:max(0,N-i)]
    if i<0 or not len(x):return
    b[i:i+len(x),0]+=x*g*np.sqrt((1-pan)/2)*1.414;b[i:i+len(x),1]+=x*g*np.sqrt((1+pan)/2)*1.414
def env(n,a=.004,r=.05):
    e=np.ones(n);k=max(1,int(a*SR));e[:k]=np.linspace(0,1,k);k=min(n,int(r*SR));e[-k:]*=np.linspace(1,0,k);return e
def lp(x,f):   # weicher Tiefpass über FFT
    X=np.fft.rfft(x);q=np.fft.rfftfreq(len(x),1/SR);return np.fft.irfft(X/(1+(q/f)**4),len(x))
def bass(m,d):
    t=np.arange(int(d*SR))/SR;f=hz(m);return (np.sin(2*np.pi*f*t)+.45*np.sin(4*np.pi*f*t)*np.exp(-t*6)+.2*np.sin(6*np.pi*f*t)*np.exp(-t*12))*np.exp(-t*1.8)*env(len(t),.004,.05)
def lead(m,d,m0=None):   # hoher, gleitender Synth
    t=np.arange(int(d*SR))/SR;f=hz(m)*np.ones(len(t))
    if m0:f=hz(m0)*(hz(m)/hz(m0))**np.clip(t/.07,0,1)
    f*=1+.006*np.sin(2*np.pi*5.4*t)*np.clip(t*5,0,1);p=2*np.pi*np.cumsum(f)/SR;return (np.sin(p)+.25*np.sin(2*p)+.12*np.sin(3*p))*env(len(t),.02,.09)
def gtr(ms,d=.16):   # gedämpfter Akkordschlag
    t=np.arange(int(d*SR))/SR;return sum(np.sign(np.sin(2*np.pi*hz(m)*t))*.3+np.sin(2*np.pi*hz(m)*t) for m in ms)/len(ms)*np.exp(-t*22)*env(len(t),.002,.03)
kick=lambda:(lambda t:np.sin(2*np.pi*(48*t+3.4*(1-np.exp(-t*32))))*np.exp(-t*9))(np.arange(int(.35*SR))/SR)
snare=lambda:(lambda t:(R.normal(0,.6,len(t))*np.exp(-t*22)+np.sin(2*np.pi*190*t)*np.exp(-t*26)))(np.arange(int(.22*SR))/SR)
def hat(d=.05):
    x=np.diff(R.normal(0,1,int(d*SR)+1));return x*np.exp(-np.arange(len(x))/SR*70)*.4
B=60/96;M=np.zeros((N,2));boom=[e['t'] for e in EV if e['k']=='boom']
BL=[[33,None,33,36,None,38,None,40],[33,None,33,31,None,28,None,31],[29,None,29,33,None,36,None,33],[28,None,28,32,None,35,34,None]]
CH=[[57,60,64,67],[57,60,64,67],[53,57,60,64],[56,59,62,64]]
ME=[[76,0,0,74,72,0,74,0],[69,0,0,0,0,0,67,69],[72,0,0,71,69,0,65,0],[68,0,71,0,76,0,0,0]]
quiet=lambda t:T['wrong']<=t<T['phone'] or T['myth']<=t<T['spawn']-.05   # nur Bass und Hi-Hat, Spannung
i=0;last=None
while i*B/2<DUR:
    t=i*B/2+(.045 if i%2 else 0);bar=(i//8)%4;st=i%8;i+=1
    if any(-.02<t-b<.55 for b in boom) and t>.1:continue   # Musik setzt nach jedem Knall kurz aus
    q=quiet(t)
    if BL[bar][st]:add(M,t,bass(BL[bar][st],B*.8),.55)
    add(M,t,hat(),.10 if st%2 else .15,.25)
    if not q:
        if st in(0,3,4+1):add(M,t,kick(),.75)
        if st in(2,6):add(M,t,snare(),.30)
        if st in(1,3,6):add(M,t,gtr(CH[bar]),.32,-.35)
        n=ME[bar][st]
        if n and (i//32)%2==0:add(M,t,lead(n,B*.95,last),.13,.2);last=n
# --- Geräusche ---
S=np.zeros((N,2));cues=[]
def sfx(t,f,d,why,ln=None,pan=0):
    x=f if isinstance(f,np.ndarray) else load(KIT+f+'.wav')
    if ln:x=x[:int(ln*SR)]*env(min(len(x),int(ln*SR)),.002,.15)
    x=x/max(1e-6,abs(x).max());add(S,t,x,db(d),pan);cues.append({'t':round(t,2),'why':why})
def engine(d,dive):   # Propeller: Sägezahn mit Blattfrequenz, beim Sturz steigt die Tonhöhe
    t=np.arange(int(d*SR))/SR;k=t/d;f=82*(1+(.95*k**1.6 if dive else .08*np.sin(2*np.pi*k)));p=np.cumsum(f)/SR;x=lp(2*((p*1)%1)-1+.6*(2*((p*2.01)%1)-1),1500)*(.7+.3*np.sin(2*np.pi*26*t));return x*(.25+.75*k if dive else np.sin(np.pi*np.clip(k,0,1))**.5)*env(len(t),.03,.06)
def blast():
    t=np.arange(int(2.2*SR))/SR;n=R.normal(0,1,len(t));return lp(n,900)*np.exp(-t*3.2)*2.2+n*np.exp(-t*30)*.8+1.3*np.sin(2*np.pi*(38*t+4*(1-np.exp(-t*14))))*np.exp(-t*3)
def beam(d=.8):
    t=np.arange(int(d*SR))/SR;return np.sin(2*np.pi*(420*t+500*t*t))*(.6+.4*np.sin(2*np.pi*18*t))*env(len(t),.03,.2)
for e in EV:
    t,k=e['t'],e['k']
    if k=='boom':sfx(t-.01,blast(),0,'Explosion');sfx(t,'cinematic-hits/cinematic-thunder-big',-8,'Explosion Nachhall',1.8)
    elif k.startswith('plane:'):
        d=float(k[6:]);d=min([d]+[b-t for b in boom if b>t]);dive=any(abs(t+d-b)<.06 for b in boom)
        if d>.2:sfx(t,engine(min(d,DUR-t),dive),-9 if dive else -20,'Flugzeug')
    elif k=='crack':sfx(t,'impacts/impact-heavy-firm',-5,'Mast oder Kaktus')
    elif k=='pop':sfx(t,'pops/pop-large-in',-9,'Plopp')
    elif k=='clink':sfx(t,'impacts/impact-light-hard',-14,'Hufeisen',pan=.3*(-1)**len(cues))
    elif k=='stamp':sfx(t,'impacts/impact-deep-hard',-3,'Stempel')
    elif k=='beam':sfx(t,beam(),-20,'Prüfstrahl')
    elif k=='ding':sfx(t,'notifications/notification-success-chime',-13,'Haken')
for s in F['shots']:   # Schritte aus den Bewegungen
    for a in s['actors']:
        for m in a['moves']:
            if m['move'] in('walk','run'):
                g=.46 if m['move']=='walk' else .23
                for j in range(int(m['dur']/g)):sfx(s['t0']+m['at']+(j+.5)*g,'impacts/impact-light-soft',-20,'Schritt')
sfx(0,'whooshes/whoosh-slow-medium',-14,'Auftakt')
# --- Mischung: Musik weicht der Stimme, alles weicht dem Knall nicht ---
V=load('../vo/vo.flac')[:N];V=np.pad(V,(0,N-len(V)))
w=int(.02*SR);lv=np.sqrt(np.convolve(V**2,np.ones(w)/w,'same'))[::480];act=(lv>.012).astype(float);k=np.exp(-np.arange(-20,30)**2/160.);duck=np.interp(np.arange(N)/480,np.arange(len(act)),np.clip(np.convolve(act,k/k.sum()*1.6,'same'),0,1))
rms=lambda x:np.sqrt((x**2).mean());vr=rms(V[abs(V)>.01])
M*=vr*db(-11)/rms(M);M*=(1-duck*(1-db(-5)))[:,None]
S*=vr/db(-9)*1.9;S*=(1-duck*(1-db(-4)))[:,None]
e_=np.ones(N);n=int(.12*SR);e_[-n:]=np.linspace(1,0,n);X=(M+S)*e_[:,None]+V[:,None];g=.89/max(.89,abs(X).max())
for p,x in(('mix_raw.wav',X),('music_only.wav',M),('sfx_only.wav',S)):wr(p,x*g)
json.dump(cues,open('sfx_cues.json','w'),indent=0,ensure_ascii=False)
q=duck>.9;print('Geräusche',len(cues),'| Stimme/Musik dB',round(20*np.log10(rms(V[q])/rms(M[q])),1),'| Stimme/SFX dB',round(20*np.log10(rms(V[q])/rms(S[q])),1),'| Gesamt-Gain',round(g,2))
