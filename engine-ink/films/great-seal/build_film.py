"""Erzeugt film.json für "The Great Seal Bug" aus Wortzeiten + Shot-Liste.
Ein Teilsatz = ein Shot. Shot-Start = Wortbeginn minus LEAD (Bild kommt 2 Frames vor dem Wort).
Zeitangaben 'T<n>' = Beginn von Wort n (absolut) und werden in Shot-relative Sekunden umgerechnet.
med() kadriert eine Figur automatisch (Kopf bei ~38 % Bildhöhe), der Kadrier-Check projiziert alle Köpfe und warnt bei Anschnitt."""
import json,os,math
D=os.path.dirname(os.path.abspath(__file__))
WORDS=json.load(open(f'{D}/vo/vo_words.json'))['words']
CAST=json.load(open(f'{D}/cast.json'))
LEAD=2/30;ASPECT=9/16;HEAD=1.145   # Kopfmitte über Fuß bei Mesh-Skala 1
def w(i):return WORDS[i]['start']
END=round(WORDS[-1]['end']+1.25,3)
def sc(id):return CAST[id].get('scale',1)*1.15
def head(id,x,z,fl=0.0):return [x,fl+HEAD*sc(id),z]
def med(h,az,d,fov=42,f=.38,dolly=.1,camDY=-.12,dx=0.0,**k):
    """Kamera auf Kopfpunkt h aus Richtung az (Grad, 0 = von +z), Abstand d."""
    a=math.radians(az);lx,ly,lz=h[0]+dx,h[1],h[2]
    ly=ly-d*math.tan(math.radians(fov/2))*2*(.5-f)
    cx,cy,cz=lx+d*math.sin(a),h[1]+camDY,lz+d*math.cos(a)
    P=lambda s:[round(lx+(cx-lx)*s,3),round(ly+(cy-ly)*s,3),round(lz+(cz-lz)*s,3)]
    c={'from':P(1+dolly/2),'to':P(1-dolly/2),'look':[round(lx,3),round(ly,3),round(lz,3)],'fov':fov};c.update(k);return c
S=[]
def shot(id,wi,set,light,size,tr='cut',**k):S.append(dict(id=id,wi=wi,set=set,lighting=light,size=size,transitionIn=tr,**k))
F=lambda **k:k
DAY,NIGHT='day-interior-window','night-lamp'
Y45=F(eagle='wall',year='1945');Y52=F(eagle='wall',year='1952')
# ===== 1 HOOK =====
shot('s01',0,'study',DAY,'insert',camera=F(**{'from':[0.35,1.8,-0.45],'to':[0.15,1.95,-1.15],'look':[0,2.04,-2.34],'fov':38,'fovTo':34}),state=Y45)
shot('s02',4,'study',DAY,'medium',camera=med(head('amb45',0,-1.72),-12,2.0,fov=48,f=.46,camDY=-.2,arc=4),state=Y45,
     actors=[F(id='amb45',pos=[0,0,-1.72],poses=[F(at=0,pose='phone')],prop='phone',faces=[F(at=0,eyes='smug',mouth='smirk'),F(T=7,eyes='dot',brows='raised',mouth='smile')],talk=[[0.25,2.6]])])
shot('s03',11,'study',DAY,'insert',camera=F(**{'from':[0.2,1.9,-1.0],'to':[0.12,1.95,-1.25],'look':[0,2.05,-2.34],'fov':36,'snap':F(T=15,fov=24,look=[0.02,2.1,-2.34])}),state=Y45)
# ===== 2 SETUP =====
STG=0.5
shot('s04',16,'hall','stage-spot','wide','dissolve',camera=F(**{'from':[0.5,3.3,3.6],'to':[0.35,2.4,3.0],'look':[0,2.15,-2.6],'lookTo':[0,1.25,-1.8],'fov':52}),
     actors=[F(id='amb45',pos=[0.6,STG,-1.75],floorY=STG,pose='hip',faces=[F(at=0,eyes='dot',mouth='smile')]),F(id='kid1',pos=[-0.3,STG,-1.6],floorY=STG,pose='hold',prop='eagle',faces=[F(at=0,eyes='happy',mouth='smile')]),F(id='kid2',pos=[-0.85,STG,-1.85],floorY=STG,pose='wave',faces=[F(at=0,eyes='dot',mouth='smile')])])
