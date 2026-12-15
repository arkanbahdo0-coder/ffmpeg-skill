"""Erzeugt film.json für "The Bank That Came by Mail" (Parcel Post Bank, Vernal/Utah 1916) aus Wortzeiten + Shot-Liste.
Look „Spielzeugwelt“, 2D-Figuren im Zielbild-Stil (Sprites). 22 Shots ≈ 19 Schnitte/min. Hook nach Referenz-Muster (PLAYBOOK „Hook-Muster“).
Vorlage: films/chicago/build_film.py."""
import json,os,math
D_=os.path.dirname(os.path.abspath(__file__))
WORDS=json.load(open(f'{D_}/vo/vo_words.json'))['words']
CAST=json.load(open(f'{D_}/cast.json'))
LEAD=2/30;ASPECT=9/16
def w(i):return WORDS[i]['start']
END=round(WORDS[-1]['end']+1.13,3)   # < 66 s: Schwarzblende nicht in eigenem 3-s-Fenster (look.py)
def sc(id):return CAST[id].get('scale',1)*1.15
def face(id):c=CAST[id];return ((c.get('legs',1)*300-22)+.665*c.get('blobH',1)*640)/820*sc(id)
def head(id,x,z,fl=0.0):return [x,fl+face(id),z]
def med(h,az,d,fov=42,f=.4,dolly=.12,camDY=-.1,dx=0.0,**k):
    a=math.radians(az);lx,ly,lz=h[0]+dx,h[1],h[2]
    ly=ly-d*math.tan(math.radians(fov/2))*2*(.5-f)
    cx,cy,cz=lx+d*math.sin(a),h[1]+camDY,lz+d*math.cos(a)
    P=lambda s:[round(lx+(cx-lx)*s,3),round(ly+(cy-ly)*s,3),round(lz+(cz-lz)*s,3)]
    c={'from':P(1+dolly/2),'to':P(1-dolly/2),'look':[round(lx,3),round(ly,3),round(lz,3)],'fov':fov,'ease':'ios'};c.update(k);return c
def cam(fr,to,look,lookTo=None,fov=45,fovTo=None,ease='ios',**k):
    c={'from':fr,'to':to,'look':look,'fov':fov,'ease':ease}
    if lookTo:c['lookTo']=lookTo
    if fovTo:c['fovTo']=fovTo
    c.update(k);return c
S=[]
def shot(id,wi,set,light,size,tr='cut',**k):S.append(dict(id=id,wi=wi,set=set,lighting=light,size=size,transitionIn=tr,**k))
F=lambda **k:k
FC=lambda e,m,**k:F(eyes=e,mouth=m,**k)
DAY,INT='toy-day','toy-interior'
# ===== Set-Konstanten (src/sets/vernal.js) =====
V,B,R='ver','brk','rte';DAYPO='toy-day@po';WALK=.12;PORCH=.3
import math as _m
def H(x,z):
    h=0.0
    if z<-3:h+=((-z-3)/10)**1.5*3.2
    if z>6:h+=((z-6)/14)**1.6*3
    h+=_m.sin(x*.07)*max(0,-z-6)*.08+_m.sin(x*.13+z*.09)*.4*min(1,abs(z)/8);return h
LOT=F(bank=0,crowd=False,pile=.5,poster='parcel')

# ===== 1 HOOK (0–8.6): Tat, Behauptung, Gelächter =====
shot('s01',0,B,DAY,'medium',camera=med(head('hero',.0,-2.25),12,3.2,fov=44,dolly=.2,camDY=.45),state=F(packed=0,wrapped=.8,pile=0,freight=False),
     actors=[F(id='hero',pos=[.0,0,-2.25],poses=[F(at=0,pose='hold'),F(T=4,pose='give',frames=4),F(T=7,pose='hold',frames=4)],props=[F(at=0,prop='parcel')],
       faces=[FC('squint','grin',brows='angry'),FC('dot','smile',T=6)],sweat=0,hits=['T1','T4','T7'])])
