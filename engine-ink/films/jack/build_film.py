"""Erzeugt film.json für "Jack the Signalman" (Blob-Welt) aus Wortzeiten + Shot-Liste.
Ein Teilsatz = ein Shot. Shot-Start = Wortbeginn minus LEAD (Bild kommt 2 Frames vor dem Wort).
'T<n>' = Beginn von Wort n (absolut), wird in Shot-relative Sekunden umgerechnet (auch in walk.t, state.whistles).
Mitfahrer (Zug, Ochsenwagen) bekommen walk.ride=True mit derselben Strecke wie die Set-Animation.
med() kadriert eine Figur automatisch (Gesicht bei ~38 % Bildhöhe), der Kadrier-Check projiziert alle Gesichter."""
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
def shift(c,dx):
    """Kamera fährt mit (Zug/Wagen): to/lookTo um dx verschoben."""
    c=copy.deepcopy(c);c['to']=[c['to'][0]+dx,c['to'][1],c['to'][2]];c['lookTo']=[c['look'][0]+dx,c['look'][1],c['look'][2]];c['ease']='lin';return c
S=[]
def shot(id,wi,set,light,size,tr='cut',**k):S.append(dict(id=id,wi=wi,set=set,lighting=light,size=size,transitionIn=tr,**k))
F=lambda **k:k
SUN,GOLD,DAY,LAMP='exterior-sunny','golden-hour','day-interior-window','office-lamp'
FC=lambda e,m,**k:F(eyes=e,mouth=m,**k)
# Zug: trainX = Lok-Front. Mittelpunkte relativ: Lok -2.75, Tender -7.45, Wagen -12.4, Van1 -18.05, Van2 -22.9 (Dach 2.63)
VAN=2.63;CAR=1.0;CAB=1.26
BOXF=2.45                                  # Stellwerk-Boden (außen am Bahn-Set)
LV=lambda i:-1.5+(i-1)*.6                  # Hebel-x im Stellwerk
L0=F(lev1=0,lev2=0,lev3=0,lev4=0,lev5=0,lev6=0)
def L(**k):d=dict(L0);d.update(k);return d

# ===== 1 HOOK (0–5.4) =====
shot('s01',0,'rail',SUN,'wide',camera=F(**{'from':[14,1.1,7.5],'to':[12.5,1.3,6.8],'look':[2,1.4,0],'lookTo':[1,1.6,0],'fov':52}),
     state=F(chug=1,whistles=[0.15],sig1=0),anim=[F(key='trainX',**{'from':-6,'to':7},T0=0,T1=9,ease='lin'),F(key='pts',**{'from':0,'to':1},T0=5,T1=6,ease='oback')])
shot('s02',5,'cabin',DAY,'medium',camera=med(head('jack',LV(2)+.35,-.95),-18,1.7,fov=44,f=.42,arc=4),state=L(),
     anim=[F(key='lev2',**{'from':0,'to':1},T0=6,T1=7,ease='oback')],
     actors=[F(id='jack',pos=[LV(2)+.35,0,-.95],poses=[F(at=0,pose='raise'),F(T=6,pose='swingDn',frames=3)],faces=[FC('smug','smirk'),FC('happy','grin',T=7)],pops=['T7'])])
JH=head('jack',.35,-.6)
shot('s03',9,'cabin',DAY,'medium',camera=med([0.05,1.0,-.75],8,2.4,fov=44,f=.42,snap=F(T=14,fov=28,look=[JH[0],JH[1]-.05,JH[2]])),state=L(lev2=1),
     actors=[F(id='boss',pos=[-.4,0,-.85],poses=[F(at=0,pose='talk'),F(T=12,pose='give')],faces=[FC('dot','line',brows='oneup'),FC('smug','smirk',T=12)],talk=[[0.1,1.0]]),
             F(id='jack',pos=[.35,0,-.6],poses=[F(at=0,pose='stand'),F(T=14,pose='raise',frames=3)],faces=[FC('side','line'),FC('happy','grin',T=14)],pops=['T14'])])
