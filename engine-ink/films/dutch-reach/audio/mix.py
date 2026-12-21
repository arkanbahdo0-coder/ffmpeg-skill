# Tonmix Dutch Reach (Vorlage Nappuccino): VO + eigener Tone.js-Stadt-Groove (score_tone.js), 8 dB Ducking + CC0-Geräusche aus sfx-kit auf jedem sichtbaren Ereignis -> mix_raw.wav
# Aufruf: python3 mix.py ; dann loudness.py ... --overwrite auf −14 LUFS / ≤ −1 dBTP und neu encoden.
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
m=m/rms(m)*10**(-24/20);M=fade(m,.05,.8)
hop=int(.02*SR);env=np.array([rms(VO[j:j+hop]) for j in range(0,N,hop)])
act=(20*np.log10(env+1e-9)>-42).astype(float);k=int(.2/.02);act=np.convolve(act,np.ones(2*k+1),'same')>0
DUCK=8;g=np.where(act,10**(-DUCK/20),1.0);s=np.zeros_like(g);s[0]=g[0]
for j in range(1,len(g)):s[j]=s[j-1]+(g[j]-s[j-1])*(.35 if g[j]<s[j-1] else .06)
M=M*np.repeat(s,hop)[:N][:,None]
sh={x['id']:x['t0'] for x in FILM['shots']}
FILES={'latch':'mechanical/mechanical-latch-heavy.wav','latchS':'mechanical/mechanical-latch-light.wav','pop':'pops/pop-large-bubble.wav','popS':'pops/pop-small-bubble.wav',
  'hitM':'impacts/impact-medium-hard.wav','hitH':'impacts/impact-heavy-soft.wav','thudS':'impacts/impact-light-soft.wav','hitL':'impacts/impact-light-firm.wav',
  'slam':'cinematic-hits/cinematic-slam-big.wav','wood':'foley/foley-wood-touch.wav','bell':'everyday-props/props-shop-bell.wav','paper':'foley/foley-paper-touch.wav','tape':'everyday-props/props-tape.wav',
  'fabric':'foley/foley-fabric-slide.wav','book':'everyday-props/props-book-close.wav','page':'everyday-props/props-page-turn.wav','ticks':'time/time-clock-fast.wav',
  'whoosh':'whooshes/whoosh-fast-medium.wav','whooshH':'whooshes/whoosh-fast-hard.wav','whooshS':'whooshes/whoosh-slow-soft.wav','whooshM':'whooshes/whoosh-slow-medium.wav','whooshMS':'whooshes/whoosh-medium-soft.wav',
  'shimmer':'shimmers/shimmer-short-sparkle.wav','fall':'notifications/notification-failure-fall.wav','knock':'notifications/notification-failure-knock.wav',
  'pluck':'notifications/notification-success-pluck.wav','chime':'notifications/notification-success-chime.wav','spring':'bounce-spin-zoom/move-spring.wav','rev':'reverse-whooshes/reverse-whoosh-short-strong.wav'}
