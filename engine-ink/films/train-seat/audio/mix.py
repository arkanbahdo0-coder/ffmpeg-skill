# Tonmix Train Seat (Vorlage Emu War): VO + eigener Tone.js-Lo-Fi-Groove (score_tone.js), 8 dB Ducking + CC0-Geräusche auf jedem sichtbaren Ereignis -> mix_raw.wav
# Quellen: sfx-kit (CC0, /home/user/arkanbahdo0-coder/sfx-kit) und freesound-CC0-Vorschauen (sources1.json, sources2.json).
# Aufruf: python3 mix.py ; dann Limiter + loudness.py auf −14 LUFS / −3 dBTP (wie Bike Lanes, sonst AAC-True-Peak zu hoch).
import numpy as np, subprocess, os, json
D=os.path.dirname(os.path.abspath(__file__)); SR=48000
KIT='/home/user/arkanbahdo0-coder/sfx-kit/sounds'
W=json.load(open(f'{D}/../vo/vo_words.json'))['words'];w=lambda i:W[i]['start']
FILM=json.load(open(f'{D}/../film.json'));END=FILM['duration'];N=int(END*SR)
def load(f,af=None):
    r=subprocess.run(['ffmpeg','-v','error','-i',f]+(['-af',af] if af else [])+['-ac','2','-ar',str(SR),'-f','f32le','-'],capture_output=True,check=True)
    return np.frombuffer(r.stdout,np.float32).reshape(-1,2).astype(np.float64)
def rms(x): return np.sqrt(np.mean(x**2)+1e-12)
def fade(x,fi,fo):
    x=x.copy();n=len(x);a=min(int(fi*SR),n);b=min(int(fo*SR),n)
    if a: x[:a]*=np.linspace(0,1,a)[:,None]
    if b: x[n-b:]*=np.linspace(1,0,b)[:,None]
    return x
vo=load(f'{D}/../vo/vo.flac');VO=np.zeros((N,2));VO[:min(N,len(vo))]=vo[:N]
c=load(f'{D}/score_tone.wav');m=np.zeros((N,2));m[:min(N,len(c))]=c[:N]
m=m/rms(m)*10**(-24/20);M=fade(m,.05,1.0)
hop=int(.02*SR);env=np.array([rms(VO[j:j+hop]) for j in range(0,N,hop)])
act=(20*np.log10(env+1e-9)>-42).astype(float);k=int(.2/.02);act=np.convolve(act,np.ones(2*k+1),'same')>0
DUCK=8;g=np.where(act,10**(-DUCK/20),1.0);s=np.zeros_like(g);s[0]=g[0]
for j in range(1,len(g)):s[j]=s[j-1]+(g[j]-s[j-1])*(.35 if g[j]<s[j-1] else .06)
M=M*np.repeat(s,hop)[:N][:,None]
sh={x['id']:x['t0'] for x in FILM['shots']};se={x['id']:x['t1'] for x in FILM['shots']}
L=lambda i:se[i]-sh[i];seg=lambda a,b:se[b]-sh[a]
FILES={'rumble':'booms-and-bass/bass-rumble-long.wav','slider':'mechanical/mechanical-slider-heavy.wav','clonk':'impacts/impact-heavy-hard.wav','ratchet':'mechanical/mechanical-ratchet-light.wav',
  'lock':'mechanical/mechanical-lock-heavy.wav','paper':'foley/foley-paper-slide.wav','whoosh':'whooshes/whoosh-fast-medium.wav','whooshS':'whooshes/whoosh-slow-soft.wav','swish':'swishes-and-zips/swish-medium.wav',
  'pop':'pops/pop-large-bubble.wav','popS':'pops/pop-medium-bubble.wav','cup':'foley/foley-glass-touch.wav','deflate':'notifications/notification-failure-deflate.wav','wobble':'notifications/notification-failure-wobble.wav',
  'thudS':'impacts/impact-light-soft.wav','hitM':'impacts/impact-medium-hard.wav','shimmer':'shimmers/shimmer-short-sparkle.wav','shimmerL':'shimmers/shimmer-medium-soft.wav','slam':'cinematic-hits/cinematic-slam-big.wav',
  'boom':'booms-and-bass/boom-hit-medium.wav','switch':'interface/click-toggle-off-firm.wav','clock':'time/time-clock.wav','success':'notifications/notification-success-bubble.wav','keypad':'phone/phone-keypad.wav'}