shot('s02',8,V,DAY,'halbtotale',camera=cam([-.3,1.25,-7.0],[-.35,1.3,-6.5],[0,1.0,1.6],[0,1.0,1.8],fov=48),noAim=True,state=dict(LOT,crowd=True),
     actors=[F(id='hero',pos=[0.0,WALK,-4.45],floorY=WALK,poses=[F(at=0,pose='raise')],prop='parcel',faces=[FC('happy','grin')])])
shot('s03',13,V,DAY,'close',camera=med(head('hero',-.55,-4.45,WALK),8,3.0,fov=42,dolly=.16),state=dict(LOT,crowd=False),
     actors=[F(id='hero',pos=[-.55,WALK,-4.45],floorY=WALK,poses=[F(at=0,pose='holdUp')],props=[F(at=0,prop='parcel')],faces=[FC('smug','smirk',brows='raised'),FC('happy','grin',T=18)],pops=['T16'],talk=[['T13',1.5]])])
shot('s04',19,V,DAYPO,'medium',camera=cam([.6,1.25,-2.5],[.5,1.2,-2.0],[0,.95,1.8],fov=46),exposure=1.25,state=dict(LOT,crowd=True,laugh=True),
     actors=[F(id='postmaster',pos=[.25,0,1.6],poses=[F(at=0,pose='hip')],faces=[FC('dot','line'),FC('happy','grin',T=21)],dance=True,danceT='T21'),
             F(id='wagoner',pos=[-.55,0,2.05],poses=[F(at=0,pose='stand'),F(T=21,pose='shrug',frames=4)],faces=[FC('squint','smile'),FC('happy','grin',T=22)],dance=True,danceT='T22')])

# ===== 2 SETUP (8.6–22.75): Vernal, Bank, Ziegel, Fracht =====
shot('s05',24,V,DAY,'wide',camera=cam([17,5.5,2.2],[14,5.0,1.6],[-14,1.2,-7],[-16,1.6,-8],fov=50),noAim=True,state=dict(LOT,crowd=True))
shot('s06',36,V,DAY,'medium',camera=med(head('hero',.4,-7.6),18,3.6,fov=44),state=LOT,
     actors=[F(id='hero',pos=[.4,0,-7.6],poses=[F(at=0,pose='holdUp'),F(T=44,pose='holdUp',frames=3)],props=[F(at=0,prop='plan'),F(T=44,prop='brick')],faces=[FC('dot','smile'),FC('happy','grin',T=44,brows='raised')],pops=['T44'])])
shot('s07',47,B,DAY,'wide',camera=cam([9,4.2,9],[7.5,3.6,8],[-2,1,-6],[-3,1.2,-6],fov=52),noAim=True,state=F(packed=10,wrapped=0,pile=0))
shot('s08',54,B,DAY,'medium',camera=med(head('wagoner',-4.7,1.3),25,3.7,fov=46),aimAt='wagoner',state=F(packed=10,wrapped=0,pile=0),
     actors=[F(id='wagoner',pos=[-4.7,0,1.3],poses=[F(at=0,pose='hip'),F(T=57,pose='holdUp',frames=4)],props=[F(at=0,prop=None),F(T=57,prop='sign4x')],faces=[FC('smug','smirk'),FC('happy','grin',T=59)],pops=['T59'],talk=[['T56',1.4]]),
             F(id='hero',pos=[-5.15,0,1.65],poses=[F(at=0,pose='stand'),F(T=59,pose='shock',frames=3)],faces=[FC('side','line',sideDir=-1),FC('wide','o',T=59,brows='raised')],sweat='T60')])

# ===== 3 WENDE (22.75–30.4): Paketregeln =====
shot('s09',65,V,DAYPO,'medium',camera=cam([2.3,1.4,2.5],[2.4,1.65,4.4],[2.1,1.35,5.6],[2.4,1.72,6.05],fov=46,fovTo=36),noAim=True,exposure=1.25,state=dict(LOT,poster='parcel',pile=0),
     actors=[F(id='hero',pos=[1.35,PORCH,5.35],floorY=PORCH,poses=[F(at=0,pose='think')],faces=[FC('side','line',sideDir=1),FC('squint','o',T=77,sideDir=1)])])
