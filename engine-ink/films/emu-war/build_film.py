"""Erzeugt film.json für „The Emu War“ (Westaustralien 1932) aus Wortzeiten + Shot-Liste.
Look „Spielzeugwelt“ mit Ink-Strichfiguren (wie Bike Lanes), Emus als gezeichnete Billboards (src/emu.js),
Sets: wheat/dam/chase (src/sets/wheatbelt.js), Tisch-Einschübe emudesk (src/sets/emudesk.js). Vorlage: films/bikelanes/build_film.py.
Jeder Schnitt liegt auf dem Wortanfang (minus LEAD), Gags per T<wortindex>."""
import json,os,math
D_=os.path.dirname(os.path.abspath(__file__))
WORDS=json.load(open(f'{D_}/vo/vo_words.json'))['words']
CAST=json.load(open(f'{D_}/cast.json'))
LEAD=2/30;ASPECT=9/16
def w(i):return WORDS[i]['start']
END=round(WORDS[-1]['end']+1.25,3)
def sc(id):return CAST[id].get('scale',1)*1.15
def face(id):return 1.145*sc(id)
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
def top(look,h=2.6,dz=1.2,push=.15,fov=44,size=0,**k):   # Tisch-Einschub: fast senkrecht von oben, leichter Push-in; size: Karte muss ins 9:16-Bild passen
    h=max(h,size*2.0/(1-push*.5));dz=max(dz,h*.33)
    return cam([look[0],h,look[2]+dz],[look[0],h*(1-push),look[2]+dz*(1-push)],look,fov=fov,**k)
S=[]
def shot(id,wi,set,light,size,tr='cut',**k):S.append(dict(id=id,wi=wi,set=set,lighting=light,size=size,transitionIn=tr,**k))
F=lambda **k:k
FC=lambda e,m,**k:F(eyes=e,mouth=m,**k)
WB,DM,CH,DK='wb','dm','ch','dk';DAY,GOLD,DESK,NIGHT='toy-day','golden-hour','office-lamp','night-lamp'
M0=[-.05,0,.45]                                         # Merediths Platz an den MGs (Heimat-Set)
GUNS=[[-.9,-.5,.35],[.55,-.35,-.25]]
HOME=F(guns=GUNS,crate=[-.7,1.25,.3],wall=True)
def hero(x,z,pose='stand',eyes='dot',dir=1):return F(x=x,z=z,pose=pose,eyes=eyes,dir=dir)
def mer(pos=M0,**k):return F(id='meredith',pos=pos,**k)

# ===== 1 HOOK (0–5.5): MGs gegen Vögel =====
shot('s01',0,WB,DAY,'medium',camera=cam([.4,1.05,3.3],[.35,1.05,2.95],[.35,1.05,-1.0],fov=54),noAim=True,
     state=dict(HOME,hero=hero(1.5,-1.45,'peek','wide',-1)),
     actors=[mer(poses=[F(at=0,pose='point')],faces=[FC('happy','grin',brows='raised')])])
shot('s02',6,WB,DAY,'close',camera=med([M0[0],face('meredith'),M0[2]],18,1.7,fov=40,dolly=.18,camDY=.05),aimAt='meredith',
     state=dict(HOME,hero=hero(1.5,-1.45,'peek','wide',-1)),
     actors=[mer(poses=[F(at=0,pose='hip')],faces=[FC('smug','grin',brows='raised')],pops=['T7'])])
shot('s03',8,WB,DAY,'close',camera=cam([.95,1.25,1.7],[1.05,1.2,1.35],[1.15,.95,-1.3],fov=36),noAim=True,
     state=dict(HOME,hero=hero(1.45,-1.45,'peek','wide',-1)))
shot('s04',9,WB,DAY,'medium',camera=med([M0[0],face('meredith'),M0[2]],-8,3.1,fov=44,dolly=.14,dx=.45),aimAt='meredith',
     state=dict(HOME,hero=hero(.95,.15,'stand','dot',-1)),stateKeys=[F(T=12,set=dict(hero=hero(.95,.15,'stand','smug',-1)))],
     actors=[mer(poses=[F(at=0,pose='stand'),F(T=12,pose='shrug',frames=4)],faces=[FC('wide','o',brows='raised'),FC('sleep','line',T=12,brows='flat')],sweat='T12')])

