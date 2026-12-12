# Tonmix Great Seal: VO + Musik (geduckt) + CC0-Geräusche auf jedem sichtbaren Ereignis -> mix.wav (-14 LUFS, 48 kHz Stereo)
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
vo=load(f'{D}/../vo/vo.wav');VO=np.zeros((N,2));VO[:min(N,len(vo))]=vo[:N]
# --- Musik: eine Spur über den ganzen Film, Ende mit dem Tinten-Kreis ausblenden ---
m=load(f'{D}/music2_1.mp3')[:N];m=m/rms(m)*10**(-25/20);M=np.zeros((N,2));M[:len(m)]=fade(m,.05,1.6)
# --- Ducking -11 dB während der Stimme ---
hop=int(.02*SR);env=np.array([rms(VO[j:j+hop]) for j in range(0,N,hop)])
act=(20*np.log10(env+1e-9)>-42).astype(float);k=int(.2/.02);act=np.convolve(act,np.ones(2*k+1),'same')>0
g=np.where(act,10**(-11/20),1.0);s=np.zeros_like(g);s[0]=g[0]
for j in range(1,len(g)):s[j]=s[j-1]+(g[j]-s[j-1])*(.35 if g[j]<s[j-1] else .06)
M*=np.repeat(s,hop)[:N][:,None]
# --- Geräusche: (Zeit, Datei, dB Spitze, Länge, Ereignis) ---
sh={x['id']:x['t0'] for x in FILM['shots']}
SFX=[(0.0,'hit',-12,2.0,'Hook-Akzent'),(sh['s02'],'phone',-16,1.0,'Hörer'),(w(15),'whoosh',-15,.4,'Snap "battery"'),
 (sh['s04'],'applause',-22,3.2,'Saal'),(w(24),'kids',-18,2.0,'Kinder jubeln'),(w(25),'pop',-14,.3,'Pop Übergabe'),
 (w(31),'thud',-12,.7,'Adler an der Wand'),(sh['s07']+.1,'steps',-20,.9,'Schritte'),(sh['s09'],'steps',-20,1.5,'Wachmann geht'),
 (w(49),'beep',-24,.25,'Detektor'),(w(51),'beep',-24,.25,'Detektor'),(w(53),'ding',-17,1.0,'"Clean."'),
 (sh['s12'],'door',-15,1.1,'Tür'),(sh['s12'],'clock',-28,3.0,'Uhr'),(sh['s13']+.2,'paper',-17,.8,'Papier'),(sh['s14']+.1,'paper',-19,.8,'Papier'),
 (sh['s15'],'static',-22,.9,'Empfänger'),(w(76),'whoosh',-15,.4,'Snap Schock'),(w(76),'hit',-14,1.5,'Schock'),
 (sh['s17'],'whoosh',-12,.4,'Whip'),(w(79),'hammer',-11,.7,'Hammer'),(w(82),'hammer',-11,.7,'Hammer'),(w(85),'hammer',-11,.7,'Hammer'),
 (w(79)+.15,'crumble',-18,.7,'Putz'),(w(85)+.15,'crumble',-16,.7,'Putz'),(sh['s18'],'crickets',-22,.9,'"Nothing."'),
 (w(89),'hammer',-11,.6,'Hammer Adler'),(w(92),'crack',-10,1.0,'Adler bricht'),(sh['s20'],'clink',-15,.8,'Kapsel'),(w(102),'whoosh',-17,.4,'Snap "pencil"'),
 (sh['s22'],'night',-22,4.2,'Straße'),(w(118),'beam',-17,1.9,'Strahl'),(sh['s24'],'beam',-21,1.0,'Röntgen'),(w(128),'zap',-15,.8,'Antenne glüht'),
 (sh['s25']+.1,'sweep',-21,1.4,'Schallringe'),(sh['s26'],'wobble',-15,1.5,'Membran'),(sh['s27'],'night',-24,3.0,'Straße'),(w(145),'sweep',-17,2.5,'Echo zurück'),
 (sh['s28'],'whoosh',-12,.4,'Whip'),(sh['s28']+.05,'tape',-13,.2,'Tonband'),(sh['s28'],'static',-24,2.6,'Abhören'),(w(158),'pop',-15,.3,'Grinsen'),
 (w(162),'zap',-17,.8,'Antenne glüht'),(sh['s30'],'night',-23,3.0,'Straße'),(sh['s30'],'beam',-23,2.5,'Strahl'),(FILM['iris']['t0'],'hit',-14,1.5,'Tinten-Kreis')]
S=np.zeros((N,2));cache={}
for t,f,db,ln,_ in SFX:
    x=cache.get(f)
    if x is None:x=cache[f]=load(f'{D}/{f}.mp3')
    mm=np.abs(x).max(1);on=int(np.argmax(mm>.3*mm.max()))
    y=x[max(0,on-int(.03*SR)):][:int(ln*SR)];y=fade(y,.005,min(.4,ln/3));y=y/(np.abs(y).max()+1e-9)*10**(db/20)
    p=max(0,int((t-.03)*SR));S[p:p+len(y)]+=y[:N-p]
mix=VO+M+S
print('Geräusche:',len(SFX),'| peaks VO/M/S',[round(float(np.abs(z).max()),2) for z in (VO,M,S)])
a=np.repeat(act,hop)[:N];db=lambda x:round(20*np.log10(rms(x)),1)
print('VO aktiv',db(VO[a]),'| Musik unter Stimme',db(M[a]),'| Musik in Pausen',db(M[~a]))
raw=f'{D}/mix_raw.wav'
subprocess.run(['ffmpeg','-v','error','-y','-f','f64le','-ar',str(SR),'-ac','2','-i','-','-c:a','pcm_s24le',raw],input=mix.tobytes(),check=True)
# loudnorm zweistufig auf -14 LUFS / -1.5 dBTP
r=subprocess.run(['ffmpeg','-hide_banner','-i',raw,'-af','loudnorm=I=-14:TP=-1.5:LRA=11:print_format=json','-f','null','-'],capture_output=True,text=True).stderr
j=json.loads(r[r.rindex('{'):r.rindex('}')+1])
af=f"loudnorm=I=-14:TP=-1.5:LRA=11:measured_I={j['input_i']}:measured_TP={j['input_tp']}:measured_LRA={j['input_lra']}:measured_thresh={j['input_thresh']}:offset={j['target_offset']}:linear=true"
subprocess.run(['ffmpeg','-v','error','-y','-i',raw,'-af',af,'-ar','48000','-c:a','pcm_s16le',f'{D}/mix.wav'],check=True)
r=subprocess.run(['ffmpeg','-hide_banner','-i',f'{D}/mix.wav','-af','ebur128=peak=true','-f','null','-'],capture_output=True,text=True).stderr
print('\n'.join(l for l in r.splitlines()[-12:] if 'I:' in l or 'Peak:' in l or 'LRA:' in l))
json.dump([dict(t=round(t,2),file=f,db=db_,event=e) for t,f,db_,ln,e in SFX],open(f'{D}/sfx_cues.json','w'),indent=1)
