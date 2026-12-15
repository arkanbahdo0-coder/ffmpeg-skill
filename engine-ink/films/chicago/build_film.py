"""Erzeugt film.json für "The Hotel That Climbed Out of the Mud" (Raising of Chicago, Tremont House 1861) aus Wortzeiten + Shot-Liste.
Look „Spielzeugwelt“ (look:'toy'), 3D-Toon-Blobs. 23 Shots / ~65,5 s ≈ 20 Schnitte/min. 'T<n>' = Beginn von Wort n (absolut) -> Shot-relativ.
Vorlage: films/havasu/build_film.py."""
import json,os,math
D_=os.path.dirname(os.path.abspath(__file__))
WORDS=json.load(open(f'{D_}/vo/vo_words.json'))['words']
CAST=json.load(open(f'{D_}/cast.json'))
LEAD=2/30;ASPECT=9/16
def w(i):return WORDS[i]['start']
END=round(WORDS[-1]['end']+1.3,3)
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
# Set-Konstanten (aus src/sets/chicago.js / tremont.js)
R=1.3;FZ=-6.5;WALK=.12          # Hebung, Fassade, Oberkante Gehweg vor dem Hotel
OLD=F(rise=0,fill=0,front=0,works=False,crowd=True)

# ===== 1 HOOK (0–10.8): Rätsel an der Treppe =====
shot('s01',0,'chi',DAY,'medium',camera=cam([2.9,1.05,-1.6],[2.3,1.1,-2.3],[.7,1.0,-4.6],fov=44,fovTo=40),state=dict(OLD,rise=.25),
     anim=[F(key='rise',**{'from':.25,'to':.32},T0=8,T1=10,ease='ios')],
     actors=[F(id='guest',pos=[.8,WALK,-4.5],floorY=WALK,walk=F(**{'from':[-.2,WALK,-5.0],'to':[.8,WALK,-4.5]},t=[0,'T6'],ease='ios'),yaw=-30,
       poses=[F(at=0,pose='walk'),F(T=7,pose='stand',frames=4),F(T=8,pose='think',frames=5)],faces=[FC('dot','smile'),FC('squint','line',T=8,brows='raised')],pops=['T8'])])
shot('s02',11,'chi',DAY,'medium',camera=cam([3.6,1.0,-2.0],[3.2,1.0,-2.3],[.4,.8,-5.3],fov=46),state=dict(OLD,rise=.32),
     stateKeys=[F(T=13,set=F(rise=.44)),F(T=15,set=F(rise=.56)),F(T=18,set=F(rise=.68))],
     actors=[F(id='guest',pos=[1.4,WALK,-4.3],floorY=WALK,yaw=-55,poses=[F(at=0,pose='hip')],faces=[FC('dot','line'),FC('squint','frown',T=15),FC('wide','o',T=18,brows='raised')],hits=['T13','T15','T18'])])
shot('s03',20,'chi',DAY,'medium',camera=cam([-1.0,.55,-2.3],[-1.2,.5,-2.6],[-2.5,1.35,-5.6],[-2.6,1.6,-5.8],fov=50),noAim=True,state=dict(OLD,rise=1.0),
     actors=[F(id='guest',pos=[-2.2,WALK,-4.55],floorY=WALK,pose='stand',prop='suitcase',yaw=0,faces=[FC('dot','line'),FC('wide','o',T=25,brows='raised')],pops=['T25'])])
shot('s04',30,'chi',DAY,'close',camera=med(head('guest',.9,-4.4,WALK),-25,2.5,fov=40),state=dict(OLD,rise=.8),
     actors=[F(id='guest',pos=[.9,WALK,-4.4],floorY=WALK,poses=[F(at=0,pose='shrug')],faces=[FC('side','frown',sideDir=-1),FC('squint','line',T=33)],hits=['T32'])])

