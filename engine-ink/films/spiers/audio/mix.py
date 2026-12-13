# Tonmix Spiers: VO + CC0-Musik (Ukulele #830500, geloopt, 8 dB Ducking) + CC0-Geräusche auf jedem sichtbaren Ereignis -> mix_raw.wav
# Danach: loudness.py mix_raw.wav -I -14 --tp -1 -o mix.wav
# Regel (Jack/Smoot): breitbandige Teppiche (Flughafen, Kabine, Jet) nur beim ersten Auftritt voll, danach ein anderer, leiserer Sound.
import numpy as np, subprocess, os, json
D=os.path.dirname(os.path.abspath(__file__)); SR=48000
MUS=os.environ.get('MUSIC','');CODE=MUS in('code','tone');MFILE={'code':'score_code.wav','tone':'score_tone_matched.wav'}.get(MUS);PB=os.environ.get('PB')=='1';DIP=os.environ.get('DIP')=='1'
SUF=(('_'+MUS) if CODE else '')+('_pb' if PB else '')+('_dip' if DIP else '')
W=json.load(open(f'{D}/../vo/vo_words.json'))['words'];w=lambda i:W[i]['start']
FILM=json.load(open(f'{D}/../film.json'));END=FILM['duration'];N=int(END*SR)
def load(f):
    r=subprocess.run(['ffmpeg','-v','error','-i',f,'-ac','2','-ar',str(SR),'-f','f32le','-'],capture_output=True,check=True)
    return np.frombuffer(r.stdout,np.float32).reshape(-1,2).astype(np.float64)
def rms(x): return np.sqrt(np.mean(x**2)+1e-12)
def fade(x,fi,fo):
    x=x.copy();n=len(x);a=min(int(fi*SR),n);b=min(int(fo*SR),n)
    if a: x[:a]*=np.linspace(0,1,a)[:,None]
    if b: x[n-b:]*=np.linspace(1,0,b)[:,None]
    return x
vo=load(f'{D}/../vo/vo.flac');VO=np.zeros((N,2));VO[:min(N,len(vo))]=vo[:N]
# Musik: Schleife mit 0,4-s-Überblendung
m0=load(f'{D}/music.mp3');X=int(.4*SR);r=np.linspace(0,1,X)[:,None];parts=[m0[:-X]]
while sum(len(p) for p in parts)<N+SR:
    prev=parts[-1];parts[-1]=prev;parts.append(np.concatenate([m0[-X:]*(1-r)+m0[:X]*r,m0[X:-X]]))
m=np.concatenate(parts)[:N]
if CODE:  # Musik aus Code (score_code.py), keine Schleife
    c=load(f'{D}/{MFILE}');m=np.zeros((N,2));m[:min(N,len(c))]=c[:N]
