"""Erzeugt film.json für "The Bridge That Moved to the Desert" (London Bridge, Lake Havasu, Blob-Welt) aus Wortzeiten + Shot-Liste.
Ziel ggü. Spiers: weniger Schnitte (20 Shots / 64,7 s ≈ 17,6 Schnitte/min statt ~28), mehrere Teilsätze pro Shot mit Kamerafahrt,
mehr Halbtotalen in dekorierten Sets, Requisiten im Raum statt Vollbild-Papier. 'T<n>' = Beginn von Wort n (absolut) -> Shot-relativ.
Vorlage: films/spiers/build_film.py (Branch projekt-spiers)."""
import json,os,math
D_=os.path.dirname(os.path.abspath(__file__))
WORDS=json.load(open(f'{D_}/vo/vo_words.json'))['words']
CAST=json.load(open(f'{D_}/cast.json'))
LEAD=2/30;ASPECT=9/16
def w(i):return WORDS[i]['start']
END=round(WORDS[-1]['end']+1.25,3)
def sc(id):return CAST[id].get('scale',1)*1.15
def face(id):c=CAST[id];return ((c.get('legs',1)*300-22)+.665*c.get('blobH',1)*640)/820*sc(id)
def head(id,x,z,fl=0.0):return [x,fl+face(id),z]
def med(h,az,d,fov=42,f=.38,dolly=.1,camDY=-.12,dx=0.0,**k):
    a=math.radians(az);lx,ly,lz=h[0]+dx,h[1],h[2]
    ly=ly-d*math.tan(math.radians(fov/2))*2*(.5-f)
    cx,cy,cz=lx+d*math.sin(a),h[1]+camDY,lz+d*math.cos(a)
    P=lambda s:[round(lx+(cx-lx)*s,3),round(ly+(cy-ly)*s,3),round(lz+(cz-lz)*s,3)]
    c={'from':P(1+dolly/2),'to':P(1-dolly/2),'look':[round(lx,3),round(ly,3),round(lz,3)],'fov':fov};c.update(k);return c
def cam(fr,to,look,lookTo=None,fov=45,fovTo=None,ease='ios',**k):
    c={'from':fr,'to':to,'look':look,'fov':fov,'ease':ease}
    if lookTo:c['lookTo']=lookTo
    if fovTo:c['fovTo']=fovTo
    c.update(k);return c
S=[]
def shot(id,wi,set,light,size,tr='cut',**k):S.append(dict(id=id,wi=wi,set=set,lighting=light,size=size,transitionIn=tr,**k))
F=lambda **k:k
FC=lambda e,m,**k:F(eyes=e,mouth=m,**k)
FOG,SUN,GOLD,BH,WIN='fog-day','exterior-sunny','golden-hour','blue-hour','day-interior-window'
CL=os.environ.get('CLIGHT','day-interior-window')  # Ratssaal: Fenster-Gegenlicht machte ihn dunkel (look.py Luma 0,18–0,26)
# Set-Konstanten (aus src/sets/*.js)
DK=4.06            # Fahrbahn-Oberkante der Brücke (LB.D + Belag)
QY=1.6             # Kai-Höhe London
HAV=F(build=1,skin=1,dig=0,water=0)          # Brücke fertig auf trockenem Sand
DONE=F(build=1,skin=1,dig=1,water=1,site=False,ceremony=True,lampsOn=True)

# ===== 1 HOOK (0–7.0): Paradox =====
shot('s01',0,'havasu',SUN,'reveal',camera=cam([.55,1.05,3.3],[2.6,2.7,12.8],[0,.95,1.0],[0,2.3,0],fov=44,fovTo=50),state=F(**HAV,scaffold=False,crane=.2),
     actors=[F(id='mcc',pos=[0,0,1.0],poses=[F(at=0,pose='shrug'),F(T=4,pose='wave',frames=5)],faces=[FC('dot','smile',brows='raised'),FC('happy','grin',T=4)],pops=['T4'])])
