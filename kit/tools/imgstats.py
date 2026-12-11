import sys,glob,numpy as np
from PIL import Image
fs=sorted(glob.glob(sys.argv[1]+'/m_*.png'));V=[];S=[];blk=[];rows=[]
for i,f in enumerate(fs):
    im=Image.open(f).convert('RGB').resize((90,160),Image.BILINEAR)
    a=np.asarray(im.convert('HSV')).astype(float); v=a[...,2].mean(); s_=a[...,1].mean()
    full=np.asarray(Image.open(f).convert('RGB')).astype(int); mx=full.max(axis=2)
    # Untertitel-Kontur ausnehmen (Zeilen 1250-1460)
    m=np.ones(mx.shape,bool); m[1250:1460,:]=False
    b=(mx[m]<12).mean()*100
    V.append(v);S.append(s_);blk.append(b);rows.append((i*.5+.25,v,s_,b))
V=np.array(V);S=np.array(S)
print(f"frames {len(fs)} | brightness mean {V.mean():.1f} (median {np.median(V):.1f}, min {V.min():.0f}, max {V.max():.0f}) | saturation mean {S.mean():.1f} (median {np.median(S):.1f}) | pure black px (<12, ohne Untertitel) max {max(blk):.2f}%")
if len(sys.argv)>2:
    for t,v,s_,b in rows: print(f"{t:5.2f} V{v:5.0f} S{s_:5.0f} blk{b:5.2f}")
