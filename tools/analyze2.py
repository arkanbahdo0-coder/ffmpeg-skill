import subprocess,sys,numpy as np
def frames(path,w,h,fmt,ch,t=None):
    a=['ffmpeg','-v','error','-i',path]+(['-t',str(t)] if t else [])+['-vf',f'fps=30,scale={w}:{h},format={fmt}','-f','rawvideo','-']
    p=subprocess.run(a,capture_output=True).stdout
    return np.frombuffer(p,np.uint8).reshape(-1,h,w,ch) if ch>1 else np.frombuffer(p,np.uint8).reshape(-1,h,w)
for arg in sys.argv[1:]:
    f,_,t=arg.partition('@');t=float(t) if t else None
    W,H=[int(v) for v in subprocess.run(['ffprobe','-v','error','-select_streams','v','-show_entries','stream=width,height','-of','csv=p=0',f],capture_output=True,text=True).stdout.split(',')[:2]]
    land=W>H;gw,gh=(128,72) if land else (72,128);cw,ch=(160,90) if land else (90,160)
    g=frames(f,gw,gh,'gray',1,t).astype(float);d=np.abs(np.diff(g,axis=0)).mean(axis=(1,2));dm=d[d<=25]
    rgb=frames(f,cw,ch,'rgb24',3,t).astype(float)/255;mx=rgb.max(3);mn=rgb.min(3)
    V=mx.mean()*255;S=np.where(mx>0,(mx-mn)/np.maximum(mx,1e-6),0).mean()*255
    Y=(.299*rgb[...,0]+.587*rgb[...,1]+.114*rgb[...,2])*255;con=Y.std(axis=(1,2)).mean();edge=(np.abs(np.diff(Y,axis=2))>20).mean()*100
    black=(mx<0.04).mean()*100
    print(f"{f.split('/')[-1]:22s} Bewegung Median {np.median(dm):4.1f} | stehend {(dm<0.5).mean()*100:3.0f}% | Hell {V:3.0f} Sätt {S:3.0f} | Kontrast {con:4.1f} | Kanten {edge:4.1f}% | Schwarz {black:.1f}% | Schnitte {int((d>25).sum())}")
