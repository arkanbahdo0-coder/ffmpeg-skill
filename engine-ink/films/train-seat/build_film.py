"""Erzeugt film.json für „The Last Seat“ (Train Seat) aus Wortzeiten (vo/vo_words.json) + Shot-Liste.
Format Story mit Pointen (Regel 26: 20–35 Schnitte/min, Shot-Median 1,8–3 s). Menschen-Figuren (body 'human').
Sets: platform (Heimat, src/sets/platform.js). Vorlage: films/nappuccino/build_film.py.
Ohne Stimme (vo/vo_words.json fehlt): vorläufige Wortzeiten aus SCRIPT.md mit 3,1 Wörtern/s (nur für Probe-Frames)."""
import json,os,math,statistics,re
D_=os.path.dirname(os.path.abspath(__file__))
if os.path.exists(f'{D_}/vo/vo_words.json'):WORDS=json.load(open(f'{D_}/vo/vo_words.json'))['words']
else:
    txt=' '.join(re.findall(r'^\|[^|]*\|[^|]*\| ([^|]+) \|',open(f'{D_}/SCRIPT.md').read(),re.M)[1:])
    WORDS=[dict(text=t,start=round(i/3.1,3),end=round((i+.9)/3.1,3)) for i,t in enumerate(txt.split())]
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
PL,TC,TN,ES,LM='pl','tc','tn','es','lm';DAY,IN,NIGHT='toy-day','toy-interior','night-lamp'
O={PL:[0,0,0],TC:[0,0,100],TN:[0,0,200],ES:[0,0,300],LM:[0,0,400]}
DV=[.3,0,.55]                     # Daves Platz am Bahnsteig (neben Kalender-Säule x -.3)
SEAT=-.78;SY=0                   # Bank im Wagen (z), Höhe für sitzende Figuren
def dave(pos=DV,**k):return F(id='dave',pos=pos,**k)
def ex(id,pos,pose='stand',prop=None,face=('dot','line','flat'),**k):
    a=F(id=id,pos=pos,poses=[F(at=0,pose=pose)],faces=[FC(*face)],**k)
    if prop:a['props']=[F(at=0,prop=prop)]
    return a
def sitter(id,x,face=('dot','line','flat'),pose='stand',prop=None,z=SEAT):return ex(id,[x,SY,z],pose,prop,face,sit=True)
def walker(id,fr,to,t,face=('squint','grimace','worried'),**k):return F(id=id,pos=fr,walk=F(**{'from':fr,'to':to},t=t),poses=[F(at=0,pose='stand')],faces=[FC(*face)],**k)
MUG=F(prop='mug',rot=-.55)
GREG=lambda pos,**k:F(id='greg',pos=pos,**k)
CROWD_STAND=[('x1',[.9,0,-.25],'phone','phone'),('x2',[.3,0,.3],'stand','handbag'),('x3',[-.4,0,-.1],'stand','paper'),('x4',[-.9,0,.35],'crossArms',None),('x5',[1.5,0,.25],'stand','umbrella')]

# ===== 1 HOOK (0–3,2): Rush Hour am Bahnsteig, Push-in auf Dave, Kalender DAY 300, Zug fährt ein =====
shot('s01',0,PL,DAY,'wide',camera=cam([.1,1.9,6.2],[0,1.6,3.1],[.3,1.25,-.4],fov=50),aimAt='dave',
     state=F(day=300,clock='8:05',trainX=40),anim=[F(key='trainX',T0=0,T1=9,**{'from':40,'to':1.5},ease='out')],
     actors=[dave(poses=[F(at=0,pose='drink'),F(T=6,pose='stand')],props=[F(at=0,**MUG),F(T=6,prop=None)],faces=[FC('happy','closed','raised'),FC('smug','smirk','oneup',T=5)]),
       ex('x1',[-1.5,0,.6],'phone','phone'),ex('x2',[-.7,0,-.4],'stand','handbag',('dot','frown','worried')),ex('x3',[1.2,0,-.5],'stand','paper'),
       ex('x4',[-1.3,0,1.6],'crossArms',None,('squint','frown','worried')),ex('x5',[1.6,0,1.0],'stand','umbrella'),
       GREG([-1.7,0,2.3],poses=[F(at=0,pose='stand')],props=[F(at=0,prop='suitcase')],faces=[FC('squint','grimace','worried')])])
