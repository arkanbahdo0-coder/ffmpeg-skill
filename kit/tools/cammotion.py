# Kamerabewegung je Frame schätzen (Merkmalsverfolgung + Ähnlichkeitstransformation, RANSAC)
# Ausgabe je Shot: Dauer, Zoomrate, Schwenk, und ob die Kamera im letzten Drittel noch fährt
import cv2,numpy as np,sys
def analyze(path):
    cap=cv2.VideoCapture(path);fps=cap.get(cv2.CAP_PROP_FPS) or 30
    prev=None;rows=[]
    mask=None
    while True:
        ok,fr=cap.read()
        if not ok:break
        g=cv2.cvtColor(cv2.resize(fr,(360,640)),cv2.COLOR_BGR2GRAY)
        if mask is None:
            mask=np.full(g.shape,255,np.uint8);mask[int(640*.62):int(640*.80),:]=0  # Untertitelzone weg
        if prev is not None:
            diff=np.mean(np.abs(g.astype(int)-prev.astype(int)))
            p0=cv2.goodFeaturesToTrack(prev,400,.01,6,mask=mask)
            z=tx=ty=np.nan;inl=0
            if p0 is not None and len(p0)>=12:
                p1,st,_=cv2.calcOpticalFlowPyrLK(prev,g,p0,None,winSize=(21,21),maxLevel=3)
                a=p0[st==1];b=p1[st==1]
                if len(a)>=12:
                    M,inr=cv2.estimateAffinePartial2D(a,b,method=cv2.RANSAC,ransacReprojThreshold=1.0)
                    if M is not None:
                        s=np.hypot(M[0,0],M[1,0]);z=np.log(s)*fps*100;tx=M[0,2];ty=M[1,2];inl=int(inr.sum())
            rows.append((diff,z,tx,ty,inl))
        prev=g
    return np.array(rows),fps
def shots(r):
    d=r[:,0];cut=np.where(d>max(18,np.median(d)*6))[0]
    b=[0]+[c+1 for c in cut]+[len(r)];return [(b[i],b[i+1]) for i in range(len(b)-1) if b[i+1]-b[i]>=8]
for path in sys.argv[1:]:
    r,fps=analyze(path);print('==',path.split('/')[-1][:24],'Frames',len(r))
    hold_static=0;hold_moving=0;lines=[]
    for a,b in shots(r):
        seg=r[a:b];z=seg[:,1];pan=np.hypot(seg[:,2],seg[:,3])*fps  # px/s bei 360 px Breite
        n=len(seg);third=seg[int(n*2/3):]
        zt=np.nanmedian(np.abs(third[:,1]));pt=np.nanmedian(np.hypot(third[:,2],third[:,3]))*fps
        zall=np.nanmedian(np.abs(z));pall=np.nanmedian(pan)
        moving=(zt>1.0) or (pt>4)
        if moving: hold_moving+=1
        else: hold_static+=1
        lines.append(f'{a/fps:6.2f}s {n/fps:4.1f}s | Zoom Median {zall:4.1f}%/s, letztes Drittel {zt:4.1f}%/s | Schwenk {pall:5.1f}px/s, letztes Drittel {pt:5.1f}px/s | {"fährt weiter" if moving else "steht"}')
    print('\n'.join(lines))
    print(f'Shots: {hold_static+hold_moving} | am Ende stehend: {hold_static} | am Ende noch fahrend: {hold_moving}')
