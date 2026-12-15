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
def silup(S):
    U=cv2.resize(S.astype(np.uint8)*255,None,fx=SC,fy=SC,interpolation=cv2.INTER_LINEAR)>127
    U=cv2.GaussianBlur(U.astype(np.float32),(0,0),7)>.5
    d=ndimage.distance_transform_edt(U);return d<=13,np.clip(d/1.5,0,1),U   # Kontur ca. 2,75 px Original
def smoothsil(S,y0):  # Umriss zeilenweise glätten (Median+Gauss der Kanten): keine Spitzen/Dellen von Bein-/Handresten
    S=S.copy();rows=[y for y in range(int(y0),S.shape[0]) if S[y].any()]
    if len(rows)<40:return S
    E=np.array([[np.nonzero(S[y])[0].min(),np.nonzero(S[y])[0].max()] for y in rows],float)
    for k in (0,1):E[:,k]=ndimage.gaussian_filter1d(ndimage.median_filter(E[:,k],31,mode='nearest'),4,mode='nearest')
    for y,(l,r) in zip(rows,E):S[y]=False;S[y,int(round(l)):int(round(r))+1]=True
    return S
Sil=smoothsil(Sil,ytop+60)
outline,alphaU,SilU=silup(Sil)
yA,xA=np.nonzero(SilU);CY0,CY1,CX0,CX1=max(0,yA.min()-6),yA.max()+7,max(0,xA.min()-6),xA.max()+7
# Variante ohne Schal: Schal (mit Tuschelinien) entfernen, Körper spaltenweise von oben nach unten interpolieren
yelAll=cv2.dilate((yel&Sil).astype(np.uint8),disk(2))>0
l3,n3=ndimage.label(yelAll);s3=ndimage.sum(yelAll,l3,range(1,n3+1));yelAll=np.isin(l3,np.nonzero(s3>60)[0]+1)
# Schal entfernen: Maske = Schal + Tuschelinien + Schlagschatten daneben
M=cv2.dilate(yelAll.astype(np.uint8),disk(8))>0
# Umriss: linke/rechte Kante in betroffenen Zeilen durch Parabel aus den Nachbarzeilen ersetzen
SilN=Sil.copy();H_,W_=Sil.shape
ed=np.full((H_,2),-1.0)
for yq in range(H_):
    xs4=np.nonzero(Sil[yq])[0]
    if len(xs4):ed[yq]=[xs4.min(),xs4.max()]
for side in (0,1):
    hit=[yq for yq in range(H_) if ed[yq,0]>=0 and M[yq,max(0,min(W_-1,int(ed[yq,side])+(-8 if side else 8)))]]
    if not hit:continue
    a0,a1=min(hit)-4,max(hit)+4
    ref=[yq for yq in list(range(a0-60,a0))+list(range(a1+1,a1+61)) if 0<=yq<H_ and ed[yq,0]>=0]
    cf=np.polyfit(ref,ed[ref,side],2)
    for yq in range(a0,a1+1):
        xe=int(round(np.polyval(cf,yq)))
        if side==0:SilN[yq,:max(0,xe)]=False;SilN[yq,xe:int(ed[yq,1])+1]=True
        else:SilN[yq,xe+1:]=False;SilN[yq,int(ed[yq,0]):xe+1]=True
SilN=ndimage.binary_fill_holes(big(SilN))
SilN0=SilN
dk=(V<125)&SilN0&(ndimage.distance_transform_edt(SilN0)>2)&(cv2.dilate(M.astype(np.uint8),disk(26))>0)
M=(M|(cv2.dilate(dk.astype(np.uint8),disk(3))>0))&SilN
# Körper ohne Schal: Schattierung als glatte Fläche (Polynom 5. Grades in LAB), angepasst an die sichtbaren Körperpixel des Originals.
# Keine Flecken, Nähte oder Reste vom herausgerechneten Schal; das Büschel bleibt aus dem Original.
labC=cv2.cvtColor(clean,cv2.COLOR_BGR2LAB).astype(np.float64)
Hh,Ww=Sil.shape;YY,XX=np.mgrid[0:Hh,0:Ww];yc,xc=(YY-Hh/2)/(Hh/2),(XX-Ww/2)/(Ww/2)
def feats(xv,yv,deg=5):return np.stack([xv**i*yv**j for i in range(deg+1) for j in range(deg+1-i)],-1)
dS=ndimage.distance_transform_edt(Sil)
fitm=Sil&(dS>5)&~(cv2.dilate(yelAll.astype(np.uint8),disk(10))>0)&~face&(YY>ytop+60)&tealB
dSN=ndimage.distance_transform_edt(SilN)
def feats2(xv,yv,dv):  # Polynom + Randterme (Lichtkante links, Schattenbogen unten hängen vom Randabstand ab)
    P=feats(xv,yv,5);E=[np.exp(-dv/s_) for s_ in (6.,14.,30.)];Q=feats(xv,yv,3)
    return np.concatenate([P]+[Q*e[...,None] for e in E],-1)
