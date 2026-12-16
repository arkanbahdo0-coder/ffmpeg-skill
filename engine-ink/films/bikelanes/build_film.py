"""Erzeugt film.json für „Bike Lanes“ (Casey Neistat, New York 2011) aus Wortzeiten + Shot-Liste.
Look „Spielzeugwelt“, NUR in diesem Film Strichfiguren (Nutzerwunsch 16.12.2026; Cast ohne body = Ink-Strichfigur aus src/character.js),
Fahrrad als 3D-Modell (src/bike.js), Sturz über actor.crash. 23 Shots ≈ 20,5 Schnitte/min. Hook nach Referenz-Muster (PLAYBOOK „Hook-Muster“).
Vorlage: films/vernal/build_film.py."""
import json,os,math
D_=os.path.dirname(os.path.abspath(__file__))
WORDS=json.load(open(f'{D_}/vo/vo_words.json'))['words']
CAST=json.load(open(f'{D_}/cast.json'))
LEAD=2/30;ASPECT=9/16
def w(i):return WORDS[i]['start']
END=round(WORDS[-1]['end']+1.25,3)
def sc(id):return CAST[id].get('scale',1)*1.15
def face(id):return 1.145*sc(id)          # Strichfigur: Kopfmitte über dem Fuß
RIDE=.19                                     # Fahrer: Kopf .30 m höher (Sattel) und .11 m tiefer (Hüfte 330 statt 410 px)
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
AV,LO,PR='av','lo','pr';DAY,INT='toy-day','toy-interior'
# ===== Set-Konstanten (src/sets/nyc.js) =====
TAXI,CONES,TRUCK,COP,STOP=14,34,54,76,4
def stop_at(x_rear):return round(x_rear-.8,2)      # Tretlager-x, wenn das Vorderrad das Hindernis berührt
TX_STOP=stop_at(TAXI-2.25);CN_STOP=stop_at(CONES-1.6-.2);TR_STOP=stop_at(TRUCK-3.1);CP_STOP=stop_at(COP-2.25)
def ride(x0,x1,T0,T1,z=0.0):return F(**{'from':[x0,0,z],'to':[x1,0,z],'t':[T0,T1],'ride':True,'ease':'lin'})
BASE=F(cop=False,cop2=False,walkers=True)

# ===== 1 HOOK (0–8.0): Tat, Behauptung, Gelächter =====
shot('s01',0,AV,DAY+'@c','medium',camera=cam([CP_STOP-3.4,1.3,4.4],[CP_STOP-1.2,1.35,4.7],[CP_STOP-2.2,1.0,0],[CP_STOP+1.0,1.0,0],fov=50,ease='lin'),
     state=dict(BASE,cop=True,lights=True),
     actors=[F(id='hero',pos=[CP_STOP,0,0],bike={},walk=ride(CP_STOP-4.2,CP_STOP,0,'T9'),crash=F(T='T9',dist=1.5,h=.9,land=1.04,dur=.55),dizzy='T9',lieDir=1,blob=False,
       faces=[FC('squint','grin',brows='angry'),FC('wide','shout',T=8,brows='raised')])])
shot('s02',10,AV,DAY+'@c','close',camera=med([CP_STOP+.7,1.25,.9],200,2.6,fov=42,dolly=.15,camDY=.1),aimAt='hero',state=dict(BASE,cop=True,lights=True,film=CP_STOP-1.2,filmYaw=-.6),
     actors=[F(id='hero',pos=[CP_STOP+.7,0,.9],poses=[F(at=0,pose='hip'),F(T=14,pose='thumb',frames=4)],props=[F(at=0,prop='camcorder')],
       faces=[FC('wide','o',brows='worried'),FC('smug','smirk',T=13,brows='raised'),FC('happy','grin',T=17)],talk=[['T14',1.6]],pops=['T18'],sweat=0)])
