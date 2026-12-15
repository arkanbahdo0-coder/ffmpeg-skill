# Figur aus dem Zielbild des Nutzers: freistellen (rembg), Gesicht + Arme/Beine entfernen, Kontur neu ziehen, Varianten umfärben.
import cv2,numpy as np,json,sys
from scipy import ndimage
from rembg import remove,new_session
from PIL import Image
SRC=sys.argv[1];OUT=sys.argv[2]
X0,Y0,X1,Y1=360,170,880,720
pil=Image.open(SRC).convert('RGB').crop((X0,Y0,X1,Y1))
A=np.asarray(remove(pil,session=new_session('isnet-general-use')))[...,3]>128
im=cv2.cvtColor(np.asarray(pil),cv2.COLOR_RGB2BGR)
hsv=cv2.cvtColor(im,cv2.COLOR_BGR2HSV).astype(int);H,S,V=hsv[...,0],hsv[...,1],hsv[...,2]
disk=lambda r:cv2.getStructuringElement(cv2.MORPH_ELLIPSE,(2*r+1,2*r+1))
def big(m):
    l,n=ndimage.label(m);s=ndimage.sum(m,l,range(1,n+1));return l==(np.argmax(s)+1)
teal=(H>=72)&(H<=102)&(S>50)&(V>50)&A
yel=(H>=10)&(H<=32)&(S>100)&(V>130)&A
wht=(S<60)&(V>170)&A
l_,n_=ndimage.label(teal);sz_=ndimage.sum(teal,l_,range(1,n_+1));tealB=np.isin(l_,np.nonzero(sz_>400)[0]+1)
core=big(cv2.morphologyEx(A.astype(np.uint8),cv2.MORPH_OPEN,disk(9))>0)
Sil=A&(cv2.dilate(core.astype(np.uint8),disk(9))>0)
Sil=big(cv2.morphologyEx(Sil.astype(np.uint8),cv2.MORPH_OPEN,disk(6))>0)
Sil=ndimage.binary_fill_holes(Sil)
# Hand-/Bein-Stummel: dunkle Pixel außerhalb der Körper-Ellipse (Büschel ausgenommen) entfernen
ys0,xs0=np.nonzero(Sil);cnt0,_=cv2.findContours(Sil.astype(np.uint8),cv2.RETR_EXTERNAL,cv2.CHAIN_APPROX_NONE);c0=max(cnt0,key=len)[:,0]
k0=c0[(c0[:,1]>ys0.min()+55)]
el=cv2.fitEllipse(k0);E=np.zeros(Sil.shape,np.uint8);cv2.ellipse(E,el,1,-1);E=cv2.erode(E,disk(1))>0
yy0=np.arange(Sil.shape[0])[:,None]
st0=np.percentile(np.nonzero(big(yel&Sil))[0],2)
trim=Sil&~E&(V<120)&(yy0>st0)
Sil=Sil&~trim
low=np.arange(Sil.shape[0])[:,None]>st0+35   # unterhalb des Schalbands: Hand-/Bein-Reste wegöffnen
op=cv2.morphologyEx(Sil.astype(np.uint8),cv2.MORPH_OPEN,disk(14))>0
Sil=np.where(low,op,Sil)
Sil=big(cv2.morphologyEx(Sil.astype(np.uint8),cv2.MORPH_OPEN,disk(3))>0);Sil=ndimage.binary_fill_holes(Sil)
dist=ndimage.distance_transform_edt(Sil)
ys,xs=np.nonzero(Sil);yelB=big(yel&Sil)
scarf_top=np.percentile(np.nonzero(yelB)[0],2)
yy=np.arange(im.shape[0])[:,None]
dark=V<110
facezone=Sil&(dist>1)&(yy<scarf_top-1)
# Augengeometrie
l,n=ndimage.label(wht&facezone);sz=ndimage.sum(wht,l,range(1,n+1));idx=np.argsort(sz)[-2:]+1
eyes=[]
for i in idx:
    a,b=np.nonzero(l==i);eyes.append([b.mean(),a.mean(),(b.max()-b.min()+1)/2,(a.max()-a.min()+1)/2])
