"""Erzeugt film.json für „The Nappuccino“ aus Wortzeiten (vo/vo_words.json) + Shot-Liste.
Format Erklärung (Regel 26: 10–18 Schnitte/min, Shot-Median ≥ 2,8 s). Menschen-Figuren (body 'human', src/human.js).
Sets: napoffice (Heimat), lounge/lab/schema/rest (src/sets/nap.js). Vorlage: films/emu-war/build_film.py.
Jeder Schnitt liegt auf dem Wortanfang (minus LEAD); Zeiten in Shots als T<wortindex>."""
import json,os,math,statistics
D_=os.path.dirname(os.path.abspath(__file__))
WORDS=json.load(open(f'{D_}/vo/vo_words.json'))['words']
CAST=json.load(open(f'{D_}/cast.json'))
LEAD=2/30;ASPECT=9/16
def w(i):return WORDS[i]['start']
END=round(WORDS[-1]['end']+.9,3)
def face(id):return 1.145*CAST[id].get('scale',1)*1.15
def cam(fr,to,look,lookTo=None,fov=45,fovTo=None,ease='ios',**k):
    c={'from':fr,'to':to,'look':look,'fov':fov,'ease':ease}
    if lookTo:c['lookTo']=lookTo
    if fovTo:c['fovTo']=fovTo
    c.update(k);return c
S=[]
def shot(id,wi,set,light,size,tr='cut',**k):S.append(dict(id=id,wi=wi,set=set,lighting=light,size=size,transitionIn=tr,**k))
F=lambda **k:k
FC=lambda e,m,b='flat',**k:F(eyes=e,mouth=m,brows=b,**k)
OF,LO,LB,SC,RS='of','lo','lb','sc','rs';IN,DAYW,GOLD='toy-interior','day-interior-window','golden-hour'
O={OF:[0,0,0],LO:[0,0,100],LB:[0,0,200],SC:[0,0,300],RS:[0,0,400]}   # Set-Ursprünge (Kamera/Positionen sind lokal)
DV=[0,0,-.62]                                           # Daves Platz hinter dem Schreibtisch
def dave(pos=DV,**k):return F(id='dave',pos=pos,**k)
MUG=F(prop='mug',rot=-.55)

# ===== 1 HOOK (0–5): Kaffee, sofort schlafen, hellwach =====
shot('s01',0,OF,IN,'medium',camera=cam([.5,1.75,2.3],[.15,1.5,1.35],[0,1.12,-.5],fov=50),noAim=True,
     state=F(clock=15,zzz=0),stateKeys=[F(T=9,set=F(zzz=1)),F(T=13,set=F(zzz=0))],
     actors=[dave(poses=[F(at=0,pose='drink'),F(T=4,pose='stand'),F(T=13,pose='raise',frames=3)],props=[F(at=0,**MUG),F(T=4,prop=None)],
       faces=[FC('happy','closed','raised'),FC('dot','smile',T=4),FC('sleep','line',T=9),FC('wide','grin','raised',T=13)],
       bob=[F(T=8,dy=-.34,tilt=.22,frames=7),F(T=13,dy=0,tilt=0,frames=3)],pops=['T13'])])
# ===== 2 Nachmittagstief: Uhr springt, Lider sacken =====
shot('s02',16,OF,IN,'close',camera=cam([-.9,1.55,1.7],[-.45,1.45,.85],[-.3,1.55,-1.2],lookTo=[-.05,1.3,-.6],fov=50),noAim=True,
     state=F(clock=13),anim=[F(key='clock',T0=18,T1=19,**{'from':13,'to':15})],
     actors=[dave(poses=[F(at=0,pose='stand'),F(T=21,pose='thinkChin')],faces=[FC('dot','line'),FC('squint','line','worried',T=20),FC('sleep','frown','worried',T=22)],
       bob=[F(T=22,dy=-.12,tilt=-.18,frames=10)])])