# ===== 2 Wagen voll, Fahrt den Gang entlang bis Dave (Refrain) =====
shot('s02',10,TC,IN,'medium',camera=cam([4.6,1.6,-.1],[1.6,1.5,-.2],[-1.8,1.05,-.7],fov=52,ease='inout'),aimAt='dave',
     state=F(scroll=0),anim=[F(key='scroll',T0=10,T1=17,**{'from':0,'to':.25})],
     actors=[*[ex(i,[p[0]-1.0,0,.5+(k%2)*.25],po,pr,('squint','frown','worried')) for k,(i,p,po,pr) in enumerate(CROWD_STAND)],
       sitter('x6',-3.6,('sleep','line')),sitter('x7',-2.6,('dot','frown','worried'),'phone','phone'),sitter('x8',-3.2,('squint','line')),
       dave(pos=[-1.5,SY,SEAT],sit=True,poses=[F(at=0,pose='drink'),F(T=15,pose='thumbsUp',frames=3)],props=[F(at=0,**MUG),F(T=15,prop=None)],faces=[FC('happy','closed','raised'),FC('smug','smirk','oneup',T=15)])])
# ===== 3 Alle starren Dave an, Greg kneift die Augen zusammen =====
shot('s03',17,TC,IN,'medium',camera=cam([1.5,1.55,.2],[.9,1.5,.1],[-1.0,1.05,-.5],fov=50),noAim=True,
     state=F(scroll=.25),anim=[F(key='scroll',T0=17,T1=27,**{'from':.25,'to':.5})],
     actors=[GREG([.0,0,.55],poses=[F(at=0,pose='stand'),F(T=22,pose='thinkChin')],props=[F(at=0,prop='suitcase'),F(T=22,prop=None)],faces=[FC('squint','frown','worried'),FC('squint','grimace','worried',T=23)]),
       dave(pos=[-1.4,SY,SEAT],sit=True,poses=[F(at=0,pose='drink')],props=[F(at=0,**MUG)],faces=[FC('happy','closed','raised')]),
       ex('x2',[-.9,0,.55],'stand','handbag',('squint','frown','worried')),ex('x5',[-2.2,0,.5],'stand',None,('squint','line','worried'))])
