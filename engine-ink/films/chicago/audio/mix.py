# Tonmix Chicago (Vorlage Havasu): VO + Tone.js-Partitur (matchering an CC0-Ukulele (spiers/audio/music.mp3) angeglichen, 8 dB Ducking) + CC0-Geräusche auf jedem sichtbaren Ereignis -> mix_raw.wav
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
 # 1 Hook: Stadt leise, Schritte, Stufen knarzen
 (0.0,'birds',-35,seg('s01','s04'),'Stadt-Vögel leise (1. Auftritt)'),(0.1,'steps',-24,w(6),'Schritte auf Holz'),(w(8),'pop',-19,.3,'Stutzen'),(w(8)+.2,'creak',-25,1.2,'Stufe wächst'),
 (w(13),'thud',-20,.4,'Stufe 1'),(w(15),'thud',-19,.4,'Stufe 2'),(w(18),'thud',-18,.4,'Stufe 3'),(w(18)+.05,'pop',-19,.3,'Schreck'),
 (sh['s03']+.15,'cloth',-21,.6,'Koffer'),(w(25),'pop',-17,.3,'Fenster über dem Kopf'),(w(32),'pop',-20,.3,'Schulterzucken'),
 # 2 Twist: das ganze Hotel steigt
 (sh['s05'],'crowd',-33,L('s05'),'Schaulustige (1. Auftritt)'),(sh['s05'],'whoosh',-22,.5,'Kamera hoch'),(w(36),'ratchet',-20,1.0,'Winden'),(w(39),'ratchet',-20,1.0,'Winden'),(w(41),'ratchet',-19,1.0,'Winden'),(w(37),'creak',-23,2.0,'Hotel knarzt'),
 # 3 Sumpf, Schlamm, Cholera, Entschluss
 (sh['s06'],'frogs',-30,L('s06'),'Frösche im Sumpf'),(sh['s07'],'mud',-26,L('s07'),'Schlamm'),(w(52),'pop',-20,.3,'Schweißtropfen'),(w(54),'pop',-17,.3,'Schreck'),
 (sh['s08']+.1,'paper',-19,.6,'Aushang'),(w(58),'thud',-20,.4,'sechs von hundert'),
 (sh['s09'],'crowd',-34,L('s09'),'Menge, leiser'),(sh['s09'],'whoosh',-23,.6,'Kamera steigt'),(w(68),'pop',-16,.3,'Arme hoch'),
 # 4 Rohre, Erde
 (w(74),'thud',-18,.5,'Rohr'),(w(76),'thud',-18,.5,'Rohr'),(w(78),'thud',-18,.5,'Rohr'),(sh['s10'],'steps_dirt',-30,L('s10'),'Arbeiter auf Erde'),
 (sh['s11'],'shovel',-23,L('s11'),'Erde wird aufgeschüttet'),(w(82),'thud',-16,.6,'Staub 1'),(w(84),'thud',-16,.6,'Staub 2'),(w(89),'pop',-19,.3,'Zeigen'),
 # 5 Tremont + Pullman
 (sh['s13'],'wind',-37,L('s13'),'Wind am Hotel'),(sh['s13'],'whoosh',-24,.6,'Schwenk hoch'),(w(107),'pop',-17,.3,'Scheibe hoch'),(w(111),'ding',-20,.8,'Glas'),(w(117),'pop',-19,.3,'Kopfschütteln'),
 # 6 Mechanismus
 (sh['s16'],'crowd',-37,L('s16'),'Menge fern'),(w(124),'ratchet',-21,1.0,'Winden'),(w(127),'ratchet',-21,1.0,'Winden'),(w(130),'ratchet',-20,1.0,'Winden'),
 (w(134),'whistle',-17,.9,'Pfiff'),(w(141),'ratchet',-15,1.0,'Halbdrehung nah'),(w(141)+.1,'creak',-22,1.5,'Holz knarzt'),
 (w(143),'ratchet',-18,1.0,'Halbdrehung'),(w(145),'tick',-13,.3,'ein Haar'),(w(148),'ratchet',-18,1.0,'Halbdrehung'),(w(148)+.4,'tick',-13,.3,'noch eins'),(w(150),'ratchet',-18,1.0,'Halbdrehung'),(w(151)+.3,'tick',-13,.3,'und noch eins'),
 # 7 Frühstück
 (sh['s20'],'dining',-30,L('s20'),'Speisesaal'),(w(154),'clink',-18,.8,'Tasse'),(w(157),'bell',-22,1.0,'Rezeptionsklingel'),
 # 8 Auflösung + Schluss
 (sh['s21'],'crowd',-31,L('s21'),'Jubel, sauber einsetzend'),(w(168),'shovel',-29,2.5,'Gehweg aufgeschüttet'),(w(172),'ding',-20,.8,'auf Straßenhöhe'),
 (sh['s22'],'birds',-37,END-sh['s22'],'Stadt-Vögel leise'),(w(176),'pop',-18,.3,'Grinsen'),(w(183),'clink',-21,.8,'Tasse'),(IR,'hit',-18,1.0,'Kreisblende')]
S=np.zeros((N,2));cache={};HITS=[];AMBS=np.zeros((N,2))
AMB={'birds','steps','crowd','frogs','mud','steps_dirt','shovel','wind','dining'}  # tick nach Spitze pegeln (Crest 31 dB)
for t,f,db,ln,_ in SFX:
    x=cache.get(f)
    if x is None:x=cache[f]=load(f'{D}/{f}.mp3',af='lowpass=f=9000:poles=2' if f=='tick' else None)  # tick: 37 % Energie >12 kHz -> AAC-Überschwinger
    if f in AMB:
        st=int(len(x)*(.0 if f in ('crowd','shovel','mud') else .15));y=x[st:][:int(ln*SR)]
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