shot('s03',19,AV,DAY+'@c','medium',camera=cam([CP_STOP-1.0,1.45,4.6],[CP_STOP-1.1,1.5,4.2],[CP_STOP+2.2,1.1,-.4],fov=50),aimAt='cop',
     state=dict(BASE,cop=True,lights=True,laugh=True),
     actors=[F(id='cop',pos=[CP_STOP+1.2,0,1.35],poses=[F(at=0,pose='hold'),F(T=22,pose='raise',frames=4)],faces=[FC('dot','line'),FC('happy','grin',T=22,brows='raised')],hits=['T22']),
             F(id='reporter',pos=[CP_STOP+.6,0,.95],poses=[F(at=0,pose='phone'),F(T=23,pose='shock',frames=4)],props=[F(at=0,prop='phone'),F(T=23,prop=None)],faces=[FC('side','smile',sideDir=-1),FC('happy','grin',T=23)])])

# ===== 2 SETUP (8.0–19.9): New York 2011, Strafzettel =====
shot('s04',25,AV,DAY+'@a','wide',camera=cam([-14,22,-4],[-2,4.2,3.6],[20,0,-6],[5.5,1.0,0],fov=52,fovTo=44),
     state=dict(BASE),actors=[F(id='hero',pos=[0,0,0],bike={},walk=ride(-6,9,0,'T37'),blob=False,faces=[FC('happy','smile'),FC('smug','grin',T=35)],pops=['T35'])])
shot('s05',37,AV,DAY,'medium',camera=med([STOP+.6,1.32,.6],14,3.8,fov=44,dolly=.14,camDY=.15,dx=-.25),state=dict(BASE,cop2=True,lights=True),aimAt='cop',
     actors=[F(id='cop',pos=[STOP+1.2,0,-.4],poses=[F(at=0,pose='stand'),F(T=39,pose='holdUp',frames=4)],props=[F(at=0,prop=None),F(T=39,prop='ticketbook')],faces=[FC('squint','frown',brows='angry')],talk=[['T40',1.0]]),
             F(id='hero',pos=[STOP+.35,0,.75],bike={'yaw':0},freeArms=True,blob=False,poses=[F(at=0,pose='stand'),F(T=41,pose='shrug',frames=4)],faces=[FC('dot','line'),FC('wide','o',T=39,brows='raised')],sweat='T41')])
shot('s06',42,AV,DAY,'halbtotale',camera=cam([STOP-6,6.5,5.2],[STOP-3,6.0,4.6],[STOP+2,0,-1.2],[STOP+5,0,-.8],fov=46),state=dict(BASE),
     actors=[F(id='hero',pos=[STOP,0,-1.3],bike={},walk=ride(STOP-6,STOP+4,0,'T52',z=-1.3),blob=False,faces=[FC('happy','smile')])])
shot('s07',52,AV,DAY,'insert',camera=cam([STOP+.9,1.45,1.1],[STOP+.9,1.42,.95],[STOP+.9,1.2,-.4],fov=40),noAim=True,state=dict(BASE,cop2=True,lights=True),
     actors=[F(id='cop',pos=[STOP+.95,0,-.45],pose='holdUp',prop='ticket',bigProp=True,faces=[FC('smug','smirk')],hits=['T54'])])

# ===== 3 KONFLIKT (19.9–24.0): Radweg ist immer blockiert =====
shot('s08',56,AV,DAY+'@a','medium',camera=med([STOP+2.3,1.32,.4],-10,3.6,fov=46,dolly=.12,dx=-.5),aimAt='hero',state=dict(BASE,cop2=True,lights=True),
     actors=[F(id='hero',pos=[STOP+2.6,0,.5],poses=[F(at=0,pose='talk'),F(T=61,pose='point',frames=4)],faces=[FC('squint','talk-a',brows='worried'),FC('wide','frown',T=62,brows='angry')],talk=[['T56',1.8]]),
             F(id='cop',pos=[STOP+1.95,0,.05],poses=[F(at=0,pose='hold'),F(T=65,pose='shrug',frames=5)],props=[F(at=0,prop='ticketbook')],faces=[FC('sleep','line'),FC('smug','smirk',T=64,brows='flat')],hits=['T66'])])