shot('s02',7,'havasu',SUN,'halbtotale',camera=cam([7.2,2.1,9.6],[6.0,2.5,8.0],[1.2,1.0,0],[.4,1.1,0],fov=48),state=F(**HAV,scaffold=False,crane=.2,ghost=0),
     anim=[F(key='ghost',**{'from':0.0,'to':1.0},T0=14,T1=15,ease='ios'),F(key='ghost',**{'from':1.0,'to':0.0},T0=18,T1=20,ease='ios')],
     actors=[F(id='mcc',pos=[3.3,0,4.3],pose='point',faces=[FC('dot','smile'),FC('wide','o',T=15,brows='raised'),FC('side','line',T=19,sideDir=-1)],pops=['T15'])])

# ===== 2 REGEL / SETUP (7.0–13.0): London Bridge sinkt =====
shot('s03',21,'thames',FOG,'wide',camera=cam([15.5,2.7,17.0],[8.2,1.25,6.4],[2.0,2.6,0],[4.4,1.15,2.5],fov=48,fovTo=44),state=F(traffic=True,gauge=0,sink=0,barge=0),
     anim=[F(key='gauge',**{'from':0.0,'to':1.0},T0=27,T1=32,ease='ios'),F(key='sink',**{'from':0.0,'to':.1},T0=27,T1=32,ease='ios')])
shot('s04',33,'thames',FOG,'halbtotale',camera=cam([-24.6,QY+1.25,9.2],[-24.0,QY+1.2,8.6],[-14.0,DK+.4,0],[-13.0,DK+.2,0],fov=48),state=F(traffic=True,jam=True,gauge=1,sink=.1),
     anim=[F(key='sink',**{'from':.1,'to':.22},T0=35,T1=38,ease='ios')],dust=[F(T=36,pos=[-13.5,DK+.3,.7],size=1.8)],
     actors=[F(id='luckin',pos=[-22.2,QY,5.6],floorY=QY,pose='hold',prop='umbrella',faces=[FC('dot','line',brows='raised'),FC('wide','o',T=35,brows='raised')],sweat='T36')])

# ===== 3 IDEE + SKEPTIKER (13.0–23.8) =====
shot('s05',39,'council',CL,'halbtotale',camera=cam([-.1,2.05,2.8],[.4,1.95,2.5],[1.6,1.2,-1.1],[1.7,1.25,-1.1],fov=46),state=F(poster=0,cost=False),
     anim=[F(key='poster',**{'from':0.0,'to':1.0},T0=46,T1=48,ease='ios')],
     actors=[F(id='luckin',pos=[2.35,0,-.7],poses=[F(at=0,pose='hold'),F(T=45,pose='point',frames=4),F(T=46,pose='raise',frames=5)],prop='umbrella',faces=[FC('dot','smile'),FC('happy','grin',T=45)],pops=['T46'])])
shot('s06',50,'tycoon',WIN,'halbtotale',camera=cam([-1.9,1.85,3.1],[.5,1.6,3.1],[-1.3,1.5,-2.4],[-.3,1.2,-.2],fov=50,fovTo=46),state=F(price=0,paper=True),
     actors=[F(id='mcc',pos=[-.3,0,-.05],poses=[F(at=0,pose='hip'),F(T=58,pose='shock',frames=4)],talk=[['T55',.8]],faces=[FC('dot','smile'),FC('happy','grin',T=58),FC('squint','grin',T=61)],pops=['T58'],hits=['T61'])])
shot('s07',64,'council',CL,'medium',camera=cam([.0,2.0,2.6],[.2,1.95,2.4],[1.5,1.25,-.9],fov=46,snap=F(T=66,fov=40,look=[1.45,1.4,-1.15])),state=F(poster=1,cost=False,sold=False),
     stateKeys=[F(T=66,set=F(sold=True))],
     actors=[F(id='luckin',pos=[2.3,0,-.5],pose='hold',prop='umbrella',faces=[FC('dot','smile'),FC('wide','o',T=66,brows='raised')],pops=['T66'])])

