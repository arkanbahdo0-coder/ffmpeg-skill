import subprocess,sys,numpy as np,colorsys
def frames(path,w,h,fmt,ch):
    p=subprocess.run(['ffmpeg','-v','error','-i',path,'-vf',f'fps=30,scale={w}:{h},format={fmt}','-f','rawvideo','-'],capture_output=True).stdout
    return np.frombuffer(p,np.uint8).reshape(-1,h,w,ch) if ch>1 else np.frombuffer(p,np.uint8).reshape(-1,h,w)
for f in sys.argv[1:]:
    g=frames(f,72,128,'gray',1).astype(float)
    d=np.abs(np.diff(g,axis=0)).mean(axis=(1,2))
    cuts=np.where(d>25)[0]
    dm=d[d<=25]
    rgb=frames(f,90,160,'rgb24',3).astype(float)/255
    mx=rgb.max(3);mn=rgb.min(3);V=mx.mean()*255;S=(np.where(mx>0,(mx-mn)/np.maximum(mx,1e-6),0)).mean()*255
    # shot lengths
    b=[0]+list(cuts+1)+[len(g)];L=np.diff(b)/30
    print(f"{f.split('/')[-1]:12s} frames {len(g)} | Bewegung Median {np.median(dm):.1f} | stehend(<0.5) {(dm<0.5).mean()*100:.0f}% | Helligkeit {V:.0f} Sättigung {S:.0f} | Schnitte {len(cuts)} | Shot Ø {L.mean():.2f}s max {L.max():.1f}s")
