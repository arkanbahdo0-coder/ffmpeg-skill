# Tonmix Havasu: VO + Tone.js-Partitur (matchering an CC0-Ukulele #830500 angeglichen, 8 dB Ducking) + CC0-Geräusche auf jedem sichtbaren Ereignis -> mix_raw.wav
# Aufruf: MUSIC=tone python3 mix.py ; danach loudness.py mix_raw_tone.wav -I -14 --tp -3 -o mix.wav (AAC hebt den True Peak um bis zu 2 dB)
# Regeln aus Spiers: breitbandige Teppiche nur beim ersten Auftritt voll, danach anderer, leiserer Sound; nach lauten Ereignissen (Schiffshorn) Abstand;
# Applaus/Menge nur sauber und leise einsetzend.
import numpy as np, subprocess, os, json
D=os.path.dirname(os.path.abspath(__file__)); SR=48000
MUS=os.environ.get('MUSIC','tone');MFILE={'tone':'score_tone_matched.wav','raw':'score_tone.wav'}[MUS];SUF='_'+MUS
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
c=load(f'{D}/{MFILE}');m=np.zeros((N,2));m[:min(N,len(c))]=c[:N]
m=m/rms(m)*10**(-24/20);M=fade(m,.05,1.2)
hop=int(.02*SR);env=np.array([rms(VO[j:j+hop]) for j in range(0,N,hop)])
act=(20*np.log10(env+1e-9)>-42).astype(float);k=int(.2/.02);act=np.convolve(act,np.ones(2*k+1),'same')>0
DUCK=8;g=np.where(act,10**(-DUCK/20),1.0);s=np.zeros_like(g);s[0]=g[0]
for j in range(1,len(g)):s[j]=s[j-1]+(g[j]-s[j-1])*(.35 if g[j]<s[j-1] else .06)
M=M*np.repeat(s,hop)[:N][:,None]
sh={x['id']:x['t0'] for x in FILM['shots']};se={x['id']:x['t1'] for x in FILM['shots']}
L=lambda i:se[i]-sh[i];seg=lambda a,b:se[b]-sh[a]
IR=FILM['iris']['t0']
SFX=[
 # 1 Hook: Wüste (1. Auftritt voll), Winken, Geisterwasser
 (0.0,'desert',-31,seg('s01','s02'),'Wüstenwind (1. Auftritt)'),(w(4),'pop',-17,.3,'Winken'),
 (w(15),'ding',-23,.8,'Geisterwasser erscheint'),(w(19),'whoosh',-21,.5,'Geisterwasser verschwindet'),
 # 2 London: Verkehr (1. Auftritt voll), Pegel, Bus-Stau leiser
 (sh['s03'],'traffic',-30,L('s03'),'Verkehr London Bridge (1. Auftritt)'),(w(27),'tick',-16,w(33)-w(27),'Pegelmarke rutscht'),(w(29),'ding',-24,.6,'1 inch'),
 (sh['s04'],'bus',-31,L('s04'),'Stau, Busmotor leise'),(w(36),'thud',-17,.6,'Brücke sackt + Staub'),(w(36)+.25,'pop',-20,.3,'Schweißtropfen'),
 # 3 Rathaus und Büro
 (sh['s05'],'tick',-24,L('s05'),'Wanduhr Rathaus'),(w(45),'pop',-19,.3,'Zeigen'),(w(46),'cloth',-15,1.0,'Tuch vom Plakat'),
 (w(55)-.1,'paper',-16,.6,'Zeitung'),(w(58),'chuckle',-19,2.2,'Lachen'),(w(61),'thud',-22,.4,'Hand auf Tisch'),
 (w(66),'stamp',-12,.6,'SOLD-Stempel'),(w(66)+.08,'pop',-18,.3,'Schreck'),
 (w(68),'tick',-24,L('s08'),'Wanduhr'),(w(75),'cash',-20,1.6,'$1,200,000'),
 (w(82),'marker',-11,1.0,'×2'),(w(85),'marker',-11,1.2,'+$1,000 × 60'),(w(94),'cash',-21,1.6,'$2,460,000'),(w(94)+.05,'pop',-17,.3,'Scheck hoch'),
 # 4 Abbau, Reise (London 2. Auftritt: Wind statt Verkehr)
 (sh['s10'],'wind',-37,seg('s10','s11'),'Wind am Kai leise'),(w(96),'brush',-11,.9,'Pinsel'),(w(98),'brush',-11,.9,'Pinsel'),
 (w(100),'pop',-19,.3,'arch'),(w(101),'pop',-18,.3,'row'),(w(102),'ding',-21,.6,'position'),
 (sh['s12'],'whoosh',-13,.4,'Whip zum Kanal'),(sh['s12'],'jungle',-33,L('s12'),'Dschungel Panama'),(sh['s12']+.5,'shiphorn',-24,2.2,'Schiffshorn'),
 (sh['s13'],'truck',-25,L('s13'),'Laster mit Steinen'),(w(113),'pop',-17,.3,'Daumen hoch'),
 # 5 Wüste + Mechanismus (Wüste 2. Auftritt: leiser Wind)
 (sh['s14'],'birds',-37,seg('s14','s16'),'Wüste leise'),(sh['s14']+.2,'steps',-22,w(127)-sh['s14'],'Schritte im Sand'),(w(119),'crane',-30,3.0,'Kran'),(w(124),'thud',-17,.6,'Bogenstein + Staub'),
 (w(127),'pop',-19,.3,'Staunen'),(w(137),'knock',-12,.8,'Klopfen auf Beton'),(w(136),'pop',-20,.3,'Grinsen'),
 (w(139),'crane',-31,2.5,'Kran hebt Stein'),(w(145),'thud',-19,.5,'Stein eingehängt'),(w(148),'ding',-22,.6,'one number'),
 # 6 Graben + Flutung + Eröffnung
 (sh['s17'],'digger',-31,L('s17'),'Bagger (1. Auftritt)'),(w(155),'thud',-14,.5,'Staub 1'),(w(158),'thud',-14,.5,'Staub 2'),(w(160),'thud',-15,.5,'Staub 3'),
 (w(163)-.1,'water',-25,se['s18']-w(163)+.2,'Wasser rauscht ein'),(w(166),'pop',-14,.3,'Jubel Figur'),
 (sh['s19'],'crowd',-34,L('s19'),'kleine Menge, sauber'),(w(175),'fireworks',-27,se['s19']-w(175)+.1,'Feuerwerk (1. Auftritt)'),(w(175),'pop',-18,.3,'Arme hoch'),
 (sh['s20'],'waves',-34,END-sh['s20'],'Wellen am See leise'),(sh['s20']+.4,'fireworks',-36,2.6,'Feuerwerk fern'),(IR,'hit',-18,1.0,'Tinten-Kreis')]