m=m/rms(m)*10**(-24/20);M=fade(m,.05,1.8)
hop=int(.02*SR);env=np.array([rms(VO[j:j+hop]) for j in range(0,N,hop)])
act=(20*np.log10(env+1e-9)>-42).astype(float);k=int(.2/.02);act=np.convolve(act,np.ones(2*k+1),'same')>0
DUCK=8;g=np.where(act,10**(-DUCK/20),1.0);s=np.zeros_like(g);s[0]=g[0]
for j in range(1,len(g)):s[j]=s[j-1]+(g[j]-s[j-1])*(.35 if g[j]<s[j-1] else .06)
M=M*np.repeat(s,hop)[:N][:,None]
sh={x['id']:x['t0'] for x in FILM['shots']};se={x['id']:x['t1'] for x in FILM['shots']}
L=lambda i:se[i]-sh[i];seg=lambda a,b:se[b]-sh[a]
IR=FILM['iris']['t0']
SFX=[
 # 1 Hook: Frachtraum (Kabinenbrummen zum ersten Mal voll), Karte
 (0.0,'cabin',-32,L('s01'),'Frachtraum-Brummen (1. Auftritt)'),(w(2),'pop',-17,.3,'Grinsen'),
 (sh['s02'],'whoosh',-13,.4,'Whip zur Karte'),(sh['s02']+.15,'paper',-24,.6,'Karte'),(w(8),'ding',-24,.6,'Route erreicht Australien'),
 (sh['s03'],'airport',-31,seg('s03','s04'),'Flughafen London (1. Auftritt)'),(sh['s03']+.2,'fog',-26,2.0,'Nebelhorn fern'),(w(10),'thud',-22,.4,'Schulterzucken'),
 (w(16),'whoosh',-16,.4,'Snap'),(w(16),'pop',-15,.3,'Kopf aus der Kiste'),
 # 2 Setup: Wohnung
 (w(21),'whoosh',-19,.4,'Speer schwingen'),(sh['s06'],'wind',-37,L('s06'),'Wind am Fenster'),(sh['s06']+.4,'fog',-34,1.8,'Nebelhorn leise'),
 (sh['s07']+.05,'page',-20,.8,'Zeitung'),(w(31),'hit',-21,.9,'INJURED'),
 (w(36),'moth',-20,1.2,'Motte aus der Börse'),(w(38),'pop',-17,.3,'Schreck'),
 (sh['s09']+.1,'ding',-27,.6,'Foto'),(w(44),'paper',-21,1.0,'Kreis im Kalender'),(w(47),'pop',-19,.3,'Kuchen erscheint'),
 # 3 Plan: Vorfeld (zweiter Auftritt: Wind statt Flughafen-Teppich)
 (sh['s11'],'wind',-37,seg('s11','s13'),'Wind Vorfeld leise'),(sh['s11']+.1,'steps',-19,L('s11'),'Schritte mit Wagen'),
 (w(56),'paper',-20,.6,'Frachtbrief'),(w(59),'pop',-16,.3,'Idee'),(w(66),'pop',-17,.3,'Daumen'),
 (w(71),'hammer',-16,1.6,'Hammer'),(w(73),'hammer',-17,1.4,'Hammer'),(w(74),'ding',-25,.5,'Kiste fertig'),
 (w(75)+.25,'thud',-17,.5,'Reg steigt ein'),(w(80),'paper',-26,.4,'Wasserflasche'),(w(81),'pop',-17,.3,'Grinsen'),
 (w(84),'spray',-19,1.4,'Schablone PERTH'),
 # 4 Folge: Nebel, Bombay
 (sh['s17'],'fog',-30,2.5,'Nebelhorn'),(w(91),'tick',-22,w(95)-w(91)+.3,'Uhr rast'),
 (sh['s18'],'whoosh',-13,.4,'Whip nach Bombay'),(sh['s18'],'cicada',-30,seg('s18','s19'),'Hitze-Zikaden'),
 (w(105)+.2,'thud',-14,.6,'Kiste kippt'),(w(106),'pop',-19,.3,'auf dem Kopf'),
 # 5 Mechanismus: Frachtraum (zweiter Auftritt: Wind statt Kabine), Flug
 (sh['s20'],'wind',-38,L('s20'),'Frachtraum leise'),(w(111),'creak',-17,2.0,'Tür von innen'),(w(113),'pop',-18,.3,'Reg schaut raus'),
 (sh['s21'],'jet',-23,L('s21')+.4,'Flugzeug über Wolken (1. Auftritt)'),
 (sh['s22'],'wind',-38,seg('s22','s23'),'Frachtraum leise'),(w(120),'steps',-19,w(125)-w(120),'Reg steigt aus'),
 (w(127),'groan',-25,1.0,'Strecken'),(w(128),'pop',-17,.3,'Grinsen'),
 # 6 Ankunft
 (sh['s24'],'whoosh',-13,.4,'Whip zur Karte'),(w(130),'tick',-24,w(132)-w(130)+.4,'Stunden zählen'),(w(132),'ding',-22,.7,'63'),
 (sh['s25'],'whoosh',-18,1.0,'Landeanflug leise'),(w(136)-.1,'thud',-17,.5,'Aufsetzen'),
 (sh['s26'],'night',-30,seg('s26','s27'),'Schuppen nachts'),(w(138),'groan',-18,1.2,'Fluchen'),(w(139),'pop',-16,.3,'Schreck'),
 (w(147),'saw',-19,w(153)-w(147)+.2,'Sägen'),(w(153)+.1,'thud',-20,.4,'Brett fällt'),
 (w(154),'truck',-25,3.5,'Laster'),(sh['s28'],'steps',-21,L('s28'),'Schritte Straße'),
 (sh['s29'],'whoosh',-22,.5,'Überblendung'),(w(157)+.05,'creak',-20,1.4,'Haustür'),(w(160),'applause',-37,se['s29']-w(160),'Jubel Geburtstag'),(w(161),'pop',-16,.3,'Tochter springt'),
 # 7 Pointe
 (sh['s30']+.1,'paper',-21,.6,'Rechnung'),(w(173),'whoosh',-16,.4,'Snap'),(w(173),'hit',-20,.9,'C.O.D.'),
 (w(178),'pop',-17,.3,'Erstaunen'),
 (sh['s33'],'applause',-38,END-sh['s33'],'Geburtstag leise'),(IR,'hit',-18,1.4,'Tinten-Kreis')]