# ===== 2 SETUP (5.5–15.7): 1932, 20.000 Emus, Farmer rufen die Armee =====
shot('s05',13,DK,DESK,'insert',camera=top([0,0,.05],size=2.7),noAim=True,state=F(card=F(kind='map',size=2.6)),
     anim=[F(key='stamp',**{'from':0,'to':1},T0=16,T1=17,ease='lin')],stateKeys=[F(T=13,set=dict(stampText='1932',stampAt=[-.62,.3]))])
shot('s06',17,WB,DAY,'wide',camera=cam([2.5,1.7,.3],[1.8,1.75,.2],[-1.5,1.3,-24],fov=30,ease='lin'),noAim=True,
     state=F(wall=True,flock='charge',flockT='T17'))
shot('s07',21,WB,DAY,'wide',camera=cam([-3,7,9],[-7,5.5,7],[-12,1,-17],[-13,1.5,-17],fov=50),noAim=True,state=F(wall=True))
shot('s08',26,WB,DAY,'medium',camera=med([-12.5,face('farmer'),.4],12,2.6,fov=44,dolly=.14),aimAt='farmer',state=F(wall=True),
     actors=[F(id='farmer',pos=[-12.5,0,.4],poses=[F(at=0,pose='phone')],props=[F(at=0,prop='receiver')],faces=[FC('wide','talk-a',brows='worried')],talk=[['T27',1.2]],sweat='T28')])
shot('s09',31,CH,DAY,'medium',camera=med([0,face('meredith'),2.2],4,4.6,fov=46,dolly=.12),aimAt='meredith',state=F(truck=F(x0=.5,x1=.5)),
     actors=[mer(pos=[0,0,2.2],poses=[F(at=0,pose='hip')],faces=[FC('smug','smirk',brows='raised')],pops=['T34']),
             F(id='sergeant',pos=[-.7,0,2.0],poses=[F(at=0,pose='stand')],faces=[FC('dot','line')],pops=['T35']),
             F(id='gunner',pos=[.7,0,2.0],poses=[F(at=0,pose='stand'),F(T=36,pose='wave',frames=4)],faces=[FC('happy','smile')],pops=['T36'])])
shot('s10',38,WB,DAY,'insert',camera=cam([3.3,.95,2.5],[3.2,.85,2.15],[3.0,.3,.45],fov=36),noAim=True,state=F(crate=[3.0,.45,-.15]))

# ===== 3 TAG 1 (15.7–19.4): zu weit weg =====
shot('s11',40,DK,DESK,'insert',camera=top([0,0,0],size=1.7),noAim=True,state=F(card=F(kind='cal',m='NOV',d=2,label='DAY 1',size=1.7,rot=.06)))
shot('s12',42,WB,DAY,'medium',camera=cam([0,1.6,3.7],[-.05,1.55,3.25],[-.25,1.15,-20],fov=44),noAim=True,state=F(guns=[[0,0,0]],wall=True),
     actors=[mer(pos=[.25,0,.95],poses=[F(at=0,pose='hold'),F(T=45,pose='shock',frames=3)],faces=[FC('squint','grin',brows='angry'),FC('wide','o',T=46,brows='raised')],hits=['T45'])])
shot('s13',46,WB,DAY,'wide',camera=cam([0,1.6,1],[0,1.6,.6],[0,1.3,-24],fov=16,fovTo=14),noAim=True,state=F(wall=True,hero=hero(-1.5,-19.5,'stand','smug',1)))