shot('s05',18,'hall','stage-spot','medium',camera=med([0.12,STG+1.2,-1.65],-8,2.7,fov=42,f=.40,arc=-5),
     actors=[F(id='amb45',pos=[0.42,STG,-1.75],floorY=STG,poses=[F(at=0,pose='hip'),F(T=24,pose='give')],faces=[F(at=0,eyes='dot',brows='raised',mouth='o'),F(T=25,eyes='happy',brows='raised',mouth='grin')],pops=['T25']),
             F(id='kid1',pos=[-0.18,STG,-1.55],floorY=STG,poses=[F(at=0,pose='hold'),F(T=20,pose='give')],prop='eagle',faces=[F(at=0,eyes='dot',mouth='smile'),F(T=23,eyes='happy',mouth='grin')]),
             F(id='kid2',pos=[-0.02,STG,-2.2],floorY=STG,poses=[F(at=0,pose='stand'),F(T=19,pose='wave')],faces=[F(at=0,eyes='happy',mouth='smile'),F(T=24,eyes='dot',mouth='talk-o')])])
shot('s06',26,'study',DAY,'medium',camera=med(head('amb45',-0.42,-2.02),12,2.5,fov=44,f=.47,dx=.2),state=Y45,
     anim=[F(key='eagleDrop',**{'from':0.22,'to':0},T0=26,T1=31,ease='ios'),F(key='eagleTilt',**{'from':0.3,'to':0},T0=27,T1=32,ease='oback')],
     actors=[F(id='amb45',pos=[-0.42,0,-2.02],poses=[F(at=0,pose='hang'),F(T=31,pose='hip')],faces=[F(at=0,eyes='squint',brows='flat',mouth='grimace',look=1),F(T=31,eyes='happy',mouth='smile')],pops=['T31'])])
shot('s07',32,'study',DAY,'wide',camera=F(**{'from':[0.6,1.5,0.5],'to':[0.75,1.58,1.7],'look':[-0.2,1.45,-2.0],'lookTo':[-0.2,1.3,-1.8],'fov':50}),state=Y45,
     actors=[F(id='amb45',pos=[-0.15,0,-1.72],walk=F(**{'from':[-0.9,0,-1.72],'to':[-0.1,0,-1.72],'t':[0,0.9]}),poses=[F(at=0,pose='walk'),F(at=0.95,pose='hip')],faces=[F(at=0,eyes='dot',mouth='smile'),F(at=0.95,eyes='smug',mouth='smirk')])])
shot('s08',36,'study',DAY,'medium','dissolve',camera=med([0.2,1.3,-1.3],-20,2.9,fov=42,f=.40,lookTo=[0.05,1.85,-2.3],ease='ios'),state=Y45,
     actors=[F(id='amb45',pos=[0.05,0,-1.72],pose='talk',faces=[F(at=0,eyes='smug',mouth='smirk'),F(T=40,eyes='dot',brows='raised',mouth='smile')],talk=[[0.2,1.1],[1.9,2.8]]),
             F(id='guest',pos=[0.5,0,-0.95],pose='hip',faces=[F(at=0,eyes='side',mouth='line'),F(T=40,eyes='dot',brows='oneup',mouth='smirk')],talk=[[1.1,1.9]])])
# ===== 3 SKEPTIKER =====
shot('s09',45,'study',DAY,'medium',camera=F(**{'from':[2.0,1.3,1.0],'to':[1.85,1.3,0.75],'look':[-0.9,1.05,-0.6],'lookTo':[-0.2,1.05,-0.6],'fov':44}),state=Y45,
     actors=[F(id='guard',pos=[0,0,-0.55],walk=F(**{'from':[-1.3,0,-0.55],'to':[0.0,0,-0.6],'t':[0,1.5]}),poses=[F(at=0,pose='sweep')],prop='detector',propRot=-0.35,faces=[F(at=0,eyes='squint',brows='angry',mouth='line'),F(T=47,eyes='side',brows='oneup',mouth='frown')])])
shot('s10',49,'study',DAY,'pov',camera=F(**{'from':[0.05,1.8,-1.3],'to':[0.02,1.88,-1.65],'look':[0,2.05,-2.34],'fov':50}),state=Y45,pov=F(prop='detector',rot=-0.1))
shot('s11',53,'study',DAY,'medium',camera=med(head('guard',-0.35,-0.9),8,1.9,fov=42),state=Y45,
     actors=[F(id='guard',pos=[-0.35,0,-0.9],poses=[F(at=0,pose='thumb',frames=3)],prop='detector',propRot=0.2,faces=[F(at=0,eyes='smug',brows='flat',mouth='smirk')],pops=[0])])
