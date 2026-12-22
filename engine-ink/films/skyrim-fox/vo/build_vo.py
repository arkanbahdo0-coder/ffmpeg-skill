# Aufnahme 1,28-fach schneller, lange Pausen gestaucht (Rest-Anteil als Argument) -> vo.flac
import numpy as np,soundfile as sf,subprocess,sys,os
subprocess.run(['ffmpeg','-v','error','-y','-i','take1.mp3','-ac','1','-ar','44100','-af','asetrate=44100*1.28,aresample=44100','raw.flac'],check=True);x,s=sf.read('raw.flac');os.remove('raw.flac');K=float(sys.argv[1])
w=int(.01*s);e=np.array([np.sqrt((x[i:i+w]**2).mean()) for i in range(0,len(x)-w,w)]);q=e<max(e)*.02;o=[];i=0;pz=[]
while i<len(q):
    j=i
    while j<len(q) and q[j]==q[i]:j+=1
    n=j-i;g=x[i*w:j*w]
    if q[i] and i==0:g=g[-int(.03*s):]
    elif q[i] and j==len(q):g=g[:int(.12*s)]
    elif q[i] and n>24:pz.append(n/100);L=int((.24+K*(n*.01-.24))*s);g=np.concatenate([g[:L//2],g[-(L-L//2):]])
    o.append(g);i=j
y=np.concatenate(o);sf.write('vo.flac',y,s);print('Länge vorher',round(len(x)/s,2),'nachher',round(len(y)/s,2),'längste Pausen',sorted(pz)[-6:])
