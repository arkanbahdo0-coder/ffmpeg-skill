# Tonmix Nappuccino (Vorlage Emu War): VO + eigener Tone.js-Lo-Fi-Groove (score_tone.js), 8 dB Ducking + CC0-Geräusche auf jedem sichtbaren Ereignis -> mix_raw.wav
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
FILES={'spring':'bounce-spin-zoom/move-spring.wav','pop':'pops/pop-large-bubble.wav','popS':'pops/pop-medium-bubble.wav','cup':'foley/foley-glass-touch.wav',
  'thudS':'impacts/impact-light-soft.wav','hitM':'impacts/impact-medium-hard.wav','deflate':'notifications/notification-failure-deflate.wav','wobble':'notifications/notification-failure-wobble.wav',
  'clock':'time/time-clock.wav','alarm':'time/time-alarm.wav','whoosh':'whooshes/whoosh-fast-medium.wav','whooshS':'whooshes/whoosh-slow-soft.wav','swish':'swishes-and-zips/swish-medium.wav',
  'switch':'interface/click-toggle-off-firm.wav','shimmer':'shimmers/shimmer-short-sparkle.wav','shimmerL':'shimmers/shimmer-medium-soft.wav','keypad':'phone/phone-keypad.wav',
  'drip':'everyday-props/props-drip.wav','doorbell':'everyday-props/props-doorbell.wav','popper':'celebration/celebration-popper.wav','applause':'celebration/celebration-applause-small.wav',
  'typing':'keyboard/keyboard-typing-steady-long.wav','slide':'foley/foley-paper-slide.wav','success':'notifications/notification-success-bubble.wav'}
path=lambda f:f'{KIT}/{FILES[f]}'
SFX=[
 # 1 Hook: Tasse, Kopf auf die Tastatur, hellwach
 (0,'typing',-40,w(8),'Tippen im Büro'),(w(4),'cup',-18,.5,'Tasse abgestellt'),(w(8)+.22,'thudS',-17,.5,'Kopf auf Tastatur'),(w(9),'shimmerL',-26,1.0,'Zzz'),
 (w(13),'spring',-16,.8,'springt hoch'),(w(13)+.03,'pop',-20,.3,'hellwach'),
 # 2 Nachmittagstief
 (sh['s02'],'clock',-30,L('s02'),'Wanduhr tickt'),(w(18),'swish',-23,.5,'Uhr springt'),(w(22),'deflate',-21,.8,'Lider sacken'),
 # 3 Pause
 (sh['s03'],'whooshS',-24,.7,'Ortswechsel'),(w(24),'swish',-24,.5,'Strecken'),(w(30),'deflate',-19,.8,'Nothing'),
 # 4 langes Nickerchen
 (w(34),'alarm',-20,w(37)-w(34),'Wecker 1:00'),(w(35),'popS',-20,.25,'Aufwachen'),(w(39),'wobble',-19,.9,'groggy'),
 # 5 nur Kaffee
 (w(40)+.1,'cup',-20,.4,'Tasse'),(w(43),'popS',-19,.25,'Daumen hoch'),(w(46),'deflate',-21,.8,'wegdösen'),
 # 6 Labor
 (sh['s06']-.12,'whoosh',-17,.6,'Whip ins Labor'),(w(53),'pop',-19,.3,'weird'),
 # 7 Kaffee, dann schlafen
 (w(54)+.1,'cup',-20,.4,'Tasse'),(w(57),'switch',-15,.3,'Licht aus'),(w(58),'shimmer',-22,.6,'Sanduhr-Schild'),
 # 8 Ergebnis
 (w(64),'whooshS',-23,.8,'Balken fällt'),(w(66),'hitM',-14,.6,'9 %'),(w(66)+.05,'success',-22,.6,'Treffer'),(w(72),'popS',-19,.25,'34'),
 # 9–10 Schema
 (sh['s09'],'slide',-24,.7,'Tafel'),(w(74),'swish',-26,.8,'Lieferwagen'),(w(84),'shimmer',-23,.6,'Kurve'),(w(89),'alarm',-21,1.2,'Wecker WAKE'),(w(92),'popS',-19,.25,'Daumen'),
 # 11 Pizza
 (w(95),'keypad',-22,1.0,'Telefon'),(w(99),'drip',-24,w(103)-w(99),'Dusche'),(w(103),'doorbell',-15,1.4,'Es klingelt'),
 # 12 zweite Studie
 (w(111),'slide',-24,.7,'Tafel'),(w(116),'popper',-17,.8,'Pokal'),(w(116)+.1,'applause',-26,1.5,'Applaus'),
 # 13 Rastplatz
 (sh['s13'],'whooshS',-22,1.0,'Auto rollt'),(w(131),'thudS',-22,.5,'hält'),(w(133),'shimmer',-22,.6,'sicher'),
 # 14 Schleife
 (sh['s14'],'typing',-40,w(144)-sh['s14'],'Tippen'),(w(137)+.1,'cup',-20,.4,'Tasse'),(w(144)+.22,'thudS',-17,.5,'Kopf auf Tastatur')]
S=np.zeros((N,2));cache={};AMBS=np.zeros((N,2))
AMB={'typing','clock','drip'}
for t,f,db,ln,_ in SFX:
    x=cache.get(f)
    if x is None:x=cache[f]=load(path(f),af='lowpass=f=9000:poles=2' if f in ('typing','clock','keypad') else None)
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