# ===== 2 SETUP (5.4–15.4) =====
shot('s04',15,'rail',SUN,'wide','dissolve',camera=F(**{'from':[9,9,17],'to':[5,5,12],'look':[-4,1.5,-3],'lookTo':[-4,2,-4],'fov':50,'ease':'ios'}),
     state=F(chug=1,sig1=0),anim=[F(key='trainX',**{'from':-8,'to':-2},T0=15,T1=18,ease='lin')])
# Wide steht auf dem Dach von Van1 (Mitte -18.05) – Zug fährt 0 -> 8
R5=dict(T0=18,T1=23);TX5=(0,8)
WX=lambda tx,off:round(tx+off,3)
shot('s05',18,'rail',SUN,'medium',camera=shift(med(head('wide',-17.2,0,VAN),25,3.4,fov=46,f=.40,camDY=-.6),TX5[1]-TX5[0]),state=F(chug=1),
     anim=[F(key='trainX',**{'from':TX5[0],'to':TX5[1]},**R5,ease='lin')],
     actors=[F(id='wide',pos=[-17.2,VAN,0],floorY=VAN,walk=F(**{'from':[-17.2,VAN,0],'to':[-17.2+8,VAN,0],'t':['T18','T23'],'ride':True}),pose='hip',faces=[FC('smug','smile')],blob=False)])
TX6=(8,13)
shot('s06',23,'rail',SUN,'medium',camera=shift(med(head('wide',-20.0+8,0,VAN),-35,3.0,fov=46,f=.42,camDY=-.4),TX6[1]-TX6[0]),state=F(chug=1),
     anim=[F(key='trainX',**{'from':TX6[0],'to':TX6[1]},T0=23,T1=28,ease='lin')],
     actors=[F(id='wide',pos=[-20.0+8,VAN,0],floorY=VAN,walk=F(**{'from':[-20.0+8,VAN,0],'to':[-20.0+13,VAN-.5,0],'t':['T23','T28'],'ride':True}),
               poses=[F(at=0,pose='hip'),F(T=24,pose='shock',frames=3)],faces=[FC('dot','smile'),FC('wide','shout',T=24,brows='worried')],tilt=-.25,blob=False,sweat='T25')])
shot('s07',28,'rail',SUN,'insert',camera=F(**{'from':[-9,1.0,-5.0],'to':[-9.3,.9,-4.6],'look':[-9,1.2,0],'fov':50}),state=F(chug=1),
     anim=[F(key='trainX',**{'from':4,'to':12},T0=28,T1=32,ease='lin')])
shot('s08',32,'cabin',DAY,'medium','dissolve',camera=med(head('widePeg',-1.0,1.25,0)+[],-30,1.8,fov=44,f=.40,camDY=-.3),state=L(),
     actors=[F(id='widePeg',pos=[-1.0,0,1.25],sit=True,pose='hold',faces=[FC('squint','line',brows='flat',look=1),FC('dot','smile',T=34)])])
shot('s09',36,'rail',SUN,'medium',camera=med(head('widePeg',-1.2,-3.9),18,2.6,fov=46,f=.46,camDY=-.5,arc=-5),state=F(sig1=1),
     actors=[F(id='widePeg',pos=[-1.2,0,-3.9],poses=[F(at=0,pose='stand'),F(T=38,pose='hip')],faces=[FC('dot','smile'),FC('happy','grin',T=38)],pops=['T38'])])
# ===== 3 MARKT (15.4–21.1) =====
shot('s10',40,'market',SUN,'wide','dissolve',camera=F(**{'from':[3,6.5,13],'to':[2,3.0,9.5],'look':[0,1.5,-3],'lookTo':[1,1.4,0],'fov':50,'ease':'ios'}),state=F(wagonX=-6),
     actors=[F(id='widePeg',pos=[1.6,0,5.0],pose='hip',faces=[FC('dot','smile')])])
shot('s11',43,'market',SUN,'medium',camera=med(head('widePeg',3.5,4.2),40,2.1,fov=42,f=.40),state=F(wagonX=-5),
     actors=[F(id='widePeg',pos=[3.5,0,4.2],pose='stand',faces=[FC('dot','smile'),FC('side','o',T=46,brows='raised',sideDir=-1)],pops=['T46'])])