F_=feats(xc[fitm],yc[fitm]);Fall=feats(xc,yc)
smooth=np.zeros_like(labC)
for ch in range(3):
    cf,*_=np.linalg.lstsq(F_,labC[...,ch][fitm],rcond=None);smooth[...,ch]=Fall@cf
# Büschel (oben) aus dem Original, weich übergeblendet
# nur im Schalbereich (plus neuer Randstreifen und Schlagschatten) die glatte Fläche einsetzen, weich überblendet
repl=(M|(SilN&~Sil)|(cv2.dilate(yelAll.astype(np.uint8),disk(12))>0))&SilN
wm=np.clip(cv2.GaussianBlur(repl.astype(np.float32),(0,0),5)*1.6,0,1)[...,None]
labN=labC*(1-wm)+smooth*wm
cleanN=cv2.cvtColor(np.clip(labN,0,255).astype(np.uint8),cv2.COLOR_LAB2BGR)
SilN=smoothsil(SilN,ytop+60)
outlineN,alphaN,_=silup(SilN)
# Farbmasken (für Umfärben) im Original
labO=cv2.cvtColor(clean,cv2.COLOR_BGR2LAB).astype(np.float32)
tb=labO[tealB&(dist>5)].mean(0);yb=labO[yelB&(dist>5)].mean(0)
def wmask(base,rad):
    d=np.hypot(labO[...,1]-base[1],labO[...,2]-base[2]);return np.clip(1-(d-rad)/rad,0,1)
wT=wmask(tb,14);wY=wmask(yb,16)
def tolab(hexc):
    t=np.uint8([[[int(hexc[5:7],16),int(hexc[3:5],16),int(hexc[1:3],16)]]]);return cv2.cvtColor(t,cv2.COLOR_BGR2LAB).astype(np.float32)[0,0]
bil=lambda im:cv2.bilateralFilter(cv2.bilateralFilter(im,9,18,9),9,14,9)  # Flecken/Rauschen weg, Kanten bleiben
labS=cv2.cvtColor(up(bil(clean)),cv2.COLOR_BGR2LAB).astype(np.float32)
labN=cv2.cvtColor(up(bil(cleanN)),cv2.COLOR_BGR2LAB).astype(np.float32)
def make(name,body=None,scarf=None,noscarf=False):
    labU=labN if noscarf else labS;outline_,alpha_=(outlineN,alphaN) if noscarf else (outline,alphaU)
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
    u[outline_]=(16,13,11)
    rgba=np.dstack([u.astype(np.uint8),(alpha_*255).astype(np.uint8)])[CY0:CY1,CX0:CX1]
    cv2.imwrite(f'{OUT}/{name}.webp',rgba,[cv2.IMWRITE_WEBP_QUALITY,95])
make('hero')
V=[('pullman','#9b7fd4','#7a2a2e'),('e0','#e07a5f','#4a6fa5'),('e1','#8c7fd0','#d9a441'),('e2','#5fa8d3','#c0504d'),('e3','#e8b04b','#3f7f5f'),('e4','#7fb069','#8a4f7d'),
   ('e5','#d4848f','#4a5a8a'),('e6','#6c8ea0','#c97b3a'),('e7','#c98c5a','#2f6f73'),('e8','#9a7fb0','#e0c060'),('e9','#5fb3a0','#b03a48')]
for n,bc,sc in V:make(n,bc,sc)
VN=[('pullman_n','#9b7fd4')]+[(f'n{i}',c) for i,c in enumerate(['#f0924a','#8c7fd0','#5fa8d3','#e8b04b','#7fb069','#d4848f','#6c8ea0','#c98c5a','#9a7fb0','#5fb3a0'])]
for n,bc in VN:make(n,bc,noscarf=True)
meta={'size':[int(CX1-CX0),int(CY1-CY0)],'box':[float(x0*SC-CX0),float(top*SC-CY0),float(x1*SC-CX0),float(ybot*SC-CY0)],
 'eyes':[[nx(e[0]),ny(e[1]),e[2]/BW,e[3]/BW] for e in eyes],'mouth':[nx(mx_.mean()),ny(my_.mean())] if len(my_) else None,'scarfTop':ny(scarf_top),
 'variants':{**{n:{'body':bc,'scarf':sc} for n,bc,sc in V},**{n:{'body':bc,'scarf':None} for n,bc in VN}}}
json.dump(meta,open(f'{OUT}/sprites.json','w'),indent=1);print(json.dumps(meta)[:400])