# ===== 3 Stufe 1: nur Pause =====
shot('s03',24,LO,IN,'medium',camera=cam([.2,1.5,2.2],[-.2,1.45,1.4],[-1.3,1.25,-.9],fov=50),aimAt='dave',
     state=F(alarm='3:00 PM'),
     actors=[dave(pos=[-1.15,0,-.55],poses=[F(at=0,pose='raise'),F(T=27,pose='hip'),F(T=30,pose='stand')],
       faces=[FC('happy','smile','raised'),FC('dot','smirk',T=27),FC('sleep','frown','worried',T=30)],bob=[F(T=30,dy=-.12,tilt=.3,frames=8)])])
# ===== 4 Stufe 2: langes Nickerchen, groggy =====
shot('s04',31,LO,IN,'medium',camera=cam([1.7,1.4,1.9],[1.3,1.35,1.2],[.3,.75,-1.35],lookTo=[.8,1.1,-.8],fov=56),noAim=True,
     state=F(alarm='0:00'),stateKeys=[F(T=32,set=F(alarm='0:20')),F(T=33,set=F(alarm='0:40')),F(T=34,set=F(alarm='1:00',ringing=True)),F(T=37,set=F(ringing=False))],
     actors=[dave(pos=[.75,.46,-1.3],lieDir=-1,lie=[F(at=0,v=1),F(T=36,v=0,frames=8)],walk=F(**{'from':[.75,.46,-1.3],'to':[1.05,0,-.65]},t=['T36','T38'],ride=True),
       poses=[F(at=0,pose='stand'),F(T=38,pose='hang')],faces=[FC('sleep','closed'),FC('wide','o','raised',T=35),FC('squint','grimace','worried',T=38)],hits=['T39'],
       bob=[F(T=39,tilt=.15,frames=8)])])
# ===== 5 Stufe 3: nur Kaffee, döst trotzdem weg =====
shot('s05',40,OF,IN,'medium',camera=cam([1.3,1.55,1.9],[.8,1.45,1.1],[0,1.25,-.6],fov=48),aimAt='dave',
     state=F(clock=16),
     actors=[dave(poses=[F(at=0,pose='drink'),F(T=43,pose='thumbsUp',frames=3)],props=[F(at=0,**MUG),F(T=43,prop=None)],
       faces=[FC('happy','closed','raised'),FC('dot','grin','raised',T=43),FC('squint','line','worried',T=45),FC('sleep','line',T=46)],
       bob=[F(T=45,dy=-.05,tilt=-.08,frames=8),F(T=46,dy=0,tilt=0,frames=6),F(T=46,dy=-.12,tilt=-.2,frames=14)])])
# ===== 6 Brücke: Schlaflabor =====
R1,R2=[-.5,0,.45],[.5,0,.55]
def res(id,pos,**k):return F(id=id,pos=pos,**k)
shot('s06',47,LB,DAYW,'wide','whip',camera=cam([.3,1.6,3.3],[.1,1.5,2.6],[0,1.35,-1.0],fov=58),noAim=True,
     state=F(barA=34,barB=34,hourglass=False,dark=0),
     actors=[res('r1',R1,poses=[F(at=0,pose='read')],prop='clipboard',faces=[FC('smug','line','oneup'),FC('wide','grin','raised',T=53)],pops=['T53']),
             res('r2',R2,poses=[F(at=0,pose='thinkChin'),F(T=53,pose='shrugPalms',frames=4)],faces=[FC('side','smirk','raised'),FC('happy','grin','raised',T=53)])])