WG=(-4,0)
shot('s12',47,'market',SUN,'wide',camera=F(**{'from':[11.5,1.7,7.5],'to':[11.0,1.6,7.0],'look':[2.0,1.3,1.2],'lookTo':[3.0,1.3,1.2],'fov':42}),state=F(wagonMoving=1),
     anim=[F(key='wagonX',**{'from':WG[0],'to':WG[1]},T0=47,T1=51,ease='lin')],
     actors=[F(id='jack',pos=[WG[0]+1.3,1.3,1.2],floorY=1.3,scale=1.0,walk=F(**{'from':[WG[0]+1.3,1.3,1.2],'to':[WG[1]+1.3,1.3,1.2],'t':['T47','T51'],'ride':True}),
               sit=True,sitDir=1,pose='sit',prop='reins',propDir=1,faces=[FC('smug','grin')],blob=False)])
JW=head('jack',1.3,1.2,1.3)
shot('s13',51,'market',SUN,'medium',camera=med([JW[0],JW[1]+.1,JW[2]],30,2.4,fov=42,f=.42,snap=F(T=54,fov=30,look=JW)),state=F(wagonX=0),
     actors=[F(id='jack',pos=[1.3,1.3,1.2],floorY=1.3,scale=1.0,sit=True,sitDir=1,pose='sit',prop='reins',propDir=1,faces=[FC('dot','smile'),FC('happy','grin',T=54)],pops=['T54'],blob=False)])
shot('s14',55,'market',SUN,'medium',camera=med([2.6,1.0,3.2],15,2.9,fov=44,f=.40),state=F(wagonX=-3),
     actors=[F(id='widePeg',pos=[2.3,0,3.4],poses=[F(at=0,pose='hip'),F(T=56,pose='give')],props=[F(T=56,prop='coin')],faces=[FC('dot','smile'),FC('happy','grin',T=57)]),
             F(id='jack',pos=[2.95,0,3.0],pose='raise',faces=[FC('wide','o',brows='raised'),FC('happy','grin',T=57)],pops=['T57'])])
# ===== 4 TROLLEY + HEBEL (21.1–27.0) =====
shot('s15',58,'rail',GOLD,'wide','dissolve',camera=F(**{'from':[7,2.6,8],'to':[5,3.2,7],'look':[-3,2.6,-5],'fov':50}),state=F(sig1=0))
TR=(-16,-6)
shot('s16',61,'rail',GOLD,'medium',camera=F(**{'from':[TR[0]+.15,1.05,2.0],'to':[TR[1]+.15,1.05,2.0],'look':[TR[0]-.12,.85,0],'lookTo':[TR[1]-.12,.85,0],'fov':62,'ease':'lin'}),
     actors=[F(id='widePeg',pos=[TR[0]+.5,.25,0],floorY=.25,trolley=F(dir=1,handle=-1),walk=F(**{'from':[TR[0]+.5,.25,0],'to':[TR[1]+.5,.25,0],'t':['T61','T67'],'ride':True}),pose='hip',faces=[FC('happy','grin')],blob=False),
             F(id='jack',pos=[TR[0]-.35,.25,0],floorY=.25,walk=F(**{'from':[TR[0]-.35,.25,0],'to':[TR[1]-.35,.25,0],'t':['T61','T67']}),poses=[F(at=0,pose='give')],faces=[FC('squint','grin',brows='angry')],blob=False)])
shot('s17',67,'cabin',DAY,'medium',camera=med(head('jack',LV(3)+.3,-.9),20,1.9,fov=44,f=.40,arc=-4),state=L(lev2=1),
     anim=[F(key='lev3',**{'from':0,'to':1},T0=70,T1=71,ease='oback')],
     actors=[F(id='jack',pos=[LV(3)+.3,0,-.9],poses=[F(at=0,pose='raise'),F(T=70,pose='swingDn',frames=3)],faces=[FC('squint','line',brows='flat'),FC('happy','grin',T=71)],pops=['T71'])])
shot('s18',72,'rail',SUN,'insert',camera=F(**{'from':[13,2.2,4.5],'to':[12.4,2.6,4.0],'look':[10,4.6,1.5],'fov':40}),state=F(),
     anim=[F(key='sig1',**{'from':0,'to':1},T0=73,T1=74,ease='oback')])
