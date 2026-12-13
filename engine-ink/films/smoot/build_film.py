"""Erzeugt film.json für "The Human Ruler" (Oliver Smoot, Blob-Welt) aus Wortzeiten + Shot-Liste.
Ein Teilsatz = ein Shot. Shot-Start = Wortbeginn minus LEAD. 'T<n>' = Beginn von Wort n (absolut) -> Shot-relativ
(auch in walk.t, lie[].at, anim T0/T1). Brücke: Kameras stehen auf der Fahrbahnseite (z<0) und schauen nach +z (Fluss/Skyline);
dort ist +x = Bildschirm links, also liegt Smoot mit lieDir=-1 (Kopf links) mit dem Kopf zur nächsten Marke (größeres x)."""
import json,os,math,copy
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
    c={'from':fr,'to':to,'look':look,'fov':fov,'ease':ease};
    if lookTo:c['lookTo']=lookTo
    if fovTo:c['fovTo']=fovTo
    c.update(k);return c
S=[]
def shot(id,wi,set,light,size,tr='cut',**k):S.append(dict(id=id,wi=wi,set=set,lighting=light,size=size,transitionIn=tr,**k))
F=lambda **k:k
FC=lambda e,m,**k:F(eyes=e,mouth=m,**k)
BH,DAY,LAMP,SPOT='blue-hour','exterior-sunny','office-lamp','stage-spot'
SM=1.287;MX0=-12
MX=lambda k:round(MX0+k*SM,3)
LIEZ=1.0
def lyc(k):return round(MX(k)+SM/2,3)          # Mitte des liegenden Smoot zwischen Marke k (Füße) und k+1 (Kopf)
LIEH=.36                                         # Gesichtshöhe liegend
HALO='rgba(255,236,210,.55)'
# Verbindungsraum
BOARD=[-.6,1.75,-2.14];TABLE=[1.3,.78,-.2];HCX=1.0
# Halle
ST=.5

# ===== 1 HOOK (0–7.2) =====
shot('s01',0,'bridge',BH,'reveal',camera=cam([lyc(3)+.5,1.1,-2.4],[lyc(3)+1.3,2.4,-5.2],[lyc(3)+.4,.45,1.0],[lyc(3)+.2,.9,1.0],fov=46,fovTo=50),
     state=F(paint=4.1,kBase=7,canX=MX(4)-.45),
     anim=[F(key='paint',**{'from':4.1,'to':5.0},T0=2,T1=5,ease='ios')],
     actors=[F(id='smoot',pos=[lyc(3),0,LIEZ],lie=1,lieDir=-1,pose='stand',faces=[FC('dot','smile')]),
             F(id='brother',pos=[MX(4)+.35,0,.45],pose='swingDn',prop='brush',propRot=2.4,paintCol='#ffd23f',faces=[FC('squint','grin',brows='angry')])])
shot('s02',5,'bridge',BH,'insert',camera=cam([MX(4)-.3,.62,-.8],[MX(4)-.3,.55,-.6],[MX(4)-.3,.25,1.0],fov=42),
     state=F(paint=5,kBase=7),
     actors=[F(id='smoot',pos=[lyc(3),0,LIEZ],lie=1,lieDir=-1,pose='stand',faces=[FC('side','line',sideDir=-1),FC('happy','smile',T=9)],pops=['T9'])])
shot('s03',10,'hallB',SPOT,'wide','whip',whipDir=1,camera=cam([.6,1.6,3.6],[.4,1.5,3.0],[.4,1.3,-1.5],fov=50),
     actors=[F(id='smootOld',pos=[-.2,ST,-1.4],floorY=ST,walk=F(**{'from':[2.4,ST,-1.6],'to':[-.2,ST,-1.4],'t':[0,'T12']}),poses=[F(at=0,pose='walk')],faces=[FC('dot','smile')])])
shot('s04',12,'hallB',SPOT,'medium',camera=med(head('smootOld',-.2,-1.4,ST),0,2.2,fov=42,f=.40,snap=F(T=18,fov=35,frames=6)),
     actors=[F(id='smootOld',pos=[-.2,ST,-1.4],floorY=ST,poses=[F(at=0,pose='stand'),F(T=18,pose='raise',frames=4)],faces=[FC('dot','smile'),FC('happy','grin',T=18)],pops=['T18'])])