# ===== 7 Wendung: Kaffee zuerst, dann schlafen, < 15 min =====
COTP=[1.6,0,-.45]
shot('s07',54,LB,DAYW,'medium',camera=cam([2.3,1.6,2.7],[1.9,1.5,1.9],[1.4,1.2,-1.4],fov=54),noAim=True,
     state=F(barA=34,barB=34,hourglass=False,dark=0),stateKeys=[F(T=58,set=F(hourglass=True))],anim=[F(key='dark',T0=56,T1=57,**{'from':0,'to':.5})],
     actors=[dave(pos=COTP,walk=F(**{'from':COTP,'to':[1.5,.56,-1.2]},t=['T56','T57'],ride=True),lieDir=-1,lie=[F(at=0,v=0),F(T=56,v=1,frames=8)],
       poses=[F(at=0,pose='drink'),F(T=56,pose='stand')],props=[F(at=0,**MUG),F(T=56,prop=None)],
       faces=[FC('happy','closed','raised'),FC('sleep','smile',T=57)])])
# ===== 8 Ergebnis: Fehlerbalken 9 % gegen 34 % =====
shot('s08',62,LB,DAYW,'medium',camera=cam([-.2,1.7,2.4],[-.2,1.85,1.5],[-.2,1.95,-2.2],fov=54),noAim=True,
     state=F(barA=34,barB=34,hourglass=False,dark=0),anim=[F(key='barB',T0=64,T1=66,**{'from':34,'to':9},ease='ios')],
     actors=[res('r1',[-1.0,0,-1.3],poses=[F(at=0,pose='read'),F(T=66,pose='shock',frames=3)],props=[F(at=0,prop='clipboard'),F(T=66,prop=None)],faces=[FC('dot','line'),FC('wide','o','raised',T=66)],pops=['T66']),
             res('r2',[.6,0,-1.3],poses=[F(at=0,pose='thinkChin'),F(T=66,pose='shock',frames=3),F(T=70,pose='pointUp',frames=4)],faces=[FC('side','line'),FC('wide','shout','raised',T=66),FC('smug','smirk','oneup',T=71)])])
# ===== 9 Auflösung: Koffein ist langsam, Nickerchen endet vor dem Tiefschlaf =====
shot('s09',73,SC,IN,'wide',camera=cam([-.3,1.7,2.3],[-.3,1.7,1.75],[-.2,1.8,-1.6],fov=62),noAim=True,
     state=F(van=0,curve=0,alarm=0),anim=[F(key='van',T0=74,T1=77,**{'from':0,'to':.45},ease='lin'),F(key='curve',T0=77,T1=84,**{'from':0,'to':1})],
     actors=[dave(pos=[-.6,0,.1],poses=[F(at=0,pose='thinkChin'),F(T=74,pose='point',frames=4)],faces=[FC('dot','o','raised'),FC('smug','smirk','oneup',T=74)])])
# ===== 10 Aufwachen, wenn es wirkt =====
shot('s10',85,SC,IN,'medium',camera=cam([-.3,1.6,2.2],[-.45,1.55,1.5],[-.55,1.7,-1.6],fov=56),noAim=True,
     state=F(van=.45,curve=1,alarm=0),anim=[F(key='van',T0=85,T1=89,**{'from':.45,'to':1},ease='ios'),F(key='alarm',T0=85,T1=89,**{'from':.15,'to':1},ease='ios')],stateKeys=[F(T=89,set=F(ring=True))],
     actors=[dave(pos=[-.95,0,-.3],poses=[F(at=0,pose='point'),F(T=92,pose='thumbsUp',frames=3)],faces=[FC('dot','smile'),FC('wide','grin','raised',T=89)],pops=['T92'])])
# ===== 11 Analogie: Pizza bestellen, duschen, es klingelt =====
shot('s11',94,LO,IN,'medium',camera=cam([.0,1.5,2.8],[.4,1.45,2.1],[1.2,1.2,-.2],fov=54),aimAt='dave',
     state=F(alarm='7:00 PM',steam=False,ring=False),stateKeys=[F(T=99,set=F(steam=True)),F(T=103,set=F(ring=True))],
     actors=[dave(pos=[.5,0,.9],walk=F(**{'from':[.5,0,.9],'to':[1.85,0,-.25]},t=['T97','T101']),
       poses=[F(at=0,pose='phone'),F(T=97,pose='walk'),F(T=102,pose='shock',frames=3)],props=[F(at=0,prop='phone'),F(T=97,prop=None)],
       faces=[FC('happy','talk-a','raised'),FC('dot','smile',T=97),FC('wide','o','raised',T=103)],talk=[['T94',1.1]],pops=['T103'])])
