"""Erzeugt film.json für "The Man Who Posted Himself" (Reg Spiers, Blob-Welt) aus Wortzeiten + Shot-Liste.
Ein Teilsatz = ein Shot. Shot-Start = Wortbeginn minus LEAD. 'T<n>' = Beginn von Wort n (absolut) -> Shot-relativ
(auch in walk.t, poses/faces/at, anim T0/T1, snap T). Alle Kameras stehen auf der +z-Seite und schauen grob nach -z
(dort ist +x = rechts im Bild), außer wo vermerkt. Vorlage: films/smoot/build_film.py (Branch projekt-smoot)."""
import json,os,math
D=os.path.dirname(os.path.abspath(__file__))
WORDS=json.load(open(f'{D}/vo/vo_words.json'))['words']
CAST=json.load(open(f'{D}/cast.json'))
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
FOG,HOT,BH,GOLD,SUN,WIN,LAMP='fog-day','hot-noon','blue-hour','golden-hour','exterior-sunny','day-interior-window','office-lamp'
# Set-Konstanten (aus src/sets/*.js)
CR_L,CR_H=1.52,.78
FLAT_CR=[-.25,.15];TABLE=[1.45,.76,-1.15];CAL=[2.37,1.65,.2]
CART=[.6,.9];CTOP=.62
HOLD_CR=[-.3,0.0]
SHED_CR=[.2,-.2];HOLE=[-2.98,.7,.6]
HOME_T=[-.2,.72,-.6];DOOR=[2.6,.9]
# Karte (map.js)
MAP=dict(lon0=-22,lon1=158,lat0=62,lat1=-48,W=3.6);MAP['D']=MAP['W']*(MAP['lat0']-MAP['lat1'])/(MAP['lon1']-MAP['lon0'])
def ll(lon,lat):return [round((lon-MAP['lon0'])/(MAP['lon1']-MAP['lon0'])*MAP['W']-MAP['W']/2,3),round((MAP['lat0']-lat)/(MAP['lat0']-MAP['lat1'])*MAP['D']-MAP['D']/2,3)]
LON,BOM,PER,ADL=ll(-.1,51.5),ll(72.9,19.1),ll(115.9,-31.9),ll(138.6,-34.9)
# Routenanteile der Städte (map.js: gleich viele Punkte je Etappe, Länge ~ Bogen); hier genähert aus den Strecken
def dist(a,b):return math.hypot(b[0]-a[0],b[1]-a[1])
L1,L2,L3=dist(LON,BOM)*1.08,dist(BOM,PER)*1.08,dist(PER,ADL);LT=L1+L2+L3
R_BOM,R_PER=L1/LT,(L1+L2)/LT
IN_CRATE=.04   # Boden in der Kiste

# ===== 1 HOOK (0–6.6) =====
shot('s01',0,'hold',LAMP,'reveal',camera=cam([HOLD_CR[0]+.35,1.05,1.25],[HOLD_CR[0]+.9,1.55,3.3],[HOLD_CR[0],.95,0],[HOLD_CR[0],.85,-.3],fov=42,fovTo=50),
     state=F(lid=.55,tins=True,door=0),
     actors=[F(id='reg',pos=[HOLD_CR[0],IN_CRATE,.05],floorY=IN_CRATE,pose='wave',faces=[FC('dot','smile'),FC('happy','grin',T=2)],pops=['T2'])])
shot('s02',4,'map',LAMP,'insert','whip',whipDir=1,camera=cam([LON[0]+.3,1.5,LON[1]+1.4],[PER[0]-.3,1.6,PER[1]+1.3],[LON[0]+.3,0,LON[1]],[PER[0]-.2,0,PER[1]],fov=46,fovTo=52,ease='ios'),
     state=F(route=0,hours=None),anim=[F(key='route',**{'from':0.0,'to':R_PER},T0=4,T1=9,ease='ios')])