# ===== 4 TAG 3 (19.4–24.4): Hinterhalt am Damm, Ladehemmung =====
shot('s14',50,DK,DESK,'insert',camera=top([0,0,0],size=1.7),noAim=True,state=F(card=F(kind='cal',m='NOV',d=4,label='DAY 3',size=1.7,rot=-.05)))
shot('s15',52,DM,DAY,'wide',camera=cam([.4,.85,4.6],[.3,.95,3.9],[0,1.4,-14],fov=50),noAim=True,state=F(guns=[[0,1.9,0]],wall=True,flock='charge',flockT='T52'))
shot('s16',58,DK,DESK,'insert',camera=top([0,0,0],size=2.0),noAim=True,state=F(card=F(kind='tally',n=12,size=2.0)))
shot('s17',60,DM,DAY,'medium',camera=med([.3,face('meredith'),2.75],-28,2.5,fov=42,dolly=.12),aimAt='meredith',
     state=F(guns=[[0,1.95,0]],wall=True,flock='charge',flockT='T52'),anim=[F(key='smoke',**{'from':0,'to':1},T0=62,T1=63,ease='ios')],
     actors=[mer(pos=[.3,0,2.75],poses=[F(at=0,pose='hold'),F(T=62,pose='shock',frames=3)],faces=[FC('squint','grin',brows='angry'),FC('wide','shout',T=62,brows='raised')],sweat='T62',hits=['T62'])])

# ===== 5 LASTER (24.4–29.2): aufschrauben, hinterherfahren, verlieren =====
shot('s18',63,CH,DAY,'insert',camera=med([-1.25,face('gunner'),1.35],-35,2.4,fov=42,dolly=.12,f=.5,camDY=.25),aimAt='gunner',state=F(truck=F(x0=0,x1=0),bump=0),
     actors=[F(id='gunner',pos=[-1.25,0,1.35],poses=[F(at=0,pose='swingUp'),F(T=65,pose='swingDn',frames=2),F(T=66,pose='swingUp',frames=3),F(T=67,pose='swingDn',frames=2)],props=[F(at=0,prop='hammer')],faces=[FC('squint','grin',brows='angry')],hits=['T65','T67'])])
shot('s19',70,CH,DAY,'wide',camera=cam([26,1.8,2.6],[26.5,1.8,2.6],[4,1.1,0],[6,1.1,0],fov=40,ease='lin'),noAim=True,
     state=F(truck=F(x0=-3,x1=1,t0=0,t1=1.4),wall=True,flock='run',flockT='T70',flockSpeed=4))
shot('s20',75,WB,DAY,'medium',camera=med([M0[0],face('meredith'),M0[2]],10,3.0,fov=44,dolly=.14,dx=.45),aimAt='meredith',
     state=F(wall=True,hero=hero(.95,.2,'stand','dot',-1)),stateKeys=[F(T=78,set=dict(hero=hero(.95,.2,'peek','smug',-1)))],
     actors=[mer(poses=[F(at=0,pose='stand'),F(T=78,pose='shrug',frames=4)],faces=[FC('sleep','line',brows='flat'),FC('sleep','frown',T=78,brows='flat')],pops=['T78'])])

# ===== 6 ABZUG (29.2–35.7): Krieg zerfällt, Parlament lacht =====
shot('s21',79,CH,GOLD,'medium',camera=med([.4,face('meredith'),2.3],-15,3.4,fov=44,dolly=.12),aimAt='meredith',state=F(truck=F(x0=-.5,x1=-.5),bump=0),
     actors=[mer(pos=[.4,0,2.3],poses=[F(at=0,pose='think'),F(T=83,pose='shrug',frames=5)],faces=[FC('side','line',sideDir=-1,brows='worried'),FC('wide','frown',T=83,brows='worried')],sweat='T84')])
shot('s22',85,DK,DESK,'insert',camera=top([0,0,0],size=2.2),noAim=True,state=F(card=F(kind='count',big='2,500',small='BULLETS',top='6 DAYS',size=2.2)))
shot('s23',89,DK,DESK,'insert',camera=top([0,0,.1],size=2.2,push=.22),noAim=True,state=F(card=F(kind='paper',size=2.2,rot=-.08)))
shot('s24',91,CH,GOLD,'wide',camera=cam([-7,1.8,1.8],[-6.4,1.75,1.7],[8,1.0,0],fov=44),noAim=True,state=F(truck=F(x0=-2.5,x1=11,t0=0,t1=1.3)))

# ===== 7 RÜCKKEHR (35.7–39.6): Farmer geben nicht auf =====
shot('s25',95,WB,DAY,'medium',camera=med([-12.5,face('farmer'),.4],-12,2.8,fov=44,dolly=.14),aimAt='farmer',state=F(wall=True),
     actors=[F(id='farmer',pos=[-12.5,0,.4],poses=[F(at=0,pose='hip')],faces=[FC('squint','line',brows='angry')])])