path=lambda f:f'{KIT}/{FILES[f]}'
SFX=[
 # Hook: Luftbild, Radfahrer, Tür knackt
 (sh['b01']+.05,'hitM',-15,.5,'Vorblende: Aufprall'),(sh['b01']+.1,'whooshS',-22,.8,'Zeitlupe'),(sh['b01b']-.15,'rev',-18,.5,'Rückspulen'),(sh['b02']+.2,'bell',-24,.6,'Fahrradklingel'),(sh['b02']+1.6,'latchS',-20,.4,'Tür knackt auf'),(w(20),'whoosh',-20,.5,'fly'),
 (sh['b03']+.1,'latch',-18,.4,'Tür auf (nahe Hand)'),(sh['b03']+.15,'whooshMS',-22,.5,'Tür schwingt'),(w(26),'spring',-24,.6,'Schlüssel dreht'),
 # Stufe 1: Pizza
 (w(30),'latch',-16,.3,'Pop: Tür'),(w(30)+.03,'pop',-18,.3,'Pop'),(w(30)+.2,'hitM',-15,.5,'Pizzarad prallt'),(w(30)+.35,'whoosh',-21,.5,'Fahrer fliegt'),
 (sh['b05']+.3,'thudS',-13,.4,'Karton landet'),(sh['b05']+.55,'thudS',-13,.4,'Karton landet'),(sh['b05']+.8,'thudS',-12,.4,'Karton landet'),
 # Stufe 2: Kurier und Obststand
 (sh['b07'],'whoosh',-21,.5,'Whip'),(w(49),'latch',-16,.3,'Pop: Tür'),(w(49)+.03,'pop',-18,.3,'Pop'),(w(49)+.2,'hitM',-15,.5,'Kurier prallt'),(w(49)+.85,'hitH',-15,.6,'landet im Obststand'),(w(49)+.9,'wood',-17,.4,'Kisten'),
 (sh['b08']+.25,'popS',-14,.2,'Apfel'),(sh['b08']+.45,'popS',-14,.2,'Apfel'),(sh['b08']+.62,'popS',-14,.2,'Apfel'),(sh['b08']+.8,'popS',-15,.2,'Apfel'),
 # Stufe 3: Radrennen
 (sh['b10'],'whooshM',-23,1.0,'Luftbild Rennen'),(w(68),'latch',-16,.3,'Pop: Tür'),(w(68)+.03,'pop',-18,.3,'Pop'),
 (sh['b11']+.6,'hitM',-18,.4,'Rad 1'),(sh['b11']+.8,'hitL',-19,.4,'Rad 2'),(sh['b11']+1.0,'hitM',-19,.4,'Rad 3'),(w(76),'slam',-15,1.0,'One door: Haufen'),
 # Brücke + Zettel
 (w(77),'fall',-19,1.2,'fall apart'),(w(93)-.12,'paper',-15,.3,'Zettel klatscht'),(w(93)-.05,'tape',-20,.4,'Klebeband'),
 # Wendung
 (w(104),'fabric',-18,.6,'Griff über den Körper'),(w(112),'whooshS',-20,.8,'Kopf dreht'),(sh['b16']+2.2,'bell',-22,.6,'Radfahrer klingelt'),
 # Erklärung
 (w(127),'shimmer',-18,.6,'Dutch Reach'),(sh['b17']+.1,'whooshMS',-22,.8,'Pfeil zeichnet'),(w(142),'whooshS',-21,.8,'Sichtkegel'),
 # Fakten
 (sh['b19'],'whoosh',-21,.5,'Whip'),(sh['b19']+.2,'book',-17,.4,'Buch hoch'),(sh['b20']+.2,'page',-18,.5,'Seite blättert'),(w(166),'hitL',-9,.4,'must'),(sh['b21']+1.4,'latchS',-21,.4,'Tür öffnet langsam'),
 (sh['b22']+.8,'ticks',-26,w(193)-sh['b22']-.8,'Zähler laufen'),(w(193),'hitL',-14,.4,'Zähler stoppt'),(sh['b24'],'whooshM',-22,1.4,'Kranflug'),
 # Auflösung
 (w(215),'latchS',-18,.4,'ferne Hand'),(w(217),'whooshS',-22,.5,'Drehung'),(w(218),'bell',-19,.6,'Bike'),(w(223),'pluck',-19,.5,'Radfahrer winkt'),
 (w(230),'knock',-18,.5,'No.'),(w(231),'latchS',-18,.4,'ferne Hand'),(w(233),'chime',-18,.8,'Safe door'),
 # Schleife
 (sh['b30'],'whooshS',-23,1.0,'Überblendung'),(sh['b31'],'whooshM',-21,1.4,'Kran hoch in die Nacht'),(w(253),'whooshH',-19,.6,'fly')]
S=np.zeros((N,2));cache={};AMBS=np.zeros((N,2));AMB={'ticks'}
for t,f,db,ln,_ in SFX:
    x=cache.get(f)
    if x is None:x=cache[f]=load(path(f))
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