# ===== 4 PREIS (23.8–31.6) =====
shot('s08',68,'council',CL,'halbtotale',camera=cam([1.6,1.65,2.9],[1.1,1.6,2.8],[-2.7,1.45,1.0],[-2.9,1.5,1.0],fov=50),state=F(poster=1,sold=True,cost=True),
     actors=[F(id='luckin',pos=[-2.15,0,.95],poses=[F(at=0,pose='hold'),F(T=74,pose='point',frames=4)],propDir=-1,prop='umbrella',faces=[FC('dot','line'),FC('wide','o',T=75,brows='raised')],talk=[['T68',1.0]])])
shot('s09',80,'tycoon',WIN,'halbtotale',camera=cam([-.6,1.45,2.7],[.4,1.4,1.75],[1.2,1.35,-1.0],[1.4,1.35,-1.1],fov=46),state=F(price=1,paper=True,check=False),
     stateKeys=[F(T=82,set=F(price=2)),F(T=85,set=F(price=3)),F(T=94,set=F(price=4,check=True))],
     actors=[F(id='mcc',pos=[.75,0,-.35],poses=[F(at=0,pose='point'),F(T=94,pose='holdUp',frames=5)],props=[F(at=0,prop=None),F(T=94,prop='check')],faces=[FC('smug','smirk'),FC('happy','grin',T=94)],pops=['T82','T94'])])

# ===== 5 AKTION (31.6–41.4): nummerieren, verschiffen, transportieren =====
shot('s10',95,'thames',FOG,'halbtotale',camera=cam([28.6,3.0,11.0],[27.7,2.8,10.0],[23.0,2.4,3.0],[24.0,2.3,4.0],fov=48),state=F(traffic=False,skin=.62,numbers=True,crane=True,pallets=True,barge=.5),
     actors=[F(id='worker',pos=[25.6,QY,5.8],floorY=QY,poses=[F(at=0,pose='swingUp'),F(T=96,pose='swingDn',frames=3),F(T=97,pose='swingUp',frames=3),F(T=98,pose='swingDn',frames=3)],prop='brush',faces=[FC('squint','grin')],hits=['T96','T98'])])
shot('s11',100,'thames',FOG,'medium',camera=med(head('worker',25.6,5.8,QY),-8,2.7,fov=44,dx=.1),state=F(traffic=False,skin=.62,numbers=True,crane=True,pallets=True,barge=.5),
     actors=[F(id='worker',pos=[25.6,QY,5.8],floorY=QY,pose='holdUp',prop='stone',note='3·12·07',faces=[FC('dot','smile'),FC('happy','grin',T=101)],pops=['T100','T101','T102'])])
shot('s12',103,'canal',SUN,'halbtotale','whip',whipDir=1,camera=cam([6.0,6.8,12.5],[11.5,6.2,9.5],[-5.0,2.0,0],[1.5,2.0,0],fov=52,ease='lin'),state=F(shipX=-6.0,gate=0,water=1.8),
     anim=[F(key='shipX',**{'from':-6.0,'to':2.0},T0=103,T1=111,ease='lin'),F(key='gate',**{'from':0.0,'to':1.0},T0=103,T1=110,ease='ios')])
shot('s13',111,'road',GOLD,'halbtotale',camera=cam([3.3,1.25,4.6],[2.4,1.2,4.1],[-.4,1.3,-.8],[.4,1.25,-1.0],fov=48),state=F(truckX=-16),
     anim=[F(key='truckX',**{'from':-16.0,'to':-1.0},T0=111,T1=118,ease='lin')],dust=[F(T=114,pos=[-4.0,.3,.8],size=1.8),F(T=116,pos=[-1.5,.3,.8],size=1.8)],
     actors=[F(id='mcc',pos=[1.05,0,-2.25],poses=[F(at=0,pose='stand'),F(T=113,pose='thumb',frames=4)],faces=[FC('dot','smile'),FC('happy','grin',T=113)],pops=['T113'])])