shot('s10',79,V,DAYPO,'close',camera=med(head('hero',2.05,5.35,PORCH),180,3.0,fov=40,dolly=.2),exposure=1.25,state=dict(LOT,poster='parcel',pile=0),
     actors=[F(id='hero',pos=[2.05,PORCH,5.35],floorY=PORCH,poses=[F(at=0,pose='think'),F(T=83,pose='raise',frames=4)],faces=[FC('squint','line'),FC('wide','o',T=81,brows='raised'),FC('happy','grin',T=83)],pops=['T83'])])

# ===== 4 AKTION (30.4–36.5): einpacken, verschicken =====
shot('s11',87,B,DAY,'medium',camera=med(head('hero',.0,-2.25),22,3.4,fov=46,camDY=.75),state=F(packed=0,wrapped=0,pile=0,freight=False),
     anim=[F(key='packed',**{'from':0,'to':10},T0=91,T1=96,ease='lin')],
     actors=[F(id='hero',pos=[.0,0,-2.25],poses=[F(at=0,pose='give'),F(T=93,pose='hold',frames=3),F(T=95,pose='give',frames=3)],props=[F(at=0,prop='brick')],faces=[FC('squint','line',brows='angry'),FC('happy','grin',T=97)],hits=['T92','T94','T96'])])
shot('s12',99,B,DAY,'reveal',camera=cam([2.6,1.3,5.2],[-.5,5.2,13],[4.6,.9,1.4],[5.2,1.4,.2],fov=46,fovTo=50),noAim=True,state=F(packed=10,wrapped=0,pile=.35,freight=False),
     anim=[F(key='pile',**{'from':.35,'to':1.0},T0=99,T1=105,ease='ios')],
     actors=[F(id='hero',pos=[4.0,0,2.45],poses=[F(at=0,pose='swingUp'),F(T=101,pose='swingDn',frames=3),F(T=104,pose='raise',frames=4)],props=[F(at=0,prop='stamp')],faces=[FC('happy','grin')],hits=['T101'])])

# ===== 5 MECHANISMUS (36.5–45.5): Post muss liefern; Bahn, Schmalspur, Wagen =====
shot('s13',107,V,DAYPO,'medium',camera=cam([-1.0,1.3,1.5],[-1.3,1.35,1.95],[-2.2,1.1,5.3],fov=48),exposure=1.3,state=dict(LOT,pile=.85,mailwagon=True),
     actors=[F(id='postmaster',pos=[-2.2,PORCH,5.3],floorY=PORCH,poses=[F(at=0,pose='hold'),F(T=113,pose='shrug',frames=4)],props=[F(at=0,prop='crate'),F(T=113,prop=None)],faces=[FC('squint','frown'),FC('wide','o',T=113,brows='raised')],sweat=0,hits=['T110'])])
shot('s14',117,R,DAY,'halbtotale',camera=cam([5,2.3,7.5],[3,2.0,6.5],[-3,1,0],[1,1,0],fov=48),noAim=True,state=F(trainX=-10,wagon=False),
     anim=[F(key='trainX',**{'from':-10,'to':3},T0=117,T1=126,ease='lin')])
U0=.2
q=lambda u:[-30+u*56,0,-6-u*13]
shot('s15',126,R,DAY,'wide',camera=cam([-13,H(-13,-4)+3.4,-0.9],[-9,H(-9,-4)+3.8,-0.6],[-13.5,H(-13.5,-9)+.8,-8.5],[-2,H(-2,-11)+.8,-11.2],fov=48),noAim=True,state=F(trainX=-60,train=False,wagonU=.3),
     anim=[F(key='wagonU',**{'from':.3,'to':.48},T0=126,T1=133,ease='lin')])

