# Ruhige Kamerabewegung: Zoom (%/s) und Schwenk (% Bildbreite/s) aus Bildpaaren im Abstand von 3 Frames
import cv2,numpy as np,sys
def run(path,step=3):
    cap=cv2.VideoCapture(path);fps=cap.get(cv2.CAP_PROP_FPS) or 30;fr=[]
    while True:
        ok,f=cap.read()
        if not ok:break
        fr.append(cv2.cvtColor(cv2.resize(f,(360,640)),cv2.COLOR_BGR2GRAY))
    m=np.full((640,360),255,np.uint8);m[int(640*.6):int(640*.82),:]=0;m[:,300:]=0  # Untertitel und Wasserzeichen weg
    Z=[];P=[]
    for i in range(0,len(fr)-step,step):
        a,b=fr[i],fr[i+step]
        if np.mean(np.abs(a.astype(int)-b.astype(int)))>40:continue  # Schnitt
        p0=cv2.goodFeaturesToTrack(a,400,.01,6,mask=m)
        if p0 is None or len(p0)<20:continue
        p1,st,_=cv2.calcOpticalFlowPyrLK(a,b,p0,None,winSize=(21,21),maxLevel=3)
        q0=p0[st==1];q1=p1[st==1]
        if len(q0)<20:continue
        M,inl=cv2.estimateAffinePartial2D(q0,q1,method=cv2.RANSAC,ransacReprojThreshold=1.0)
        if M is None or inl.sum()<0.5*len(q0):continue
        Z.append(abs(np.log(np.hypot(M[0,0],M[1,0])))*fps/step*100);P.append(np.hypot(M[0,2],M[1,2])*fps/step/360*100)
    Z=np.array(Z);P=np.array(P)
    still=((Z<0.3)&(P<0.5)).mean()*100
    print(f"{path.split('/')[-1][:20]:20s} Paare {len(Z):4d} | Zoom %/s: 25% {np.percentile(Z,25):4.1f} Median {np.median(Z):4.1f} 75% {np.percentile(Z,75):5.1f} | Schwenk %Breite/s: 25% {np.percentile(P,25):4.1f} Median {np.median(P):4.1f} | Kamera steht (Zoom<0.3, Schwenk<0.5): {still:4.1f}%")
for p in sys.argv[1:]:run(p)