# ===== 2 TWIST 1 (12.5–15.9): das ganze Hotel steigt =====
shot('s05',35,'chi',DAY,'reveal',camera=cam([5.0,1.6,1.0],[9.5,5.6,7.5],[0,2.2,-6.5],[0,4.0,-7.0],fov=46,fovTo=52),noAim=True,state=dict(OLD,rise=.6,works=True,crankT=['T36','T39','T41']),
     anim=[F(key='rise',**{'from':.6,'to':.75},T0=37,T1=42,ease='ios')])

# ===== 3 SETUP (15.9–26.2): Sumpf, Schlamm, Cholera, Entschluss =====
shot('s06',43,'chi',DAY,'wide',camera=cam([-17,15,5],[-14,13.5,4],[2,0,-4],[3,0,-5],fov=50),noAim=True,state=dict(OLD,mud=1,crowd=False))
shot('s07',49,'chi',DAY,'halbtotale',camera=cam([-11.6,1.35,4.9],[-12.0,1.3,4.6],[-15.0,.9,1.6],fov=46),state=dict(OLD,mud=1),
     actors=[F(id='guest',pos=[-14.2,0,2.3],walk=F(**{'from':[-15.6,0,1.5],'to':[-14.2,0,2.3]},t=[0,'T53'],ease='ios'),poses=[F(at=0,pose='walk'),F(T=54,pose='shock',frames=4)],
       faces=[FC('squint','frown'),FC('wide','o',T=54)],sweat='T52')])
shot('s08',55,'chi',DAY,'medium',camera=cam([-16.8,1.6,1.6],[-16.75,1.6,1.9],[-16.7,1.32,5.6],fov=56),noAim=True,exposure=1.3,state=dict(OLD,mud=1,cholera=True),
     actors=[F(id='guest',pos=[-16.2,WALK,4.9],floorY=WALK,yaw=40,pose='stand',faces=[FC('side','line',sideDir=1),FC('wide','frown',T=58,brows='raised')],sweat='T57',hits=['T58'])])
shot('s09',63,'chi',DAY,'reveal',camera=cam([-2.6,1.4,4.4],[-3.0,2.8,5.6],[-1.8,1.0,.9],[-1.2,1.6,-2.0],fov=46,fovTo=50),state=dict(OLD,mud=1,cheer=True),
     actors=[F(id='guest',pos=[-1.8,0,.9],poses=[F(at=0,pose='point'),F(T=68,pose='raise',frames=5)],faces=[FC('dot','smile'),FC('happy','grin',T=68)],pops=['T68'],dance=True,danceT='T68')])

# ===== 4 STRASSE HOCH (26.2–32.1) =====
shot('s10',74,'chi',DAY,'halbtotale',camera=cam([-9.5,1.3,3.4],[-8.0,1.2,3.2],[2.0,.4,0],[4.0,.4,0],fov=48),noAim=True,state=dict(OLD,mud=1,pipes=0,crowd=False),
     anim=[F(key='pipes',**{'from':.25,'to':.75},T0=74,T1=80,ease='lin')])
shot('s11',80,'chi',DAY,'wide',camera=cam([7.5,3.2,3.6],[6.8,3.4,3.2],[-1.0,.5,0],[-1.0,.9,0],fov=50),noAim=True,state=dict(OLD,mud=0,pipes=1,fill=0,crowd=False),
     anim=[F(key='fill',**{'from':0.0,'to':1.0},T0=81,T1=85,ease='ios')],dust=[F(T=82,pos=[1.0,1.0,1.0],size=2.2),F(T=84,pos=[-3.0,1.3,-1.0],size=2.0)])
shot('s12',85,'chi',DAY,'medium',camera=cam([3.9,2.3,-2.0],[3.6,2.25,-2.3],[1.4,1.2,-5.2],fov=52),state=dict(OLD,fill=1,pipes=1),
     actors=[F(id='guest',pos=[1.5,WALK,-4.9],floorY=WALK,poses=[F(at=0,pose='stand'),F(T=89,pose='point',frames=4)],faces=[FC('dot','line'),FC('squint','frown',T=89,brows='angry')],hits=['T89'])])