# ===== 2 SETUP: Verbindungshaus (7.2–15.0) =====
shot('s05',20,'frat',LAMP,'wide','dissolve',camera=cam([.3,1.75,2.6],[.2,1.55,2.2],[.1,1.15,-1.2],fov=56),state=F(chalk=0),
     actors=[F(id='master',pos=[-.75,0,-1.3],pose='hip',prop='clipboard',faces=[FC('smug','smirk',brows='oneup')]),
             F(id='brother',pos=[-.05,0,-.6],pose='stand',faces=[FC('dot','smile')]),
             F(id='smoot',pos=[.6,0,-.3],pose='stand',faces=[FC('dot','line')])])
shot('s06',23,'frat',LAMP,'medium',camera=med(head('master',-1.15,-1.3),20,2.1,fov=44,f=.42,dx=.25),state=F(chalk=.25),
     anim=[F(key='chalk',**{'from':.25,'to':.5},T0=25,T1=26,ease='lin')],
     actors=[F(id='master',pos=[-1.15,0,-1.3],poses=[F(at=0,pose='talk'),F(T=25,pose='point',frames=4)],prop='clipboard',faces=[FC('smug','smirk',brows='oneup')],talk=[[0,.5]])])
shot('s07',27,'frat',LAMP,'insert',camera=cam([BOARD[0],BOARD[1]-.05,BOARD[2]+4.5],[BOARD[0],BOARD[1]-.1,BOARD[2]+4.1],[BOARD[0],BOARD[1]-.05,BOARD[2]],fov=42,ease='lin'),
     state=F(chalk=.5),anim=[F(key='chalk',**{'from':.5,'to':1},T0=28,T1=30,ease='lin')])
shot('s08',31,'frat',LAMP,'medium',camera=med([-.55,1.0,-.6],10,3.2,fov=46,f=.40),state=F(chalk=1),
     actors=[F(id='brother',pos=[-.1,0,-.4],pose='give',prop='tape',nope='T33',faces=[FC('happy','grin'),FC('wide','o',T=33,brows='raised')],pops=['T33']),
             F(id='master',pos=[-1.05,0,-.8],poses=[F(at=0,pose='hip'),F(T=32,pose='point',frames=3)],faces=[FC('squint','frown',brows='angry')],talk=[['T32',.5]])])
shot('s09',35,'frat',LAMP,'medium',camera=med(head('smoot',.1,-.5),-12,2.3,fov=42,f=.42,snap=F(T=37,fov=28,frames=6)),state=F(chalk=1),
     actors=[F(id='smoot',pos=[.1,0,-.5],pose='stand',faces=[FC('dot','smile'),FC('wide','o',T=37,brows='raised')],sweat='T37',pops=['T37'])])
shot('s10',38,'frat',LAMP,'wide',camera=cam([-1.3,1.15,2.0],[.9,1.15,2.0],[-1.3,1.0,-.9],[.9,1.0,-.9],fov=46,ease='ios'),state=F(chalk=1),
     actors=[F(id='master',pos=[-1.35,0,-1.0],pose='hip',faces=[FC('smug','smirk')]),F(id='brother',pos=[-.4,0,-1.0],pose='hip',faces=[FC('dot','smile')]),
             F(id='smoot',pos=[.55,0,-1.0],pose='stand',faces=[FC('worried','line',brows='worried') if False else FC('dot','frown',brows='worried')],sweat='T41')])
shot('s11',43,'frat',LAMP,'medium',camera=med(head('smoot',HCX-.05,-1.95),-8,1.6,fov=42,f=.40),state=F(chalk=1),
     actors=[F(id='smoot',pos=[HCX-.05,0,-1.95],pose='stand',faces=[FC('dot','frown',brows='worried'),FC('squint','grin',T=44,brows='flat')])])
shot('s12',45,'frat',LAMP,'insert',camera=cam([HCX+.05,1.35,-.7],[HCX+.05,1.35,-.9],[HCX-.12,1.22,-2.1],fov=38,ease='lin'),state=F(chalk=1),
     actors=[F(id='smoot',pos=[HCX-.42,0,-1.95],pose='stand',faces=[FC('smug','smirk')],pops=['T47'])])