# ===== 6 WENDE 3 (45.5–51.2): Telegramm =====
shot('s16',133,V,DAYPO,'medium',camera=med(head('postmaster',.9,5.3,PORCH),190,3.3,fov=44),exposure=1.3,state=dict(LOT,pile=.85,mailwagon=True),
     actors=[F(id='postmaster',pos=[.9,PORCH,5.3],floorY=PORCH,poses=[F(at=0,pose='stand'),F(T=135,pose='holdUp',frames=4)],props=[F(at=0,prop=None),F(T=135,prop='telegram')],faces=[FC('dot','line'),FC('wide','o',T=137,brows='raised')],pops=['T135'])])
shot('s17',139,V,DAYPO,'close',camera=cam([.7,1.2,2.7],[.75,1.22,3.05],[.92,1.0,5.3],fov=42),noAim=True,exposure=1.3,state=dict(LOT,pile=.85),
     actors=[F(id='postmaster',pos=[.9,PORCH,5.3],floorY=PORCH,pose='holdUp',prop='telegram',bigProp=True,faces=[FC('wide','frown',brows='raised')],sweat=0)])

# ===== 7 AUFLÖSUNG (51.2–61.6): Nachbarn teilen, Bank wächst =====
shot('s18',150,V,DAY,'halbtotale',camera=cam([-3.2,2.0,-.6],[-4.6,2.3,-.2],[-6.5,.7,2.4],[-8,.7,2.5],fov=50),noAim=True,exposure=1.2,state=dict(LOT,queue=True,pile=.85))
shot('s19',159,V,DAYPO,'medium',camera=cam([-.6,1.3,2.0],[-.75,1.3,2.4],[-.85,1.0,5.3],fov=46),exposure=1.3,aimAt='farmer',state=dict(LOT,pile=.7),
     actors=[F(id='farmer',pos=[-1.35,PORCH,5.6],floorY=PORCH,poses=[F(at=0,pose='give')],props=[F(at=0,prop='pen')],faces=[FC('squint','line'),FC('happy','smile',T=164)],hits=['T162']),
             F(id='postmaster',pos=[-.62,PORCH,5.3],floorY=PORCH,poses=[F(at=0,pose='hold')],prop='crate',faces=[FC('dot','smile')])])
shot('s20',169,V,DAY,'reveal',camera=cam([2.6,1.5,-.6],[5.5,6.0,4.4],[0,2.0,-6.2],[0,2.8,-7],fov=48,fovTo=54),noAim=True,state=dict(LOT,bank=.03,crowd=True,cheer=True,pile=.3),
     anim=[F(key='bank',**{'from':.03,'to':1.0},T0=169,T1=176,ease='lin')])

# ===== 8 SCHLUSS (61.6–Ende): Regel gegen Bank, reimt auf den Hook =====
shot('s21',183,V,DAYPO,'medium',camera=med(head('postmaster',1.55,5.35,PORCH),192,3.4,fov=44,dx=.35),exposure=1.3,state=dict(LOT,bank=1,poster='rule',pile=0),
     actors=[F(id='postmaster',pos=[1.55,PORCH,5.35],floorY=PORCH,poses=[F(at=0,pose='point')],faces=[FC('smug','smirk',sideDir=1),FC('dot','smile',T=188)],hits=['T185'])])
shot('s22',190,V,DAY,'reveal',camera=cam([-.4,1.05,-2.15],[2.5,3.0,5.0],[-.55,.95,-4.45],[0,2.6,-6.5],fov=42,fovTo=52),state=dict(LOT,bank=1,crowd=True,cheer=True,pile=0),aimSkipFrom=False,
     actors=[F(id='hero',pos=[-.55,WALK,-4.45],floorY=WALK,poses=[F(at=0,pose='holdUp'),F(T=192,pose='raise',frames=4)],props=[F(at=0,prop='parcel')],faces=[FC('smug','smirk'),FC('happy','grin',T=191)],pops=['T191'])])

# ---- Umrechnen: T<n> -> relative Zeit ----
def rel(v,t0):
    if isinstance(v,str) and v.startswith('T'):return round(w(int(v[1:]))-t0,3)
    return v
for s_ in S:
    pass