# ===== 4 AKTION (1952, Nacht) =====
shot('s12',54,'study',NIGHT,'wide','dissolve',camera=F(**{'from':[1.9,1.6,-1.6],'to':[1.75,1.55,-1.3],'look':[-1.2,1.15,1.2],'fov':50}),state=Y52,
     actors=[F(id='amb52',pos=[-0.9,0,0.9],walk=F(**{'from':[-2.1,0,1.7],'to':[-0.9,0,0.9],'t':[0,1.15]}),poses=[F(at=0,pose='walk'),F(at=1.15,pose='stand')],faces=[F(at=0,eyes='dot',mouth='line')])])
shot('s13',56,'study',NIGHT,'medium',camera=med([-0.08,1.3,-0.85],-4,3.0,fov=42,f=.40,arc=5),state=Y52,
     actors=[F(id='tech',pos=[0.28,0,-0.7],pose='point',faces=[F(at=0,eyes='dot',brows='raised',mouth='smile')],talk=[[0.1,1.6]]),
             F(id='amb52',pos=[-0.42,0,-1.05],pose='read',prop='secret',faces=[F(at=0,eyes='side',brows='oneup',mouth='line'),F(T=60,eyes='wide',brows='raised',mouth='o')])])
shot('s14',62,'study',NIGHT,'medium',camera=med(head('amb52',-0.4,-1.05),-14,2.1,fov=42,f=.36),state=Y52,
     actors=[F(id='amb52',pos=[-0.4,0,-1.05],pose='read',prop='secret',faces=[F(at=0,eyes='dot',brows='flat',mouth='closed'),F(T=66,eyes='smug',brows='raised',mouth='closed')],talk=[[0.1,2.2]])])
shot('s15',69,'study',NIGHT,'pov',camera=F(**{'from':[1.2,1.3,0.5],'to':[1.15,1.28,0.4],'look':[-0.3,1.2,-1.2],'fov':50}),state=Y52,
     pov=F(prop='receiver',sig=0.1),actors=[F(id='amb52',pos=[-0.45,0,-1.1],pose='read',prop='secret',faces=[F(at=0,eyes='dot',mouth='talk-a')],talk=[[0,1]])])
TH=head('tech',0.55,-0.6)
shot('s16',72,'study',NIGHT,'medium',camera=med(TH,20,2.0,fov=42,snap=F(T=76,fov=30,look=[TH[0],TH[1]-.08,TH[2]])),state=Y52,
     actors=[F(id='tech',pos=[0.55,0,-0.6],pose='listen',prop='receiver',sig=0,faces=[F(at=0,eyes='squint',brows='flat',mouth='line'),F(T=76,eyes='wide',brows='worried',mouth='shout')],pops=['T76'],sweat='T77')])
# ===== 5 FOLGE + ESKALATION =====
shot('s17',78,'study',NIGHT,'medium','whip',whipDir=1,camera=med([0.22,1.45,-2.0],35,2.5,fov=46,f=.40,camDY=.3),state=F(eagle='floor',year='1952'),
     anim=[F(key='hole',**{'from':0.15,'to':1},T0=79,T1=85,ease='lin'),F(key='debrisT',**{'from':0,'to':2.2},T0=79,T1=86,ease='lin')],
     actors=[F(id='tech',pos=[0.5,0,-2.05],poses=[F(at=0,pose='swingUp',frames=3),F(T=79,pose='swingDn',frames=3),F(T=81,pose='swingUp',frames=3),F(T=82,pose='swingDn',frames=3),F(T=84,pose='swingUp',frames=3),F(T=85,pose='swingDn',frames=3)],prop='hammer',
              faces=[F(at=0,eyes='squint',brows='angry',mouth='grimace')],hits=['T79','T82','T85'])])
shot('s18',86,'study',NIGHT,'wide',camera=F(**{'from':[0.9,1.65,1.6],'to':[0.8,1.65,1.35],'look':[0,1.35,-1.9],'fov':48}),state=F(eagle='floor',year='1952',hole=1),
     actors=[F(id='tech',pos=[0.45,0,-1.5],pose='stand',prop='hammer',propRot=2.6,faces=[F(at=0,eyes='dot',brows='worried',mouth='frown')],sweat=0.05),
             F(id='amb52',pos=[-0.35,0,-1.15],pose='shrug',faces=[F(at=0,eyes='side',brows='oneup',mouth='frown')])])
shot('s19',87,'study',NIGHT,'pov',camera=F(**{'from':[0.55,1.75,-0.3],'to':[0.4,1.62,-0.5],'look':[0,0.85,-1.15],'fov':46}),state=F(eagle='desk',year='1952',hole=1),
     anim=[F(key='explode',**{'from':0,'to':0.55},T0=92,T1=93,ease='oback')],
     pov=F(prop='hammer',rot=-0.5,lift=True))
