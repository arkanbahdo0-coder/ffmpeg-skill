# Zwei Aufnahmen 1,28-fach schneller, Pausen gekürzt, Zusatz vor "Then, nearly twenty years later" eingesetzt -> vo.flac
import numpy as np,soundfile as sf,subprocess
def load(p):
    subprocess.run(['ffmpeg','-v','error','-y','-i',p,'-ac','1','-ar','44100','-af','asetrate=44100*1.28,aresample=44100','raw.flac'],check=True);return sf.read('raw.flac')
def tight(x,s):
    w=int(.01*s);e=np.array([np.sqrt((x[i:i+w]**2).mean()) for i in range(0,len(x)-w,w)]);q=e<max(e)*.02;o=[];i=0
    while i<len(q):
        j=i
        while j<len(q) and q[j]==q[i]:j+=1
        n=j-i;g=x[i*w:j*w]
        if q[i] and i==0:g=g[-int(.03*s):]
        elif q[i] and j==len(q):g=g[:int(.12*s)]
        elif q[i] and n>24:L=int((.24+.2*(n*.01-.24))*s);g=np.concatenate([g[:L//2],g[-(L-L//2):]])   # Pausen über 0,24 s stauchen
        o.append(g);i=j
    return np.concatenate(o)
def pause(x,s,a,b):   # Mitte der leisesten Stelle zwischen a und b
    w=int(.05*s);k=min(range(int(a*s),int(b*s),200),key=lambda i:(x[i:i+w]**2).mean());return k+w//2
a,s=load('take1.mp3');b,_=load('take2.mp3');a,b=tight(a,s),tight(b,s);b*=np.sqrt((a**2).mean()/(b**2).mean())
# Klang des Zusatzes an die erste Aufnahme angleichen: mittlere Spektren in Terzbändern, höchstens 5 dB
def spec(x):
    n=2048;f=np.array([x[i:i+n]*np.hanning(n) for i in range(0,len(x)-n,n//2)]);f=f[(f**2).mean(1)>(f**2).mean()*.3];return (abs(np.fft.rfft(f))**2).mean(0)
fr=np.fft.rfftfreq(2048,1/s);ce=100*2**(np.arange(0,22)/3);band=lambda P:np.array([10*np.log10(P[(fr>=c/1.122)&(fr<c*1.122)].mean()+1e-15) if ((fr>=c/1.122)&(fr<c*1.122)).any() else 0 for c in ce])
def diff():d=band(spec(a))-band(spec(b));return d-d[4:16].mean()
d=np.convolve(np.pad(diff(),1,'edge'),[.25,.5,.25],'valid').clip(-5,5);print('Abweichung vorher dB',np.round(d,1))
B=np.fft.rfft(b);q=np.fft.rfftfreq(len(b),1/s);b=np.fft.irfft(B*10**(np.interp(np.log2(np.maximum(q,20)),np.log2(ce),d)/20),len(b));b*=np.sqrt((a**2).mean()/(b**2).mean());print('nachher',np.round(diff(),1))
import sys;c=pause(a,s,float(sys.argv[1]),float(sys.argv[2]));z=np.zeros(int(.1*s));y=np.concatenate([a[:c],z,b,z,a[c:]]);sf.write('vo.flac',y,s);print('Schnitt',c/s,'Länge',len(y)/s)