# ===== 6 SELTSAME FOLGE (41.4–45.2): Bögen auf trockenem Sand =====
shot('s14',118,'havasu',SUN,'halbtotale','dissolve',camera=cam([-.6,1.45,11.2],[.4,1.75,10.4],[-4.2,1.7,1.0],[-1.0,2.2,0],fov=48),state=F(build=.35,skin=1,dig=0,water=0,crane=.15),
     anim=[F(key='build',**{'from':.35,'to':1.0},T0=119,T1=129,ease='ios'),F(key='crane',**{'from':.15,'to':.8},T0=119,T1=127,ease='ios')],dust=[F(T=124,pos=[-5.5,.2,2.6],size=1.4)],
     actors=[F(id='mcc',pos=[-3.0,0,4.4],walk=F(**{'from':[-6.4,0,4.4],'to':[-2.0,0,4.4]},t=['T118','T127'],ease='lin'),pose='walk',faces=[FC('dot','smile'),FC('wide','o',T=127,brows='raised')])])

# ===== 7 "YOU SEE" + MECHANISMUS (45.2–52.2) =====
shot('s15',130,'havasu',SUN,'medium',camera=cam([-17.3,1.25,4.7],[-17.7,1.3,4.3],[-19.1,1.3,1.6],fov=44),state=F(build=1,skin=.36,numbers=True,dig=0,water=0,scaffold=False,crane=.5),
     actors=[F(id='mcc',pos=[-18.85,0,2.35],poses=[F(at=0,pose='stand'),F(T=136,pose='swingUp',frames=3),F(T=137,pose='swingDn',frames=3)],faces=[FC('dot','smile'),FC('smug','smirk',T=136)],hits=['T137'])])
shot('s16',138,'havasu',SUN,'halbtotale',camera=cam([-15.6,1.3,6.4],[-15.3,2.55,6.9],[-18.8,1.1,1.6],[-18.6,2.3,1.6],fov=48),state=F(build=1,skin=.36,numbers=True,dig=0,water=0,scaffold=False,crane=.5),
     anim=[F(key='skin',**{'from':.36,'to':.8},T0=139,T1=152,ease='lin')],
     actors=[F(id='worker',pos=[-17.4,0,2.6],poses=[F(at=0,pose='holdUp'),F(T=145,pose='raise',frames=5),F(T=148,pose='holdUp',frames=5)],prop='stone',note='1·04·11',faces=[FC('dot','smile'),FC('happy','grin',T=148)],pops=['T148'])])

# ===== 8 AUFLÖSUNG (52.2–60.4): Kanal, Flutung, Eröffnung =====
shot('s17',153,'havasu',SUN,'wide',camera=cam([-21.0,9.5,23.0],[-15.0,8.2,20.0],[0,.2,0],[0,0,1.0],fov=50),state=F(build=1,skin=1,dig=0,water=0,crane=.8),
     anim=[F(key='dig',**{'from':0.0,'to':1.0},T0=154,T1=161,ease='ios')],dust=[F(T=155,pos=[-11.5,.2,8.0],size=2.4),F(T=158,pos=[11.5,.2,-5.5],size=2.4),F(T=160,pos=[-11.0,.2,3.0],size=2.0)])
shot('s18',162,'havasu',SUN,'wide',camera=cam([17.2,1.4,19.0],[16.4,1.15,17.6],[3.0,-.2,-6.0],[2.5,-.3,-3.0],fov=48),noAim=True,state=F(build=1,skin=1,dig=1,water=.3,site=False),
     anim=[F(key='water',**{'from':.3,'to':1.0},T0=163,T1=167,ease='ios')],
     actors=[F(id='mcc',pos=[13.4,0,12.4],poses=[F(at=0,pose='point'),F(T=166,pose='raise',frames=4)],faces=[FC('wide','o',brows='raised'),FC('happy','grin',T=166)],pops=['T166'])])