# ===== 4 ENTSCHLUSS (24.0–29.8): Wohnung, dann Blick den Radweg hinunter =====
shot('s09',67,LO,INT,'medium',camera=med([.9,1.32,-1.25],18,3.0,fov=44,dolly=.18,camDY=.2),aimAt='hero',state=F(screen='edit'),
     actors=[F(id='hero',pos=[.9,0,-1.25],poses=[F(at=0,pose='think'),F(T=71,pose='hip',frames=5),F(T=77,pose='point',frames=4)],faces=[FC('side','line',sideDir=-1),FC('squint','line',T=70,brows='angry'),FC('smug','grin',T=77,brows='angry')],pops=['T71'],talk=[['T72',2.0]])])
shot('s10',82,AV,DAY+'@a','reveal',camera=cam([6.2,.55,0],[8.4,.6,0],[30,.9,0],[34,1.1,0],fov=40,fovTo=34),noAim=True,state=dict(BASE,walkers=True))

# ===== 5 AKTION (29.8–43.4): Kamera, Taxi, Hütchen, Lieferwagen =====
shot('s11',88,AV,DAY,'medium',camera=cam([-5.8,1.25,3.3],[-5.2,1.3,3.1],[-5.6,1.0,.3],[-4.8,1.0,.3],fov=48),noAim=True,state=dict(BASE,film=-6.6,filmYaw=.3),
     actors=[F(id='hero',pos=[-5.6,0,.3],bike={},walk=ride(-5.6,-3.4,'T93','T96',z=.3),blob=False,poses=[F(at=0,pose='holdUp')],props=[F(at=0,prop='camcorder'),F(T=92,prop=None)],freeArms=False,faces=[FC('happy','grin'),FC('squint','smirk',T=93,brows='angry')])])
shot('s12',96,AV,DAY+'@a','halbtotale',camera=cam([TX_STOP-8.0,1.5,.55],[TX_STOP-4.9,1.45,.5],[TX_STOP+1.5,1.0,-.45],[TX_STOP+2.0,1.0,-.45],fov=48,ease='lin'),noAim=True,state=dict(BASE),
     actors=[F(id='hero',pos=[TX_STOP-6,0,0],bike={},walk=ride(TX_STOP-5.5,TX_STOP-1.4,0,'T106'),blob=False,faces=[FC('squint','line',brows='angry'),FC('squint','grimace',T=103,brows='angry')],sweat='T104')])
shot('s13',106,AV,DAY+'@a','medium',camera=cam([TX_STOP+.4,1.35,3.4],[TX_STOP+.7,1.4,3.6],[TX_STOP+.8,1.0,0],fov=46),aimSkipFrom=True,state=dict(BASE),
     actors=[F(id='hero',pos=[TX_STOP,0,0],bike={},walk=ride(TX_STOP-1.4,TX_STOP,0,.25),crash=F(at=.25,dist=1.5,h=.8,land=1.04,dur=.45),dizzy=.6,lieDir=1,blob=False,faces=[FC('wide','shout',brows='raised')])])
shot('s14',107,AV,DAY+'@b','medium',camera=cam([CN_STOP-2.0,1.3,3.8],[CN_STOP+.2,1.35,4.2],[CN_STOP+.2,.8,0],[CN_STOP+2.0,.6,0],fov=50),aimSkipFrom=True,state=dict(BASE,tumble=0),
     anim=[F(key='tumble',**{'from':0,'to':1},T0=109,T1=110,ease='ios')],
     actors=[F(id='hero',pos=[CN_STOP,0,0],bike={},walk=ride(CN_STOP-5,CN_STOP,0,'T109'),crash=F(T='T109',dist=.85,h=.8,land=0,dur=.5),dizzy='T110',lieDir=1,blob=False,faces=[FC('squint','line',brows='angry'),FC('wide','shout',T=109,brows='raised')])])
shot('s15',110,AV,DAY+'@b','medium',camera=cam([TR_STOP-3.4,1.15,3.6],[TR_STOP-2.6,1.2,4.0],[TR_STOP-.6,1.3,0],[TR_STOP-1.0,.8,0],fov=52),aimSkipFrom=True,state=dict(BASE),
     actors=[F(id='hero',pos=[TR_STOP,0,0],bike={},walk=ride(TR_STOP-5,TR_STOP,0,'T113'),crash=F(T='T113',dist=-1.3,h=.6,land=0,dur=.45),dizzy='T113',lieDir=-1,blob=False,faces=[FC('squint','grimace',brows='angry'),FC('wide','shout',T=113,brows='raised')])])