path=lambda f:f'{KIT}/{FILES[f]}'
SFX=[
 # 1 Hook: Bahnsteig, Tasse, Kalender
 (0,'clock',-34,sh['s02'],'Bahnhofsuhr tickt'),(w(5),'cup',-20,.4,'Tasse'),(w(7),'paper',-24,.6,'DAY 300'),
 # 2 voller Zug, Refrain
 (sh['s02'],'rumble',-30,sh['s04']-sh['s02'],'Zug rollt'),(sh['s02'],'whooshS',-24,.8,'Kamerafahrt'),(w(16),'popS',-19,.25,"Dave's"),
 # 3 Greg sprintet mit 200 Leuten
 (sh['s04'],'slider',-19,1.0,'Türen auf'),(w(29),'whoosh',-17,.6,'Sprint'),(w(32),'whoosh',-19,.7,'200 Leute'),
 # 4 Greg steht eingeklemmt
 (sh['s05'],'rumble',-30,L('s05'),'Zug rollt'),(w(37),'deflate',-19,.8,'stands'),
 # 5 Tina: Stuhl auf, Türen fressen ihn
 (w(39),'ratchet',-20,.6,'Stuhl aufklappen'),(w(44),'slider',-19,.8,'Türen zu'),(w(45),'clonk',-15,.6,'KLONK'),
 # 6 Bob im Depot
 (sh['s07'],'rumble',-34,seg('s07','s08'),'Depot brummt'),(w(54),'popS',-19,.25,'wacht auf'),(w(58),'hitM',-17,.5,'Depot'),(w(59),'lock',-16,.6,'Locked in'),
 # 7 Refrain, Kalender
 (sh['s09'],'rumble',-30,L('s09'),'Zug rollt'),(w(62),'paper',-24,.6,'Kalenderblatt'),(w(65),'popS',-19,.25,"Dave's"),
 # 8 Greg schleicht, Wendung
 (w(67),'swish',-25,.6,'schleicht'),(w(77),'wobble',-21,.9,'fall apart'),(sh['s11'],'whooshS',-23,.8,'andere Seite'),(w(91),'slider',-20,.8,'Tür Gegenzug'),
 (w(92),'hitM',-15,.5,'Wrong way'),(w(94),'pop',-19,.3,'Dave!'),
 # 9 Linienplan
 (sh['s13'],'paper',-24,.7,'Tafel'),(w(97),'swish',-22,.6,'roter Pfeil'),(w(107),'popS',-20,.25,'Zug-Symbol'),(w(109),'shimmer',-18,.6,'Empty'),
 # 10 leerer Zug, Dave winkt
 (sh['s14'],'whooshS',-24,.8,'Endstation'),(w(111),'pop',-20,.3,'Sitz gewählt'),(sh['s15'],'rumble',-30,L('s15'),'Zug rollt'),(w(122),'popS',-19,.25,'winkt'),
 # 11 Gerücht, Endstation platzt
 (w(124),'swish',-26,.5,'flüstert'),(w(128),'keypad',-24,.8,'Handys'),(w(133),'swish',-24,.5,'alle wissen'),(sh['s17'],'whoosh',-20,.6,'Draufsicht'),(w(136),'whoosh',-19,.7,'2,000'),
 (w(146),'slam',-13,1.4,'explodes'),(w(146)+.05,'boom',-16,1.0,'Prellbock'),
 # 12 leerer Bahnsteig, Refrain
 (w(147),'whooshS',-24,.8,'zurück'),(w(147),'clock',-34,w(155)-w(147),'Uhr tickt'),(w(152),'slider',-20,.8,'Zug fährt ein'),(w(161),'success',-21,.6,'all of them'),
 # 13 Schleife
 (sh['s21'],'paper',-22,.6,'Blatt abreißen'),(w(168),'pop',-19,.3,'DAY 301')]
S=np.zeros((N,2));cache={};AMBS=np.zeros((N,2))
AMB={'clock','rumble'}
for t,f,db,ln,_ in SFX:
    x=cache.get(f)
    if x is None:x=cache[f]=load(path(f),af='lowpass=f=9000:poles=2' if f in ('clock','keypad','rumble') else None)
    if f in AMB:
        y=x[:int(ln*SR)]
        while len(y)<int(ln*SR):y=np.concatenate([y,x])[:int(ln*SR)]
        y=fade(y,.1,min(.4,ln/3));y=y/(rms(y)+1e-9)*10**((db-6)/20)
    else:
        mm=np.abs(x).max(1);on=int(np.argmax(mm>.3*mm.max()))
        y=x[max(0,on-int(.03*SR)):][:int(ln*SR)];y=fade(y,.005,min(.3,ln/3))
        y=y/(np.abs(y).max()+1e-9)*10**(db/20)
    p=max(0,int((t-.03)*SR));(AMBS if f in AMB else S)[p:p+len(y)]+=y[:N-p]
S=S+AMBS
S=np.tanh(S/.45)*.45
mix=VO+M+S
a=np.repeat(act,hop)[:N];dbf=lambda x:round(20*np.log10(rms(x)),1)
print('Geräusche:',len(SFX),'| peaks VO/M/S',[round(float(np.abs(z).max()),2) for z in (VO,M,S)])
print('VO aktiv',dbf(VO[a]),'| Musik unter Stimme',dbf(M[a]),'| Musik in Pausen',dbf(M[~a]),'| SFX',dbf(S))
subprocess.run(['ffmpeg','-v','error','-y','-f','f64le','-ar',str(SR),'-ac','2','-i','-','-c:a','pcm_s24le',f'{D}/mix_raw.wav'],input=mix.tobytes(),check=True)
for nm,z in (('music_only',M),('sfx_only',S)):
    subprocess.run(['ffmpeg','-v','error','-y','-f','f64le','-ar',str(SR),'-ac','2','-i','-','-c:a','pcm_s16le',f'{D}/{nm}.wav'],input=z.tobytes(),check=True)
json.dump([dict(t=round(t,2),file=f,db=db_,dur=round(ln,2),event=e,kind='bed' if f in AMB else 'hit') for t,f,db_,ln,e in SFX],open(f'{D}/sfx_cues.json','w'),indent=1)