shot('s26',100,WB,DAY,'close',camera=med([-12.5,face('farmer'),.4],5,1.8,fov=40,dolly=.16,camDY=.05),aimAt='farmer',state=F(wall=True),
     actors=[F(id='farmer',pos=[-12.5,0,.4],poses=[F(at=0,pose='hip')],faces=[FC('smug','smirk',brows='angry')],nope='T100')])
shot('s27',101,WB,DAY,'medium',camera=med([M0[0],face('meredith'),M0[2]],8,3.4,fov=46,dolly=.1),aimSkipFrom=True,aimAt='meredith',state=dict(HOME),
     actors=[mer(pos=M0,walk=F(**{'from':[-3.2,0,.5],'to':M0,'t':[0,'T104'],'ease':'ios'}),faces=[FC('sleep','frown',brows='flat')])])

# ===== 8 WARUM (39.6–48.4): Kleingruppen, Murmeln =====
shot('s28',107,WB,DAY,'close',camera=med([M0[0],face('meredith'),M0[2]],0,2.4,fov=40,dolly=.3,camDY=.05),aimAt='meredith',state=dict(HOME),
     actors=[mer(poses=[F(at=0,pose='think'),F(T=113,pose='shrug',frames=4)],faces=[FC('side','line',sideDir=1,brows='worried'),FC('wide','o',T=108,brows='raised'),FC('wide','frown',T=113,brows='worried')],pops=['T108'])])
shot('s29',117,WB,DAY,'wide',camera=cam([0,11,-8],[0,10,-9.5],[0,0,-24],fov=46),noAim=True,state=F(wall=True,flock='scatter',flockT='T119',flockSpeed=4))
shot('s30',124,WB,DAY,'close',camera=cam([-.5,1.15,2.8],[-.45,1.15,2.45],[.3,1.45,.3],fov=42),noAim=True,state=F(wall=True,hero=hero(.3,.3,'stand','wide',-1)),
     stateKeys=[F(T=127,set=dict(hero=hero(.3,.3,'stand','smug',-1)))])
shot('s31',128,DK,DESK,'insert',camera=top([0,0,0],h=3.0,dz=1.1),noAim=True,state=F(marbles=0,scope=True),
     anim=[F(key='marbles',**{'from':0,'to':1},T0=134,T1=137,ease='lin')])

# ===== 9 BERICHT (48.4–55.9): 986 Vögel, genau 10 Schuss pro Vogel =====
shot('s32',138,DK,DESK,'insert',camera=top([0,0,0],size=2.2,push=.2),noAim=True,state=F(card=F(kind='report',lines=0,size=2.2)),
     stateKeys=[F(T=141,set=dict(card=F(kind='report',lines=1,size=2.2)))])
shot('s33',143,DK,DESK,'insert',camera=top([.1,0,1.25],h=2.9,dz=1.0),noAim=True,state=F(bullets=0),
     anim=[F(key='bullets',**{'from':0,'to':10},T0=144,T1=146,ease='lin')])
shot('s34',148,CH,GOLD,'wide',camera=cam([6,.7,4.5],[5.5,.75,4.3],[-4,1.2,0],fov=46),noAim=True,state=F(truck=F(x0=-1,x1=-16,t0=0,t1=1.8),bump=.6))
shot('s35',153,WB,DAY,'medium',camera=cam([.3,1.3,3.2],[.2,1.3,2.8],[0,1.4,-1],fov=48),noAim=True,state=F(wall=True,hero=hero(.2,.1,'stand','smug',1)))

# ===== 10 URTEIL + SCHLEIFE (55.9–Ende) =====
shot('s36',156,WB,DAY,'close',camera=med([M0[0],face('meredith'),M0[2]],-10,1.8,fov=40,dolly=.12,camDY=.05),aimAt='meredith',state=dict(HOME),
     actors=[mer(poses=[F(at=0,pose='stand')],faces=[FC('squint','line',brows='flat')])])