shot('s16',114,AV,DAY+'@b','close',camera=cam([TR_STOP-1.2,.9,3.4],[TR_STOP-1.4,1.25,3.6],[TR_STOP-1.7,.45,.15],[TR_STOP-1.6,1.05,.15],fov=46),state=dict(BASE),
     actors=[F(id='hero',pos=[TR_STOP-1.55,0,.15],lie=[F(at=0,v=1,frames=1),F(T=121,v=0,frames=12)],lieDir=-1,dizzy=0,poses=[F(at=0,pose='stand'),F(T=123,pose='thumb',frames=4)],
       faces=[FC('sleep','o'),FC('squint','grimace',T=118),FC('smug','grin',T=123,brows='angry')],hits=['T115','T118','T120'],pops=['T124'])])

# ===== 6 VIRAL (43.4–50.4): Hochladen, Zähler =====
shot('s17',127,LO,INT,'medium',camera=med([.9,1.32,-1.25],28,3.2,fov=44,dolly=.16,camDY=.2,dx=-.15),aimAt='hero',state=F(screen='upload',up=0,bent=True),
     anim=[F(key='up',**{'from':0,'to':1},T0=129,T1=132,ease='ios')],
     actors=[F(id='hero',pos=[.9,0,-1.25],poses=[F(at=0,pose='give'),F(T=132,pose='raise',frames=4)],faces=[FC('squint','line'),FC('happy','grin',T=132)],hits=['T129'],pops=['T132'])])
shot('s18',133,LO,INT,'insert',camera=cam([-.42,1.18,-.8],[-.42,1.14,-.98],[-.42,1.0,-2.05],fov=48),noAim=True,state=F(screen='views',views=0,bent=True),
     anim=[F(key='views',**{'from':0,'to':734211},T0=135,T1=141,ease='ios')])

# ===== 7 ANTWORT DER STADT (50.4–55.8): Bürgermeister =====
shot('s19',145,PR,INT,'wide',camera=cam([2.6,2.6,4.8],[1.8,2.3,4.0],[0,1.3,-2.6],fov=50),aimAt='mayor',state=F(press=True,flash=True),
     actors=[F(id='mayor',pos=[0,.3,-2.95],floorY=.3,poses=[F(at=0,pose='stand')],faces=[FC('dot','line')]),
             F(id='reporter',pos=[1.1,0,.5],poses=[F(at=0,pose='holdUp'),F(T=147,pose='point',frames=4)],props=[F(at=0,prop='mic')],faces=[FC('dot','talk-a')],talk=[['T145',1.4]])])
shot('s20',151,PR,INT,'medium',camera=med([0,1.62,-2.95],0,3.0,fov=42,dolly=.16,camDY=.05,f=.42),aimAt='mayor',state=F(press=True,flash=True),
     actors=[F(id='mayor',pos=[0,.3,-2.95],floorY=.3,poses=[F(at=0,pose='talk'),F(T=155,pose='point',frames=4)],faces=[FC('dot','line',brows='flat'),FC('smug','line',T=155,brows='angry')],talk=[['T151',1.1],['T155',1.0]])])

# ===== 8 SCHLUSS (55.8–Ende): reimt auf den Hook =====
shot('s21',161,AV,DAY+'@b','medium',camera=med([25,1.32,.55],12,3.0,fov=44,dolly=.15,dx=.2),aimAt='hero',state=dict(BASE),
     actors=[F(id='hero',pos=[25,0,.55],poses=[F(at=0,pose='hip'),F(T=162,pose='thumb',frames=4)],props=[F(at=0,prop=None)],faces=[FC('dot','line'),FC('smug','grin',T=162,brows='raised'),FC('happy','grin',T=164)],pops=['T162'],talk=[['T163',1.2]])])
shot('s22',169,AV,DAY+'@c','reveal',camera=cam([CP_STOP-12.2,1.5,.55],[CP_STOP-7.6,1.45,.5],[CP_STOP+2.5,1.0,-.45],[CP_STOP+2.5,1.0,-.45],fov=46,fovTo=40,ease='lin'),noAim=True,state=dict(BASE,cop=True,lights=True),
     actors=[F(id='hero',pos=[CP_STOP-9,0,0],bike={},walk=ride(CP_STOP-9.0,CP_STOP-4.2,0,'T178'),blob=False,faces=[FC('squint','line',brows='angry')])])