S=np.zeros((N,2));cache={};HITS=[];AMBS=np.zeros((N,2))
AMB={'desert','traffic','bus','wind','jungle','truck','birds','steps','digger','water','crowd','fireworks','waves','crane'}  # tick nach Spitze pegeln (Crest 31 dB)
for t,f,db,ln,_ in SFX:
    x=cache.get(f)
    if x is None:x=cache[f]=load(f'{D}/{f}.mp3',af='lowpass=f=9000:poles=2' if f=='tick' else None)  # tick: 37 % Energie >12 kHz -> AAC-Überschwinger
    if f in AMB:
        st=int(len(x)*(.0 if f in ('crowd','fireworks','truck','tick','water','crane') else .15));y=x[st:][:int(ln*SR)]
        fi=.35 if f in('crowd',) else .12;y=fade(y,fi,min(.5,ln/3));y=y/(rms(y)+1e-9)*10**((db-6)/20)
    else:
        mm=np.abs(x).max(1);on=int(np.argmax(mm>.3*mm.max()))
        y=x[max(0,on-int(.03*SR)):][:int(ln*SR)];y=fade(y,.005,min(.4,ln/3))
        y=y/(np.abs(y).max()+1e-9)*10**(db/20);HITS.append((t,len(y)/SR))
    p=max(0,int((t-.03)*SR));(AMBS if f in AMB else S)[p:p+len(y)]+=y[:N-p]
S=S+AMBS
S=np.tanh(S/.45)*.45
mix=VO+M+S
a=np.repeat(act,hop)[:N];dbf=lambda x:round(20*np.log10(rms(x)),1)
print('Geräusche:',len(SFX),'| peaks VO/M/S',[round(float(np.abs(z).max()),2) for z in (VO,M,S)])
print('VO aktiv',dbf(VO[a]),'| Musik unter Stimme',dbf(M[a]),'| Musik in Pausen',dbf(M[~a]),'| SFX',dbf(S))
subprocess.run(['ffmpeg','-v','error','-y','-f','f64le','-ar',str(SR),'-ac','2','-i','-','-c:a','pcm_s24le',f'{D}/mix_raw{SUF}.wav'],input=mix.tobytes(),check=True)
for nm,z in (('music_only',M),('sfx_only',S)):
    subprocess.run(['ffmpeg','-v','error','-y','-f','f64le','-ar',str(SR),'-ac','2','-i','-','-c:a','pcm_s16le',f'{D}/{nm}{SUF}.wav'],input=z.tobytes(),check=True)
json.dump([dict(t=round(t,2),file=f,db=db_,dur=round(ln,2),event=e,kind='bed' if f in AMB else 'hit') for t,f,db_,ln,e in SFX],open(f'{D}/sfx_cues.json','w'),indent=1)