shot('s03',9,'apron',FOG,'medium',camera=med(head('reg',-.6,1.9),12,2.9,fov=42),state=F(look='london'),
     actors=[F(id='reg',pos=[-.6,0,1.9],pose='shrug',faces=[FC('side','smirk',brows='raised'),FC('dot','line',T=11)])])
shot('s04',12,'apron',FOG,'insert',camera=cam([CART[0]+.2,1.25,CART[1]+2.2],[CART[0]+.1,1.15,CART[1]+1.9],[CART[0],1.25,CART[1]],fov=44,
     snap=F(T=16,fov=34,look=[CART[0],1.5,CART[1]])),state=F(look='london',lid=.5,perth=1),
     actors=[F(id='reg',pos=[CART[0],CTOP+IN_CRATE,CART[1]],floorY=CTOP+IN_CRATE,pose='stand',faces=[FC('dot','smile'),FC('happy','grin',T=16)],pops=['T16'])])

# ===== 2 SETUP (6.6–18.3) =====
shot('s05',17,'flat',WIN,'medium',camera=med(head('reg',-1.2,-.4),18,3.1,fov=44,dx=.28),state=F(crate=False,circle=0,cross=0),
     actors=[F(id='reg',pos=[-1.2,0,-.4],poses=[F(at=0,pose='holdUp'),F(T=21,pose='swingUp',frames=5)],prop='javelin',faces=[FC('dot','smile'),FC('happy','grin',T=21)])])
shot('s06',23,'flat',WIN,'pov',camera=cam([.2,1.45,.9],[.1,1.42,.6],[-.3,1.2,-2.2],[-.5,1.1,-2.2],fov=50),state=F(crate=False,circle=0,cross=0),
     actors=[F(id='reg',pos=[-.45,0,-1.2],pose='stand',faces=[FC('side','line',sideDir=-1)])])
shot('s07',26,'flat',WIN,'insert',camera=cam([TABLE[0]-.2,1.42,TABLE[2]+.5],[TABLE[0]-.2,1.3,TABLE[2]+.38],[TABLE[0]-.22,TABLE[1],TABLE[2]+.1],fov=40),state=F(crate=False,circle=0),
     anim=[F(key='cross',**{'from':0.0,'to':1.0},T0=27,T1=31,ease='ios')])
shot('s08',33,'flat',WIN,'medium',camera=med(head('reg',.3,.6),-10,2.4,fov=44,dx=.12),state=F(crate=False,circle=0,cross=1),
     actors=[F(id='reg',pos=[.3,0,.6],pose='holdUp',prop='wallet',faces=[FC('dot','smile'),FC('wide','o',T=36,brows='raised')],sweat='T37',pops=['T38'])])
shot('s09',39,'flat',WIN,'insert',camera=cam([TABLE[0]+.35,1.2,TABLE[2]+.55],[TABLE[0]+.3,1.12,TABLE[2]+.42],[TABLE[0]+.3,TABLE[1]+.1,TABLE[2]],fov=40),state=F(crate=False,circle=0,cross=1))
shot('s10',43,'flat',WIN,'insert',camera=cam([CAL[0]-1.0,1.66,CAL[2]+.1],[CAL[0]-.8,1.65,CAL[2]],[CAL[0],1.63,CAL[2]],fov=42),state=F(crate=False,cross=1),
     anim=[F(key='circle',**{'from':0.0,'to':1.0},T0=44,T1=47,ease='ios')])

# ===== 3 PLAN (18.3–30.2) =====
shot('s11',48,'apron',FOG,'wide',camera=cam([1.6,1.5,6.0],[1.0,1.5,5.6],[-.2,.9,1.0],[.8,.9,1.0],fov=46),state=F(look='london',crate=False,cartX=-1.8),
     anim=[F(key='cartX',**{'from':-1.8,'to':0.0},T0=48,T1=53,ease='lin')],
     actors=[F(id='reg',pos=[-.3,0,1.0],walk=F(**{'from':[-.3-1.8+1.4,0,1.0],'to':[.0+1.4-1.2,0,1.0]},t=['T48','T53'],ease='lin'),pose='walk',faces=[FC('dot','smile')])])
