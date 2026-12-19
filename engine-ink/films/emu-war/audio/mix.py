# Tonmix The Emu War (Vorlage Bike Lanes): VO + eigener Tone.js-Marsch (score_tone.js), 8 dB Ducking + CC0-Geräusche auf jedem sichtbaren Ereignis -> mix_raw.wav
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
m=m/rms(m)*10**(-24/20);M=fade(m,.05,1.2)
hop=int(.02*SR);env=np.array([rms(VO[j:j+hop]) for j in range(0,N,hop)])
act=(20*np.log10(env+1e-9)>-42).astype(float);k=int(.2/.02);act=np.convolve(act,np.ones(2*k+1),'same')>0
DUCK=8;g=np.where(act,10**(-DUCK/20),1.0);s=np.zeros_like(g);s[0]=g[0]
for j in range(1,len(g)):s[j]=s[j-1]+(g[j]-s[j-1])*(.35 if g[j]<s[j-1] else .06)
M=M*np.repeat(s,hop)[:N][:,None]
sh={x['id']:x['t0'] for x in FILM['shots']};se={x['id']:x['t1'] for x in FILM['shots']}
L=lambda i:se[i]-sh[i];seg=lambda a,b:se[b]-sh[a]
FILES={'spring':'bounce-spin-zoom/move-spring.wav','bounce':'bounce-spin-zoom/move-bounce.wav','ring':'phone/phone-ring-classic.wav',
  'thud':'notifications/notification-failure-thud.wav','clip':'interface/click-clip-soft.wav','brass':'interface/click-snap-firm.wav','clank':'mechanical/mechanical-lock-heavy.wav',
  'tick':'writing-and-drawing/writing-pen-tick.wav','page':'everyday-props/props-page-turn.wav','slide':'foley/foley-paper-slide.wav',
  'pop':'pops/pop-large-bubble.wav','popS':'pops/pop-medium-bubble.wav','whoosh':'whooshes/whoosh-fast-soft.wav','swish':'swishes-and-zips/swish-medium.wav'}
path=lambda f:f'{KIT}/{FILES[f]}' if f in FILES else f'{D}/{f}.mp3'
SFX=[
 # 1 Hook
 (0,'wind',-40,seg('s01','s04'),'Wind im Weizen'),(0,'birds',-42,seg('s01','s04'),'Vögel'),
 (w(7)+.05,'pop',-20,.3,'Grinsen'),(w(8),'spring',-17,.8,'Emu im Lauf'),(w(12),'thud',-19,.6,'verloren'),
 # 2 Setup
 (sh['s05'],'slide',-24,.8,'Karte'),(w(17)-.12,'stamp',-14,1.0,'Stempel 1932'),
 (sh['s06'],'wind',-38,seg('s06','s08'),'Feld'),(sh['s06'],'whoosh',-22,.6,'Ansturm'),
 (sh['s08']+.05,'ring',-24,1.3,'Telefon'),
 (w(34),'popS',-21,.25,'Meredith'),(w(35),'popS',-21,.25,'Sergeant'),(w(36),'popS',-21,.25,'Schütze'),(sh['s10'],'clank',-24,.6,'Kiste'),
 # 3 Tag 1
 (sh['s11'],'tearoff',-21,.6,'Kalender'),(sh['s12'],'wind',-40,seg('s12','s13'),'Feld'),(w(45),'mgun',-17,1.3,'Salve'),
 # 4 Tag 3
 (sh['s14'],'tearoff',-21,.6,'Kalender'),(sh['s15'],'wind',-40,L('s15'),'Damm'),(sh['s15'],'swish',-24,.5,'Schwarm'),
 (w(58),'mgun',-20,.6,'Salve'),(w(58)+.1,'tick',-20,.5,'Strichliste'),(sh['s17'],'mgun',-19,w(62)-sh['s17'],'Dauerfeuer'),(w(62),'jam',-13,.5,'Ladehemmung'),(w(62)+.05,'thud',-20,.6,'Klemmt'),
 # 5 Laster
 (w(65),'clank',-18,.5,'Schrauben 1'),(w(67),'clank',-18,.5,'Schrauben 2'),(sh['s19'],'truck',-24,L('s19'),'Laster fährt'),(sh['s19'],'whoosh',-22,.6,'Emus rennen'),
 (w(77),'thud',-21,.6,'verloren'),(w(78),'pop',-19,.3,'Achselzucken'),
 # 6 Abzug
 (sh['s21'],'wind',-40,L('s21'),'Abend'),(sh['s22'],'slide',-24,.8,'Zettel'),(sh['s23'],'page',-20,.8,'Zeitung'),(w(90),'laugh',-27,1.6,'Parlament lacht'),
 (sh['s24'],'truck',-27,L('s24'),'Abfahrt'),
 # 7 Rückkehr
 (sh['s25'],'wind',-40,seg('s25','s28'),'Farm'),(w(100),'pop',-18,.3,'Nope'),
 # 8 Warum
 (w(108),'pop',-19,.3,'Wait'),(sh['s29'],'whoosh',-22,.7,'Schwarm teilt sich'),(sh['s30'],'birds',-40,L('s30'),'Späher'),
 (w(134),'marbles',-16,2.0,'Murmeln'),(w(134)+.2,'bounce',-24,1.4,'Murmeln hüpfen'),
 # 9 Bericht
 (sh['s32'],'typewriter',-24,L('s32'),'Schreibmaschine'),
 *[(w(144)+k*(w(146)-w(144))/10,'brass',-15,.2,f'Patrone {k+1}') for k in range(10)],
 (sh['s34'],'truck',-27,L('s34'),'Abzug Dezember'),(sh['s35'],'birds',-38,L('s35'),'Emus bleiben'),
 # 10 Urteil + Schleife
 (sh['s37'],'slide',-24,.8,'Bauplan'),(sh['s38'],'wind',-40,END-sh['s38'],'Wind'),(sh['s38'],'birds',-42,END-sh['s38'],'Vögel')]
S=np.zeros((N,2));cache={};AMBS=np.zeros((N,2))
AMB={'wind','birds','truck','typewriter','laugh'}
for t,f,db,ln,_ in SFX:
    x=cache.get(f)
    if x is None:x=cache[f]=load(path(f),af='lowpass=f=9000:poles=2' if f in ('clip','tick','typewriter') else None)
    if f in AMB:
        st=int(len(x)*(.1 if f in ('wind','birds','truck') else 0));y=x[st:][:int(ln*SR)]
        y=fade(y,.25 if f in ('wind','birds') else .06,min(.4,ln/3));y=y/(rms(y)+1e-9)*10**((db-6)/20)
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
