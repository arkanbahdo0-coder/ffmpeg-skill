# Tonmix Spit (Vorlage Nappuccino): VO + eigener Tone.js-Groove (score_tone.js), 8 dB Ducking + CC0-Geräusche aus sfx-kit auf jedem sichtbaren Ereignis -> mix_raw.wav
# Quelle: sfx-kit (CC0, /home/user/arkanbahdo0-coder/sfx-kit).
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
FILES={'pop':'pops/pop-large-bubble.wav','popS':'pops/pop-medium-bubble.wav','popXS':'pops/pop-small-bubble.wav','cup':'foley/foley-glass-touch.wav','cupSlide':'foley/foley-glass-slide.wav',
  'bottle':'foley/foley-plastic-touch.wav','thudS':'impacts/impact-light-soft.wav','deflate':'notifications/notification-failure-deflate.wav','spring':'bounce-spin-zoom/move-spring.wav',
  'whoosh':'whooshes/whoosh-fast-medium.wav','whooshS':'whooshes/whoosh-slow-soft.wav','swish':'swishes-and-zips/swish-medium.wav','shimmer':'shimmers/shimmer-short-sparkle.wav',
  'shimmerL':'shimmers/shimmer-medium-soft.wav','drip':'everyday-props/props-drip.wav','splash':'everyday-props/props-splash.wav','fall':'risers-and-fallers/faller-1s-soft.wav',
  'scrub':'writing-and-drawing/writing-scribble.wav','paint':'writing-and-drawing/writing-marker-draw.wav','chalk':'writing-and-drawing/writing-chalk-tick.wav',
  'slide':'foley/foley-paper-slide.wav','success':'notifications/notification-success-bubble.wav','ding':'notifications/notification-success-ding-ding.wav'}
path=lambda f:f'{KIT}/{FILES[f]}'
SFX=[
 # 1 Hook: Putzen, „2 MIN“, Pokal-Becher, Gurgeln
 (0,'scrub',-34,w(8)-.1,'Zähne putzen'),(w(5),'chalk',-24,.4,'2-MIN-Schild'),(w(10),'cup',-19,.5,'Becher hoch'),(w(13),'pop',-19,.3,'Zoom auf „best part“'),
 (w(17),'drip',-34,w(23)-w(17),'Gurgeln'),(w(19),'popXS',-24,.25,'Blubb'),(w(21),'popXS',-24,.25,'Blubb'),
 # 2 Stufe 1: Glas Wasser, Strudel, weg
 (w(25),'splash',-21,.8,'Swish'),(w(26),'whooshS',-24,1.0,'Strudel'),(w(27),'fall',-21,.8,'Gone'),(w(32),'shimmer',-21,.5,'Refrain'),
 # 3 Stufe 2: Mundspülung
 (w(37),'bottle',-19,.4,'Flasche'),(w(39),'drip',-34,w(42)-w(39),'Gurgeln'),(w(42),'splash',-22,.7,'ausspucken'),(w(43),'fall',-21,.8,'Still gone'),
 # 4 Stufe 3: Duschkopf, Mitbewohner, dreimal weg
 (w(44),'drip',-30,w(48)-w(44),'Dusche läuft'),(w(47),'splash',-17,.8,'Wasserschwall'),(w(47)+.05,'spring',-22,.6,'Mitbewohner erschrickt'),
 (w(48),'fall',-20,.4,'Gone'),(w(49),'fall',-20,.4,'gone'),(w(50),'fall',-19,.6,'gone!'),(w(55),'shimmer',-20,.5,'Refrain'),
 # 5 Wendung: Zahnärztin
 (sh['s12'],'whoosh',-20,.6,'Whip zur Praxis'),(w(64),'deflate',-21,.8,'seufzt'),(w(69),'slide',-21,.6,'Schild hoch'),(w(70),'popS',-19,.3,'Just spit'),
 # 6 Zahnmodell
 (w(73),'shimmerL',-20,1.0,'Fluorid-Schicht'),(w(78),'chalk',-23,.4,'Tafel'),(w(84),'drip',-20,.5,'Tropfen'),(w(88),'fall',-22,.8,'Schicht weg'),
 # 7 Zaun
 (sh['s17'],'whoosh',-20,.6,'Whip in den Garten'),(w(92),'paint',-24,w(95)-w(92),'streichen'),(w(96),'splash',-18,.8,'Schlauch'),(w(96),'drip',-30,w(103)-w(96),'Wasser läuft'),(w(102),'fall',-21,.8,'Farbe weg'),
 # 8 Bad bei Nacht: Ratschläge
 (sh['s18'],'whooshS',-24,.8,'Ortswechsel'),(sh['s18'],'scrub',-34,w(111)-sh['s18'],'Zähne putzen'),(w(111),'success',-22,.6,'Peace'),
 (w(120),'popS',-20,.3,'Zoom 1,350'),(w(127),'splash',-24,.5,'ausspucken'),(w(131),'cupSlide',-19,.6,'Becher weg'),
 # 9 Büro
 (sh['s22'],'whoosh',-20,.6,'Whip ins Büro'),(w(136),'bottle',-21,.4,'Flasche'),(w(141),'ding',-21,.8,'Daumen hoch'),
 # 10 Schleife
 (sh['s23'],'whooshS',-24,.8,'zurück ins Bad'),(sh['s23'],'scrub',-34,w(155)-sh['s23'],'Zähne putzen'),(w(161),'pop',-18,.3,'spit'),(w(161)+.05,'shimmer',-19,.6,'Grinsen')]
S=np.zeros((N,2));cache={};AMBS=np.zeros((N,2))
AMB={'scrub','drip','paint'}
for t,f,db,ln,_ in SFX:
    x=cache.get(f)
    if x is None:x=cache[f]=load(path(f),af='lowpass=f=9000:poles=2' if f in ('scrub','paint') else None)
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
