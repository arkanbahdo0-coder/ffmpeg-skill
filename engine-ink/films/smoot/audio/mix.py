# Tonmix Smoot: VO + Nutzer-Musik (geduckt, geloopt) + CC0-Geräusche auf jedem sichtbaren Ereignis -> mix_raw.wav
# Danach: loudness.py mix_raw.wav -I -14 --tp -1 -o mix.wav  (zweistufig, linear)
import numpy as np, subprocess, os, json
D=os.path.dirname(os.path.abspath(__file__)); SR=48000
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
m0=load(f'{D}/music_user.wav')  # Musik vom Nutzer (57 s): bei 54 s per 0,5-s-Überblendung auf 30 s zurück (gemessen ähnlichste Stelle)
X=int(.5*SR);A=int(54*SR);B=int(30*SR);r=np.linspace(0,1,X)[:,None]
m0=np.concatenate([m0[:A],m0[A:A+X]*(1-r)+m0[B:B+X]*r,m0[B+X:]])
m=np.concatenate([m0]*(N//len(m0)+1))[:N];m=m/rms(m)*10**(-21/20);M=np.zeros((N,2));M[:len(m)]=fade(m,.05,1.6)
hop=int(.02*SR);env=np.array([rms(VO[j:j+hop]) for j in range(0,N,hop)])
act=(20*np.log10(env+1e-9)>-42).astype(float);k=int(.2/.02);act=np.convolve(act,np.ones(2*k+1),'same')>0
g=np.where(act,10**(-11/20),1.0);s=np.zeros_like(g);s[0]=g[0]
for j in range(1,len(g)):s[j]=s[j-1]+(g[j]-s[j-1])*(.35 if g[j]<s[j-1] else .06)
M*=np.repeat(s,hop)[:N][:,None]
sh={x['id']:x['t0'] for x in FILM['shots']};se={x['id']:x['t1'] for x in FILM['shots']}
L=lambda i:se[i]-sh[i]
seg=lambda a,b:se[b]-sh[a]
SFX=[
 # Brücke Nacht: leise Stadt + Wasser als durchgehende Betten je Abschnitt
 (0.0,'night',-32,seg('s01','s02'),'Stadt nachts'),(0.0,'river',-33,seg('s01','s02'),'Fluss'),
 (w(2),'brush',-17,3.0,'Pinselstrich Kopflinie'),(w(9),'pop',-16,.3,'Lächeln'),
 (sh['s03'],'whoosh',-12,.4,'Whip'),(sh['s03']+.1,'steps',-22,L('s03'),'Auftritt'),(sh['s03'],'applause',-41,seg('s03','s04'),'Saal'),
 (w(18),'whoosh',-16,.4,'Snap'),(w(18),'pop',-15,.3,'Jubel'),(w(18),'applause',-34,2.6,'Applaus'),
 (sh['s05']+.3,'paper',-24,.6,'Klemmbrett'),(w(25),'chalk',-16,1.4,'Kreide'),(w(28),'chalk',-14,2.2,'Kreide'),
 (sh['s08']+.15,'tape',-15,1.2,'Maßband'),(w(33),'thud',-17,.5,'Nein'),(w(33),'pop',-17,.3,'Schreck'),
 (w(37),'whoosh',-15,.4,'Snap Person'),(w(37),'pop',-15,.3,'Schreck'),(w(44),'pop',-19,.3,'Grinsen'),
 (w(47)-.2,'marker',-15,.8,'Strich 5\'7"'),(w(47),'ding',-21,.7,'Größe'),
 (sh['s13'],'night',-32,seg('s13','s28'),'Stadt nachts'),(sh['s13'],'river',-32,seg('s13','s28'),'Fluss'),
 (w(50),'thud',-15,.6,'Hinlegen'),(w(53),'brush',-15,2.6,'Linie malen'),(w(59)+.15,'groan',-21,.8,'Aufstehen'),
 (sh['s16'],'steps',-17,w(66)-sh['s16'],'Schritte'),(w(67)+.3,'thud',-17,.6,'Hinlegen'),(sh['s17'],'steps',-23,1.0,'Bruder'),
 (sh['s18'],'whoosh',-21,.8,'Kranfahrt'),(w(74),'brush',-15,2.0,'Zahl malen'),(w(76),'ding',-22,.6,'Zahl fertig'),
 (sh['s20'],'wind',-31,seg('s20','s21'),'Nachtwind'),(w(80),'groan',-16,1.2,'Kann nicht mehr'),(w(82),'thud',-18,.5,'Zurückfallen'),
 (w(87),'whoosh',-17,.4,'Hochheben'),(w(88),'pop',-16,.3,'Überrascht'),(w(90),'thud',-15,.6,'Ablegen'),
 (sh['s24'],'steps',-16,L('s24'),'Tragen'),(w(99),'paper',-18,.6,'Klemmbrett'),(w(99),'pop',-15,.3,'Ausruf'),
 (w(100),'whoosh',-19,.8,'Kranfahrt'),(w(100),'ding',-13,1.0,'Ergebnis'),(w(109),'brush',-19,.5,'Ohr'),(w(109),'pop',-16,.3,'Grinsen'),
 # Tag: Verkehr
 (sh['s29'],'traffic',-25,seg('s29','s34'),'Verkehr Tag'),(sh['s29']+.48*L('s29'),'whoosh',-15,.7,'Auto fährt vorbei'),
 (w(119),'siren',-19,2.0,'Sirene'),(w(122),'door',-15,.6,'Autotür'),(w(122)+.2,'steps',-21,1.0,'Polizist'),(w(126),'ding',-21,.6,'180'),
 (w(130),'marker',-17,.8,'Notiz'),(w(132),'whoosh',-16,.4,'Snap'),(w(132),'pop',-15,.3,'Aha'),
 (w(141),'brush',-15,4.0,'Neu malen'),(w(146),'pop',-15,.3,'Daumen'),
 (sh['s35'],'page',-14,.8,'Seite'),(w(151),'marker',-14,1.6,'Textmarker'),
 (sh['s37'],'whoosh',-12,.4,'Whip'),(sh['s37']+.1,'steps',-20,w(157)-sh['s37'],'Auftritt'),(sh['s37'],'applause',-40,seg('s37','s38'),'Saal'),
 (sh['s39'],'whoosh',-12,.4,'Whip'),(w(174),'applause',-34,3.0,'Applaus'),(w(174),'pop',-15,.3,'Jubel'),
 (sh['s40'],'night',-31,L('s40'),'Stadt nachts'),(sh['s40'],'river',-31,L('s40'),'Fluss'),(w(177)+.35,'thud',-18,.6,'Hinlegen'),(w(182),'pop',-16,.3,'Lächeln'),
 (FILM['iris']['t0'],'hit',-15,1.4,'Tinten-Kreis')]
S=np.zeros((N,2));cache={}
AMB={'night','river','wind','traffic','applause'}
for t,f,db,ln,_ in SFX:
    x=cache.get(f)
    if x is None:x=cache[f]=load(f'{D}/{f}.mp3')
    if f in AMB:y=x[int(len(x)*.15):][:int(ln*SR)];y=fade(y,.15,min(.4,ln/3));y=y/(rms(y)+1e-9)*10**((db-6)/20)
    else:
        mm=np.abs(x).max(1);on=int(np.argmax(mm>.3*mm.max()))
        y=x[max(0,on-int(.03*SR)):][:int(ln*SR)];y=fade(y,.005,min(.4,ln/3));y=y/(np.abs(y).max()+1e-9)*10**(db/20)
    p=max(0,int((t-.03)*SR));S[p:p+len(y)]+=y[:N-p]
S=np.tanh(S/.45)*.45
mix=VO+M+S
print('Geräusche:',len(SFX),'| peaks VO/M/S',[round(float(np.abs(z).max()),2) for z in (VO,M,S)])
a=np.repeat(act,hop)[:N];db=lambda x:round(20*np.log10(rms(x)),1)
print('VO aktiv',db(VO[a]),'| Musik unter Stimme',db(M[a]),'| Musik in Pausen',db(M[~a]),'| SFX',db(S))
subprocess.run(['ffmpeg','-v','error','-y','-f','f64le','-ar',str(SR),'-ac','2','-i','-','-c:a','pcm_s24le',f'{D}/mix_raw.wav'],input=mix.tobytes(),check=True)
json.dump([dict(t=round(t,2),file=f,db=db_,event=e) for t,f,db_,ln,e in SFX],open(f'{D}/sfx_cues.json','w'),indent=1)