# ===== 5 PULLMAN (32.1–42.5) =====
shot('s13',92,'chi',DAY,'wide',camera=cam([6.5,2.0,1.2],[5.6,2.2,.6],[0,2.6,-6.5],[0,9.5,-6.5],fov=56),noAim=True,state=dict(OLD,fill=1,pipes=1))
shot('s14',101,'chi',DAY,'medium',camera=cam([-5.6,1.05,-4.5],[-5.1,1.05,-4.55],[-2.6,1.1,-4.9],fov=46),state=dict(OLD,fill=1,pipes=1,works=True,rise=.05),
     actors=[F(id='pullman',pos=[-2.6,WALK,-5.0],floorY=WALK,poses=[F(at=0,pose='hip'),F(T=107,pose='holdUp',frames=5)],props=[F(at=0,prop=None),F(T=107,prop='pane')],
       faces=[FC('smug','smirk'),FC('happy','grin',T=110)],pops=['T107'],talk=[['T102',1.0]])])
shot('s15',114,'chi',DAY,'medium',camera=cam([-1.2,2.25,-2.8],[-1.4,2.15,-3.0],[-2.7,1.0,-5.0],fov=46),state=dict(OLD,fill=1,pipes=1,works=True,rise=.05),
     actors=[F(id='pullman',pos=[-2.7,WALK,-5.0],floorY=WALK,poses=[F(at=0,pose='shrug'),F(T=119,pose='wave',frames=4)],faces=[FC('side','smirk',sideDir=-1),FC('smug','smirk',T=119)],hits=['T117'])])

# ===== 6 MECHANISMUS (42.5–53.9) =====
shot('s16',122,'chi',DAY,'halbtotale',camera=cam([-9.6,.75,-4.35],[-8.8,.8,-4.4],[0,.45,-6.1],[0,.5,-6.2],fov=50),noAim=True,state=dict(OLD,fill=1,pipes=1,works=True,rise=.3,crowd=True,crankT=['T124','T127','T130']))
shot('s17',132,'chi',DAY,'close',camera=med(head('pullman',-2.4,-5.0,WALK),-15,2.4,fov=42),state=dict(OLD,fill=1,pipes=1,works=True,rise=.35),
     actors=[F(id='pullman',pos=[-2.4,WALK,-5.0],floorY=WALK,poses=[F(at=0,pose='stand'),F(T=134,pose='holdUp',frames=3)],props=[F(at=0,prop=None),F(T=134,prop='whistle')],faces=[FC('dot','line'),FC('squint','o',T=134)],hits=['T134'])])
shot('s18',137,'chi',DAY,'close',camera=cam([-5.6,1.25,-3.9],[-5.4,1.2,-4.05],[-4.2,.45,-6.1],fov=54),noAim=True,state=dict(OLD,fill=1,pipes=1,works=True,rise=.4,crankT=['T141']),
     anim=[F(key='rise',**{'from':.4,'to':.42},T0=141,T1=142,ease='ios')])
shot('s19',143,'chi',DAY,'medium',camera=cam([12.6,1.6,-3.2],[12.3,1.6,-3.6],[10.2,1.3,-6.3],[10.2,1.45,-6.3],fov=50),noAim=True,state=dict(OLD,fill=1,pipes=1,works=True,rise=.42,crankT=['T143','T148','T150']),
     anim=[F(key='rise',**{'from':.42,'to':.47},T0=144,T1=146,ease='ios'),F(key='rise',**{'from':.47,'to':.52},T0=148,T1=149,ease='ios'),F(key='rise',**{'from':.52,'to':.57},T0=150,T1=151,ease='ios')])

