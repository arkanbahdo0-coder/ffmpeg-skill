# Musik (eigene Komposition, Zupflaute per Karplus-Strong), Geräusche (sfx-kit CC0 + eigene Synthese) und Stimme -> mix_raw.wav
# Aufruf: python3 mix.py ; Szenenzeiten kommen aus ../film.json, danach encode.sh (−14 LUFS)
import json,subprocess,numpy as np,wave
SR=48000;F=json.load(open('../film.json'));DUR=F['duration'];N=int(DUR*SR);T={s['id']:s['t0'] for s in F['shots']};R=np.random.default_rng(5)
KIT='/home/user/arkanbahdo0-coder/sfx-kit/sounds/'
def load(p):return np.frombuffer(subprocess.run(['ffmpeg','-v','error','-i',p,'-ac','1','-ar',str(SR),'-f','f32le','-'],capture_output=True,check=True).stdout,np.float32).astype(float)
def wr(p,x):
    x=x if x.ndim==2 else np.stack([x,x],1)
    with wave.open(p,'wb') as f:f.setnchannels(2);f.setsampwidth(2);f.setframerate(SR);f.writeframes((np.clip(x,-1,1)*32767).astype('<i2').tobytes())
hz=lambda m:440*2**((m-69)/12);db=lambda d:10**(d/20)
def add(b,t,x,g=1,pan=0):
    i=int(t*SR);x=x[:max(0,N-i)]
    if i<0 or not len(x):return
    b[i:i+len(x),0]+=x*g*np.sqrt((1-pan)/2)*1.414;b[i:i+len(x),1]+=x*g*np.sqrt((1+pan)/2)*1.414
def env(n,a=.004,r=.05):
    e=np.ones(n);k=int(a*SR);e[:k]=np.linspace(0,1,k);k=min(n,int(r*SR));e[-k:]*=np.linspace(1,0,k);return e
_c={}
def pluck(m,d=1.1,damp=.996):          # Laute
    if (m,d,damp) in _c:return _c[m,d,damp]
    p=int(SR/hz(m));n=int(d*SR);b=R.uniform(-1,1,p);b=(b+np.roll(b,1)+np.roll(b,2))/3;o=np.empty(n);k=0
    while k<n:
        q=min(p,n-k);o[k:k+q]=b[:q];b=damp*.5*(b+np.roll(b,1));k+=p
    _c[m,d,damp]=o*env(n,.002,.12)/max(abs(o));return _c[m,d,damp]
def tone(m,d,h=(1,.35,.12),a=.02,r=.1,vib=0):
    t=np.arange(int(d*SR))/SR;return sum(g*np.sin(2*np.pi*hz(m)*(k+1)*t+vib*np.sin(2*np.pi*5*t)) for k,g in enumerate(h))*env(len(t),a,min(r,d/2))/sum(h)
def drum(f=70,d=.45,n=.15):
    t=np.arange(int(d*SR))/SR;return (np.sin(2*np.pi*(f*t+f*.09*(1-np.exp(-t*28))*1))*np.exp(-t*9)+n*R.normal(0,1,len(t))*np.exp(-t*60))*env(len(t),.002)
def shaker(d=.06):
    x=np.diff(R.normal(0,1,int(d*SR)+1));return x*np.exp(-np.arange(len(x))/SR*55)*.4