# ===== 12 Zweite Studie: Vergleichstafel mit Pokal =====
shot('s12',109,LB,DAYW,'medium',camera=cam([.9,1.55,2.4],[.4,1.5,1.9],[-2.75,1.35,.5],fov=62),noAim=True,
     state=F(barA=34,barB=9,win=0,hourglass=False,dark=0),anim=[F(key='win',T0=111,T1=116,**{'from':0,'to':1})],
     actors=[res('r1',[-1.9,0,.9],poses=[F(at=0,pose='present')],faces=[FC('smug','smile','raised')]),
             dave(pos=[-1.5,0,1.6],poses=[F(at=0,pose='stand'),F(T=116,pose='holdUp',frames=3)],props=[F(at=0,prop=None),F(T=116,**MUG)],faces=[FC('dot','smile'),FC('happy','grin','raised',T=116)],pops=['T116'])])
# ===== 13 Sicherheit: Rastplatz =====
CAR0,CAR1=3.2,-.4
shot('s13',122,RS,GOLD,'wide',camera=cam([-2.6,1.55,6.6],[-2.0,1.45,5.4],[.3,1.1,0],fov=50),noAim=True,
     state=F(carX=.6,carZ=CAR0,sleepy=.65),anim=[F(key='carZ',T0=122,T1=131,**{'from':CAR0,'to':CAR1},ease='ios'),F(key='sleepy',T0=131,T1=133,**{'from':.65,'to':.15})],
     actors=[dave(pos=[.25,-.4,CAR0+.35],sit=True,walk=F(**{'from':[.25,-.4,CAR0+.35],'to':[.25,-.4,CAR1+.35]},t=['T122','T131'],ride=True,ease='ios'),
       poses=[F(at=0,pose='drink'),F(T=131,pose='thumbsUp',frames=3)],props=[F(at=0,**MUG),F(T=131,prop=None)],faces=[FC('squint','line','worried'),FC('happy','smile','raised',T=133)])])
# ===== 14 Schleife: wie Bild 1 =====
shot('s14',134,OF,IN,'medium',camera=cam([.5,1.75,2.3],[.15,1.5,1.35],[0,1.12,-.5],fov=50),noAim=True,
     state=F(clock=15,zzz=0),stateKeys=[F(T=145,set=F(zzz=1))],
     actors=[dave(poses=[F(at=0,pose='holdUp'),F(T=137,pose='drink',frames=4),F(T=140,pose='stand')],props=[F(at=0,prop='mug',rot=0),F(T=137,**MUG),F(T=140,prop=None)],
       faces=[FC('smug','smirk','oneup'),FC('happy','closed','raised',T=137),FC('sleep','line',T=145)],bob=[F(T=144,dy=-.34,tilt=.22,frames=7)])])

# ---- Umrechnen: T<n> -> relative Zeit ----
def rel(v,t0):
    if isinstance(v,str) and v.startswith('T'):return round(w(int(v[1:]))-t0,3)
    return v
for k,s in enumerate(S):s['t0']=0.0 if k==0 else round(w(s['wi'])-LEAD,3)
for k,s in enumerate(S):s['t1']=S[k+1]['t0'] if k+1<len(S) else END
for s in S:
    t0=s['t0']
    for kf in s.get('stateKeys',[]):
        if 'T' in kf:kf['at']=max(0,rel('T%d'%kf.pop('T'),t0))
    for a in s.get('actors',[]):
        for key in ('poses','faces','props','bob','lie'):
            if isinstance(a.get(key),list):
                for kf in a[key]:
                    if 'T' in kf:kf['at']=max(0,rel('T%d'%kf.pop('T'),t0))
        for key in ('hits','pops'):
            if key in a:a[key]=[rel(x,t0) for x in a[key]]
        if 'talk' in a:a['talk']=[[rel(x,t0),round(rel(x,t0)+y,3)] for x,y in a['talk']]
        if 'walk' in a:a['walk']['t']=[max(0,rel(x,t0)) for x in a['walk']['t']]
    for an in s.get('anim',[]):
        an['t0']=round(max(0,w(an.pop('T0'))-t0),3);an['t1']=round(w(an.pop('T1'))-t0,3)
        if an['t1']<=an['t0']:an['t1']=round(an['t0']+.5,3)
    s.pop('wi')