for k,s in enumerate(S):s['t0']=0.0 if k==0 else round(w(s['wi'])-LEAD,3)
for k,s in enumerate(S):
    s['t1']=S[k+1]['t0'] if k+1<len(S) else END
    t0=s['t0'];c=s['camera']
    if 'crankT' in s['state']:s['state']['crank']=[rel(x,t0) for x in s['state'].pop('crankT')]
    if 'snap' in c and 'T' in c['snap']:c['snap']['at']=rel('T%d'%c['snap'].pop('T'),t0)
    for kf in s.get('stateKeys',[]):
        if 'T' in kf:kf['at']=rel('T%d'%kf.pop('T'),t0)
    for d in s.get('dust',[]):
        if 'T' in d:d['at']=rel('T%d'%d.pop('T'),t0)
    for a in s.get('actors',[]):
        for key in ('poses','faces','props','lie'):
            if isinstance(a.get(key),list):
                for kf in a[key]:
                    if 'T' in kf:kf['at']=rel('T%d'%kf.pop('T'),t0)
        for key in ('hits','pops'):
            if key in a:a[key]=[rel(x,t0) for x in a[key]]
        for key in ('sweat','thumb','nope','danceT','bowT'):
            if key in a:a[key]=rel(a[key],t0)
        if 'talk' in a:a['talk']=[[rel(x,t0),round(rel(x,t0)+y,3)] if isinstance(x,str) else [x,y] for x,y in a['talk']]
        if 'walk' in a:a['walk']['t']=[rel(x,t0) for x in a['walk']['t']]
    for an in s.get('anim',[]):
        an['t0']=round(max(0,w(an.pop('T0'))-t0),3);an['t1']=round(w(an.pop('T1'))-t0,3)
        if an['t1']<=an['t0']:an['t1']=round(an['t0']+.5,3)
    s.pop('wi')

# ---- Kadrier-Check: Gesichter projizieren ----
def sub(a,b):return [a[i]-b[i] for i in range(3)]
def dot(a,b):return sum(a[i]*b[i] for i in range(3))
def cross(a,b):return [a[1]*b[2]-a[2]*b[1],a[2]*b[0]-a[0]*b[2],a[0]*b[1]-a[1]*b[0]]
def nrm(a):l=math.sqrt(dot(a,a));return [x/l for x in a]
def lerp(a,b,u):return [a[i]+(b[i]-a[i])*u for i in range(3)]
def proj(p,l,fov,q):
    f=nrm(sub(l,p));r=nrm(cross(f,[0,1,0]));u=cross(r,f);v=sub(q,p);z=dot(v,f)
    if z<=0.05:return None
    t=math.tan(math.radians(fov/2));return (.5+dot(v,r)/z/(t*ASPECT)/2,.5-dot(v,u)/z/t/2)
def ease(u,e):return .5-.5*math.cos(math.pi*u) if e=='ios' else u
# ---- Auto-Aim: Blick so nachführen, dass das Hauptgesicht im sicheren Bereich liegt (Kamerapfad bleibt) ----
def actor_pos(a,u,D):
    if 'walk' in a:
        t_=a['walk']['t'];k=max(0,min(1,(u*D-t_[0])/max(.001,t_[1]-t_[0])));p=lerp(a['walk']['from'],a['walk']['to'],k);return [p[0],p[1]+face(a['id']),p[2]]
    return [a['pos'][0],a.get('floorY',0)+face(a['id']),a['pos'][2]]
def aim_one(p,l,fov,q,box=(.2,.8,.2,.56)):
    l=list(l)
    for _ in range(12):
        pr=proj(p,l,fov,q)
        if pr is None:return l
        x,y=pr;tx=min(max(x,box[0]),box[1]);ty=min(max(y,box[2]),box[3])
        if abs(tx-x)<.005 and abs(ty-y)<.005:break
        f=nrm(sub(l,p));r=nrm(cross(f,[0,1,0]));u=cross(r,f);zl=math.sqrt(dot(sub(l,p),sub(l,p)));t=math.tan(math.radians(fov/2))
        dx=(x-tx)*2*t*ASPECT*zl*.8;dy=-(y-ty)*2*t*zl*.8
        l=[l[i]+r[i]*dx+u[i]*dy for i in range(3)]
    return [round(v,3) for v in l]