B=60/104;M=np.zeros((N,2))
def lute(t0,t1,chords,mel=None,g=.3,bass=.34,perc=True):   # chords je 2 Schläge
    i=0
    while t0+i*B/2<t1-.05:
        t=t0+i*B/2;c=chords[(i//4)%len(chords)]
        add(M,t,pluck(c[[0,2,1,3,2,1,3,2][i%8]%len(c)]+12*(i%8==3)),g*(1 if i%2==0 else .7),-.25)
        if i%4==0:add(M,t,tone(c[0]-12,B*1.7,(1,.5,.2),.01,.2),bass)
        if perc:
            if i%4==0:add(M,t,drum(78),.42)
            if i%4==2:add(M,t,drum(150,.2,.4),.2)
            add(M,t,shaker(),.10,.3)
        if mel:
            m=mel[i%len(mel)]
            if m:add(M,t,pluck(m,1.4,.998),g*1.15,.2)
        i+=1
Am,F_,C,G,Dm,E=[57,60,64,69],[53,57,60,65],[55,60,64,67],[55,59,62,67],[57,62,65,69],[56,59,64,68]
happy=[72,0,76,74,72,0,67,69, 72,74,76,0,79,0,76,0, 77,0,76,74,72,0,69,72, 74,0,71,0,72,0,0,0]
def dark(t0,t1,root=45,g=.3,drive=True):
    d=t1-t0;add(M,t0,tone(root-12,d,(1,.6,.3,.2),.25,.4,.3)+.6*tone(root-5,d,(1,.4),.4,.4,.4),.20)
    i=0
    while t0+i*B/2<t1-.05:
        t=t0+i*B/2;k=[0,0,3,0,5,3,1,0][i%8]
        if drive:add(M,t,pluck(root+12+k,.6,.99),g*(.9 if i%2==0 else .6),.15*(-1)**i)
        if i%8 in(0,3,6):add(M,t,drum(52,.7,.1),.55 if drive else .3)
        i+=1
def good(t,m=(72,76,79)):[add(M,t+i*.11,pluck(x,1.2,.998),.36) for i,x in enumerate(m)]
def bad(t):[add(M,t+i*.17,tone(x,.32,(1,.8,.5,.3),.01,.1,.2),.24) for i,x in enumerate((58,57,56))]
lute(0,T['g1']-.05,[C,Am,F_,G],happy);good(5.0);bad(5.95)
dark(T['r1'],T['r6']+.9);good(18.55,(67,72,76))
lute(T['c1'],21.95,[C,G],happy);dark(22.0,T['v1'],44,drive=False)
dark(T['v1'],T['g2'],44,drive=False);[add(M,23.1+i*B,tone(x,1.4,(1,.1,.3),.005,1.2),.11,.3*(-1)**i) for i,x in enumerate((81,80,76,80))]
good(25.9);bad(26.85)
dark(T['j'],T['t1']);lute(T['t1'],T['ta'],[Am,E],[69,71,72,0,76,0,75,76, 77,76,74,0,71,0,68,0],g=.32);dark(T['ta'],45.58)
lute(T['sh'],T['la']-.1,[F_,G,C,C],happy[16:]+happy[:16],perc=True)
lute(T['la'],T['ck'],[Am,F_,Dm,E],g=.2,bass=.22,perc=False);lute(T['ck'],62.75,[F_,G],g=.2,bass=.25,perc=False)
good(62.95);good(63.6,(74,77,81));lute(64.0,65.25,[F_,G],None,g=.28);[add(M,65.3+i*.05,pluck(x,.7,.996),.3) for i,x in enumerate((48,60,64,67,72))]
# --- Geräusche ---
S=np.zeros((N,2));cues=[]
def sfx(t,f,d,why,ln=None,pan=0):
    x=f if isinstance(f,np.ndarray) else load(KIT+f+'.wav')
    if ln:x=x[:int(ln*SR)]*env(min(len(x),int(ln*SR)),.002,.15)
    x=x/max(1e-6,abs(x).max());add(S,t,x,db(d),pan);cues.append({'t':round(t,2),'why':why})
def zap(d=.3):
    t=np.arange(int(d*SR))/SR;n=R.normal(0,1,len(t))*(R.random(len(t))<.25);return (n*.6+np.sign(np.sin(2*np.pi*(120+900*np.exp(-t*14))*t))*.35)*np.exp(-t*11)*env(len(t))
def chirp(a=700,b=1200,d=.16):
    t=np.arange(int(d*SR))/SR;f=a+(b-a)*np.sin(np.pi*t/d/1.4);p=2*np.pi*np.cumsum(f)/SR;return (np.sin(p)+.3*np.sin(2*p))*env(len(t),.02,.06)
def bones(k=6):
    x=np.zeros(int(.5*SR))
    for i in range(k):
        t=np.arange(int(.05*SR))/SR;c=np.sin(2*np.pi*R.uniform(900,2100)*t)*np.exp(-t*90);j=int(R.uniform(0,.4)*SR);x[j:j+len(c)]+=c*R.uniform(.5,1)
    return x
def step(t,g=-27):sfx(t,'impacts/impact-light-soft',g,'Schritt')
fall='impacts/impact-medium-soft';h=T['h1']
sfx(0,zap(),-9,'Sprung');sfx(.22,fall,-8,'Sturz 1');sfx(.55,bones(),-15,'Skelett')
for a in(.75,1.6):sfx(a-.15,zap(),-11,'Sprung');sfx(a+.42,fall,-9,'Sturz');sfx(a+.75,bones(),-15,'Skelett')
sfx(2.5,chirp(),-15,'Drache')
for a in(.1,.65,1.2):
    t=T['h2']+a;sfx(t-.03,zap(),-13,'Sprung');sfx(t+.4,fall,-10,'Sturz');sfx(t+.65,bones(),-17,'Skelett')
sfx(5.35,chirp(),-13,'Drache freut sich');sfx(5.95,'notifications/notification-failure-fall',-17,'Refrain')
sfx(6.65,'reverse-whooshes/reverse-whoosh-short-strong',-11,'Rückblende');sfx(8.3,'cinematic-hits/cinematic-drum-big',-9,'Boss');sfx(9.5,'risers-and-fallers/riser-1s-strong',-15,'Fluch lädt',.85);sfx(10.3,'cinematic-hits/cinematic-thunder-big',-10,'Fluch trifft',1.8)
for a in(.8,1.55):sfx(T['r3']+a+.15,zap(),-11,'Sprung')
sfx(12.0,'risers-and-fallers/faller-1s-soft',-19,'Leben sinkt');sfx(14.35,'shimmers/shimmer-short-soft',-14,'Kreis')
sfx(16.45,zap(),-9,'Drache getroffen');sfx(16.6,chirp(1300,800,.2),-12,'Drache quiekt');sfx(18.12,'appear-and-vanish/appear-poof',-9,'Drache weg')
sfx(19.65,'whooshes/whoosh-medium-medium',-15,'Stadt');sfx(21.2,'appear-and-vanish/appear-poof',-9,'Drache da');sfx(21.4,chirp(),-13,'Drache');sfx(22.0,'booms-and-bass/bass-sub-drop-short',-8,'Fluch zurück')
sfx(23.0,'booms-and-bass/bass-rumble-long',-15,'Im Nichts',2.7);sfx(26.05,chirp(),-13,'Drache freut sich');sfx(26.85,'notifications/notification-failure-fall',-17,'Refrain')
sfx(T['j'],'cinematic-hits/cinematic-slam-big',-12,'Markt wird dunkel',1.2)
for a in(.2,.95,1.7):
    t=T['j']+a;sfx(t,zap(),-8,'Sprung');sfx(t+.62,fall,-8,'Sturz');sfx(t+.72,bones(),-12,'Skelett')
for a in np.arange(0,.7,.12):sfx(T['k']+a,bones(9),-15,'Skelette',pan=R.uniform(-.6,.6))
sfx(T['k']+.05,'cinematic-hits/cinematic-drum-big',-10,'Skelettfeld')
for i in range(5):step(31.2+i*.23,-19)
sfx(32.45,'everyday-props/props-shop-bell',-15,'Händler');sfx(33.85,zap(),-15,'Händler rot');sfx(35.75,zap(),-9,'Weitergabe')
for i in range(6):step(36.6+i*.22,-19)
sfx(38.0,zap(),-9,'Heiler 1');sfx(38.3,zap(),-9,'Heiler 2')
for k in range(4):sfx(39.0+k*.6,'bounce-spin-zoom/move-bounce',-19,'Tanz')
sfx(39.75,zap(),-13,'Absicht');sfx(40.35,zap(),-13,'Absicht')
for i in range(9):step(41.35+i*.19,-18)
sfx(41.4,'whooshes/whoosh-fast-medium',-16,'Flucht')
for i in range(6):step(43.2+i*.23,-24)
sfx(43.3,'everyday-props/props-tape',-14,'Band');sfx(44.62,'everyday-props/props-scissors',-9,'Band reißt');sfx(44.85,chirp(800,1100),-14,'Drache')
sfx(45.6,'digital/digital-power-down',-8,'Server aus',.6);sfx(46.2,'digital/digital-power-up',-8,'Server an')
sfx(47.9,'shimmers/shimmer-medium-bright',-9,'Schild');sfx(48.55,'notifications/notification-success-chime',-13,'Immun');sfx(48.7,chirp(),-13,'Drache')
sfx(49.6,'bounce-spin-zoom/move-spring',-15,'Hoch damit');sfx(50.5,'celebration/celebration-popper',-12,'Geschichte')
sfx(52.35,'everyday-props/props-book-close',-7,'Heft 1');sfx(52.8,'everyday-props/props-book-close',-7,'Heft 2')
sfx(55.5,'shimmers/shimmer-short-soft',-17,'Helfer')
for i in range(4):step(56.15+i*.25,-21)
sfx(57.6,'pops/pop-small-bubble',-17,'Schaulustige')
sfx(60.4,'whooshes/whoosh-medium-soft',-19,'Prüfen');sfx(61.2,'notifications/notification-success-chime',-14,'Kein Fluch');sfx(62.1,chirp(),-12,'Drache freut sich')
for i in range(8):step(62.95+i*.38,-24)
sfx(64.9,chirp(750,1300),-14,'Drache')
# --- Mischung: Musik weicht der Stimme ---
V=load('../vo/vo.flac')[:N];V=np.pad(V,(0,N-len(V)))
w=int(.02*SR);lv=np.sqrt(np.convolve(V**2,np.ones(w)/w,'same'))[::480];act=(lv>.012).astype(float);k=np.exp(-np.arange(-20,30)**2/160.);duck=np.interp(np.arange(N)/480,np.arange(len(act)),np.clip(np.convolve(act,k/k.sum()*1.6,'same'),0,1))
rms=lambda x:np.sqrt((x**2).mean());vr=rms(V[abs(V)>.01])
M*=vr*db(-11)/rms(M);M*=(1-duck*(1-db(-5)))[:,None]
fade=np.ones(N);n=int(.45*SR);fade[-n:]=np.linspace(1,0,n);M*=fade[:,None]
S*=vr/db(-9)*1.15;S*=(1-duck*(1-db(-3)))[:,None]
X=M+S+V[:,None];g=.89/max(.89,abs(X).max())
for p,x in(('mix_raw.wav',X),('music_only.wav',M),('sfx_only.wav',S)):wr(p,x*g)
json.dump(cues,open('sfx_cues.json','w'),indent=0,ensure_ascii=False)
q=duck>.9;print('Geräusche',len(cues),'| Stimme/Musik dB',round(20*np.log10(rms(V[q])/rms(M[q])),1),'| Stimme/SFX dB',round(20*np.log10(rms(V[q])/rms(S[q])),1),'| Gesamt-Gain',round(g,2))