# ===== 5 FOLGE (27.0–36.8) =====
TC=(-2,2)   # Zug rollt langsam; Wagen-Mitte -12.4, Fenster an der -z-Seite
shot('s19',75,'rail',SUN,'medium',camera=shift(med(head('lady',TC[0]-12.35,-.55,CAR),180,2.2,fov=44,f=.42,camDY=.0),TC[1]-TC[0]),state=F(chug=1),
     anim=[F(key='trainX',**{'from':TC[0],'to':TC[1]},T0=75,T1=83,ease='lin')],
     actors=[F(id='lady',pos=[TC[0]-12.35,CAR,-.55],floorY=CAR,walk=F(**{'from':[TC[0]-12.35,CAR,-.55],'to':[TC[1]-12.35,CAR,-.55],'t':['T75','T83'],'ride':True}),pose='stand',faces=[FC('side','smile',sideDir=-1)],blob=False)])
shot('s20',83,'rail',SUN,'pov',camera=F(**{'from':[-6.0,2.3,-0.9],'to':[-5.85,2.3,-0.95],'look':[-3,3.6,-6.1],'lookTo':[-3,3.6,-6.1],'fov':30}),state=F(chug=1,trainX=3),
     actors=[F(id='jack',pos=[-3,BOXF+.5,-5.9],floorY=BOXF+.5,poses=[F(at=0,pose='raise'),F(at=.5,pose='swingDn',frames=3)],faces=[FC('happy','grin')],blob=False)])
LH=head('lady',0,-.55,CAR)
shot('s21',87,'rail',SUN,'medium',camera=med([-10.35,LH[1],-.55],180,2.0,fov=42,f=.40,snap=F(T=89,fov=28,look=[-10.35,LH[1],-.55])),state=F(trainX=2),
     actors=[F(id='lady',pos=[-10.35,CAR,-.55],floorY=CAR,pose='shock',faces=[FC('dot','o',brows='raised'),FC('wide','shout',T=89,brows='worried')],pops=['T89'],blob=False)])
shot('s22',90,'office',LAMP,'insert',camera=F(**{'from':[.12,1.6,.35],'to':[.1,1.45,.2],'look':[.05,.85,-.45],'fov':40}),state=F(letter='air'))
BH_=head('boss',.15,-.25)
shot('s23',92,'office',LAMP,'medium',camera=med(BH_,-10,2.0,fov=44,f=.40,snap=F(T=94,fov=32,look=BH_)),state=F(letter='desk'),
     anim=[F(key='slam',**{'from':1,'to':0},T0=94,T1=95,ease='oback')],
     actors=[F(id='boss',pos=[.15,0,-.25],poses=[F(at=0,pose='read'),F(T=94,pose='raise',frames=3)],props=[F(at=0,prop='letter'),F(T=94,prop=None)],faces=[FC('squint','frown',brows='flat'),FC('wide','shout',T=94,brows='angry')],hits=['T94'],sweat='T94')])
shot('s24',95,'office',LAMP,'medium',camera=med(BH_,12,1.55,fov=42,f=.40,arc=-6,snap=F(T=97,fov=32,look=BH_)),state=F(letter='desk'),
     actors=[F(id='boss',pos=[.15,0,-.25],poses=[F(at=0,pose='point'),F(T=97,pose='raise',frames=3)],faces=[FC('squint','shout',brows='angry')],talk=[[0,.6],['T97',1.6]],pops=['T97'])])
shot('s25',100,'office',LAMP,'medium',camera=med([.05,1.0,.1],0,2.7,fov=46,f=.42),state=F(letter='desk'),
     actors=[F(id='boss',pos=[-.35,0,-.3],pose='point',faces=[FC('squint','frown',brows='angry')]),
             F(id='widePeg',pos=[.4,0,.4],pose='stand',faces=[FC('dot','frown',brows='worried'),FC('sleep','frown',T=102,brows='worried')],sweat='T101',hits=['T102'])])
# ===== 6 WENDEPUNKT (36.8–39.4) =====
shot('s26',103,'cabin',DAY,'medium','whip',whipDir=1,camera=med(head('jack',.4,-.4),-25,1.8,fov=44,f=.42),state=L(lev2=1,lev3=1),
     actors=[F(id='jack',pos=[.4,0,-.4],pose='think',faces=[FC('side','line',brows='oneup',sideDir=-1),FC('dot','o',T=107,brows='raised')])])