shot('s12',54,'apron',FOG,'medium',camera=med(head('reg',-.2,1.8),-14,1.9,fov=42,dx=.15),state=F(look='london',crate=False),
     actors=[F(id='reg',pos=[-.2,0,1.8],pose='holdUp',prop='bill',faces=[FC('dot','smile'),FC('smug','smirk',T=59)],pops=['T59'])])
shot('s13',62,'apron',FOG,'medium',camera=med(head('worker',.1,1.9),10,2.6,fov=42),state=F(look='london',crate=False),
     actors=[F(id='worker',pos=[.1,0,1.9],poses=[F(at=0,pose='give'),F(T=66,pose='thumb',frames=4)],prop='clipboard',faces=[FC('dot','smile'),FC('happy','grin',T=66)])])
shot('s14',67,'flat',WIN,'wide',camera=cam([.1,1.85,3.4],[0,1.7,3.1],[-.1,.65,-.1],fov=58),state=F(build=.25,circle=1,cross=1),
     anim=[F(key='build',**{'from':.25,'to':1.0},T0=69,T1=74,ease='ios')],
     actors=[F(id='john',pos=[.55,0,.6],poses=[F(at=0,pose='swingUp'),F(T=71,pose='swingDn',frames=3)],prop='hammer',faces=[FC('squint','grin',brows='angry')],hits=['T71','T73']),
             F(id='reg',pos=[-.5,0,1.1],pose='hip',faces=[FC('dot','smile'),FC('happy','grin',T=73)])])
shot('s15',75,'flat',WIN,'medium',camera=med(head('reg',FLAT_CR[0],FLAT_CR[1],IN_CRATE),8,2.0,fov=44,dx=.12),state=F(lid=1,tins=True,circle=1,cross=1),
     actors=[F(id='reg',pos=[FLAT_CR[0],IN_CRATE,FLAT_CR[1]],floorY=IN_CRATE,pose='holdUp',props=[F(at=0,prop='tin'),F(T=80,prop='water')],faces=[FC('dot','smile'),FC('happy','grin',T=79)],pops=['T81'])])
shot('s16',82,'apron',FOG,'insert',camera=cam([CART[0]-.15,1.05,CART[1]+1.45],[CART[0]-.05,1.0,CART[1]+1.25],[CART[0]-.15,.92,CART[1]+.4],fov=44),state=F(look='london',lid=0,perth=0),
     anim=[F(key='perth',**{'from':0.0,'to':1.0},T0=84,T1=86,ease='lin')])

# ===== 4 FOLGE + ESKALATION (30.2–37.2) =====
shot('s17',87,'apron',FOG,'wide',camera=cam([4.5,2.6,9.0],[3.8,2.3,8.2],[-1.0,2.0,-6.0],[-1.0,1.8,-6.0],fov=48),state=F(look='london',lid=0,perth=1,clock=0),
     anim=[F(key='clock',**{'from':0.0,'to':1.0},T0=91,T1=95,ease='ios')],
     actors=[F(id='worker',pos=[1.4,0,-.6],pose='hip',faces=[FC('sleep','line')])])
shot('s18',96,'apron',HOT,'wide','whip',whipDir=-1,camera=cam([2.6,1.6,4.6],[2.1,1.5,4.0],[CART[0],.8,CART[1]],fov=46),state=F(look='bombay',lid=0,perth=1,flip=0),
     actors=[F(id='worker',pos=[1.15,0,1.7],pose='hip',sweat='T103',faces=[FC('squint','line'),FC('squint','o',T=103)])])
shot('s19',105,'apron',HOT,'insert',camera=cam([CART[0]+.1,1.2,CART[1]+2.3],[CART[0]+.05,1.15,CART[1]+1.9],[CART[0],1.0,CART[1]],fov=42),state=F(look='bombay',lid=0,perth=1),
     anim=[F(key='flip',**{'from':0.0,'to':1.0},T0=105,T1=106,ease='ios')])

