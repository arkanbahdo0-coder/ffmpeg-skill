# Tonmix City-Cine (ohne Stimme): Tone.js-Groove (score_tone.wav) + CC0-Geräusche aus sfx-kit auf jedem sichtbaren Ereignis -> mix.wav (−14 LUFS, −1 dBTP).
# Zeiten aus storyboard.json (Beat-Start + Ereignis). Schreibt music_only.wav / sfx_only.wav (für qa_short) und sfx_cues.json.
import numpy as np, subprocess, os, json
D=os.path.dirname(os.path.abspath(__file__));SR=48000;KIT='/home/user/arkanbahdo0-coder/sfx-kit/sounds'
FILM=json.load(open(f'{D}/../film.json'));END=FILM['duration'];N=int(END*SR);T={s['id']:s['t0'] for s in FILM['shots']}
def load(f):r=subprocess.run(['ffmpeg','-v','error','-i',f,'-ac','2','-ar',str(SR),'-f','f32le','-'],capture_output=True,check=True);return np.frombuffer(r.stdout,np.float32).reshape(-1,2).astype(np.float64)
def rms(x):return np.sqrt(np.mean(x**2)+1e-12)
def wr(x,f):subprocess.run(['ffmpeg','-v','error','-y','-f','f32le','-ar',str(SR),'-ac','2','-i','-',f],input=x.astype(np.float32).tobytes(),check=True)
m=load(f'{D}/score_tone.wav');M=np.zeros((N,2));M[:min(N,len(m))]=m[:N];M*=10**(-20/20)/rms(M)
# Laufschritte: Schrittfrequenz aus der Rennstrecke (b02: 10,5 m in 2,3 s, Schritt ≈ 0,92 m)
steps=[T['b02']+.1+k*.2 for k in range(11)]
CUES=[(T['b01']+.1,'whooshes/whoosh-slow-soft.wav',-16,'Kran über der Stadt'),(T['b02']-.45,'reverse-whooshes/reverse-whoosh-short-soft.wav',-20,'Sog in den Schnitt'),
  (T['b02'],'whooshes/whoosh-fast-medium.wav',-18,'Schnitt auf die Mitfahrt')]+[(t,'impacts/impact-light-soft.wav',-30,'Schritt') for t in steps]+[
  (T['b03']+.42,'bounce-spin-zoom/move-spring.wav',-16,'Absprung'),(T['b03']+1.05,'impacts/impact-medium-firm.wav',-12,'Landung'),(T['b03']+1.05,'booms-and-bass/boom-hit-soft.wav',-16,'Landung Tiefe'),
  (T['b04']+.3,'mechanical/mechanical-latch-light.wav',-14,'Tür entriegelt'),(T['b04']+.45,'foley/foley-plastic-slide.wav',-20,'Tür schwingt auf'),
  (T['b05'],'mechanical/mechanical-lock-heavy.wav',-13,'Tür zu'),(T['b05']+1.0,'reverse-whooshes/reverse-whoosh-medium-strong.wav',-18,'Sog vor dem Schock'),(T['b05']+1.4,'booms-and-bass/boom-hit-medium.wav',-11,'Schock'),
  (T['b06'],'booms-and-bass/bass-rumble-long.wav',-14,'Motor startet'),(T['b06']+.3,'whooshes/whoosh-slow-hard.wav',-15,'Auto fährt los'),(T['b06']+.4,'risers-and-fallers/riser-2s-soft.wav',-22,'Kran hoch'),
  (T['b07']-.4,'risers-and-fallers/faller-2s-soft.wav',-20,'Überblendung in die Nacht')]
S=np.zeros((N,2));cues=[]
for t,f,db,ev in CUES:
    x=load(f'{KIT}/{f}');x*=10**(db/20)/max(np.abs(x).max(),1e-9);a=int(max(0,t-.03)*SR);n=min(len(x),N-a)
    if n>0:S[a:a+n]+=x[:n];cues.append(dict(t=round(t,3),file=f,db=db,dur=round(len(x)/SR,2),event=ev,kind='hit'))
wr(M,f'{D}/music_only.wav');wr(S,f'{D}/sfx_only.wav');wr(M+S,f'{D}/mix_raw.wav');json.dump(cues,open(f'{D}/sfx_cues.json','w'),indent=1,ensure_ascii=False)
subprocess.run(['ffmpeg','-v','error','-y','-i',f'{D}/mix_raw.wav','-af','loudnorm=I=-14:TP=-1.5:LRA=11','-ar',str(SR),f'{D}/mix.wav'],check=True)
print('cues',len(cues))