shot('s27',110,'cabin',DAY,'pov',camera=F(**{'from':[0,1.2,.9],'to':[0,1.15,.6],'look':[0,.75,-1.3],'fov':52}),state=L(),pov=F(prop='none'))
# ===== 7 MECHANISMUS (39.4–51.9) =====
shot('s28',114,'rail',SUN,'wide',camera=F(**{'from':[6,1.2,5.5],'to':[5.5,1.4,5.0],'look':[-6,1.8,0],'fov':48}),state=F(chug=1,whistles=['T117','T118']),
     anim=[F(key='trainX',**{'from':-14,'to':-3},T0=114,T1=121,ease='lin')])
shot('s29',121,'rail',SUN,'wide',camera=F(**{'from':[12,9,9],'to':[14,8,7],'look':[18,0,0],'lookTo':[20,0,0],'fov':48,'ease':'ios'}),state=F(),
     anim=[F(key='pts',**{'from':0,'to':1},T0=125,T1=126,ease='oback')])
shot('s30',130,'cabin',DAY,'medium',camera=med([1.6,1.0,-.2],-55,2.6,fov=46,f=.40,arc=4),state=L(),
     actors=[F(id='widePeg',pos=[1.9,0,-.7],pose='point',faces=[FC('dot','smile')],talk=[[0.1,.8]]),
             F(id='jack',pos=[1.2,0,.2],poses=[F(at=0,pose='think'),F(T=133,pose='thumb',frames=3)],faces=[FC('squint','line',brows='flat'),FC('happy','grin',T=133)],pops=['T133'])])
shot('s31',134,'rail',SUN,'insert',camera=F(**{'from':[-1.5,4.2,3.2],'to':[-1.7,4.1,3.0],'look':[-4.05,3.6,0],'fov':38}),state=F(trainX=0,chug=0,whistles=['T134','T135']))
shot('s32',136,'cabin',DAY,'insert',camera=F(**{'from':[LV(2)+.5,1.35,.0],'to':[LV(2)+.45,1.3,-.1],'look':[LV(2),.8,-1.3],'fov':42}),state=L(),
     anim=[F(key='lev2',**{'from':0,'to':1},T0=136,T1=137,ease='oback')],
     actors=[F(id='jack',pos=[LV(2)+.4,0,-.9],poses=[F(at=0,pose='raise'),F(T=136,pose='swingDn',frames=3)],faces=[FC('squint','grin',brows='angry')])])
shot('s33',138,'rail',SUN,'insert',camera=F(**{'from':[-1.5,4.2,3.2],'to':[-1.3,4.3,3.0],'look':[-4.05,3.6,0],'fov':34}),
     state=F(trainX=0,chug=0,whistles=['T138','T139',1.05,1.25]))
RK=(-1.6,-4.0)
shot('s34',140,'rail',SUN,'medium',camera=F(**{'from':[1.8,1.2,-7.2],'to':[0.6,1.2,-6.4],'look':[-1.0,.9,-4.2],'lookTo':[-3.6,1.0,-1.8],'fov':48,'ease':'ios'}),state=F(trainX=0,chug=0),
     actors=[F(id='jack',pos=[-4.2,0,-1.3],walk=F(**{'from':[-0.6,0,-5.0],'to':[-4.2,0,-1.3],'t':[0.0,1.5]}),poses=[F(at=0,pose='holdUp')],prop='key',faces=[FC('squint','grin',brows='angry')])])
# ===== 8 TEST (51.9–57.6) =====
shot('s35',148,'cabin',DAY,'medium',camera=med([-.4,1.0,-.4],-15,2.6,fov=44,f=.40,arc=-4),state=L(),
     actors=[F(id='boss',pos=[-.7,0,.2],walk=F(**{'from':[-1.9,0,1.3],'to':[-.7,0,.2],'t':[0,1.0]}),poses=[F(at=0,pose='walk'),F(at=1.0,pose='read')],prop='clipboard',ticks=0,faces=[FC('squint','line',brows='flat')]),
             F(id='jack',pos=[.3,0,-.85],pose='stand',faces=[FC('side','line',sideDir=-1),FC('dot','smile',T=151)])])