# ===== 3 MECHANISMUS: Brücke (19.4–28.6) =====
K=7  # Smoot liegt zwischen Marke K und K+1
shot('s13',48,'bridge',BH,'medium','dissolve',camera=cam([lyc(K)+.3,.95,-2.0],[lyc(K)+.2,.85,-1.7],[lyc(K)+.1,.55,LIEZ],fov=44),
     state=F(paint=K+1,kBase=0,canX=MX(K)-.5),
     actors=[F(id='smoot',pos=[lyc(K),0,LIEZ],lie=[F(at=0,v=0),F(T=49,v=1,frames=10)],lieDir=-1,pose='stand',faces=[FC('dot','smile'),FC('dot','line',T=50)],hits=['T50'])])
shot('s14',51,'bridge',BH,'pov',camera=cam([MX(K+1)-.35,.32,.95],[MX(K+1)-.33,.3,.95],[MX(K+1)+.9,1.25,.55],fov=58),
     state=F(paint=K+1,kBase=0),anim=[F(key='paint',**{'from':K+1,'to':K+2},T0=53,T1=58,ease='ios')],
     actors=[F(id='brother',pos=[MX(K+1)+.6,0,.45],pose='swingDn',prop='brush',propRot=2.4,paintCol='#ff5d8f',faces=[FC('squint','grin',brows='angry')])])
shot('s15',59,'bridge',BH,'medium',camera=med([lyc(K),.7,LIEZ],180+12,2.3,fov=44,f=.42,dolly=.06),state=F(paint=K+2,kBase=0),
     actors=[F(id='smoot',pos=[lyc(K),0,LIEZ],lie=[F(at=0,v=1),F(at=.05,v=0,frames=9)],lieDir=-1,pose='stand',faces=[FC('squint','grin',brows='angry')],pops=[.35])])
shot('s16',62,'bridge',BH,'medium',camera=cam([lyc(K)+.2,.75,-1.6],[lyc(K+1)+.1,.75,-1.6],[lyc(K),.6,LIEZ],[lyc(K+1),.6,LIEZ],fov=46,ease='ios'),state=F(paint=K+2,kBase=0),
     actors=[F(id='smoot',pos=[lyc(K+1),0,LIEZ],walk=F(**{'from':[lyc(K),0,LIEZ],'to':[lyc(K+1),0,LIEZ],'t':[0.05,'T66']}),poses=[F(at=0,pose='walk')],faces=[FC('dot','smile')])])
shot('s17',66,'bridge',BH,'wide',camera=cam([lyc(K+1)+1.5,1.6,-4.0],[lyc(K+1)+1.2,1.4,-3.6],[lyc(K+1)-.3,.6,LIEZ],fov=46),state=F(paint=K+2,kBase=0,canX=MX(K+2)-.45),
     actors=[F(id='smoot',pos=[lyc(K+1),0,LIEZ],lie=[F(at=0,v=0),F(T=67,v=1,frames=10)],lieDir=-1,pose='stand',faces=[FC('dot','smile'),FC('happy','smile',T=69)]),
             F(id='brother',pos=[MX(K+2)+.5,0,.4],walk=F(**{'from':[MX(K+1)+.3,0,.35],'to':[MX(K+2)+.5,0,.4],'t':[0,1.0]}),poses=[F(at=0,pose='walk'),F(at=1.0,pose='swingDn')],prop='brush',propRot=2.4,paintCol='#3ec1ff',faces=[FC('dot','grin')])])
shot('s18',70,'bridge',BH,'reveal',camera=cam([MX(2),1.2,-1.6],[MX(-1),4.2,-3.6],[MX(5),.2,1.0],[MX(8),.0,1.0],fov=50,fovTo=56),
     state=F(paint=11,kBase=0,numK=10,numU=0),
     actors=[F(id='smoot',pos=[lyc(10)-SM,0,LIEZ],lie=1,lieDir=-1,pose='stand',faces=[FC('happy','smile')]),
             F(id='brother',pos=[MX(10)+.6,0,.4],pose='swingDn',prop='brush',propRot=2.4,paintCol='#7cff6b',faces=[FC('squint','grin')]),
])
shot('s19',73,'bridge',BH,'insert',camera=cam([MX(10)+.55,1.0,-.7],[MX(10)+.55,.9,-.5],[MX(10)+.55,0,.55],fov=42,ease='lin'),
     state=F(paint=11,kBase=0,numK=10,numU=0),anim=[F(key='numU',**{'from':0,'to':1},T0=74,T1=76,ease='oback')],
     actors=[F(id='brother',pos=[MX(10)+1.0,0,.5],pose='swingDn',prop='brush',propRot=2.4,paintCol='#7cff6b',faces=[FC('squint','grin',brows='angry')],blob=False)])
