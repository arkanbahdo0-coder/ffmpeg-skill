# Musik (eigene Komposition: nordische Zupfmelodie in d-dorisch mit Rahmentrommel, Synthese), Geräusche (sfx-kit CC0 + eigene Synthese) und Stimme -> mix_raw.wav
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
def pluck(m,d=1.5,seed=0):   # gezupfte Saite (Karplus-Strong)
    n=int(d*SR);P=int(SR/hz(m));b=lp(np.random.default_rng(int(m)+seed).uniform(-1,1,P),5200);o=np.zeros(n);o[:P]=b
    for k in range(P,n,P):
        q=o[k-P:k];q=.996*.5*(q+np.roll(q,1));o[k:k+P]=q[:max(0,min(P,n-k))]
    return o/abs(o).max()*env(n,.001,.2)
def drum(f=70):
    t=np.arange(int(.5*SR))/SR;return np.sin(2*np.pi*(f*t+1.6*(1-np.exp(-t*26))))*np.exp(-t*9)+lp(R.normal(0,1,len(t)),900)*np.exp(-t*34)*.6
def shaker():
    x=np.diff(R.normal(0,1,int(.07*SR)+1));return x*np.sin(np.pi*np.linspace(0,1,len(x)))**2*.4
def pad(ms,d):
    t=np.arange(int(d*SR))/SR;return lp(sum(2*((hz(m)*(1+k*.002)*t+k*.3)%1)-1 for m in ms for k in(-1,1)),700)/len(ms)*env(len(t),.35,.5)
B=60/112;M=np.zeros((N,2));BAR=B*3;bars=int(DUR/BAR)+1   # 3/4-Takt
BS=[38,38,36,43,38,41,36,38];CH=[[50,57,62],[50,57,65],[48,55,64],[55,59,62],[50,57,62],[53,57,60],[48,55,60],[50,57,62]]
ME=[[74,0,77,76,74,0],[69,0,0,72,74,0],[72,0,76,74,72,0],[71,0,0,67,69,71],[74,0,77,76,77,79],[81,0,79,77,76,0],[76,74,72,0,69,72],[74,0,0,0,0,0]]
sec=lambda t:'dark' if T['dev']<=t<T['isnt'] else 'thin' if T['strange']<=t<T['bigtri'] else 'full'
for b in range(bars):
    t=b*BAR;q=b%8;k=sec(t+.1)
    add(M,t,bass(BS[q],BAR*.9),.45);add(M,t,pad(CH[q],BAR+.4),.10 if k=='full' else .16)
    for i in range(6):
        u=t+i*B/2
        if k!='thin':add(M,u,shaker(),.16 if i%2==0 else .09,.3)
        if k!='dark':add(M,u,pluck([CH[q][0],CH[q][1],CH[q][2]+0,CH[q][1],CH[q][2],CH[q][1]][i],1.1),.20,-.35)
        n=ME[q][i]
        if n and k=='full':add(M,u,pluck(n,1.6,3),.34,.2);add(M,u+.012,pluck(n-12,1.3,5),.12,.1)
        elif n and k=='dark' and i in(0,3):add(M,u,pluck(n-12,1.8,3),.26,.1)
    if k!='thin':
        add(M,t,drum(62),.62);add(M,t+2*B,drum(84),.34)
        if k=='full':add(M,t+2.5*B,drum(96),.22)
# --- Geräusche ---
S=np.zeros((N,2));cues=[]
def sfx(t,f,d,why,ln=None,pan=0):
    x=f if isinstance(f,np.ndarray) else load(KIT+f+'.wav')
    if ln:x=x[:int(ln*SR)]*env(min(len(x),int(ln*SR)),.002,.15)
    x=x/max(1e-6,abs(x).max());add(S,t,x,db(d),pan);cues.append({'t':round(t,2),'why':why})