shot('s36',153,'rail',SUN,'medium',camera=med(head('boss',-4.6,1.4),25,2.4,fov=44,f=.46,camDY=-.2),state=F(trainX=0,chug=0,whistles=['T153','T155',2.0]),
     actors=[F(id='boss',pos=[-4.6,0,1.4],poses=[F(at=0,pose='hang'),F(T=155,pose='raise',frames=3)],faces=[FC('smug','smirk',brows='oneup')],blob=False)])
shot('s37',156,'cabin',DAY,'medium',camera=med([-.05,1.0,-.6],-5,2.5,fov=44,f=.42,snap=F(T=158,fov=30,look=head('jack',.4,-.85))),state=L(),
     anim=[F(key='lev4',**{'from':0,'to':1},T0=156,T1=157,ease='oback'),F(key='lev1',**{'from':0,'to':1},T0=157,T1=158,ease='oback')],
     actors=[F(id='boss',pos=[-.45,0,-.55],pose='read',prop='clipboard',faces=[FC('wide','o',brows='raised')]),
             F(id='jack',pos=[.4,0,-.85],poses=[F(at=0,pose='swingDn',frames=3),F(T=157,pose='raise',frames=3),F(T=158,pose='thumb',frames=3)],faces=[FC('squint','grin',brows='angry'),FC('happy','grin',T=158)],pops=['T158'])])
# ===== 9 SCHLUSS (57.6–67.5) =====
shot('s38',159,'office',LAMP,'medium',camera=med([.05,1.0,.2],-8,2.5,fov=46,f=.42),state=F(letter=False),
     actors=[F(id='boss',pos=[-.32,0,.0],pose='give',faces=[FC('happy','smile')]),
             F(id='jack',pos=[.38,0,.3],pose='give',faces=[FC('wide','o',brows='raised'),FC('happy','grin',T=161)],pops=['T161'])])
shot('s39',163,'cabin',DAY,'insert',camera=F(**{'from':[1.5,1.5,1.0],'to':[1.45,1.45,.93],'look':[1.25,1.04,.62],'fov':38}),state=L(),
     anim=[F(key='coins',**{'from':0,'to':1},T0=163,T1=166,ease='lin')])
shot('s40',167,'cabin',DAY,'medium',camera=med(head('jack',.55,.6),-20,1.9,fov=44,f=.42,arc=5,dx=.22),state=L(coins=1),
     actors=[F(id='jack',pos=[.55,0,.6],poses=[F(at=0,pose='holdUp',frames=3)],prop='bottle',faces=[FC('happy','grin'),FC('smug','smirk',T=172)],pops=[0.1])])
shot('s41',175,'rail',GOLD,'wide','dissolve',camera=F(**{'from':[8,3,12],'to':[2,5,14],'look':[-3,2.5,-4],'fov':50,'ease':'ios'}),state=F(chug=1,sig1=1),
     anim=[F(key='trainX',**{'from':-12,'to':6},T0=175,T1=181,ease='lin')],
     actors=[F(id='jack',pos=[-3,BOXF+.35,-6.1],floorY=BOXF+.35,pose='wave',faces=[FC('happy','grin')],blob=False)])
shot('s42',181,'rail',GOLD,'reveal',camera=F(**{'from':[-2.2,3.6,-3.2],'to':[2,5.5,6.5],'look':[-3,3.4,-6.3],'lookTo':[-3,3.2,-6.3],'fov':40,'fovTo':50,'ease':'ios'}),state=F(sig1=1),
     actors=[F(id='jack',pos=[-3,BOXF+.35,-6.1],floorY=BOXF+.35,poses=[F(at=0,pose='raise'),F(T=184,pose='swingDn',frames=3)],faces=[FC('happy','grin')],blob=False)])

# ---- Umrechnen: T<n> -> relative Zeit ----
def rel(v,t0):
    if isinstance(v,str) and v.startswith('T'):return round(w(int(v[1:]))-t0,3)
    return v