shot('s37',158,DK,DESK,'insert',camera=top([0,0,0],size=2.3,push=.22),noAim=True,state=F(card=F(kind='blue',size=2.3)))
shot('s38',168,WB,DAY,'medium',camera=cam([.4,1.05,3.3],[.35,1.05,2.95],[.35,1.05,-1.0],fov=54),noAim=True,
     state=dict(HOME,hero=hero(1.5,-1.45,'peek','wide',-1)),
     actors=[mer(poses=[F(at=0,pose='point')],faces=[FC('happy','grin',brows='raised')])])

# ---- Umrechnen: T<n> -> relative Zeit (flockT absolut) ----
def rel(v,t0):
    if isinstance(v,str) and v.startswith('T'):return round(w(int(v[1:]))-t0,3)
    return v
for k,s in enumerate(S):s['t0']=0.0 if k==0 else round(w(s['wi'])-LEAD,3)
for k,s in enumerate(S):s['t1']=S[k+1]['t0'] if k+1<len(S) else END
for s in S:
    t0=s['t0'];st=s['state']
    if isinstance(st.get('flockT'),str):st['flockT']=w(int(st['flockT'][1:]))
    for kf in s.get('stateKeys',[]):
        if 'T' in kf:kf['at']=max(0,rel('T%d'%kf.pop('T'),t0))
    for a in s.get('actors',[]):
        for key in ('poses','faces','props'):
            for kf in a.get(key,[]):
                if 'T' in kf:kf['at']=rel('T%d'%kf.pop('T'),t0)
        for key in ('hits','pops'):
            if key in a:a[key]=[rel(x,t0) for x in a[key]]
        for key in ('sweat','nope'):
            if key in a:a[key]=rel(a[key],t0)
        if 'talk' in a:a['talk']=[[rel(x,t0),round(rel(x,t0)+y,3)] for x,y in a['talk']]
        if 'walk' in a:a['walk']['t']=[rel(x,t0) for x in a['walk']['t']]
    for an in s.get('anim',[]):
        an['t0']=round(max(0,w(an.pop('T0'))-t0),3);an['t1']=round(w(an.pop('T1'))-t0,3)
        if an['t1']<=an['t0']:an['t1']=round(an['t0']+.5,3)
    s.pop('wi')

# ---- Kadrier-Check + Auto-Aim (wie Bike Lanes) ----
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
    return [a['pos'][0],face(a['id']),a['pos'][2]]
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
    if not s.get('aimSkipFrom'):c['look']=aim_one(c['from'],c['look'],c['fov'],actor_pos(a,0,D))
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
json.dump(json.load(open(f'{D_}/vo/vo_words.json')),open(f'{D_}/vo/cap_words.json','w'),indent=0)   # Zahlen stehen schon als Ziffern im Text
BG=lambda f,hz,sun:dict(url=f'films/emu-war/bg/{f}',horizon=hz,sun=sun)
film=dict(slug='emu-war',fps=30,width=1080,height=1920,duration=END,wordsFile='vo/cap_words.json',vo='vo/vo.flac',cast=CAST,smaa=True,look='toy',crowdStyle='stick',ink='#4e3a32',
  sets=[dict(id=WB,type='wheat',origin=[0,0,0],opts=dict(bg=BG('wheat_horizon.png',.52,[.191,.113]),toLight=[-.3,.55,-.78],fog=[0xf3e3a6,60,240],ambI=1.9)),
        dict(id=DM,type='dam',origin=[0,0,1000]),dict(id=CH,type='chase',origin=[0,0,2000]),dict(id=DK,type='emudesk',origin=[0,0,3000])],
  grade=dict(exposure=1.0,sat=1.0,charSat=1.0,contrast=1.0,scurve=0,ink=0,gamma=1.06),
  captions=dict(y=1344,emph=[8,17,52,87,100,141,144,167]),
  shots=S)
json.dump(film,open(f'{D_}/film.json','w'),indent=1)
lens=[s['t1']-s['t0'] for s in S]
print('shots',len(S),'dauer',END,'avg %.2f max %.2f min %.2f'%(sum(lens)/len(lens),max(lens),min(lens)),'Schnitte/min %.1f'%((len(S)-1)/END*60))
from collections import Counter;print(Counter(s['size'] for s in S),Counter(s['set'] for s in S))
print('Kadrier-Warnungen:',len(WARN));[print(' ',x) for x in WARN]