shot('s20',93,'study',NIGHT,'insert',near=0.01,camera=F(**{'from':[0.42,1.02,-0.62],'to':[0.36,0.98,-0.7],'look':[0.22,0.83,-1.0],'fov':36,'snap':F(T=102,fov=26,look=[0.22,0.83,-1.0])}),state=F(eagle='none',year='1952',hole=1,pencil=True,capsule=True))
shot('s21',103,'study',NIGHT,'medium',camera=med([0.0,1.3,-0.95],-6,2.7,fov=42,f=.40,arc=-4),state=F(eagle='desk',year='1952',hole=1,explode=0.55),
     actors=[F(id='tech',pos=[0.32,0,-0.8],pose='holdUp',prop='capsule',faces=[F(at=0,eyes='side',brows='oneup',mouth='frown'),F(T=108,eyes='dot',brows='worried',mouth='o')]),
             F(id='amb52',pos=[-0.38,0,-1.2],pose='shrug',faces=[F(at=0,eyes='dot',brows='worried',mouth='frown')])])
# ===== 6/7 WENDEPUNKT + MECHANISMUS =====
shot('s22',111,'street','night-street','wide','dissolve',camera=F(**{'from':[-7.5,7.5,9.5],'to':[-7.0,6.2,8.6],'look':[-0.5,2.0,-2.5],'fov':50}),state=F(beam=0,echo=0))
shot('s23',115,'street','night-street','reveal',camera=F(**{'from':[-7.0,4.6,7.0],'to':[-3.2,5.4,4.6],'look':[-2.6,2.9,1.6],'lookTo':[2.4,4.3,-4.9],'fov':46,'ease':'ios'}),state=F(echo=0),anim=[F(key='beam',**{'from':0,'to':1},T0=117,T1=122,ease='ios')])
shot('s24',124,'study',NIGHT,'insert',camera=F(**{'from':[0.35,1.9,-1.15],'to':[0.25,1.98,-1.4],'look':[0,2.1,-2.34],'fov':40}),state=Y52,
     anim=[F(key='xray',**{'from':0,'to':0.85},T0=124,T1=127,ease='ios'),F(key='antGlow',**{'from':0,'to':1},T0=127,T1=129,ease='oback')])
shot('s25',133,'study',NIGHT,'medium',camera=med(head('amb52',-0.15,-1.15),16,2.4,fov=44,f=.42,lookTo=[-0.05,1.75,-1.8]),state=F(eagle='wall',year='1952',xray=0.85,rings=[-0.1,1.35,-1.05]),
     actors=[F(id='amb52',pos=[-0.15,0,-1.15],pose='talk',faces=[F(at=0,eyes='dot',brows='raised',mouth='talk-a')],talk=[[0,1.5]])])
shot('s26',140,'study',NIGHT,'insert',near=0.01,camera=F(**{'from':[0.14,2.22,-1.78],'to':[0.1,2.21,-1.9],'look':[0,2.2,-2.34],'fov':28}),state=F(eagle='wall',year='1952',xray=1.0,wobble=1.0,antGlow=0.5))
shot('s27',143,'street','night-street','reveal',camera=F(**{'from':[4.6,3.7,0.6],'to':[1.2,3.1,5.6],'look':[2.4,4.25,-4.9],'lookTo':[-2.4,2.8,1.4],'fov':44,'ease':'ios'}),state=F(beam=1,antGlow=1),anim=[F(key='echo',**{'from':0,'to':1},T0=145,T1=151,ease='ios')])
shot('s28',151,'listen','control-room-blue','medium','whip',whipDir=-1,camera=med(head('spy',0,-0.3),-10,1.85,fov=46,arc=-5),state=F(sig=1),
     actors=[F(id='spy',pos=[0,0,-0.3],pose='listen2',faces=[F(at=0,eyes='squint',brows='flat',mouth='line'),F(T=154,eyes='smug',brows='oneup',mouth='smirk'),F(T=158,eyes='happy',brows='raised',mouth='grin')],pops=['T158'])])
# ===== 8 SCHLUSS =====
shot('s29',159,'study',NIGHT,'insert',camera=F(**{'from':[0.55,1.6,-0.4],'to':[0.25,1.9,-1.2],'look':[0,2.07,-2.34],'fov':42,'fovTo':36}),state=Y52,
     anim=[F(key='xray',**{'from':0,'to':0.9},T0=159,T1=162,ease='ios'),F(key='antGlow',**{'from':0,'to':1},T0=162,T1=164,ease='oback')])