# ---- Kadrier-Check + Auto-Aim (wie Emu War) ----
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
def actor_pos(a,u,D):
    if 'walk' in a:
        t_=a['walk']['t'];k=max(0,min(1,(u*D-t_[0])/max(.001,t_[1]-t_[0])));p=lerp(a['walk']['from'],a['walk']['to'],k);return [p[0],p[1]+face(a['id']),p[2]]
    return [a['pos'][0],a['pos'][1]+face(a['id']),a['pos'][2]]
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
    c['look']=aim_one(c['from'],c['look'],c['fov'],actor_pos(a,0,D))
    c['lookTo']=aim_one(c.get('to',c['from']),c.get('lookTo',c['look']),c.get('fovTo',c['fov']),actor_pos(a,1,D))
WARN=[]
for s in S:
    c=s['camera'];D=s['t1']-s['t0']
    for u in (0.05,0.5,0.95):
        ue=ease(u,c.get('ease','ios'))
        p=lerp(c['from'],c.get('to',c['from']),ue);l=lerp(c['look'],c.get('lookTo',c['look']),ue);fov=c['fov']+(c.get('fovTo',c['fov'])-c['fov'])*ue
        for a in s.get('actors',[]):
            pr=proj(p,l,fov,actor_pos(a,u,D))
            if pr is None:WARN.append(f"{s['id']} u={u} {a['id']} hinter Kamera");continue
            x,y=pr
            if not(.1<x<.9 and .12<y<.66):WARN.append(f"{s['id']} u={u} {a['id']} Gesicht bei x={x:.2f} y={y:.2f}")
# Untertitel: Zahlen als Ziffern
NUM={'fifteen':'15','nine':'9','Thirty-four.':'34.','twenty-minute':'20-minute'}
cap=[dict(x,text=NUM.get(x['text'],x['text'])) for x in WORDS]
json.dump({'words':cap},open(f'{D_}/vo/cap_words.json','w'),indent=0)
BG=lambda f:dict(url=f'films/nappuccino/bg/{f}')
film=dict(slug='nappuccino',fps=30,width=1080,height=1920,duration=END,wordsFile='vo/cap_words.json',vo='vo/vo.flac',cast=CAST,smaa=True,look='toy',ink='#1c1614',
  sets=[dict(id=OF,type='napoffice',origin=O[OF],opts=dict(bg=BG('office_window.png'))),dict(id=LO,type='lounge',origin=O[LO],opts=dict(bg=BG('office_window.png'))),
        dict(id=LB,type='lab',origin=O[LB]),dict(id=SC,type='schema',origin=O[SC]),dict(id=RS,type='rest',origin=O[RS],opts=dict(bg=BG('rest_horizon.png')))],
  grade=dict(exposure=1.0,sat=1.0,charSat=1.0,contrast=1.0,scurve=0,ink=0,gamma=1.06),
  captions=dict(y=1344,emph=[9,13,30,39,46,53,66,72,76,84,103,126,133,145]),
  shots=S)
json.dump(film,open(f'{D_}/film.json','w'),indent=1)
lens=[s['t1']-s['t0'] for s in S]
print('shots',len(S),'dauer',END,'median %.2f min %.2f max %.2f'%(statistics.median(lens),min(lens),max(lens)),'Schnitte/min %.1f'%((len(S)-1)/END*60))
print('Kadrier-Warnungen:',len(WARN));[print(' ',x) for x in WARN]
