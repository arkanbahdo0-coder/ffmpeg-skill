# Tonmix Bike Lanes (Vorlage Vernal): VO + eigener Tone.js-Beat (score_tone.js, ohne matchering: die Ukulele-Referenz passt nicht zu Hip-Hop), 8 dB Ducking + CC0-Geräusche auf jedem sichtbaren Ereignis -> mix_raw.wav
# Aufruf: MUSIC=raw python3 mix.py ; dann (Rohmix ~−20 LUFS) ffmpeg -i mix_raw_raw.wav -af "aresample=192000,volume=6dB,alimiter=limit=0.5:attack=3:release=80:level=false:asc=1,aresample=48000" -c:a pcm_s24le mix_lim.wav ; danach loudness.py mix_lim.wav -I -14 --tp -3 -o mix.wav (sonst AAC-True-Peak +1,3 dBTP)
# Regeln aus Spiers: breitbandige Teppiche nur beim ersten Auftritt voll, danach anderer, leiserer Sound; nach lauten Ereignissen (Schiffshorn) Abstand;
# Applaus/Menge nur sauber und leise einsetzend.
import numpy as np, subprocess, os, json
D=os.path.dirname(os.path.abspath(__file__)); SR=48000
MUS=os.environ.get('MUSIC','raw');MFILE={'tone':'score_tone_matched.wav','raw':'score_tone.wav'}[MUS];SUF='_'+MUS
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
 # 1 Hook: Anfahrt, Aufprall am Streifenwagen, Behauptung, Gelächter
 (0.0,'city',-30,seg('s01','s03'),'Avenue (1. Auftritt)'),(0.0,'freewheel',-24,w(9),'Pedale'),
 (w(9),'crash',-13,1.4,'Aufprall Fahrrad'),(w(9)+.02,'metal',-18,.8,'Blech'),(sh['s02']+.15,'siren',-23,.8,'Blaulicht-Whoop'),
 (sh['s02']+.4,'beep',-22,.3,'Kamera an'),(w(14),'pop',-19,.3,'Behauptung'),
 (w(19),'laugh2',-21,seg('s03','s03')-.05,'Gelächter'),(w(19)+.1,'pop',-15,.3,'Lachen platzt'),
 # 2 Rückblende 2011, Strafzettel
 (sh['s04'],'whoosh',-17,.5,'Kran-Fahrt'),(sh['s04']+.1,'city',-36,L('s04'),'Avenue leise'),(w(35),'bell',-20,.8,'Klingel'),
 (sh['s05']+.1,'siren',-24,.8,'Anhalten'),(w(39),'paper',-12,.5,'Strafzettelblock'),(w(41),'pop',-19,.3,'Schulterzucken'),
 (sh['s06'],'freewheel',-28,L('s06'),'neben dem Radweg'),
 (sh['s07']+.1,'tearoff',-15,.6,'Zettel abreißen'),(w(54),'pop',-16,.3,'$50'),
 # 3 Streit
 (sh['s08'],'city',-37,L('s08'),'Avenue leise'),(w(60)+.1,'horn',-22,.7,'Radweg blockiert'),(w(66),'pop',-18,.3,'Schulterzucken'),
 # 4 Entschluss
 (sh['s09'],'keys',-31,L('s09'),'Schneiden am Laptop'),(w(71),'pop',-18,.3,'Entschluss'),
 (sh['s10'],'whoosh',-20,.5,'Blick den Radweg hinunter'),(sh['s10']+.6,'horn',-26,.7,'Taxi'),
 # 5 Aktion
 (sh['s11']+.3,'beep',-20,.3,'Aufnahme läuft'),(w(93),'bell',-18,.8,'Klingel'),(w(93),'freewheel',-25,seg('s11','s12')-(w(93)-sh['s11']),'Fahrt'),
 (w(100),'horn',-21,.7,'Taxi im Weg'),
 (w(106),'crash',-13,1.2,'Crash Taxi'),(w(106)+.02,'metal',-17,.7,'Blech'),
 (sh['s14'],'freewheel',-27,w(109)-sh['s14'],'Fahrt'),(w(109),'crash',-14,1.0,'Crash Hütchen'),(w(109)+.03,'cones',-13,1.2,'Hütchen fallen'),
 (sh['s15'],'freewheel',-27,w(113)-sh['s15'],'Fahrt'),(w(113),'crash',-14,1.0,'Crash Lieferwagen'),(w(113)+.02,'thud',-14,.5,'Abprall'),
 (sh['s16'],'city',-35,L('s16'),'Avenue'),(w(115),'pop',-20,.3,'Sturz'),(w(118),'pop',-20,.3,'Sturz'),(w(120),'pop',-20,.3,'Sturz'),
 (w(123),'bell',-18,.8,'Klingel: nie verlassen'),(w(124),'pop',-17,.3,'Daumen'),
 # 6 Viral
 (sh['s17'],'keys',-31,w(129)-sh['s17'],'Tippen'),(w(132),'ding',-18,.8,'Veröffentlicht'),
 (w(138),'pop',-18,.3,'Zähler'),(w(141),'ding',-19,.8,'Zähler'),
 # 7 Bürgermeister
 (sh['s19'],'crowd',-32,seg('s19','s20'),'Pressesaal'),(sh['s19']+.2,'shutter',-17,.3,'Blitz'),(sh['s19']+.9,'shutter',-19,.3,'Blitz'),
 (w(147),'shutter',-18,.3,'Blitz'),(sh['s20']+.3,'shutter',-19,.3,'Blitz'),(w(155),'pop',-18,.3,'Zeigefinger'),(w(156)+.2,'shutter',-20,.3,'Blitz'),
 # 8 Schluss: reimt auf den Hook
 (sh['s21'],'city',-36,L('s21'),'Avenue'),(w(162),'pop',-17,.3,'Daumen'),
 (sh['s22'],'freewheel',-24,w(180)-sh['s22'],'Fahrt zum Streifenwagen'),(w(172),'bell',-19,.8,'Klingel'),
 (sh['s23']+.05,'siren',-21,.8,'Blaulicht'),(w(180),'crash',-12,1.4,'Aufprall Streifenwagen'),(w(180)+.02,'metal',-15,.8,'Blech'),
 (w(181)+.1,'pop',-17,.3,'Schreck Polizist'),(IR,'hit',-18,1.0,'Kreisblende')]
S=np.zeros((N,2));cache={};HITS=[];AMBS=np.zeros((N,2))
AMB={'city','crowd','freewheel','keys','laugh2','cheer'}  # tick nach Spitze pegeln (Crest 31 dB)
for t,f,db,ln,_ in SFX:
    x=cache.get(f)
    if x is None:x=cache[f]=load(f'{D}/{f}.mp3',af='lowpass=f=7000:poles=2' if f in ('shutter','keys','freewheel','bell','beep') else None)  # tick: 37 % Energie >12 kHz -> AAC-Überschwinger
    if f in AMB:
        st=int(len(x)*(.0 if f in ('crowd','laugh2','keys','freewheel') else .15));y=x[st:][:int(ln*SR)]
        fi=.35 if f in('crowd','cheer','city') else .08;y=fade(y,fi,min(.5,ln/3));y=y/(rms(y)+1e-9)*10**((db-6)/20)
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