for k,s in enumerate(S):s['t0']=0.0 if k==0 else round(w(s['wi'])-LEAD,3)
for k,s in enumerate(S):
    s['t1']=S[k+1]['t0'] if k+1<len(S) else END
    t0=s['t0'];c=s['camera']
    if 'snap' in c and 'T' in c['snap']:c['snap']['at']=rel('T%d'%c['snap'].pop('T'),t0)
    st=s.get('state',{})
    if 'whistles' in st:st['whistles']=[rel(x,t0) for x in st['whistles']]
    for a in s.get('actors',[]):
        for key in ('poses','faces','props'):
            for kf in a.get(key,[]) or []:
                if 'T' in kf:kf['at']=rel('T%d'%kf.pop('T'),t0)
        for key in ('hits','pops'):
            if key in a:a[key]=[rel(x,t0) for x in a[key]]
        for key in ('sweat','thumb','sig'):
            if key in a:a[key]=rel(a[key],t0)
        if 'talk' in a:a['talk']=[[rel(x,t0),round(rel(x,t0)+y,3)] if isinstance(x,str) else [x,y] for x,y in a['talk']]
        if 'walk' in a:a['walk']['t']=[rel(x,t0) for x in a['walk']['t']]
        if a.get('walk',{}).get('ride'):a['walk']['ease']='lin'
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
WARN=[]
for s in S:
    c=s['camera'];D_=s['t1']-s['t0']
    for u in (0.05,0.5,0.95):
        p=lerp(c['from'],c.get('to',c['from']),u);l=lerp(c['look'],c.get('lookTo',c['look']),u);fov=c['fov']+(c.get('fovTo',c['fov'])-c['fov'])*u
        if 'snap' in c and u*D_>c['snap']['at']+.15:fov=c['snap']['fov'];l=c['snap'].get('look',l)
        for a in s.get('actors',[]):
            pos=a['pos']
            if 'walk' in a:
                t_=a['walk']['t'];k=max(0,min(1,(u*D_-t_[0])/max(.001,t_[1]-t_[0])));pos=lerp(a['walk']['from'],a['walk']['to'],k)
            fl=pos[1] if 'walk' in a else a.get('floorY',0)
            hp=[pos[0],fl+face(a['id'])*(a.get('scale',CAST[a['id']].get('scale',1))/CAST[a['id']].get('scale',1)),pos[2]]
            pr=proj(p,l,fov,hp)
            if pr is None:WARN.append(f"{s['id']} u={u} {a['id']} hinter Kamera");continue
            x,y=pr
            if not(.1<x<.9 and .12<y<.66):WARN.append(f"{s['id']} u={u} {a['id']} Gesicht bei x={x:.2f} y={y:.2f}")
# Untertitel: Zahlwörter als Ziffern
CAPW={'twenty':'20','Two':'2','two.':'2.','Four':'4','nine':'9'}
cw=json.load(open(f'{D}/vo/vo_words.json'));
for x in cw['words']:x['text']=CAPW.get(x['text'],x['text'])
json.dump(cw,open(f'{D}/vo/cap_words.json','w'),indent=0)
film=dict(slug='jack',fps=30,width=1080,height=1920,duration=END,wordsFile='vo/cap_words.json',vo='vo/vo.flac',cast=CAST,
  sets=[dict(id='rail',type='rail',origin=[0,0,0]),dict(id='cabin',type='cabin',origin=[60,0,0]),dict(id='market',type='market',origin=[120,0,0]),dict(id='office',type='office',origin=[180,0,0])],
  grade=dict(exposure=.78,sat=.47,contrast=1.12),
  captions=dict(y=1344,emph=[5,111,184]),
  iris=dict(t0=round(WORDS[-1]['end']+0.2,3),dur=0.75,target=[-3,3.4,-6.3]),
  shots=S)
json.dump(film,open(f'{D}/film.json','w'),indent=1)
lens=[s['t1']-s['t0'] for s in S]
print('shots',len(S),'dauer',END,'avg %.2f max %.2f min %.2f'%(sum(lens)/len(lens),max(lens),min(lens)))
from collections import Counter;print(Counter(s['size'] for s in S),Counter(s['transitionIn'] for s in S))
print('Kadrier-Warnungen:',len(WARN));[print(' ',x) for x in WARN]