eyes.sort()
l2=l
xx=np.arange(im.shape[1])[None,:];R_=max(e[2] for e in eyes)
fbox=(xx>eyes[0][0]-1.7*R_)&(xx<eyes[1][0]+1.7*R_)&(yy>min(e[1]-e[3] for e in eyes)-1.1*R_)
face=(wht|dark)&facezone&fbox
face=(cv2.dilate(face.astype(np.uint8),disk(3))>0)&Sil
my_,mx_=np.nonzero(dark&facezone&(yy>max(e[1]+e[3] for e in eyes)+4))
band=(dist<=3)&(yy<scarf_top)&(cv2.dilate(face.astype(np.uint8),disk(10))>0)
pre=im.copy();bm=im[tealB&(dist>4)].mean(0);pre[~Sil|band]=bm
clean=cv2.inpaint(pre,(face|(~Sil)|band).astype(np.uint8)*255,7,cv2.INPAINT_TELEA)
clean[~band&Sil&~face]=im[~band&Sil&~face]
# Reste der Hüft-Hand / Brauen am linken Rand innen übermalen
dist2=ndimage.distance_transform_edt(Sil);xs_=np.nonzero(Sil.any(0))[0]
spots=(V<120)&Sil&(dist2>3.5)&(dist2<30)&(xx<xs_.min()+.3*(xs_.max()-xs_.min()))&~(cv2.dilate(yel.astype(np.uint8),disk(6))>0)
spots=cv2.dilate(spots.astype(np.uint8),disk(3))>0
if spots.any():clean=cv2.inpaint(clean,(spots&Sil).astype(np.uint8)*255,6,cv2.INPAINT_TELEA)
# Körper-Box ohne Büschel: Ellipsen-Fit
cnt,_=cv2.findContours(Sil.astype(np.uint8),cv2.RETR_EXTERNAL,cv2.CHAIN_APPROX_NONE);c=max(cnt,key=len)[:,0]
ytop=ys.min();keep=c[(c[:,1]>ytop+55)&(c[:,1]<ys.max()-2)]
(ecx,ecy),(ea,eb),ang=cv2.fitEllipse(keep)
x0,x1,ybot=xs.min(),xs.max(),ys.max();top=ecy-max(ea,eb)/2
BW,BH=x1-x0,ybot-top
nx=lambda v:(v-x0)/BW;ny=lambda v:(v-top)/BH
SC=4
import onnxruntime as ort,os
_ES=ort.InferenceSession(os.path.expanduser('~/.cache/esrgan/anime6b.onnx'))   # Real-ESRGAN x4plus anime 6B (BSD-3), huggingface.co/RekluzLabs/realesrgan_anime6b.onnx
def up(img):  # KI-Hochskalierung x4 für Zeichentrick (saubere Linien statt weicher Kanten)
    x=(cv2.cvtColor(img,cv2.COLOR_BGR2RGB).astype(np.float32)/255).transpose(2,0,1)[None]
    y=_ES.run(None,{'input':x})[0][0].transpose(1,2,0);return cv2.cvtColor((np.clip(y,0,1)*255).round().astype(np.uint8),cv2.COLOR_RGB2BGR)
SilU=cv2.resize(Sil.astype(np.uint8)*255,None,fx=SC,fy=SC,interpolation=cv2.INTER_LINEAR)>127
SilU=cv2.GaussianBlur(SilU.astype(np.float32),(0,0),7)>.5
dU=ndimage.distance_transform_edt(SilU)
outline=dU<=13   # ca. 2,75 px Original
alphaU=np.clip(dU/1.5,0,1)
yA,xA=np.nonzero(SilU);CY0,CY1,CX0,CX1=max(0,yA.min()-6),yA.max()+7,max(0,xA.min()-6),xA.max()+7
# Farbmasken (für Umfärben) im Original
labO=cv2.cvtColor(clean,cv2.COLOR_BGR2LAB).astype(np.float32)
tb=labO[tealB&(dist>5)].mean(0);yb=labO[yelB&(dist>5)].mean(0)
def wmask(base,rad):
    d=np.hypot(labO[...,1]-base[1],labO[...,2]-base[2]);return np.clip(1-(d-rad)/rad,0,1)