# ===== 5 "YOU SEE" + MECHANISMUS (37.2–44.6) =====
shot('s20',107,'hold',LAMP,'insert',camera=cam([HOLD_CR[0]+2.3,1.0,1.7],[HOLD_CR[0]+2.0,.95,1.45],[HOLD_CR[0]+.6,.5,0],fov=50),state=F(lid=0,door=0,tins=True),
     anim=[F(key='door',**{'from':0.0,'to':1.0},T0=111,T1=114,ease='ios')],
     actors=[F(id='reg',pos=[HOLD_CR[0]+.3,IN_CRATE,0],floorY=IN_CRATE,scale=.62,pose='stand',faces=[FC('dot','smile'),FC('happy','grin',T=113)],pops=['T113'])])
shot('s21',115,'apron',GOLD,'reveal',camera=cam([9,5.0,4],[8,5.4,3.2],[-1,2.6,-9.5],[0,2.5,-9.5],fov=50,fovTo=54),state=F(look='air',crate=False,loader=False,cloudT=0),
     anim=[F(key='planeX',**{'from':0.0,'to':1.5},T0=115,T1=119,ease='lin')])
shot('s22',119,'hold',LAMP,'halbtotale',camera=cam([2.5,1.25,3.0],[2.3,1.2,2.8],[.9,.75,.1],[1.2,.75,.35],fov=50),state=F(lid=0,door=1,tins=True),
     actors=[F(id='reg',pos=[.6,0,.25],walk=F(**{'from':[.75,0,-.2],'to':[1.55,0,.6]},t=['T120','T125']),pose='walk',faces=[FC('dot','smile'),FC('happy','smile',T=124)])])
shot('s23',126,'hold',LAMP,'medium',camera=med(head('reg',1.55,.6),-20,2.5,fov=44),state=F(lid=0,door=1,tins=True),
     actors=[F(id='reg',pos=[1.55,0,.6],poses=[F(at=0,pose='stand'),F(T=127,pose='raise',frames=6)],faces=[FC('dot','smile'),FC('happy','grin',T=127)],pops=['T128'])])

# ===== 6 ANKUNFT (44.6–55.3) =====
shot('s24',130,'map',LAMP,'insert','whip',whipDir=1,camera=cam([BOM[0]+.4,1.5,BOM[1]+1.3],[PER[0]-.2,1.3,PER[1]+1.1],[BOM[0]+.4,0,BOM[1]],[PER[0]-.4,0,PER[1]+.3],fov=48,fovTo=54),
     state=F(route=R_BOM,hours=30),anim=[F(key='route',**{'from':R_BOM,'to':R_PER},T0=130,T1=132,ease='ios'),F(key='hours',**{'from':30.0,'to':63.0},T0=130,T1=131,ease='oexpo')])
shot('s25',133,'apron',BH,'wide',camera=cam([6,1.8,8],[5,1.6,7],[-1,2.4,-9.5],[0,1.6,-9.5],fov=46),state=F(look='perth',crate=False,planeY=2.2,planeX=-4),
     anim=[F(key='planeY',**{'from':2.2,'to':0.0},T0=133,T1=136,ease='ios'),F(key='planeX',**{'from':-4.0,'to':0.0},T0=133,T1=136,ease='ios')])
shot('s26',137,'shed',LAMP,'medium',camera=cam([1.7,1.35,2.7],[1.5,1.3,2.4],[1.0,.9,.3],fov=48),state=F(lid=0,perth=1,hole=0),
     actors=[F(id='worker',pos=[1.35,0,.85],poses=[F(at=0,pose='point'),F(T=139,pose='shock',frames=4)],prop='clipboard',faces=[FC('squint','o',brows='angry'),FC('wide','o',T=139,brows='angry')],sweat='T140',
              talk=[['T138',1.4]])])