# ===== 4 WENDE: Erschöpfung + Tragen (28.6–35.4) =====
KH=12  # Pool-Index; kBase 170 -> Zahlen 180
shot('s20',77,'bridge',BH,'wide','dissolve',camera=cam([lyc(KH)+2.2,2.3,-5.5],[lyc(KH)+1.8,2.0,-5.0],[lyc(KH)+.1,.7,LIEZ],fov=48),state=F(paint=KH+1,kBase=170),
     actors=[F(id='smoot',pos=[lyc(KH),0,LIEZ],lie=1,lieDir=-1,pose='stand',faces=[FC('sleep','frown',brows='worried')],sweat=0.2),
             F(id='brother',pos=[MX(KH+1)+.5,0,.4],pose='hip',prop='brush',paintCol='#ff8a1e',faces=[FC('dot','line')]),
             F(id='master',pos=[MX(KH)-.05,0,.35],pose='read',prop='clipboard',faces=[FC('squint','line',brows='flat')])])
shot('s21',79,'bridge',BH,'medium',camera=cam([lyc(KH)+.1,.8,-1.3],[lyc(KH)+.1,.7,-1.0],[lyc(KH),.4,LIEZ],fov=44),state=F(paint=KH+1,kBase=170),
     actors=[F(id='smoot',pos=[lyc(KH),0,LIEZ],lie=[F(at=0,v=1),F(at=.4,v=.75,frames=8),F(T=82,v=1,frames=4)],lieDir=-1,pose='stand',
               faces=[FC('squint','shout',brows='worried'),FC('sleep','frown',T=82,brows='worried')],sweat=0,hits=['T82'])])
shot('s22',84,'bridge',BH,'medium',camera=cam([lyc(KH)+.2,1.4,-3.3],[lyc(KH)+.1,1.35,-3.0],[lyc(KH),.95,LIEZ],fov=50),state=F(paint=KH+1,kBase=170),
     actors=[F(id='smoot',pos=[lyc(KH),.62,LIEZ],floorY=.62,walk=F(**{'from':[lyc(KH),.0,LIEZ],'to':[lyc(KH),.62,LIEZ],'t':['T87','T88'],'ride':True}),lie=1,lieDir=-1,pose='stand',faces=[FC('sleep','frown',brows='worried'),FC('wide','o',T=88,brows='raised')],blob=False),
             F(id='brother',pos=[lyc(KH)-.8,0,LIEZ+.2],poses=[F(at=0,pose='stand'),F(T=87,pose='raise',frames=4)],faces=[FC('squint','grin',brows='angry')]),
             F(id='master',pos=[lyc(KH)+.8,0,LIEZ+.2],poses=[F(at=0,pose='stand'),F(T=87,pose='raise',frames=4)],faces=[FC('squint','grin',brows='angry')])])
shot('s23',89,'bridge',BH,'medium',camera=cam([lyc(KH)+.1,1.3,-3.2],[lyc(KH)+.1,1.25,-3.0],[lyc(KH),.75,LIEZ],fov=50),state=F(paint=KH+1,kBase=170),
     anim=[F(key='paint',**{'from':KH+1,'to':KH+2},T0=89,T1=90,ease='ios')],
     actors=[F(id='smoot',pos=[lyc(KH),0,LIEZ],floorY=0,walk=F(**{'from':[lyc(KH),.62,LIEZ],'to':[lyc(KH),0,LIEZ],'t':[0,'T90'],'ride':True}),lie=1,lieDir=-1,pose='stand',faces=[FC('sleep','frown',brows='worried')],hits=['T90'],blob=False),
             F(id='brother',pos=[lyc(KH)-.8,0,LIEZ+.2],poses=[F(at=0,pose='raise'),F(T=90,pose='give',frames=4)],faces=[FC('squint','grin')]),
             F(id='master',pos=[lyc(KH)+.8,0,LIEZ+.2],poses=[F(at=0,pose='raise'),F(T=90,pose='give',frames=4)],faces=[FC('squint','grin')])])