# ===== 4 Stufe 1: Greg sprintet, 200 Leute sprinten mit =====
D1=1.5-4.2                                                # linke Tür von Zug 1 (trainX 1.5)
shot('s04',27,PL,DAY,'wide',camera=cam([3.4,1.8,5.4],[1.2,1.55,3.6],[0,1.1,0],lookTo=[-1.6,1.05,-.6],fov=52,ease='inout'),noAim=True,
     state=F(day=300,trainX=1.5,doors=1),
     actors=[walker('greg',[.6,0,1.2],[D1+.2,0,-.85],['T28','T32'],('wide','grimace','worried'),props=[F(at=0,prop='suitcase')]),
       *[walker(i,[2.3+(k%3)*.6,0,.2+(k//3)*.6],[D1+.6+(k%3)*.5,0,-.7+(k//3)*.35],['T%d'%(29+k%3),'T36'],('squint','o','worried')) for k,i in enumerate(['x1','x2','x3','x4','x5','x6','x7','x8','x9'])]])
# ===== 5 Pointe 1 (Insert): Greg steht eingequetscht =====
shot('s05',36,TC,IN,'close',camera=cam([1.2,1.55,1.0],[1.0,1.55,.85],[-.2,1.3,-.1],fov=48,snap=F(T=36,frames=4,fov=40)),noAim=True,
     state=F(scroll=.6),
     actors=[GREG([-.2,0,-.1],poses=[F(at=0,pose='crossArms')],faces=[FC('squint','grimace','worried')]),ex('x3',[-.75,0,.1],'stand','paper',('dot','line','flat')),ex('x1',[.35,0,-.35],'phone','phone',('dot','line','flat')),
       ex('x4',[-.5,0,-.4],'stand',None,('sleep','line','flat'))])
# ===== 6 Stufe 2: Tina mit Klappstuhl, die Türen fressen ihn =====
D2=.1+3.8   # Tür 2 des Zugs (trainX .1) liegt zwischen den Säulen 2.6 und 5.2, Stuhl davor sichtbar
shot('s06',38,PL,DAY,'medium',camera=cam([3.7,1.45,1.9],[3.6,1.4,1.4],[3.5,.9,-.6],fov=55),aimAt='tina',dof=1.5,
     state=F(day=300,trainX=.1,doors=1,chair=1,chairX=D2),stateKeys=[F(T=44,set=F(doors=0,chair=2))],
     actors=[F(id='tina',pos=[D2-.75,0,-.35],poses=[F(at=0,pose='present'),F(T=44,pose='shock',frames=3)],faces=[FC('happy','grin','raised'),FC('wide','o','raised',T=44)],pops=['T44']),
       ex('x3',[D2+1.0,0,-.5],'stand','paper',('dot','smirk','flat'))])
# ===== 7 Stufe 3: Bob schläft im Zug (Depot, Nacht) =====
shot('s07',47,TN,NIGHT,'medium',camera=cam([3.9,1.5,.6],[3.2,1.45,.5],[.4,1.0,-1.1],fov=50),aimAt='bob',
     state=F(lamp=1,signX=-.45),
     actors=[F(id='bob',pos=[1.3,SY,SEAT],sit=True,poses=[F(at=0,pose='stand')],faces=[FC('sleep','closed')],bob=[F(at=0,dy=-.3,tilt=.25,frames=1)])])
# ===== 8 Bob wacht auf: Depot (Zoom), Licht aus: eingeschlossen =====
shot('s08',53,TN,NIGHT,'medium',camera=cam([3.7,1.5,.6],[3.2,1.45,.5],[.4,1.1,-1.1],fov=50,snap=F(T=58,frames=4,fov=40)),aimAt='bob',
     state=F(lamp=1,signX=-.45),stateKeys=[F(T=59,set=F(lamp=.05))],
     actors=[F(id='bob',pos=[1.3,SY,SEAT],sit=True,bob=[F(at=0,dy=-.3,tilt=.25,frames=1),F(T=54,dy=0,tilt=0,frames=4)],poses=[F(at=0,pose='stand'),F(T=58,pose='shock',frames=3)],faces=[FC('squint','line','worried'),FC('wide','o','raised',T=54),FC('wide','grimace','worried',T=59)],pops=['T58'])])
# ===== 9 Refrain: Wagen voll, Dave sitzt =====
shot('s09',61,TC,IN,'medium',camera=cam([2.4,1.55,.45],[1.0,1.45,.35],[-1.1,1.0,-.8],fov=50,ease='inout'),aimAt='dave',
     state=F(scroll=.7),anim=[F(key='scroll',T0=61,T1=66,**{'from':.7,'to':.85})],
     actors=[dave(pos=[-1.1,SY,SEAT],sit=True,poses=[F(at=0,pose='drink'),F(T=64,pose='hip',frames=3)],props=[F(at=0,**MUG),F(T=64,prop=None)],faces=[FC('happy','closed','raised'),FC('smug','smirk','oneup',T=64)]),
       sitter('x6',-3.3,('dot','frown','worried')),sitter('x7',-2.4,('sleep','line')),ex('x2',[-1.5,0,.55],'stand','handbag',('squint','frown','worried')),ex('x9',[-2.4,0,.5],'stand',None,('squint','line','worried')),ex('x4',[-.1,0,.6],'crossArms',None,('dot','frown','worried'))])
# ===== 10 Brücke: Greg (Sonnenbrille) schleicht Dave nach =====
shot('s10',66,PL,DAY,'wide',camera=cam([2.4,1.7,5.0],[1.4,1.6,4.3],[-.5,1.1,.4],lookTo=[-2.2,1.1,1.2],fov=52,ease='inout'),noAim=True,
     state=F(day=300,trainX=60),
     actors=[F(id='dave',pos=DV,walk=F(**{'from':DV,'to':[-4.2,0,2.0]},t=['T68','T78']),poses=[F(at=0,pose='stand')],props=[F(at=0,**MUG)],faces=[FC('dot','smile')]),
       F(id='greg',pos=[1.4,0,1.4],walk=F(**{'from':[1.4,0,1.4],'to':[-1.4,0,2.3]},t=['T70','T78']),poses=[F(at=0,pose='stand')],faces=[FC('shades','smirk','flat')]),
       ex('x3',[2.0,0,-.3],'stand','paper'),ex('x5',[1.9,0,1.6],'stand','umbrella',('dot','line','flat'))])
# ===== 11 Wendung: Dave steigt drüben in den Zug Richtung Endstation =====
D3=3.3                                                    # Tür von Zug 2 (train2X 0, gedreht)
shot('s11',79,PL,DAY,'medium',camera=cam([-1.2,1.45,-7.0],[-.6,1.4,-6.95],[2.0,1.15,-4.9],fov=55),noAim=True,
     state=F(trainX=60,train2X=-.9,doors2=1),
     actors=[F(id='dave',pos=[.9,0,-6.1],walk=F(**{'from':[.9,0,-6.1],'to':[D3-.9,0,-5.5]},t=['T80','T88']),poses=[F(at=0,pose='stand'),F(T=88,pose='wave',frames=3)],props=[F(at=0,**MUG)],faces=[FC('dot','smile'),FC('happy','grin','raised',T=88)])])
# ===== 12 Insert: „Wrong way, Dave!“ =====
shot('s12',92,PL,DAY,'close',camera=cam([.5,1.6,3.0],[.45,1.6,2.6],[.1,1.45,.3],fov=48,snap=F(T=93,frames=3,fov=40)),noAim=True,
     state=F(day=300,trainX=60),
     actors=[GREG([0,0,.3],poses=[F(at=0,pose='shock')],faces=[FC('wide','o','raised')],pops=['T92'])])
# ===== 13 Auflösung: Linienplan (Pfeil zurück, leerer Zug, Pfeil vor) =====
shot('s13',95,LM,IN,'close',camera=cam([0,2.0,5.6],[0,2.1,4.1],[0,2.05,0],fov=55),noAim=True,
     state=F(stage=0),stateKeys=[F(T=96,set=F(stage=1)),F(T=104,set=F(stage=2)),F(T=109,set=F(stage=3))],
     actors=[dave(pos=[.5,0,1.6],poses=[F(at=0,pose='pointUp'),F(T=104,pose='present',frames=3),F(T=109,pose='thumbsUp',frames=3)],props=[F(at=0,**MUG)],faces=[FC('smug','smirk','oneup'),FC('happy','grin','raised',T=109)])])
# ===== 14 Endstation: leerer Zug, Dave sucht sich einen Platz aus =====
DE=-3.6
shot('s14',110,ES,DAY,'wide',camera=cam([.6,1.6,3.6],[-.6,1.5,2.4],[-2.6,1.2,-.7],fov=52),noAim=True,
     actors=[F(id='dave',pos=[.2,0,1.6],walk=F(**{'from':[.2,0,1.6],'to':[DE,0,-.85]},t=['T110','T114']),poses=[F(at=0,pose='present')],props=[F(at=0,**MUG)],faces=[FC('happy','grin','raised')])])
# ===== 15 Dave fährt durch seine Station zurück und winkt =====
shot('s15',114,TC,IN,'medium',camera=cam([1.4,1.45,.5],[.9,1.4,.4],[-.8,1.15,-1.2],fov=52),noAim=True,
     state=F(scroll=0,signX=14),anim=[F(key='scroll',T0=114,T1=123,**{'from':0,'to':.6}),F(key='signX',T0=117,T1=122,**{'from':12,'to':-1.0})],
     actors=[dave(pos=[-.7,SY,SEAT],sit=True,poses=[F(at=0,pose='drink'),F(T=121,pose='wave',frames=3)],props=[F(at=0,**MUG),F(T=121,prop=None)],faces=[FC('happy','closed','raised'),FC('happy','grin','raised',T=121)])])
# ===== 16 Umkehr: Greg flüstert, ganze Linie weiß es =====
shot('s16',123,PL,DAY,'wide',camera=cam([1.0,1.75,4.6],[-.6,1.65,4.4],[.4,1.15,.2],lookTo=[-1.2,1.15,.4],fov=54,ease='inout'),noAim=True,
     state=F(day=300,trainX=60),
     actors=[GREG([.9,0,.6],poses=[F(at=0,pose='pointYou')],faces=[FC('squint','smirk','oneup')]),ex('x2',[.3,0,.3],'stand','handbag',('wide','o','raised')),
       F(id='x1',pos=[-.6,0,.2],poses=[F(at=0,pose='stand'),F(T=127,pose='phone')],props=[F(T=127,prop='phone')],faces=[FC('dot','line'),FC('wide','o','raised',T=127)]),
       F(id='x3',pos=[-1.4,0,.7],poses=[F(at=0,pose='stand'),F(T=129,pose='phone')],props=[F(T=129,prop='phone')],faces=[FC('dot','line'),FC('wide','grin','raised',T=129)]),
       F(id='x4',pos=[-2.2,0,.1],poses=[F(at=0,pose='stand'),F(T=131,pose='phone')],props=[F(T=131,prop='phone')],faces=[FC('dot','line'),FC('wide','o','raised',T=131)]),
       F(id='x5',pos=[1.8,0,1.2],poses=[F(at=0,pose='phone')],props=[F(at=0,prop='phone')],faces=[FC('wide','o','raised')])])
# ===== 17 Alle fahren falsch herum: Masse strömt zur Endstation (Draufsicht) =====
CR=['greg','tina','bob','x1','x2','x3','x4','x5','x6','x7','x8','x9']
shot('s17',134,ES,DAY,'wide',camera=cam([-1.0,7.5,5.6],[-1.6,6.6,4.2],[-2.0,0,.6],fov=52),noAim=True,
     actors=[walker(i,[-.6+(k%4)*.7,0,1.6+(k//4)*.8],[DE+(k%4)*.35-.4,0,-.9+(k//4)*.35],['T%d'%(134+k//3),'T141'],('squint','grimace','worried')) for k,i in enumerate(CR)])
# ===== 18 Die Endstation platzt =====
shot('s18',141,ES,DAY,'medium',camera=cam([.4,2.8,3.8],[-.3,2.5,3.0],[DE+.3,1.2,-.9],fov=52,snap=F(T=146,frames=4,fov=42)),noAim=True,
     state=F(shake=0),stateKeys=[F(T=145,set=F(shake=1))],
     actors=[ex(i,[DE+(k%4)*.42-.6,0,-.85+(k//4)*.4],'shock',None,('wide','o','raised')) for k,i in enumerate(CR)])
# ===== 19 Maple St leer: ein Zug, ein Mann =====
shot('s19',147,PL,DAY,'wide',camera=cam([.1,1.9,6.2],[.05,1.75,4.6],[.3,1.25,-.4],fov=50),aimAt='dave',
     state=F(day=300,clock='8:05',trainX=40),anim=[F(key='trainX',T0=148,T1=153,**{'from':40,'to':1.5},ease='out')],
     actors=[dave(poses=[F(at=0,pose='stand'),F(T=153,pose='hip')],props=[F(at=0,**MUG)],faces=[FC('dot','smile'),FC('smug','smirk','oneup',T=153)])])
# ===== 20 Refrain gedreht: alle Sitze frei =====
shot('s20',155,TC,IN,'wide',camera=cam([.2,1.45,.4],[3.8,1.65,.45],[-1.6,1.0,-.8],lookTo=[-1.2,1.0,-.6],fov=52,ease='inout'),noAim=True,
     state=F(scroll=0),anim=[F(key='scroll',T0=155,T1=162,**{'from':0,'to':.2})],
     actors=[dave(pos=[-1.4,SY,SEAT],sit=True,poses=[F(at=0,pose='drink'),F(T=158,pose='shrugPalms',frames=3)],props=[F(at=0,**MUG),F(T=158,prop=None)],faces=[FC('happy','closed','raised'),FC('happy','grin','raised',T=158)])])
# ===== 21 Schleife: Kalender springt auf DAY 301, Push-in wie Bild 1 =====
shot('s21',162,PL,DAY,'wide',camera=cam([.1,1.9,6.2],[0,1.6,3.1],[.3,1.25,-.4],fov=50),aimAt='dave',
     state=F(day=300,clock='8:05',trainX=1.5),stateKeys=[F(T=168,set=F(day=301))],
     actors=[dave(poses=[F(at=0,pose='stand'),F(T=167,pose='pointUp',frames=3)],props=[F(at=0,**MUG)],faces=[FC('dot','smile'),FC('smug','smirk','oneup',T=168)],pops=['T168']),
       ex('x3',[1.2,0,-.5],'stand','paper'),ex('x5',[1.6,0,1.0],'stand','umbrella')])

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
                    kf.setdefault('at',0)   # keyAt() überspringt Schlüssel ohne at
        for key in ('hits','pops'):
            if key in a:a[key]=[rel(x,t0) for x in a[key]]
        if 'talk' in a:a['talk']=[[rel(x,t0),round(rel(x,t0)+y,3)] for x,y in a['talk']]
        if 'walk' in a:a['walk']['t']=[max(0,rel(x,t0)) for x in a['walk']['t']]
    for an in s.get('anim',[]):
        an['t0']=round(max(0,w(an.pop('T0'))-t0),3);an['t1']=round(w(an.pop('T1'))-t0,3)
        if an['t1']<=an['t0']:an['t1']=round(an['t0']+.5,3)
    sn=s['camera'].get('snap')
    if sn and 'T' in sn:sn['at']=max(0,rel('T%d'%sn.pop('T'),t0))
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
# Sitzende: Beine zeigen zum Gang (z=0 im Wagen). Bildseite aus der Kamera in Shot-Mitte.
for s in S:
    c=s['camera'];l=lerp(c['look'],c.get('lookTo',c['look']),.5);p=lerp(c['from'],c.get('to',c['from']),.5)
    for a in s.get('actors',[]):
        if not a.get('sit') or 'sitDir' in a:continue
        q=a['pos'];fwd=[q[0],q[1]+.5,q[2]-(.5 if q[2]>0 else -.5)];q0=[q[0],q[1]+.5,q[2]]
        p0=proj(p,l,c['fov'],q0);p1=proj(p,l,c['fov'],fwd)
        if p0 and p1:a['sitDir']=1 if p1[0]>p0[0] else -1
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
# Untertitel: Zahlwörter als Ziffern, mehrteilige Zahlen zu einem Wort zusammengezogen
NUMS=[(['three','hundred','and','one.'],'301.'),(['three','hundred'],'300'),(['Two','hundred'],'200'),(['Two','thousand'],'2,000'),(['Seven'],'7'),(['Seven.'],'7.')]
cap=[];i=0
while i<len(WORDS):
    for seq,rep in NUMS:
        if [w['text'] for w in WORDS[i:i+len(seq)]]==seq:
            cap.append(dict(WORDS[i],text=rep,end=WORDS[i+len(seq)-1]['end']));i+=len(seq);break
    else:cap.append(dict(WORDS[i]));i+=1
json.dump({'words':cap},open(f'{D_}/vo/cap_words.json','w'),indent=0)
BG=lambda f:dict(url=f'films/train-seat/bg/{f}') if os.path.exists(f'{D_}/bg/{f}') else None
film=dict(slug='train-seat',fps=30,width=1080,height=1920,duration=END,wordsFile='vo/cap_words.json',vo='vo/vo.flac',cast=CAST,smaa=True,dof=4,look='toy',ink='#1c1614',
  sets=[dict(id=PL,type='platform',origin=O[PL],opts=dict(bg=BG('platform_horizon.png'))),dict(id=TC,type='traincar',origin=O[TC],opts=dict(bg=BG('platform_horizon.png'))),
        dict(id=TN,type='traincar',origin=O[TN],opts=dict(bg=BG('depot_night_horizon.png'),night=True)),dict(id=ES,type='endstation',origin=O[ES],opts=dict(bg=BG('endstation_horizon.png'))),dict(id=LM,type='linemap',origin=O[LM])],
  grade=dict(exposure=1.0,sat=1.0,charSat=1.0,contrast=1.0,scurve=0,ink=0,gamma=1.06),
  captions=dict(y=1344,emph=[]),
  shots=S)
# Unschärfe nach Einstellungsgröße: weite Bilder wenig (wie echte Schärfentiefe), Nahe mehr
for sh in film['shots']:sh.setdefault('dof',{'wide':1.5,'medium':3,'close':4}.get(sh['size'],4))
json.dump(film,open(f'{D_}/film.json','w'),indent=1)
lens=[s['t1']-s['t0'] for s in S]
print('shots',len(S),'dauer',END,'median %.2f min %.2f max %.2f'%(statistics.median(lens),min(lens),max(lens)),'Schnitte/min %.1f'%((len(S)-1)/END*60))
print('Kadrier-Warnungen:',len(WARN));[print(' ',x) for x in WARN]