shot('s27',144,'shed',LAMP,'medium',camera=cam([.3,1.45,1.3],[.1,1.4,1.2],[-2.6,.85,1.0],fov=50),state=F(lid=1,door=1,perth=1,hole=0),
     anim=[F(key='hole',**{'from':0.0,'to':1.0},T0=147,T1=153,ease='lin')],
     actors=[F(id='reg',pos=[-2.35,0,1.45],poses=[F(at=0,pose='swingUp'),F(T=148,pose='swingDn',frames=3),F(T=150,pose='swingUp',frames=3),F(T=152,pose='swingDn',frames=3)],prop='saw',faces=[FC('squint','grin',brows='angry')],hits=['T148','T152'])])
shot('s28',154,'road',GOLD,'halbtotale',camera=cam([.8,1.05,3.4],[1.2,1.0,3.3],[.2,.95,-1.9],[.9,.95,-1.9],fov=44),state=F(truckX=-16),
     anim=[F(key='truckX',**{'from':-16.0,'to':-7.0},T0=154,T1=157,ease='lin')],
     actors=[F(id='reg',pos=[0,0,-1.9],walk=F(**{'from':[-.4,0,-1.95],'to':[1.4,0,-1.95]},t=['T154','T157'],ease='lin'),pose='thumb',faces=[FC('dot','smile'),FC('happy','grin',T=155)])])
shot('s29',157,'home',WIN,'reveal','dissolve',camera=cam([.4,1.3,2.4],[.2,1.45,3.6],[.3,.85,-.3],[.15,.85,-.4],fov=50),state=F(door=0,confetti=0),
     anim=[F(key='door',**{'from':0.0,'to':1.0},T0=157,T1=159,ease='ios'),F(key='confetti',**{'from':0.0,'to':1.0},T0=161,T1=163,ease='lin')],
     actors=[F(id='reg',pos=[.72,0,.6],walk=F(**{'from':[1.6,0,.8],'to':[.62,0,.6]},t=['T157','T160']),pose='walk',poses=[F(at=0,pose='walk'),F(T=161,pose='wave',frames=4)],faces=[FC('dot','smile'),FC('happy','grin',T=160)]),
             F(id='daughter',pos=[-.12,0,.35],poses=[F(at=0,pose='stand'),F(T=160,pose='raise',frames=4)],faces=[FC('dot','smile'),FC('happy','o',T=160)],pops=['T161'])])

# ===== 7 POINTE (55.3–63.5) =====
shot('s30',163,'shed',WIN,'medium',camera=med(head('worker',.95,1.0),-12,2.1,fov=44,dx=-.15),state=F(lid=1,door=1,perth=1,hole=1,empty=True),
     actors=[F(id='worker',pos=[.95,0,1.0],pose='holdUp',prop='bill',faces=[FC('dot','smile'),FC('smug','smirk',T=166)])])
shot('s31',169,'shed',WIN,'insert',camera=cam([.95,1.12,1.95],[.95,1.1,1.8],[.95,.75,1.0],fov=40,snap=F(T=173,fov=32,look=[1.0,.68,1.0])),state=F(lid=1,door=1,perth=1,hole=1,empty=True),
     actors=[F(id='worker',pos=[.95,0,1.0],pose='holdUp',prop='bill',faces=[FC('dot','line'),FC('wide','o',T=173,brows='raised')],pops=['T173'])])
shot('s32',176,'shed',WIN,'wide',camera=cam([2.2,2.0,3.3],[1.9,2.1,3.6],[-.6,.55,.0],[-1.1,.65,.2],fov=58),state=F(lid=1,door=1,perth=1,hole=1,empty=True),
     actors=[F(id='worker',pos=[.5,0,.9],pose='think',prop='bill',faces=[FC('side','line',sideDir=-1),FC('wide','o',T=178)])])
shot('s33',180,'home',WIN,'reveal','dissolve',camera=cam([.2,1.25,2.2],[.25,1.9,4.3],[.2,.85,-.2],[.1,.9,-.6],fov=48,fovTo=54),state=F(door=1,confetti=.6),
     anim=[F(key='confetti',**{'from':.6,'to':1.6},T0=180,T1=182,ease='lin')],
     actors=[F(id='reg',pos=[.5,0,.5],pose='wave',faces=[FC('happy','grin')]),F(id='daughter',pos=[-.2,0,.0],pose='raise',faces=[FC('happy','o')])])

