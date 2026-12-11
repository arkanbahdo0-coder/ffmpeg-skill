# Bewegte Pixel pro Frame (Graustufen-Differenz > 12) im oberen 70 % des Bilds, 270x480, 30 fps
import subprocess,sys,numpy as np
def run(path):
    p=subprocess.run(['ffmpeg','-v','error','-i',path,'-vf','fps=30,scale=270:480,format=gray','-f','rawvideo','-'],capture_output=True).stdout
    a=np.frombuffer(p,np.uint8).reshape(-1,480,270)[:,:336].astype(np.int16)
    d=(np.abs(np.diff(a,axis=0))>12).mean(axis=(1,2))*100
    d=d[d<30]  # Schnitte raus
    return d
for f in sys.argv[1:]:
    d=run(f);print(f.split('/')[-1][:22],'Frames',len(d),'| Median %.2f%% | 25%%-Quantil %.2f%% | Anteil Frames <0.3%%: %.0f%%'%(np.median(d),np.percentile(d,25),(d<.3).mean()*100))