shot('s23',178,AV,DAY+'@c','medium',camera=cam([CP_STOP-.6,1.45,4.5],[CP_STOP+.2,1.9,5.2],[CP_STOP+.6,1.1,.3],[CP_STOP+.9,1.25,.3],fov=50),noAim=True,state=dict(BASE,cop=True,lights=True),
     actors=[F(id='hero',pos=[CP_STOP,0,0],bike={},walk=ride(CP_STOP-4.2,CP_STOP,0,'T180'),crash=F(T='T180',dist=1.5,h=.9,land=1.04,dur=.55),dizzy='T181',lieDir=1,blob=False,faces=[FC('squint','grin',brows='angry'),FC('wide','shout',T=180,brows='raised')]),
             F(id='cop',pos=[CP_STOP+.25,0,1.6],poses=[F(at=0,pose='stand'),F(T=181,pose='shock',frames=4)],faces=[FC('dot','line'),FC('wide','o',T=181,brows='raised')])])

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
        if 'crash' in a and 'T' in a['crash']:a['crash']['at']=rel(a['crash'].pop('T'),t0)
        for key in ('sweat','thumb','nope','danceT','bowT','dizzy'):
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
        t_=a['walk']['t'];k=max(0,min(1,(u*D-t_[0])/max(.001,t_[1]-t_[0])));p=lerp(a['walk']['from'],a['walk']['to'],k);return [p[0]-(.12 if 'bike' in a else 0),p[1]+face(a['id'])+(RIDE if 'bike' in a else 0),p[2]]
    return [a['pos'][0],a.get('floorY',0)+face(a['id'])+(RIDE if 'bike' in a else 0),a['pos'][2]]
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
            fl=(pos[1] if 'walk' in a else a.get('floorY',0))+(RIDE if 'bike' in a else 0)
            hp=[pos[0],fl+face(a['id'])*(a.get('scale',1)),pos[2]]
            pr=proj(p,l,fov,hp)
            if pr is None:WARN.append(f"{s['id']} u={u} {a['id']} hinter Kamera");continue
            x,y=pr
            if not(.1<x<.9 and .12<y<.66):WARN.append(f"{s['id']} u={u} {a['id']} Gesicht bei x={x:.2f} y={y:.2f}")
# Untertitel: Zahlen als Ziffern
CAPI={54:'$50',55:'',138:'700,000',139:'',140:''}
cw=json.load(open(f'{D_}/vo/vo_words.json'))
for i,x in enumerate(cw['words']):x['text']=CAPI.get(i,x['text'])
json.dump(cw,open(f'{D_}/vo/cap_words.json','w'),indent=0)
film=dict(slug='bikelanes',fps=30,width=1080,height=1920,duration=END,wordsFile='vo/cap_words.json',vo='vo/vo.flac',cast=CAST,smaa=True,look='toy',crowdStyle='stick',ink='#4e3a32',
  sets=[dict(id='av',type='avenue',origin=[0,0,0]),dict(id='lo',type='loft',origin=[0,0,400]),dict(id='pr',type='press',origin=[0,0,800])],
  grade=dict(exposure=1.0,sat=1.0,charSat=1.0,contrast=1.0,scurve=0,ink=0,gamma=1.06),
  captions=dict(y=1344,emph=[18,138,181]),
  iris=dict(t0=round(WORDS[-1]['end']+0.45,3),dur=0.75,target=[CP_STOP+1.4,1.6,0]),
  shots=S)
json.dump(film,open(f'{D_}/film.json','w'),indent=1)
lens=[s['t1']-s['t0'] for s in S]
print('shots',len(S),'dauer',END,'avg %.2f max %.2f min %.2f'%(sum(lens)/len(lens),max(lens),min(lens)),'Schnitte/min %.1f'%((len(S)-1)/END*60))
from collections import Counter;print(Counter(s['size'] for s in S),Counter(s['transitionIn'] for s in S))
print('Kadrier-Warnungen:',len(WARN));[print(' ',x) for x in WARN]
