"""Erzeugt film.json für „Spit, Don't Rinse“ aus Wortzeiten (vo/vo_words.json) + Shot-Liste.
Format Story mit Pointen (Regel 26: 20–35 Schnitte/min, Shot-Median 1,8–3 s). Menschen-Figuren (body 'human', src/human.js).
Sets: bath (Heimat), dentist, garden (src/sets/*.js), napoffice (Wiederverwendung aus Nappuccino). Vorlage: films/nappuccino/build_film.py.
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
BA,DE,GA,OF='ba','de','ga','of';IN,DAY='toy-interior','toy-day'
O={BA:[0,0,0],DE:[0,0,100],GA:[0,0,200],OF:[0,0,300]}
DV=[-.2,0,-.5]                                           # Daves Platz vor dem Waschtisch
def dave(pos=DV,**k):return F(id='dave',pos=pos,**k)
BRUSH=F(prop='toothbrush',rot=-1.45)
SINKTOP=cam([.35,2.05,-.5],[.35,1.85,-.68],[.35,.9,-1.2],fov=50)   # Draufsicht Becken (Strudel)
def swirl(T0,T1):return [F(T=T0,set=F(swirl=1)),F(T=T1,set=F(swirl=0))]

# ===== HOOK (0–4,9): putzt vorbildlich, wirft das Beste weg =====
shot('s01',0,BA,IN,'medium',camera=cam([.35,1.55,2.2],[.2,1.45,1.25],[0,1.25,-.75],lookTo=[-.05,1.28,-.7],fov=52),noAim=True,
     state=F(night=.15,swirl=0,bigCup=1),
     actors=[dave(poses=[F(at=0,pose='drink')],props=[F(at=0,**BRUSH)],faces=[FC('squint','grin','raised'),FC('happy','grin','raised',T=2)])])
shot('s02',5,BA,IN,'insert',camera=cam([.45,1.55,-.1],[.7,1.5,-.6],[1.07,1.45,-1.58],fov=46),noAim=True,state=F(night=.15,bigCup=1))
shot('s03',8,BA,IN,'medium',camera=cam([-.1,1.45,1.6],[-.15,1.45,1.0],[-.2,1.35,-.5],fov=48,snap=F(T=13,fov=38,frames=4)),aimAt='dave',
     state=F(night=.15,bigCup=0),
     actors=[dave(poses=[F(at=0,pose='stand'),F(T=10,pose='raise',frames=4)],props=[F(at=0,prop=None),F(T=10,prop='rinsecup',rot=0)],
       faces=[FC('dot','smirk'),FC('smug','grin','oneup',T=10)],pops=['T13'])])
# ===== Gurgeln + Stufe 1: Glas Wasser =====
shot('s04',15,BA,IN,'close',camera=cam([.45,1.5,1.2],[.3,1.45,.6],[-.2,1.35,-.5],fov=46),aimAt='dave',state=F(night=.3,bigCup=0),
     actors=[dave(poses=[F(at=0,pose='drink')],props=[F(at=0,prop='rinsecup',rot=-.6)],faces=[FC('sleep','o','raised'),FC('wide','o','raised',T=21)],
       bob=[F(T=18,dy=-.03,tilt=.12,frames=6),F(T=20,dy=0,tilt=-.12,frames=6),F(T=22,dy=0,tilt=0,frames=6)])])
shot('s05',23,BA,IN,'insert',camera=SINKTOP,noAim=True,state=F(night=.3,bigCup=0),stateKeys=swirl(26,28))
shot('s06',28,BA,IN,'medium',camera=cam([-.6,1.5,1.4],[-.45,1.45,.8],[-.2,1.3,-.5],fov=48),aimAt='dave',state=F(night=.3,bigCup=1),
     actors=[dave(poses=[F(at=0,pose='hip')],faces=[FC('smug','smirk','oneup')],pops=['T32'])])
# ===== Stufe 2: Mundspülung =====
shot('s07',34,BA,IN,'medium',camera=cam([.6,1.5,1.7],[.35,1.45,1.0],[-.1,1.25,-.6],fov=50),aimAt='dave',state=F(night=.35,bigCup=1),
     actors=[dave(poses=[F(at=0,pose='holdUp'),F(T=39,pose='drink',frames=4)],props=[F(at=0,prop='mouthwash',rot=0),F(T=39,prop='mouthwash',rot=-1.9)],
       faces=[FC('happy','grin','raised'),FC('sleep','o','raised',T=39)],pops=['T37'])])
shot('s08',42,BA,IN,'insert',camera=SINKTOP,noAim=True,state=F(night=.35,bigCup=0),stateKeys=swirl(42,44))
# ===== Stufe 3: Duschkopf, Mitbewohner in der Tür =====
M1=[.8,0,.9]
shot('s09',44,BA,IN,'wide',camera=cam([.5,1.7,3.1],[.45,1.65,2.7],[.35,1.15,0],fov=58),noAim=True,state=F(night=.4,bigCup=1),
     actors=[dave(pos=[-.2,0,-.3],poses=[F(at=0,pose='drink')],props=[F(at=0,prop='shower',rot=-2.2)],faces=[FC('happy','grin','raised'),FC('wide','o','raised',T=47)],hits=['T47']),
             F(id='m1',pos=M1,poses=[F(at=0,pose='stand'),F(T=47,pose='shock',frames=3)],faces=[FC('dot','line'),FC('wide','o','raised',T=47)])])
shot('s10',48,BA,IN,'insert',camera=SINKTOP,noAim=True,state=F(night=.4,bigCup=0),
     stateKeys=[F(T=48,set=F(swirl=1)),F(T=49,set=F(swirl=.4)),F(T=49,set=F(swirl=1)),F(T=50,set=F(swirl=1))],camera_shake=True)
shot('s11',51,BA,IN,'medium',camera=cam([-.3,1.5,1.5],[-.25,1.45,.9],[-.3,1.3,-.3],fov=48),aimAt='dave',state=F(night=.45,bigCup=1),
     actors=[dave(pos=[-.4,0,-.3],poses=[F(at=0,pose='thumbsUp')],faces=[FC('smug','grin','oneup')],pops=['T55'])])
# ===== Brücke + Wendung: Zahnärztin =====
DVC=[-.55,.12,-.62];D1=[.15,0,-.3]
shot('s12',57,DE,IN,'wide','whip',camera=cam([.15,1.55,2.9],[.1,1.5,2.2],[0,1.1,-.9],fov=48),noAim=True,state=F(fluor=1,drop=0,sign=None),
     actors=[F(id='d1',pos=D1,poses=[F(at=0,pose='thinkChin'),F(T=65,pose='crossArms',frames=6)],faces=[FC('dot','line'),FC('sleep','frown','worried',T=64)],
       bob=[F(T=64,dy=-.06,tilt=0,frames=12)]),
             F(id='dave',pos=DVC,poses=[F(at=0,pose='sit')],faces=[FC('dot','smile','raised'),FC('side','line','worried',T=64)])])
shot('s13',66,DE,IN,'medium',camera=cam([.35,1.5,1.8],[.3,1.45,1.15],[.2,1.3,-.3],fov=46,snap=F(T=69,fov=38,frames=4)),aimAt='d1',
     state=F(fluor=1,drop=0,sign=None),stateKeys=[F(T=69,set=F(sign=F(pos=[.3,1.0,0])))],
     actors=[F(id='d1',pos=D1,poses=[F(at=0,pose='pointYou'),F(T=69,pose='holdUp',frames=3)],faces=[FC('squint','line','angry'),FC('wide','grin','raised',T=69)],talk=[['T66',2.0],['T69',.6]])])
# ===== Auflösung am Zahnmodell =====
TP=[.85,1.2,-.9]
shot('s14',71,DE,IN,'close',camera=cam([.1,1.7,1.9],[.3,1.6,1.3],TP,fov=44),noAim=True,state=F(fluor=0,drop=0,sign=None),anim=[F(key='fluor',T0=73,T1=74,**{'from':0,'to':1})])
shot('s15',78,DE,IN,'insert',camera=cam([1.1,1.75,1.3],[1.0,1.7,.95],[.85,1.4,-.9],fov=48),noAim=True,state=F(fluor=1,drop=0,sign=None))
shot('s16',84,DE,IN,'close',camera=cam([1.6,1.7,1.5],[1.4,1.65,1.1],TP,fov=50),noAim=True,state=F(fluor=1,drop=0,sign=None),
     anim=[F(key='drop',T0=84,T1=85,**{'from':0,'to':1}),F(key='fluor',T0=85,T1=89,**{'from':1,'to':0})])
# ===== Analogie: Zaun =====
GD=[-.3,0,-.15]
shot('s17',91,GA,DAY,'medium','whip',camera=cam([1.0,1.4,2.4],[.6,1.35,1.7],[-.4,1.0,-.5],fov=50),noAim=True,
     state=F(painted=0,wash=0),anim=[F(key='painted',T0=91,T1=95,**{'from':0,'to':1}),F(key='wash',T0=96,T1=102,**{'from':0,'to':1})],
     actors=[dave(pos=GD,poses=[F(at=0,pose='present'),F(T=95,pose='holdUp',frames=4)],props=[F(at=0,prop='brush',rot=.6),F(T=95,prop='hose',rot=.9)],
       faces=[FC('happy','grin','raised'),FC('smug','grin','oneup',T=95),FC('wide','o','raised',T=101)],hits=['T102'])])
# ===== Praxis-Teil: Bad bei Nacht =====
shot('s18',103,BA,IN,'medium',camera=cam([.3,1.55,2.0],[.15,1.45,1.2],[-.1,1.3,-.6],fov=50),aimAt='dave',state=F(night=1,bigCup=1),
     actors=[dave(poses=[F(at=0,pose='drink'),F(T=111,pose='peace',frames=3)],props=[F(at=0,**BRUSH),F(T=111,prop=None)],faces=[FC('squint','grin','raised'),FC('happy','smile','raised',T=111)])])
shot('s19',115,BA,IN,'insert',camera=cam([.45,1.45,-.1],[.62,1.25,-.55],[.85,.95,-1.2],fov=46,snap=F(T=120,fov=30,frames=4)),noAim=True,state=F(night=1,bigCup=1,tube='1,450 ppm'))
shot('s20',123,BA,IN,'medium',camera=cam([.5,1.5,1.5],[.3,1.4,.95],[-.1,1.2,-.7],fov=48),aimAt='dave',state=F(night=1,bigCup=1),
     actors=[dave(poses=[F(at=0,pose='pointYou'),F(T=127,pose='stand',frames=3)],faces=[FC('happy','smile','raised'),FC('sleep','o','flat',T=127)],
       bob=[F(T=127,dy=-.12,tilt=.25,frames=5),F(T=129,dy=0,tilt=0,frames=6)])])
shot('s21',131,BA,IN,'insert',camera=cam([-.25,1.6,.35],[-.05,1.5,-.05],[.47,1.0,-1.05],fov=46),noAim=True,state=F(night=1,bigCup=1))
# ===== Mundspülung nach dem Mittagessen (Büro aus Nappuccino) =====
shot('s22',133,OF,IN,'medium','whip',camera=cam([.6,1.6,2.2],[.3,1.5,1.4],[0,1.2,-.6],fov=50),aimAt='dave',state=F(clock=13,zzz=0),
     actors=[dave(pos=[0,0,-.62],poses=[F(at=0,pose='holdUp'),F(T=141,pose='thumbsUp',frames=3)],props=[F(at=0,prop='mouthwash',rot=0),F(T=141,prop=None)],
       faces=[FC('dot','smirk','raised'),FC('happy','grin','raised',T=141)])])
# ===== Schleife: wie Bild 1, er spuckt =====
shot('s23',144,BA,IN,'medium',camera=cam([.35,1.55,2.2],[.2,1.45,1.25],[0,1.25,-.75],lookTo=[-.05,1.28,-.7],fov=52),noAim=True,state=F(night=.15,bigCup=1),
     actors=[dave(poses=[F(at=0,pose='drink')],props=[F(at=0,**BRUSH)],faces=[FC('squint','grin','raised'),FC('happy','grin','raised',T=149)])])
shot('s24',155,BA,IN,'close',camera=cam([.2,1.5,1.3],[.05,1.45,.7],[-.2,1.32,-.5],fov=46,snap=F(T=161,fov=36,frames=4)),aimAt='dave',state=F(night=.15,bigCup=1),
     actors=[dave(poses=[F(at=0,pose='stand'),F(T=161,pose='thumbsUp',frames=3)],faces=[FC('smug','smirk','oneup'),FC('happy','grin','raised',T=161)],pops=['T161'])])

# ---- Umrechnen: T<n> -> relative Zeit ----
def rel(v,t0):
    if isinstance(v,str) and v.startswith('T'):return round(w(int(v[1:]))-t0,3)
    return v
for k,s in enumerate(S):s['t0']=0.0 if k==0 else round(w(s['wi'])-LEAD,3)
for k,s in enumerate(S):s['t1']=S[k+1]['t0'] if k+1<len(S) else END
for s in S:
    t0=s['t0'];s.pop('camera_shake',None)
    sn=s['camera'].get('snap')
    if sn and 'T' in sn:sn['at']=max(0,rel('T%d'%sn.pop('T'),t0))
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

# ---- Kadrier-Check + Auto-Aim (wie Nappuccino) ----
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
# Untertitel: Zahlwörter als Ziffern (nur „two“ = 2; 1,350 steht schon als Ziffer)
cap=[dict(x,text={'two':'2'}.get(x['text'],x['text'])) for x in WORDS]
json.dump({'words':cap},open(f'{D_}/vo/cap_words.json','w'),indent=0)
film=dict(slug='spit',fps=30,width=1080,height=1920,duration=END,wordsFile='vo/cap_words.json',vo='vo/vo.flac',cast=CAST,smaa=True,look='toy',ink='#1c1614',
  sets=[dict(id=BA,type='bath',origin=O[BA]),dict(id=DE,type='dentist',origin=O[DE]),dict(id=GA,type='garden',origin=O[GA]),dict(id=OF,type='napoffice',origin=O[OF])],
  grade=dict(exposure=1.0,sat=.72,charSat=1.0,contrast=1.0,scurve=0,ink=0,gamma=.97),
  captions=dict(y=1344,emph=[13,27,43,50,70,74,85,102,120,132,161]),
  shots=S)
json.dump(film,open(f'{D_}/film.json','w'),indent=1)
lens=[s['t1']-s['t0'] for s in S]
print('shots',len(S),'dauer',END,'median %.2f min %.2f max %.2f'%(statistics.median(lens),min(lens),max(lens)),'Schnitte/min %.1f'%((len(S)-1)/END*60),
      'unter 1,2 s:',[s['id'] for s in S if s['t1']-s['t0']<1.2])
print('Kadrier-Warnungen:',len(WARN));[print(' ',x) for x in WARN]