TC=(KH,KH+6)
shot('s24',90,'bridge',BH,'medium',camera=cam([lyc(TC[0])+.2,1.45,-3.5],[lyc(TC[1])+.2,1.45,-3.5],[lyc(TC[0]),.85,LIEZ],[lyc(TC[1]),.85,LIEZ],fov=48,ease='lin'),state=F(paint=TC[1]+1,kBase=170),
     actors=[F(id='smoot',pos=[lyc(TC[1]),.62,LIEZ],floorY=.62,walk=F(**{'from':[lyc(TC[0]),.62,LIEZ],'to':[lyc(TC[1]),.62,LIEZ],'t':[0,'T94'],'ride':True}),lie=1,lieDir=-1,pose='stand',faces=[FC('sleep','frown',brows='worried')],blob=False),
             F(id='brother',pos=[lyc(TC[1])-.8,0,LIEZ+.2],walk=F(**{'from':[lyc(TC[0])-.8,0,LIEZ+.2],'to':[lyc(TC[1])-.8,0,LIEZ+.2],'t':[0,'T94'],'always':True}),pose='raise',faces=[FC('squint','shout',brows='worried')],sweat=.3),
             F(id='master',pos=[lyc(TC[1])+.8,0,LIEZ+.2],walk=F(**{'from':[lyc(TC[0])+.8,0,LIEZ+.2],'to':[lyc(TC[1])+.8,0,LIEZ+.2],'t':[0,'T94'],'always':True}),pose='raise',faces=[FC('squint','grin',brows='angry')])])
# ===== 5 ERGEBNIS: Ende der Brücke (35.4–41.9) =====
KE=24;EX=MX(KE)+.4*SM   # Pool: kBase 340 -> 360 bei k=20, Ende bei 364.4
shot('s25',94,'bridge',BH,'wide','dissolve',camera=cam([EX+1.0,2.6,-6.5],[EX+.8,2.2,-5.6],[lyc(KE-1)+.8,.8,1.0],fov=48),state=F(paint=KE+1,kBase=340),
     actors=[F(id='smoot',pos=[lyc(KE-1),0,LIEZ],lie=1,lieDir=-1,pose='stand',faces=[FC('sleep','smile')]),
             F(id='brother',pos=[EX+.75,0,.45],pose='hip',prop='brush',paintCol='#ffd23f',faces=[FC('happy','grin')]),
             F(id='master',pos=[MX(KE)+.2,0,.35],pose='read',prop='clipboard',faces=[FC('dot','smile')])])
shot('s26',98,'bridge',BH,'medium',camera=med(head('master',MX(KE)+.2,.35),190,2.6,fov=44,f=.40),state=F(paint=KE+1,kBase=340),
     actors=[F(id='master',pos=[MX(KE)+.2,0,.35],poses=[F(at=0,pose='read'),F(T=99,pose='give',frames=4)],prop='clipboard',faces=[FC('squint','line',brows='flat'),FC('wide','shout',T=99,brows='raised')],pops=['T99'],talk=[['T99',.5]])])
shot('s27',100,'bridge',BH,'reveal',camera=cam([EX+.15,1.0,-.9],[EX+.15,4.6,-2.6],[EX+.15,.0,.75],[EX+.15,.0,.75],fov=46,fovTo=52),state=F(paint=KE+1,kBase=340,endMark=EX+.15),
     actors=[F(id='smoot',pos=[lyc(KE-1),0,LIEZ],lie=1,lieDir=-1,pose='stand',faces=[FC('happy','smile')],blob=False)])
shot('s28',106,'bridge',BH,'insert',camera=cam([lyc(KE-1)+.75,.45,-.45],[lyc(KE-1)+.7,.42,-.35],[lyc(KE-1)+.5,.3,LIEZ],fov=38),state=F(paint=KE+1,kBase=340,endMark=EX+.15),
     actors=[F(id='smoot',pos=[lyc(KE-1),0,LIEZ],lie=1,lieDir=-1,pose='stand',faces=[FC('dot','smile'),FC('squint','grin',T=109,brows='flat')],pops=['T109']),
             F(id='brother',pos=[lyc(KE-1)+1.3,0,.6],pose='swingDn',prop='brush',propRot=2.4,paintCol='#ff5d8f',faces=[FC('smug','smirk')],blob=False)])
# ===== 6 ZWEITE WENDE: Polizei (41.9–53.2) – Tag =====
KP=10  # kBase 170 -> 180
shot('s29',111,'bridge',DAY,'wide','dissolve',camera=cam([MX(KP)+5,2.2,-7.5],[MX(KP)+3.5,1.6,-6.5],[MX(KP),.3,1.0],fov=46),state=F(paint=30,kBase=170),
     anim=[F(key='carX',**{'from':-30,'to':30},T0=111,T1=118,ease='lin')])