def nav():   # Boden wird sichtbar: aufsteigendes Glitzern
    n=int(2.0*SR);y=np.zeros(n)
    for k in range(26):
        a=int(k*.07*SR);t=np.arange(int(.25*SR))/SR;q=np.sin(2*np.pi*hz([74,77,81,84,86,89][k%6]+12*(k//13))*t)*np.exp(-t*22);y[a:a+len(q)]+=q[:n-a]*(.4+.6*np.sin(np.pi*k/26))
    return y
def yip():
    t=np.arange(int(.13*SR))/SR;return np.sin(2*np.pi*(900*t+2600*t*t))*np.exp(-t*16)*env(len(t),.005,.04)
crunch=lambda q:lp(R.normal(0,1,int(q*SR)),2600)*np.exp(-np.arange(int(q*SR))/SR*38)
for e in EV:
    t,k=e['t'],e['k']
    if k.startswith('fox:'):
        d=min(float(k[4:]),DUR-t)
        for j in range(int(d/.13)):sfx(t+.05+j*.13,crunch(.07),-21,'Fuchspfote',pan=.25)
    elif k=='pop':sfx(t,'pops/pop-large-in',-11,'Anzeige')
    elif k=='stamp':sfx(t,'impacts/impact-deep-hard',-4,'Stempel')
    elif k=='thud':sfx(t,'impacts/impact-heavy-firm',-7,'Lagerteil landet')
    elif k=='chest':sfx(t-.03,'impacts/impact-light-hard',-12,'Truhe');sfx(t,'shimmers/shimmer-medium-bright',-8,'Gold')
    elif k=='nav':sfx(t,nav(),-9,'Dreiecke erscheinen')
    elif k=='zip':sfx(t,'whooshes/whoosh-fast-medium',-10,'Maßband')
    elif k=='ding':sfx(t,'notifications/notification-success-chime',-9,'100 erreicht')
for s in F['shots']:
    for a in s['actors']:
        for m in a['moves']:
            if m['move'] in('walk','run'):
                g=.46 if m['move']=='walk' else .23
                for j in range(int(min(m['dur'],s['t1']-s['t0'])/g)):sfx(s['t0']+m['at']+(j+.5)*g,crunch(.12),-17,'Schritt im Schnee',pan=-.15)
    for f in s['state'].get('fox',[]):
        for q in f.get('keys',[]):
            if q.get('eyes')=='wide' and q['at']>.05 and s['t0']+q['at']<s['t1']:sfx(s['t0']+q['at'],yip(),-15,'Fuchs erschrickt')
wd=lp(R.normal(0,1,N),420)*(.6+.4*np.sin(2*np.pi*np.arange(N)/SR/7));add(S,0,wd/abs(wd).max(),db(-24))
sfx(0,'whooshes/whoosh-slow-medium',-14,'Auftakt')
# --- Mischung: Musik weicht der Stimme, Geräusche etwas ---
V=load('../vo/vo.flac')[:N];V=np.pad(V,(0,N-len(V)))
w=int(.02*SR);lv=np.sqrt(np.convolve(V**2,np.ones(w)/w,'same'))[::480];act=(lv>.012).astype(float);k=np.exp(-np.arange(-20,30)**2/160.);duck=np.interp(np.arange(N)/480,np.arange(len(act)),np.clip(np.convolve(act,k/k.sum()*1.6,'same'),0,1))
rms=lambda x:np.sqrt((x**2).mean());vr=rms(V[abs(V)>.01])
M*=vr*db(-11)/rms(M);M*=(1-duck*(1-db(-5)))[:,None]
S*=vr/db(-9)*1.9;S*=(1-duck*(1-db(-4)))[:,None]
e_=np.ones(N);n=int(.12*SR);e_[-n:]=np.linspace(1,0,n);X=(M+S)*e_[:,None]+V[:,None];g=.89/max(.89,abs(X).max())
for p,x in(('mix_raw.wav',X),('music_only.wav',M),('sfx_only.wav',S)):wr(p,x*g)
json.dump(cues,open('sfx_cues.json','w'),indent=0,ensure_ascii=False)
q=duck>.9;print('Geräusche',len(cues),'| Stimme/Musik dB',round(20*np.log10(rms(V[q])/rms(M[q])),1),'| Stimme/SFX dB',round(20*np.log10(rms(V[q])/rms(S[q])),1),'| Gesamt-Gain',round(g,2))
