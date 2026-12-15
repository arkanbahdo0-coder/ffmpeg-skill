# Vergleicht Figur (Render) mit Zielbild: Masken für Körper (türkis), Schal (gelb), Augenweiß; normiert auf Körper-Bounding-Box.
import sys,numpy as np
from PIL import Image
def masks(im):
    a=np.asarray(im.convert('HSV')).astype(int);r=np.asarray(im.convert('RGB')).astype(int)
    h,s,v=a[...,0],a[...,1],a[...,2]
    body=(h>100)&(h<135)&(s>70)&(v>70)          # Türkis
    scarf=(h>20)&(h<40)&(s>120)&(v>150)           # Gelb
    white=(r.min(-1)>200)&(s<40)
    return body,scarf,white
def norm(m,box,N=200):
    y0,y1,x0,x1=box;c=m[y0:y1,x0:x1];return np.asarray(Image.fromarray((c*255).astype(np.uint8)).resize((N,N)))>127
def big(m):
    from scipy import ndimage
    l,n=ndimage.label(m);
    if n==0:return m
    s=ndimage.sum(m,l,range(1,n+1));return l==(np.argmax(s)+1)
def ana(path,crop):
    im=Image.open(path).convert('RGB');im=im.crop(crop) if crop else im
    b,sc,w=masks(im);from scipy import ndimage
    b=big(ndimage.binary_fill_holes(ndimage.binary_closing(b|sc|w,iterations=6)));ys,xs=np.nonzero(b);box=(ys.min(),ys.max()+1,xs.min(),xs.max()+1)
    H=box[1]-box[0];W=box[3]-box[2]
    sc=sc&ndimage.binary_dilation(b,iterations=8)
    sy,sx=np.nonzero(sc);wy,wx=np.nonzero(w&b)
    return dict(b=norm(b,box),s=norm(sc,box),w=norm(w&b,box),ratio=W/H,scarf_y=((sy.mean()-box[0])/H) if len(sy) else -1,eye_y=((wy.mean()-box[0])/H) if len(wy) else -1,eye_area=(w&b).sum()/b.sum())
iou=lambda a,b:(a&b).sum()/max(1,(a|b).sum())
T=ana(sys.argv[1],tuple(map(int,sys.argv[2].split(','))));O=ana(sys.argv[3],tuple(map(int,sys.argv[4].split(','))) if len(sys.argv)>4 else None)
print(f"IoU Körper {iou(T['b'],O['b']):.3f}  Schal {iou(T['s'],O['s']):.3f}  Augen {iou(T['w'],O['w']):.3f}")
for k in ['ratio','scarf_y','eye_y','eye_area']:print(f"{k:9s} Ziel {T[k]:.3f}  wir {O[k]:.3f}")
Image.fromarray(np.concatenate([np.stack([T[k]*255,O[k]*255,np.zeros_like(T[k],float)],-1).astype(np.uint8) for k in 'bsw'],1)).resize((1200,400)).save(sys.argv[5] if len(sys.argv)>5 else '/tmp/claude-0/s/294927914614/scratchpad/cm/ov.png')
