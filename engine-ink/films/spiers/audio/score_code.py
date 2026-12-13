"""Underscore aus Code statt Musikschleife, auf die Story-Abschnitte von Spiers getimt.
Instrumente (pluck, pizz, glock, reed, strings) nach claude-animation-skills/stick-figure/engine/template/audio.py (MIT).
python3 score_code.py  -> score_code.wav (Mono, 44.1 kHz, Spitze -6 dBFS)"""
import numpy as np, soundfile as sf
from scipy import signal
SR=44100; DUR=63.5; N=int(DUR*SR); rng=np.random.default_rng(7)
def T(n): return np.arange(n)/SR
def lp(x,f): b,a=signal.butter(2,f/(SR/2),'low'); return signal.lfilter(b,a,x)
def bp(x,lo,hi): b,a=signal.butter(2,[lo/(SR/2),min(hi/(SR/2),.99)],'band'); return signal.lfilter(b,a,x)
def midi(m): return 440*2**((m-69)/12)
def place(buf,x,at,g=1.):
    i=int(at*SR); j=min(len(buf),i+len(x))
    if 0<=i<len(buf): buf[i:j]+=x[:j-i]*g
def pluck(f,dur=.5,bright=.5):  # Karplus-Strong
    n=int(dur*SR); p=max(2,int(SR/f)); buf=rng.uniform(-1,1,p); out=np.zeros(n)
    for i in range(n): out[i]=buf[i%p]; buf[i%p]=.996*(buf[i%p]*(.5+bright*.5)+buf[(i+1)%p]*(.5-bright*.5))
    return out*np.exp(-T(n)*3)
C={}
def pizz(m,dur=.45,g=1.):
    k=('pz',m,round(dur,2))
    if k not in C:
        x=pluck(midi(m),dur); t=T(len(x)); x=bp(x,180,3500)*np.exp(-t*7)+bp(rng.standard_normal(len(x)),1500,5000)*np.exp(-t*300)*.15
        C[k]=x/(np.abs(x).max()+1e-9)
    return C[k]*g
def glock(m,dur=1.2,g=1.):
    t=T(int(dur*SR)); f=midi(m)
    x=np.sin(2*np.pi*f*t)+.35*np.sin(2*np.pi*f*2.76*t)*np.exp(-t*6)+.15*np.sin(2*np.pi*f*5.4*t)*np.exp(-t*12)
    return x*np.exp(-t*3.5)*np.minimum(1,t/.002)*.5*g
def reed(m,dur=.22,g=1.):
    t=T(int(dur*SR)); ph=(midi(m)*t)%1
    x=lp(np.sign(np.sin(2*np.pi*ph))*.6+(2*ph-1)*.4,900)
    return x*np.minimum(1,t/.015)*np.exp(-t*6)*np.minimum(1,(dur-t)/.03)*.5*g
def strings(ms,dur,g=1.):
    t=T(int(dur*SR)); x=np.zeros(len(t))
    for m in ms:
        for d in (-.004,0,.005):
            ph=np.cumsum(midi(m)*(1+d)*(1+.003*np.sin(2*np.pi*5*t)))/SR; x+=2*(ph%1)-1
    x=lp(x/(len(ms)*3),1100); return x*np.minimum(1,t/.5)*np.minimum(1,(dur-t)/.5)*g
music=np.zeros(N); BEAT=60/100
DM=[(38,(62,65,69)),(43,(62,67,71)),(38,(62,65,69)),(45,(61,64,67))]
DMAJ=[(38,(62,66,69)),(43,(62,67,71)),(45,(61,64,69)),(38,(62,66,69))]
motif=[(0,74),(.5,77),(1,81),(2,79),(2.5,77),(3,76)]
def playful(t0,t1,prog,g=1.,glock_on=True,stabs=True):
    t=t0; bar=0
    while t<t1-.05:
        root,ch=prog[bar%4]; place(music,pizz(root,.5,.9),t,g); place(music,pizz(root+7,.5,.7),t+2*BEAT,g)
        if stabs:
            for bt in (1,3):
                for m in ch: place(music,pizz(m-12,.3,.28),t+bt*BEAT,g)
        if glock_on and bar%2==0:
            for bt,m in motif:
                if t+bt*BEAT<t1: place(music,glock(m+(1 if prog is DMAJ and m%12==5 else 0),1.,.35),t+bt*BEAT,g)
        t+=4*BEAT; bar+=1
def sneak(t0,t1,g=1.):
    st=[38,38,41,40,39,38,36,37]; t=t0; i=0
    while t<t1-.05: place(music,reed(st[i%8]+12,.2,.8),t,g); place(music,pizz(st[i%8],.35,.6),t,g); t+=BEAT; i+=1
# 0-6.6 Hook: Kiste, Karte -> leichtes Pizzicato
playful(0,6.6,DM,.7,glock_on=False)
# 6.6-18.3 London-Problem: Streicher in Moll, wenige Zupfer
place(music,strings((50,57,62),11.8,.35),6.5)
for k in range(13): place(music,pizz([38,45][k%2],.6,.5),6.8+k*BEAT*1.5)
# 18.3-29.0 der Plan, die Kiste wird gebaut: Schleich-Motiv
sneak(18.3,28.9,.8); place(music,strings((50,56,62),10.7,.2),18.3)
# 29.0-44.6 Flug, Nebel, Hitze: Spannungsflaeche, Herzschlag-Zupfer
place(music,strings((50,56,61),8.3,.32),29.0); place(music,strings((48,55,60),7.5,.34),37.1)
for k in range(int(15.4/(BEAT*2))): place(music,pizz(38,.4,.45),29.2+k*BEAT*2)
# 44.6-53.5 Ankunft: Glockenspiel steigt, Zupfer kehren zurueck
for k,m in enumerate([62,65,69,72,74,77,81,84]): place(music,glock(m,.9,.26+k*.02),44.6+k*.25)
playful(46.2,53.4,DM,.6,glock_on=False,stabs=False)
# 53.5-63.5 Geburtstag, Pointe: D-Dur, voll
playful(53.5,61.1,DMAJ,.85); place(music,strings((50,57,62,66),2.3,.5),61.2)
for m in (62,66,69,74): place(music,pizz(m-12,.8,.5),61.2); place(music,glock(m+12,1.3,.25),61.2)
music=lp(music,6000); fl=int(.6*SR); music[-fl:]*=np.linspace(1,0,fl)
music*=10**(-6/20)/np.abs(music).max(); sf.write('score_code.wav',music,SR,subtype='PCM_16'); print('ok',len(music)/SR,'s')