# ---- Umrechnen: T<n> -> relative Zeit ----
def rel(v,t0):
    if isinstance(v,str) and v.startswith('T'):return round(w(int(v[1:]))-t0,3)
    return v
for k,s in enumerate(S):s['t0']=0.0 if k==0 else round(w(s['wi'])-LEAD,3)
for k,s in enumerate(S):
    s['t1']=S[k+1]['t0'] if k+1<len(S) else END
    t0=s['t0'];c=s['camera']
    if 'snap' in c and 'T' in c['snap']:c['snap']['at']=rel('T%d'%c['snap'].pop('T'),t0)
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
WARN=[]
for s in S:
    c=s['camera'];D_=s['t1']-s['t0']
    for u in (0.05,0.5,0.95):
        ue=ease(u,c.get('ease','ios'))
        p=lerp(c['from'],c.get('to',c['from']),ue);l=lerp(c['look'],c.get('lookTo',c['look']),ue);fov=c['fov']+(c.get('fovTo',c['fov'])-c['fov'])*ue
        if 'snap' in c and u*D_>c['snap']['at']+.2:fov=c['snap']['fov'];l=c['snap'].get('look',l)
        for a in s.get('actors',[]):
            pos=a['pos']
            if 'walk' in a:
                t_=a['walk']['t'];k=max(0,min(1,(u*D_-t_[0])/max(.001,t_[1]-t_[0])));pos=lerp(a['walk']['from'],a['walk']['to'],k)
            fl=pos[1] if 'walk' in a else a.get('floorY',0)
            hp=[pos[0],fl+face(a['id']),pos[2]]
            pr=proj(p,l,fov,hp)
            if pr is None:WARN.append(f"{s['id']} u={u} {a['id']} hinter Kamera");continue
            x,y=pr
            if not(.1<x<.9 and .12<y<.66):WARN.append(f"{s['id']} u={u} {a['id']} Gesicht bei x={x:.2f} y={y:.2f}")
# Untertitel: Zahlwörter als Ziffern
CAPI={130:'63'}
cw=json.load(open(f'{D}/vo/vo_words.json'))
for i,x in enumerate(cw['words']):x['text']=CAPI.get(i,x['text'])
json.dump(cw,open(f'{D}/vo/cap_words.json','w'),indent=0)
film=dict(slug='spiers',fps=30,width=1080,height=1920,duration=END,wordsFile='vo/cap_words.json',vo='vo/vo.flac',cast=CAST,
  sets=[dict(id='flat',type='flat',origin=[0,0,0]),dict(id='apron',type='apron',origin=[200,0,0]),dict(id='hold',type='hold',origin=[0,0,200]),
        dict(id='shed',type='shed',origin=[200,0,200]),dict(id='road',type='road',origin=[400,0,0]),dict(id='home',type='home',origin=[0,0,400]),
        dict(id='map',type='map',origin=[400,0,400])],
  grade=dict(exposure=1.04,sat=.85,charSat=.95,contrast=1.1,scurve=.6,ink=.7,gamma=1.12),
  captions=dict(y=1344,emph=[16,130,182]),
  iris=dict(t0=round(WORDS[-1]['end']+0.2,3),dur=0.75,target=[.5,.9,.5]),
  shots=S)
json.dump(film,open(f'{D}/film.json','w'),indent=1)
lens=[s['t1']-s['t0'] for s in S]
print('shots',len(S),'dauer',END,'avg %.2f max %.2f min %.2f'%(sum(lens)/len(lens),max(lens),min(lens)))
from collections import Counter;print(Counter(s['size'] for s in S),Counter(s['transitionIn'] for s in S))
print('Kadrier-Warnungen:',len(WARN));[print(' ',x) for x in WARN]