# ===== 7 DRINNEN (53.9–56.5) =====
shot('s20',152,'tre',INT,'medium',camera=med(head('guest',.8,-2.75,.23),35,2.8,fov=50,camDY=.25,f=.45),state=F(sink=.4,jiggle=True,diners=True),
     anim=[F(key='sink',**{'from':.4,'to':.55},T0=152,T1=160,ease='lin')],
     actors=[F(id='guest',pos=[.8,.23,-2.75],floorY=.23,sit=True,abs=0,poses=[F(at=0,pose='holdUp'),F(T=157,pose='give',frames=4)],props=[F(at=0,prop='cup'),F(T=157,prop='key')],
       faces=[FC('happy','smile'),FC('dot','smile',T=157)],pops=['T157'])])

# ===== 8 AUFLÖSUNG (56.5–60.6) =====
shot('s21',160,'chi',DAY,'wide',camera=cam([7.5,4.2,5.0],[8.8,5.2,7.0],[0,2.4,-6.0],[0,3.0,-6.5],fov=50),noAim=True,state=dict(OLD,fill=1,pipes=1,rise=1,front=0,works=True,crowd=True,cheer=True),
     anim=[F(key='front',**{'from':0.0,'to':1.0},T0=166,T1=172,ease='ios')])

# ===== 9 SCHLUSS reimt auf den Anfang (60.6–Ende) =====
FR=1.3+WALK
shot('s22',173,'chi',DAY,'medium',camera=cam([2.9,FR+1.0,-1.7],[2.3,FR+1.05,-2.3],[.7,FR+.95,-4.6],fov=44,fovTo=40),state=dict(OLD,fill=1,pipes=1,rise=1,front=1),
     actors=[F(id='guest',pos=[.8,FR,-4.5],floorY=FR,yaw=-30,poses=[F(at=0,pose='think'),F(T=179,pose='hip',frames=4)],faces=[FC('squint','line',brows='raised'),FC('smug','smirk',T=176)],pops=['T176'])])
shot('s23',180,'chi',DAY,'reveal',camera=cam([1.2,FR+1.1,-2.9],[6.0,FR+3.6,6.5],[.6,FR+.9,-4.7],[0,FR+3.0,-6.5],fov=40,fovTo=50),state=dict(OLD,fill=1,pipes=1,rise=1,front=1,cheer=True),aimSkipFrom=False,
     actors=[F(id='guest',pos=[.6,FR,-4.7],floorY=FR,poses=[F(at=0,pose='holdUp')],prop='cup',faces=[FC('happy','grin')],pops=['T183'])])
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
CAPI={}
cw=json.load(open(f'{D_}/vo/vo_words.json'))
for i,x in enumerate(cw['words']):x['text']=CAPI.get(i,x['text'])
json.dump(cw,open(f'{D_}/vo/cap_words.json','w'),indent=0)
film=dict(slug='chicago',fps=30,width=1080,height=1920,duration=END,wordsFile='vo/cap_words.json',vo='vo/vo.flac',cast=CAST,smaa=True,look='toy',spriteCrowd=True,
  sets=[dict(id='chi',type='chicago',origin=[0,0,0]),dict(id='tre',type='tremont',origin=[0,0,400])],
  grade=dict(exposure=1.0,sat=1.0,charSat=1.0,contrast=1.0,scurve=0,ink=0,gamma=1.0,toonGain=1.1),
  captions=dict(y=1344,emph=[39,68,142,186]),
  iris=dict(t0=round(WORDS[-1]['end']+0.3,3),dur=0.75,target=[0,4.0,-6.5]),
  shots=S)
json.dump(film,open(f'{D_}/film.json','w'),indent=1)
lens=[s['t1']-s['t0'] for s in S]
print('shots',len(S),'dauer',END,'avg %.2f max %.2f min %.2f'%(sum(lens)/len(lens),max(lens),min(lens)),'Schnitte/min %.1f'%((len(S)-1)/END*60))
from collections import Counter;print(Counter(s['size'] for s in S),Counter(s['transitionIn'] for s in S))
print('Kadrier-Warnungen:',len(WARN));[print(' ',x) for x in WARN]