S=np.zeros((N,2));cache={};HITS=[];AMBS=np.zeros((N,2))
AMB={'cabin','airport','wind','cicada','night','jet','applause','truck','tick','saw'}
for t,f,db,ln,_ in SFX:
    x=cache.get(f)
    if x is None:x=cache[f]=load(f'{D}/{f}.mp3')
    if f in AMB:
        st=int(len(x)*(.0 if f in ('applause','jet','truck','saw','tick') else .15));y=x[st:][:int(ln*SR)]
        fi=.35 if f=='applause' else .12;y=fade(y,fi,min(.5,ln/3));y=y/(rms(y)+1e-9)*10**((db-6)/20)
    else:
        mm=np.abs(x).max(1);on=int(np.argmax(mm>.3*mm.max()))
        y=x[max(0,on-int(.03*SR)):][:int(ln*SR)];y=fade(y,.005,min(.4,ln/3))
        if PB:  # pedalboard (GPL-3, nur als Werkzeug): Praesenz + Kompression, damit kurze Geraeusche sich gegen Teppiche durchsetzen
            from pedalboard import Pedalboard,HighpassFilter,PeakFilter,Compressor
            y=Pedalboard([HighpassFilter(140),PeakFilter(3200,4,1.0),Compressor(threshold_db=-24,ratio=4,attack_ms=2,release_ms=90)])(y.T.astype(np.float32),SR).T.astype(np.float64)
        y=y/(np.abs(y).max()+1e-9)*10**(db/20);HITS.append((t,len(y)/SR))
    p=max(0,int((t-.03)*SR));(AMBS if f in AMB else S)[p:p+len(y)]+=y[:N-p]
if DIP:  # Teppiche 4 dB unter jedem kurzen Geraeusch absenken (20 ms rein, 250 ms raus)
    g=np.ones(N)
    for t,l in HITS:
        a=max(0,int((t-.05)*SR));b=min(N,int((t+min(l,.35))*SR));g[a:b]=np.minimum(g[a:b],10**(-4/20))
    k=int(.12*SR);g=np.convolve(g,np.ones(k)/k,'same');AMBS*=g[:,None]
S=S+AMBS
S=np.tanh(S/.45)*.45
mix=VO+M+S
a=np.repeat(act,hop)[:N];dbf=lambda x:round(20*np.log10(rms(x)),1)
print('Geräusche:',len(SFX),'| peaks VO/M/S',[round(float(np.abs(z).max()),2) for z in (VO,M,S)])
print('VO aktiv',dbf(VO[a]),'| Musik unter Stimme',dbf(M[a]),'| Musik in Pausen',dbf(M[~a]),'| SFX',dbf(S))
subprocess.run(['ffmpeg','-v','error','-y','-f','f64le','-ar',str(SR),'-ac','2','-i','-','-c:a','pcm_s24le',f'{D}/mix_raw{SUF}.wav'],input=mix.tobytes(),check=True)
for nm,z in (('music_only',M),('sfx_only',S)):
    subprocess.run(['ffmpeg','-v','error','-y','-f','f64le','-ar',str(SR),'-ac','2','-i','-','-c:a','pcm_s16le',f'{D}/{nm}{SUF}.wav'],input=z.tobytes(),check=True)
json.dump([dict(t=round(t,2),file=f,db=db_,event=e) for t,f,db_,ln,e in SFX],open(f'{D}/sfx_cues.json','w'),indent=1)