shot('s19',168,'havasu',SUN,'halbtotale',camera=cam([-2.4,DK+1.3,1.0],[-1.7,DK+1.25,.85],[1.0,DK+.9,.35],[1.1,DK+.9,.3],fov=48),state=dict(DONE),
     stateKeys=[F(T=175,set=F(fireworks=1))],
     actors=[F(id='mayor',pos=[1.0,DK,-.75],floorY=DK,poses=[F(at=0,pose='wave'),F(T=175,pose='raise',frames=5)],faces=[FC('happy','smile'),FC('happy','grin',T=175)],pops=['T175'],talk=[['T170',1.2]]),
             F(id='mcc',pos=[1.1,DK,.3],floorY=DK,poses=[F(at=0,pose='stand'),F(T=175,pose='raise',frames=5)],faces=[FC('dot','smile'),FC('happy','grin',T=175)])])

# ===== 9 SCHLUSS beantwortet den Hook (60.4–64.7) =====
shot('s20',177,'havasu',BH,'reveal',camera=cam([10.5,6.2,17.0],[15.5,2.0,25.0],[0,3.4,0],[0,.2,2.0],fov=48,fovTo=52),state=dict(DONE,fireworks=1),
     actors=[F(id='mcc',pos=[.0,DK,.6],floorY=DK,pose='wave',faces=[FC('happy','grin')]),F(id='mayor',pos=[1.2,DK,.2],floorY=DK,pose='raise',faces=[FC('happy','grin')])])

# ---- Umrechnen: T<n> -> relative Zeit ----
def rel(v,t0):
    if isinstance(v,str) and v.startswith('T'):return round(w(int(v[1:]))-t0,3)
    return v
for s_ in S:
    EXP={'council':float(__import__('os').environ.get('CEXP','1.6')),'tycoon':float(__import__('os').environ.get('TEXP','1.9'))}
    if s_['set'] in EXP:s_['exposure']=EXP[s_['set']]
    if s_['id']=='s19':s_['exposure']=float(__import__('os').environ.get('GEXP','1.4'))
for k,s in enumerate(S):s['t0']=0.0 if k==0 else round(w(s['wi'])-LEAD,3)
for k,s in enumerate(S):
    s['t1']=S[k+1]['t0'] if k+1<len(S) else END
    t0=s['t0'];c=s['camera']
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
        for key in ('sweat','thumb','nope'):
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
CAPI={75:'1.2',76:'1.2',77:'1.2',85:'1,000'}
cw=json.load(open(f'{D_}/vo/vo_words.json'))
for i,x in enumerate(cw['words']):x['text']=CAPI.get(i,x['text'])
json.dump(cw,open(f'{D_}/vo/cap_words.json','w'),indent=0)
film=dict(slug='havasu',fps=30,width=1080,height=1920,duration=END,wordsFile='vo/cap_words.json',vo='vo/vo.flac',cast=CAST,smaa=True,
  sets=[dict(id='havasu',type='havasu',origin=[0,0,0]),dict(id='thames',type='thames',origin=[300,0,0]),dict(id='council',type='council',origin=[0,0,300]),
        dict(id='tycoon',type='tycoon',origin=[300,0,300]),dict(id='canal',type='canal',origin=[600,0,0]),dict(id='road',type='road',origin=[600,0,300],opts={'look':'arizona'})],
  grade=dict(exposure=1.0,sat=.85,charSat=.95,contrast=1.1,scurve=.6,ink=.7,gamma=1.0),
  captions=dict(y=1344,emph=[20,136,182]),
  iris=dict(t0=round(WORDS[-1]['end']+0.25,3),dur=0.75,target=[0,3.0,0]),
  shots=S)
json.dump(film,open(f'{D_}/film.json','w'),indent=1)
lens=[s['t1']-s['t0'] for s in S]
print('shots',len(S),'dauer',END,'avg %.2f max %.2f min %.2f'%(sum(lens)/len(lens),max(lens),min(lens)),'Schnitte/min %.1f'%((len(S)-1)/END*60))
from collections import Counter;print(Counter(s['size'] for s in S),Counter(s['transitionIn'] for s in S))
print('Kadrier-Warnungen:',len(WARN));[print(' ',x) for x in WARN]