wT=wmask(tb,14);wY=wmask(yb,16)
def tolab(hexc):
    t=np.uint8([[[int(hexc[5:7],16),int(hexc[3:5],16),int(hexc[1:3],16)]]]);return cv2.cvtColor(t,cv2.COLOR_BGR2LAB).astype(np.float32)[0,0]
HERO_UP=up(clean)
labU=cv2.cvtColor(HERO_UP,cv2.COLOR_BGR2LAB).astype(np.float32)
wTU=cv2.resize(wT,(labU.shape[1],labU.shape[0]),interpolation=cv2.INTER_CUBIC);wYU=cv2.resize(wY,(labU.shape[1],labU.shape[0]),interpolation=cv2.INTER_CUBIC)
def make(name,body=None,scarf=None):
    # Umfärben über Farbton-Drehung in LAB: Pixel im Farbton-Fenster von Körper bzw. Schal (auch Kantenpixel) bekommen Zielfarbton,
    # Buntheit und Helligkeit werden relativ skaliert -> keine farbigen Ränder
    o=labU.copy();A_=labU[...,1]-128;B_=labU[...,2]-128;C=np.hypot(A_,B_);h=np.arctan2(B_,A_)
    for base,tgt in ((tb,body),(yb,scarf)):
        if tgt is None:continue
        t=tolab(tgt);hb=np.arctan2(base[2]-128,base[1]-128);ht=np.arctan2(t[2]-128,t[1]-128)
        Cb=np.hypot(base[1]-128,base[2]-128);Ct=np.hypot(t[1]-128,t[2]-128)
        d=np.angle(np.exp(1j*(h-hb)));w=np.clip(1-(np.abs(d)-.45)/.25,0,1)*np.clip((C-4)/8,0,1)
        nh=ht+d;nC=C*Ct/Cb;k=np.clip(C/Cb,0,1)
        na=np.cos(nh)*nC;nb=np.sin(nh)*nC;nL=labU[...,0]+(t[0]-base[0])*k
        o[...,1]=o[...,1]*(1-w)+(na+128)*w;o[...,2]=o[...,2]*(1-w)+(nb+128)*w;o[...,0]=o[...,0]*(1-w)+nL*w
    u=cv2.cvtColor(np.clip(o,0,255).astype(np.uint8),cv2.COLOR_LAB2BGR).astype(np.float32)
    u[outline]=(16,13,11)
    rgba=np.dstack([u.astype(np.uint8),(alphaU*255).astype(np.uint8)])[CY0:CY1,CX0:CX1]
    cv2.imwrite(f'{OUT}/{name}.webp',rgba,[cv2.IMWRITE_WEBP_QUALITY,95])
make('hero')
V=[('pullman','#9b7fd4','#7a2a2e'),('e0','#e07a5f','#4a6fa5'),('e1','#8c7fd0','#d9a441'),('e2','#5fa8d3','#c0504d'),('e3','#e8b04b','#3f7f5f'),('e4','#7fb069','#8a4f7d'),
   ('e5','#d4848f','#4a5a8a'),('e6','#6c8ea0','#c97b3a'),('e7','#c98c5a','#2f6f73'),('e8','#9a7fb0','#e0c060'),('e9','#5fb3a0','#b03a48')]
for n,bc,sc in V:make(n,bc,sc)
meta={'size':[int(CX1-CX0),int(CY1-CY0)],'box':[float(x0*SC-CX0),float(top*SC-CY0),float(x1*SC-CX0),float(ybot*SC-CY0)],
 'eyes':[[nx(e[0]),ny(e[1]),e[2]/BW,e[3]/BW] for e in eyes],'mouth':[nx(mx_.mean()),ny(my_.mean())] if len(my_) else None,'scarfTop':ny(scarf_top),
 'variants':{n:{'body':bc,'scarf':sc} for n,bc,sc in V}}
json.dump(meta,open(f'{OUT}/sprites.json','w'),indent=1);print(json.dumps(meta)[:400])