for s in S:
    if not s.get('actors') or s.get('noAim'):continue
    c=s['camera'];D=s['t1']-s['t0'];a=[x for x in s['actors'] if x['id']==s.get('aimAt',s['actors'][0]['id'])][0]
    fov1=c.get('fovTo',c['fov'])
    if 'snap' in c:fov1=c['snap']['fov']
    if not s.get('aimSkipFrom'):c['look']=aim_one(c['from'],c['look'],c['fov'],actor_pos(a,0,D))
    if 'snap' not in c or 'look' not in c['snap']:c['lookTo']=aim_one(c.get('to',c['from']),c.get('lookTo',c['look']),fov1,actor_pos(a,1,D))
    else:c['snap']['look']=aim_one(c.get('to',c['from']),c['snap']['look'],fov1,actor_pos(a,1,D))
WARN=[]
for s in S:
    c=s['camera'];D=s['t1']-s['t0']
    for u in (0.05,0.5,0.95):
        ue=ease(u,c.get('ease','ios'))
        p=lerp(c['from'],c.get('to',c['from']),ue);l=lerp(c['look'],c.get('lookTo',c['look']),ue);fov=c['fov']+(c.get('fovTo',c['fov'])-c['fov'])*ue
        if 'snap' in c and u*D>c['snap']['at']+.2:fov=c['snap']['fov'];l=c['snap'].get('look',l)
        for a in s.get('actors',[]):
            pos=a['pos']
            if 'walk' in a:
                t_=a['walk']['t'];k=max(0,min(1,(u*D-t_[0])/max(.001,t_[1]-t_[0])));pos=lerp(a['walk']['from'],a['walk']['to'],k)
            fl=pos[1] if 'walk' in a else a.get('floorY',0)
            hp=[pos[0],fl+face(a['id'])*(a.get('scale',1)),pos[2]]
            pr=proj(p,l,fov,hp)
            if pr is None:WARN.append(f"{s['id']} u={u} {a['id']} hinter Kamera");continue
            x,y=pr
            if not(.1<x<.9 and .12<y<.66):WARN.append(f"{s['id']} u={u} {a['id']} Gesicht bei x={x:.2f} y={y:.2f}")
# Untertitel: Zahlen als Ziffern
CAPI={2:'15,000',3:'',28:'1916,',77:'50',99:'15,000',100:'',142:'200',143:''}
cw=json.load(open(f'{D_}/vo/vo_words.json'))
for i,x in enumerate(cw['words']):x['text']=CAPI.get(i,x['text'])
json.dump(cw,open(f'{D_}/vo/cap_words.json','w'),indent=0)
film=dict(slug='vernal',fps=30,width=1080,height=1920,duration=END,wordsFile='vo/cap_words.json',vo='vo/vo.flac',cast=CAST,smaa=True,look='toy',spriteCrowd=True,
  sets=[dict(id='ver',type='vernal',origin=[0,0,0]),dict(id='brk',type='brickyard',origin=[0,0,400]),dict(id='rte',type='route',origin=[0,0,800])],
  grade=dict(exposure=1.0,sat=1.0,charSat=1.0,contrast=1.0,scurve=0,ink=0,gamma=1.0,toonGain=1.1),
  captions=dict(y=1344,emph=[18,23,193]),
  iris=dict(t0=round(WORDS[-1]['end']+0.2,3),dur=0.75,target=[0,2.6,-6.3]),
  shots=S)
json.dump(film,open(f'{D_}/film.json','w'),indent=1)
lens=[s['t1']-s['t0'] for s in S]
print('shots',len(S),'dauer',END,'avg %.2f max %.2f min %.2f'%(sum(lens)/len(lens),max(lens),min(lens)),'Schnitte/min %.1f'%((len(S)-1)/END*60))
from collections import Counter;print(Counter(s['size'] for s in S),Counter(s['transitionIn'] for s in S))
print('Kadrier-Warnungen:',len(WARN));[print(' ',x) for x in WARN]
