# Tonmix Jack: VO + Banjo-Musik (geduckt) + CC0-Geräusche auf jedem sichtbaren Ereignis -> mix_raw.wav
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
m=load(f'{D}/music_0.mp3')[:N];m=m/rms(m)*10**(-25/20);M=np.zeros((N,2));M[:len(m)]=fade(m,.05,1.6)
hop=int(.02*SR);env=np.array([rms(VO[j:j+hop]) for j in range(0,N,hop)])
act=(20*np.log10(env+1e-9)>-42).astype(float);k=int(.2/.02);act=np.convolve(act,np.ones(2*k+1),'same')>0
g=np.where(act,10**(-11/20),1.0);s=np.zeros_like(g);s[0]=g[0]
for j in range(1,len(g)):s[j]=s[j-1]+(g[j]-s[j-1])*(.35 if g[j]<s[j-1] else .06)
M*=np.repeat(s,hop)[:N][:,None]
sh={x['id']:x['t0'] for x in FILM['shots']};se={x['id']:x['t1'] for x in FILM['shots']}
L=lambda i:se[i]-sh[i]
coin=[w(163)+(w(166)-w(163))*(i+1)/5 for i in range(5)]
SFX=[(0.0,'chug',-19,L('s01'),'Zug fährt vorbei'),(0.0,'wind',-30,L('s01'),'Wind Karoo'),(w(5),'lever',-16,.6,'Weiche stellt um'),
 (w(6),'lever',-11,.6,'Jack zieht Hebel 2'),(w(7),'pop',-16,.3,'Grinsen'),(w(14),'whoosh',-15,.4,'Snap "job"'),(w(14),'pop',-14,.3,'Jack jubelt'),
 (sh['s04'],'wind',-26,L('s04'),'Totale Karoo'),(sh['s04'],'rumble',-33,L('s04'),'Zug fern'),
 (sh['s05'],'rumble',-26,L('s05'),'Wide fährt auf dem Dach'),(sh['s05'],'wind',-24,L('s05'),'Fahrtwind'),
 (w(24),'whoosh',-14,.5,'Ausrutschen'),(w(24),'hit',-15,1.2,'Schock'),(sh['s07'],'rumble',-25,L('s07'),'Räder rollen vorbei'),(w(29),'thud',-16,.6,'Aufprall'),
 (sh['s08'],'knife',-18,L('s08'),'Schnitzen'),(w(38),'pop',-15,.3,'Stolz'),(w(38),'ding',-21,.8,'Stellwerk'),
 (sh['s10'],'crowd',-21,L('s10')+L('s11'),'Markt'),(sh['s10']+.6,'moo',-21,1.4,'Ochse'),(w(46),'pop',-16,.3,'Wide entdeckt Jack'),
 (sh['s12'],'cart',-16,L('s12'),'Ochsenwagen rollt'),(sh['s12'],'crowd',-24,L('s12')+L('s13')+L('s14'),'Markt'),(w(48),'moo',-17,1.6,'Ochse muht'),
 (w(54),'whoosh',-15,.4,'Snap "Jack"'),(w(54),'monkey',-22,.6,'Pavian-Ruf'),(w(56),'coins',-15,.8,'Münze'),(w(57),'pop',-15,.3,'Freude'),
 (sh['s15'],'wind',-25,L('s15'),'Morgen'),(sh['s16'],'cart',-18,L('s16'),'Rollbrett'),(sh['s16']+.2,'steps',-21,min(1.5,L('s16')),'Jack schiebt'),
 (w(70),'lever',-11,.6,'Hebel 3'),(w(71),'pop',-16,.3,'Grinsen'),(w(73),'lever',-13,.6,'Signalflügel fällt'),
 (sh['s19'],'rumble',-29,L('s19')+L('s20'),'Zug rollt'),(sh['s20']+.5,'lever',-17,.5,'Jack am Hebel'),(w(89),'whoosh',-14,.4,'Snap Schock'),(w(89),'hit',-15,1.2,'Schock'),
 (sh['s22']+.05,'paper',-13,.8,'Brief fällt'),(w(94),'stamp',-9,.6,'Faust auf Tisch'),(w(94),'whoosh',-17,.4,'Snap'),(w(94),'hit',-18,1.0,'Explosion'),
 (w(97),'whoosh',-16,.4,'Snap "railway"'),(w(102),'thud',-14,.7,'Gefeuert'),
 (sh['s26'],'whoosh',-12,.4,'Whip'),(sh['s27']+.2,'ding',-22,.6,'Fragezeichen'),
 (sh['s28'],'rumble',-27,L('s28'),'Zug nähert sich'),(w(117),'whistle',-14,.9,'Pfiff'),(w(125),'lever',-16,.6,'Weiche'),(w(133),'pop',-15,.3,'Daumen hoch'),
 (w(134),'whistle',-12,.4,'Pfiff 1'),(w(135),'whistle',-12,.4,'Pfiff 2'),(w(136),'lever',-10,.6,'Hebel 2'),
 (w(138),'whistle',-12,.3,'Pfiff 1'),(w(139),'whistle',-12,.3,'Pfiff 2'),(sh['s33']+1.05,'whistle',-12,.2,'Pfiff 3'),(sh['s33']+1.25,'whistle',-12,.2,'Pfiff 4'),
 (sh['s34'],'steps',-17,1.5,'Jack rennt'),(sh['s34']+.2,'clink',-19,.6,'Schlüssel'),
 (sh['s35'],'steps',-20,1.0,'Inspektor kommt'),(sh['s35']+1.0,'paper',-21,.6,'Klemmbrett'),
 (w(153),'whistle',-13,.5,'Pfiff'),(w(155),'whistle',-13,.5,'Pfiff'),(sh['s36']+2.0,'whistle',-14,.4,'Pfiff'),
 (w(156),'lever',-11,.5,'Hebel 4'),(w(157),'lever',-11,.5,'Hebel 1'),(w(158),'pop',-14,.3,'Daumen'),(w(158),'ding',-19,.8,'Richtig'),
 (w(161),'pop',-15,.3,'Eingestellt'),(w(161),'ding',-21,.8,'Eingestellt'),
 *[(c,'coins',-16,.6,f'Münze {i+1}') for i,c in enumerate(coin)],
 (sh['s40']+.1,'bottle',-14,.5,'Flasche'),
 (sh['s41'],'rumble',-30,L('s41'),'Zug im Abendlicht'),(sh['s41'],'wind',-27,L('s41')+L('s42'),'Abendwind'),(w(177),'whistle',-22,.8,'Pfiff fern'),
 (w(184),'lever',-15,.6,'Letzter Hebel'),(FILM['iris']['t0'],'hit',-15,1.4,'Tinten-Kreis')]
S=np.zeros((N,2));cache={}
AMB={'chug','rumble','wind','crowd','cart','knife'}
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