shot('s30',119,'bridge',DAY,'medium',camera=cam([MX(KP)+4.2,1.2,-6.2],[MX(KP)+3.8,1.2,-5.8],[MX(KP)+1.0,.8,-1.0],fov=44),state=F(paint=30,kBase=170,beacon=1),
     anim=[F(key='carX',**{'from':-6,'to':MX(KP)-1.5},T0=119,T1=122,ease='ios')],
     actors=[F(id='cop',pos=[MX(KP)+1.4,0,.6],walk=F(**{'from':[MX(KP)+.2,-.18,-.9],'to':[MX(KP)+1.4,0,.6],'t':['T122','T124']}),poses=[F(at=0,pose='walk'),F(T=124,pose='point',frames=4)],faces=[FC('squint','line',brows='flat')])])
shot('s31',125,'bridge',DAY,'insert',camera=cam([MX(KP)+.4,1.3,-.5],[MX(KP)+.4,1.0,-.2],[MX(KP)+.4,0,1.0],fov=40,ease='lin'),state=F(paint=30,kBase=170))
shot('s32',129,'bridge',DAY,'medium',camera=med(head('cop',MX(KP)+1.4,.6),170,1.8,fov=42,f=.42,snap=F(T=132,fov=36,frames=6)),state=F(paint=30,kBase=170,carX=MX(KP)-1.5,beacon=1),
     actors=[F(id='cop',pos=[MX(KP)+1.4,0,.6],pose='read',prop='notebook',note='180',faces=[FC('squint','line',brows='flat'),FC('smug','smirk',T=132,brows='oneup')],pops=['T132'])])
shot('s33',134,'bridge',DAY,'wide','dissolve',camera=cam([-.5,1.9,-5.0],[-1.5,1.6,-4.4],[-2,.4,.3],fov=48),state=F(works=1,kBase=0))
shot('s34',140,'bridge',DAY,'medium',camera=med(head('brother',MX(0)-.2,.5),180,3.0,fov=48,f=.42),state=F(paint=1,kBase=79,works=0),
     anim=[F(key='paint',**{'from':0.02,'to':1},T0=141,T1=146,ease='ios')],
     actors=[F(id='brother',pos=[MX(0)+.35,0,.45],pose='swingDn',prop='brush',propRot=2.4,paintCol='#ff5d8f',faces=[FC('squint','grin',brows='angry'),FC('happy','grin',T=146)]),
             F(id='cop',pos=[MX(0)-.75,0,.7],poses=[F(at=0,pose='hip'),F(T=146,pose='thumb',frames=4)],faces=[FC('dot','smile'),FC('happy','grin',T=146)],pops=['T146'])])
# ===== 7 HEUTE + ENDE (53.2–69.4) =====
DX=TABLE[0]+.1-.41+.2
shot('s35',148,'frat',LAMP,'wide','dissolve',camera=cam([TABLE[0]+.1,1.9,1.1],[TABLE[0]+.1,1.55,.55],[TABLE[0]+.1,.8,-.32],fov=46),state=F(dict=1,mark=0,chalk=1))
shot('s36',149,'frat',LAMP,'pov',camera=cam([1.1,1.5,-.02],[1.1,1.42,-.05],[1.1,.79,-.31],fov=33,ease='lin'),state=F(dict=1,mark=0,chalk=1),
     anim=[F(key='mark',**{'from':0,'to':1},T0=151,T1=154,ease='lin')])
shot('s37',155,'hallA',SPOT,'wide','whip',whipDir=-1,camera=cam([0,2.2,4.0],[0,2.0,3.4],[-.6,1.3,-1.6],fov=46),
     actors=[F(id='smootOld',pos=[-.4,ST,-1.5],floorY=ST,walk=F(**{'from':[2.4,ST,-1.7],'to':[-.4,ST,-1.5],'t':[0,'T157']}),poses=[F(at=0,pose='walk'),F(T=157,pose='wave',frames=4)],faces=[FC('dot','smile'),FC('happy','grin',T=157)])])
shot('s38',158,'hallA',SPOT,'medium',camera=med(head('smootOld',-.4,-1.5,ST),8,2.1,fov=42,f=.40,arc=-5),
     actors=[F(id='smootOld',pos=[-.4,ST,-1.5],floorY=ST,poses=[F(at=0,pose='talk'),F(T=163,pose='point',frames=4)],faces=[FC('dot','smile'),FC('smug','smirk',T=163)],talk=[[0,.6],['T163',.8]])])