shot('s30',165,'street','night-street','wide',camera=F(**{'from':[-1.2,3.0,4.2],'to':[-5.5,6.0,10.0],'look':[2.4,4.0,-4.6],'lookTo':[0.6,3.0,-3.0],'fov':48,'ease':'ios'}),state=F(beam=1,echo=1,antGlow=1))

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
        for key in ('poses','faces','props'):
            for kf in a.get(key,[]) or []:
                if 'T' in kf:kf['at']=rel('T%d'%kf.pop('T'),t0)
        for key in ('hits','pops'):
            if key in a:a[key]=[rel(x,t0) for x in a[key]]
        for key in ('sweat','thumb','sig'):
            if key in a:a[key]=rel(a[key],t0)
    for an in s.get('anim',[]):
        an['t0']=round(w(an.pop('T0'))-t0,3);an['t1']=round(w(an.pop('T1'))-t0,3)
    for sk in s.get('stateKeys',[]):
        if 'T' in sk:sk['at']=rel('T%d'%sk.pop('T'),t0)
    s.pop('wi')

# ---- Kadrier-Check: Köpfe projizieren (ohne Arc/Handheld) ----
def sub(a,b):return [a[i]-b[i] for i in range(3)]
def dot(a,b):return sum(a[i]*b[i] for i in range(3))
def cross(a,b):return [a[1]*b[2]-a[2]*b[1],a[2]*b[0]-a[0]*b[2],a[0]*b[1]-a[1]*b[0]]
def nrm(a):l=math.sqrt(dot(a,a));return [x/l for x in a]
def lerp(a,b,u):return [a[i]+(b[i]-a[i])*u for i in range(3)]
def proj(p,l,fov,q):
    f=nrm(sub(l,p));r=nrm(cross(f,[0,1,0]));u=cross(r,f);v=sub(q,p);z=dot(v,f)
    if z<=0.05:return None
    t=math.tan(math.radians(fov/2));return (.5+dot(v,r)/z/(t*ASPECT)/2,.5-dot(v,u)/z/t/2)
WARN=[]
for s in S:
    c=s['camera'];D_=s['t1']-s['t0']
    for u in (0.05,0.5,0.95):
        p=lerp(c['from'],c.get('to',c['from']),u);l=lerp(c['look'],c.get('lookTo',c['look']),u);fov=c['fov']+(c.get('fovTo',c['fov'])-c['fov'])*u
        if 'snap' in c and u*D_>c['snap']['at']+.15:fov=c['snap']['fov'];l=c['snap'].get('look',l)
        for a in s.get('actors',[]):
            pos=a['pos']
            if 'walk' in a:
                k=max(0,min(1,(u*D_-a['walk']['t'][0])/(a['walk']['t'][1]-a['walk']['t'][0])));pos=lerp(a['walk']['from'],a['walk']['to'],k)
            hp=[pos[0],a.get('floorY',0)+HEAD*sc(a['id']),pos[2]]
            pr=proj(p,l,fov,hp)
            if pr is None:WARN.append(f"{s['id']} u={u} {a['id']} hinter Kamera");continue
            x,y=pr
            if not(.1<x<.9 and .12<y<.62):WARN.append(f"{s['id']} u={u} {a['id']} Kopf bei x={x:.2f} y={y:.2f}")
film=dict(slug='great-seal',fps=30,width=1080,height=1920,duration=END,wordsFile='vo/vo_words.json',vo='vo/vo.flac',cast=CAST,
  sets=[dict(id='study',type='study',origin=[0,0,0]),dict(id='hall',type='hall',origin=[60,0,0]),dict(id='street',type='street',origin=[120,0,0]),dict(id='listen',type='listen',origin=[180,0,0])],
  captions=dict(y=1344,emph=[15,102,169]),
  iris=dict(t0=round(WORDS[-1]['end']+0.2,3),dur=0.75,target=[2.4,4.55,-5.6]),
  shots=S)
json.dump(film,open(f'{D}/film.json','w'),indent=1)
lens=[s['t1']-s['t0'] for s in S]
print('shots',len(S),'dauer',END,'avg %.2f max %.2f min %.2f'%(sum(lens)/len(lens),max(lens),min(lens)))
from collections import Counter;print(Counter(s['size'] for s in S),Counter(s['transitionIn'] for s in S))
print('Kadrier-Warnungen:',len(WARN));[print(' ',x) for x in WARN]
