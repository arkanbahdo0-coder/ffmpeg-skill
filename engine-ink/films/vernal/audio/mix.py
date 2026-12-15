# Tonmix Vernal (Vorlage Chicago): VO + eigener Tone.js-Beat (score_tone.js, ohne matchering: die Ukulele-Referenz passt nicht zu Hip-Hop), 8 dB Ducking + CC0-Geräusche auf jedem sichtbaren Ereignis -> mix_raw.wav
# Aufruf: MUSIC=tone python3 mix.py ; danach loudness.py mix_raw_tone.wav -I -14 --tp -3 -o mix.wav (AAC hebt den True Peak um bis zu 2 dB)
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
 # 1 Hook: Packen, Behauptung, Gelächter
 (0.0,'tape',-22,sh['s02']-.1,'Packpapier'),(sh['s02'],'crowd',-34,seg('s02','s03'),'Stadt hört zu (1. Auftritt)'),(w(13),'pop',-19,.3,'Behauptung'),
 (w(19),'laugh2',-21,seg('s04','s04')+.3,'Gelächter'),(w(21),'pop',-15,.3,'Lachen platzt'),
 # 2 Rückblende 1916
 (sh['s05'],'whoosh',-17,.5,'Schnitt in die Totale'),(sh['s05'],'birds',-34,L('s05'),'Wind über der Ebene (1. Auftritt)'),
 (sh['s06']+.2,'paper',-11,.6,'Bauplan'),(w(45),'pop',-18,.3,'Ziegel'),
 (sh['s07'],'wind',-37,L('s07'),'Wind an der Ziegelei'),(w(48),'bricks',-18,1.2,'Ziegelstapel'),
 (sh['s08'],'horses',-31,L('s08'),'Frachtwagen'),(sh['s08']+.3,'paper',-11,.5,'Schild'),(w(59),'pop',-17,.3,'Schreck: vierfach'),
 # 3 Paketpost
 (w(70),'paper',-11,.6,'Aushang'),(w(77),'pop',-18,.3,'fünfzig'),(w(79),'pop',-19,.3,'Grinsen'),
 (sh['s11'],'tape',-28,L('s11'),'Einpacken'),(w(92),'bricks',-18,.8,'zehn Ziegel'),(w(95),'crate',-16,.5,'Kiste zu'),
 (sh['s12'],'whoosh',-22,.5,'Reveal'),(w(99)+.1,'stamp',-17,.6,'Stempel'),(w(101),'stamp',-18,.6,'Stempel'),(w(103),'stamp',-17,.6,'Stempel'),
 (sh['s13'],'crowd',-37,L('s13'),'Post, leise'),(w(113),'crate',-16,.5,'Kiste abgestellt'),(w(110),'pop',-19,.3,'Schweiß'),
 # 4 Reise
 (sh['s14'],'train',-24,L('s14'),'Schmalspurbahn'),(sh['s15'],'horses',-26,L('s15'),'Postwagen am Berg'),
 # 5 Telegramm
 (w(135),'telegraph',-21,2.0,'Telegramm'),(sh['s17'],'paper',-11,.5,'Telegramm hochgehalten'),(w(142),'thud',-17,.4,'zweihundert'),
 # 6 Nachbarn
 (sh['s18'],'crowd',-33,L('s18'),'Schlange'),(w(156),'crate',-16,.5,'Anteil'),(w(162),'pen',-18,1.2,'Unterschrift'),(w(164),'stamp',-18,.6,'Stempel'),
 # 7 Bank + Schluss
 (sh['s20'],'cheer',-27,L('s20'),'Jubel, sauber einsetzend'),(w(172),'bricks',-18,.6,'Ziegel'),(w(175),'bricks',-18,.6,'Ziegel'),
 (w(186),'pop',-19,.3,'Postmeister'),(w(189),'paper',-11,.5,'neue Regel'),
 (sh['s22'],'birds',-37,END-sh['s22'],'Wind leise'),(w(193),'pop',-18,.3,'Grinsen'),(IR,'hit',-18,1.0,'Kreisblende')]
S=np.zeros((N,2));cache={};HITS=[];AMBS=np.zeros((N,2))
AMB={'birds','crowd','wind','horses','train','tape','laugh2','cheer','telegraph'}  # tick nach Spitze pegeln (Crest 31 dB)
for t,f,db,ln,_ in SFX:
    x=cache.get(f)
    if x is None:x=cache[f]=load(f'{D}/{f}.mp3',af='lowpass=f=9000:poles=2' if f=='tick' else None)  # tick: 37 % Energie >12 kHz -> AAC-Überschwinger
    if f in AMB:
        st=int(len(x)*(.0 if f in ('crowd','tape','laugh2','telegraph') else .15));y=x[st:][:int(ln*SR)]
        fi=.35 if f in('crowd','cheer','train','horses') else .12;y=fade(y,fi,min(.5,ln/3));y=y/(rms(y)+1e-9)*10**((db-6)/20)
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