shot('s39',167,'hallB',SPOT,'reveal','whip',whipDir=1,camera=cam([0,1.4,1.0],[0,3.2,4.6],[-.2,1.4,-1.4],[-.2,1.9,-1.6],fov=40,fovTo=50),
     actors=[F(id='smootOld',pos=[-.2,ST,-1.4],floorY=ST,poses=[F(at=0,pose='give'),F(T=174,pose='raise',frames=4)],faces=[FC('happy','grin')],pops=['T174'])])
KF=EX
shot('s40',175,'bridge',BH,'reveal','dissolve',camera=cam([KF-.5,1.1,-2.0],[KF-1.2,3.6,-5.2],[KF-.6,.7,1.0],[KF-.6,.4,1.0],fov=44,fovTo=50),state=F(paint=KE+1,kBase=340,endMark=EX+.15),
     actors=[F(id='smootOld',pos=[KF-1.0,0,LIEZ],lie=[F(at=0,v=0),F(T=177,v=1,frames=12)],lieDir=-1,pose='stand',faces=[FC('dot','smile'),FC('happy','smile',T=180)],pops=['T182'])])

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
        if a.get('walk',{}).get('ride'):a['walk']['ease']='lin'
        if s['set']=='bridge' and s['lighting']==BH:a.setdefault('halo',HALO)
    for an in s.get('anim',[]):
        an['t0']=round(max(0,w(an.pop('T0'))-t0),3);an['t1']=round(w(an.pop('T1'))-t0,3)
    s.pop('wi')

# ---- Kadrier-Check: Gesichter projizieren (ohne Arc/Handheld) ----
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
            lying=a.get('lie')==1 or (isinstance(a.get('lie'),list) and a['lie'][-1]['v']==1 and u>.6)
            hp=[pos[0]+(.45 if lying else 0),fl+(LIEH if lying else face(a['id'])),pos[2]]
            pr=proj(p,l,fov,hp)
            if pr is None:WARN.append(f"{s['id']} u={u} {a['id']} hinter Kamera");continue
            x,y=pr
            if not(.1<x<.9 and .12<y<.66):WARN.append(f"{s['id']} u={u} {a['id']} Gesicht bei x={x:.2f} y={y:.2f}")
# Untertitel: Zahlwörter als Ziffern
CAPI={45:'5',46:"5'",47:"5'7\"",71:'10',100:'364.4',101:'364.4',102:'364.4',103:'364.4',104:'364.4'}
cw=json.load(open(f'{D}/vo/vo_words.json'))
for i,x in enumerate(cw['words']):x['text']=CAPI.get(i,x['text'])
json.dump(cw,open(f'{D}/vo/cap_words.json','w'),indent=0)
film=dict(slug='smoot',fps=30,width=1080,height=1920,duration=END,wordsFile='vo/cap_words.json',vo='vo/vo.flac',cast=CAST,
  sets=[dict(id='bridge',type='bridge',origin=[0,0,0]),dict(id='frat',type='frat',origin=[300,0,0]),
        dict(id='hallA',type='hall',origin=[360,0,0],opts=dict(banner=[['NATIONAL STANDARDS',112,.42],['· CHAIRMAN ·',62,.8,700]])),
        dict(id='hallB',type='hall',origin=[420,0,0],opts=dict(banner=[['WORLD STANDARDS',124,.42],['· PRESIDENT ·',62,.8,700]]))],
  grade=dict(exposure=1.04,sat=.22,charSat=.88,contrast=1.1,scurve=.6,ink=.7,gamma=1.12),
  captions=dict(y=1344,emph=[9,37,44,100,101,102,103,104,177,184]),
  iris=dict(t0=round(WORDS[-1]['end']+0.2,3),dur=0.75,target=[KF-1.0,.3,LIEZ]),
  shots=S)
json.dump(film,open(f'{D}/film.json','w'),indent=1)
lens=[s['t1']-s['t0'] for s in S]
print('shots',len(S),'dauer',END,'avg %.2f max %.2f min %.2f'%(sum(lens)/len(lens),max(lens),min(lens)))
from collections import Counter;print(Counter(s['size'] for s in S),Counter(s['transitionIn'] for s in S))
print('Kadrier-Warnungen:',len(WARN));[print(' ',x) for x in WARN]
