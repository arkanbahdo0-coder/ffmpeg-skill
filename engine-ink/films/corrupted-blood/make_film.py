# Alle Szenen von Corrupted Blood -> film.json + vo/vo_caps.json. Zeiten = Wortzeiten aus vo/vo_words.json (Sekunden im Film; Shots sind relativ).
# Aufruf: python3 make_film.py ; prüfen: node tests/heads.mjs corrupted-blood
import json
D=json.load(open('../dutch-reach/film.json'))
W=json.load(open('vo/vo_words.json'));w=[x['start'] for x in W['words']]
# Untertitel: „World of Warcraft“ als ganzer Name
caps=[{**W['words'][0],'text':'World of Warcraft','start':-.5,'end':W['words'][2]['end']}]+W['words'][3:]
json.dump({'words':caps},open('vo/vo_caps.json','w'))
def H(name,shirt,pants,skin,hair,hc,cape=None,hat=None,**ex):
    d={'name':name,'body':'human','color':shirt,'pants':pants,'skin':skin,'hair':{'style':hair,'color':hc}}
    if cape:d['cape']=cape
    if hat:d['hat']=hat
    if ex:d['extras']=ex
    return d
cast={'dave':D['cast']['dave'],
 'p1':H('Player (helmet, red cape)','#8a96a8','#4a4038','#f0bd90','short','#3a2416','#c8402f',{'type':'helm','color':'#c3ccd8','band':'#8a94a4'}),
 'p2':H('Player (wizard hat)','#6a4fc0','#3a3560','#c98d62','long','#2a1a14','#4a3596',{'type':'wizard','color':'#6a4fc0','band':'#ffd23f'}),
 'p3':H('Player (green hood)','#5f8f4a','#5a4632','#f2c6a0','messy','#b5652a','#2f6f3f',{'type':'hood','color':'#3f8f4a'}),
 'p4':H('Player (teal cape)','#e8dcc6','#5a4a6a','#8a5a3a','short','#1c1614','#1f8f9a'),
 'p5':H('Player (yellow hood)','#4f7fb0','#4a4038','#8a5a3a','short','#1c1614','#e0a92e',{'type':'hood','color':'#f2c230'}),
 'p6':H('Player (blond, blue cape)','#e9e2d0','#6a4a3a','#f0bd90','messy','#e8c25a','#2f5fb0'),
 'p7':H('Player (green helmet)','#8a5a9a','#3a3560','#c98d62','long','#2a1a14','#3f6f4a',{'type':'helm','color':'#6fae7a','band':'#3f6f4a'}),
 'tr':H('Troublemaker (orange wizard hat)','#ffb02e','#7a3fa0','#f0bd90','messy','#d9531e','#7a3fa0',{'type':'wizard','color':'#ff7a1e','band':'#7a3fa0'}),
 'h1':H('Healer (white hood)','#fdf8ec','#8fa8b8','#f0bd90','long','#c98a3a','#e6eef2',{'type':'hood','color':'#fdfdf6'},plus='#2fb45a'),
 'h2':H('Healer (white cap)','#fdf8ec','#8fa8b8','#8a5a3a','short','#1c1614','#e6eef2',{'type':'cap','color':'#fdfdf6','band':'#2fb45a'},plus='#2fb45a'),
 'sc':H('Researcher','#f7f9fb','#3a4660','#c98d62','long','#3a2416',None,None,glasses=True),
 'm1':H('Merchant (NPC, orange cap)','#fff4e0','#7a5636','#f0bd90','short','#8a8a8a',None,{'type':'cap','color':'#f2902e','band':'#8a4a1c'},mustache=True),
 'm2':H('Merchant (NPC, green cap)','#ffd98a','#4f5a3a','#a86e48','long','#2a1a14',None,{'type':'cap','color':'#3f8f4a','band':'#ffd23f'})}
f=lambda at,e,m,b='flat':{'at':at,'eyes':e,'mouth':m,'brows':b}
g=lambda *k:[{'at':a,'x':x,'frames':n} for a,x,n in k]
ps=lambda *k:[{'at':a,'pose':p,'frames':n} for a,p,n in k]
A=lambda i,x,z,**k:{'id':i,'pos':[x,0,z],**({} if 'poses' in k else {'pose':k.pop('pose','stand')}),**{'faces':[f(0,'dot','smile')],**k}}
def go(i,a,b,t,**k):   # laufen
    r=k.pop('run',False);return {'id':i,'pos':[a[0],0,a[1]],'walk':{'from':[a[0],0,a[1]],'to':[b[0],0,b[1]],'t':t,**({'run':True} if r else {'always':k.pop('always',False)})},'faces':[f(0,'dot','smile')],**k}
def V(i,x,z,at,d,look=0,diss=True,hold=.18,**k):   # Opfer: Treffer (at) -> Schreck -> Fall -> Auflösen
    fa=at+hold
    return A(i,x,z,poses=ps((0,'stand',4),(at,'shock',3)),gaze=g((0,look,1)),faces=[f(0,'dot','smile'),f(at,'wide','o','raised'),f(fa+.28,'sleep','o','worried')],lie=[{'at':fa,'v':1,'frames':8}],lieDir=d,curse=at,**({'dissolve':{'at':fa+.3,'dur':.35}} if diss else {}),**k)
bone=lambda x,z,d,at:{'x':x+d*.75,'z':z,'ry':-d*1.5,'at':at}
an=lambda k,a,b,t0,t1,e='ios':{'key':k,'from':a,'to':b,'t0':t0,'t1':t1,'ease':e}
puff=lambda at,x,z,s=.45,c='#d8c4a0',y=.05:{'at':at,'pos':[x,y,z],'size':s,'n':9,'dur':.8,'color':c}
sh=lambda at,a=.04,d=.3:{'at':at,'amp':a,'dur':d}
SHOTS=[]
def S(i,t0,set_,cam,actors,state={},anim=[],back=0,up=0,**k):   # back: Kamera weiter weg (m), up: Blickpunkt höher = Figuren tiefer im Bild
    for q in ('look','lookTo'):
        if q in cam:cam[q][1]+=up
    for q in ('from','to'):
        if q in cam:cam[q][2]+=back
    SHOTS.append({'id':i,'set':set_,'lighting':'exterior-sunny','size':k.pop('size','medium'),'t0':round(t0,3),'noAim':True,'dof':1,'capY':400,'camera':cam,'actors':actors,'state':{'petS':0,**state},'anim':anim,**k})
C=lambda a,b,l,m,fov=42,**k:{'from':a,'to':b,'look':l,'lookTo':m,'fov':fov,'ease':'ios',**k}

# 1 Hook: Drache groß und frei, Blitz trifft schon im ersten Bild, dann alle 0,8 s der Nächste; Dave merkt nichts. Markt bleibt hell
hk=[('p1',-.12,-5.4,-.2,1),('p2',1.15,-6.7,.75,-1),('p3',.12,-6.9,1.6,1)]
dead=[bone(x,z,d,a+.75) for _,x,z,a,d in hk]+[bone(.95,-8.6,-1,.5)]
S('h1',0,'q',C([0,1.75,1.1],[0,1.7,2.4],[0,.95,-5.6],[0,1.0,-4.3],44,ease='lin',shake=[sh(a+.38,.04) for *_,a,_ in hk]),
 [go('dave',(-.8,-4.7),(-.8,-3.4),[0,3.2],always=True,faces=[f(0,'dot','grin','raised'),f(1.7,'happy','grin','raised')]),
  V('p1',-.12,-5.4,-.36,1,hold=.27),V(*hk[1],look=-.8),{**V(*hk[2],look=.5),'walk':{'from':[2.6,0,-7.6],'to':[.12,0,-6.9],'t':[.5,1.5],'run':True}},
  A('p4',.95,-8.6,lie=1,lieDir=-1,curse=-1,faces=[f(0,'sleep','o','worried')],dissolve={'at':.3,'dur':.5})],
 {'petS':.95,'petX':.44,'petView':'front','petCurse':.9,'petFace':'innocent','mist':[{'pet':True,'at':-2,'h':1.3}],'skel':dead,'arcs':[{'from':'pet','to':[x,1.05,z+.05],'at':max(a-.18,-.13)} for _,x,z,a,_ in hk]},
 [an('petZ',-2.9,-1.6,0,3.2,'lin'),an('petWalk',.01,1.3,0,3.2,'lin'),an('petLookX',0,-.8,2.2,2.5),an('petHead',0,-.2,2.25,2.6)],dust=[puff(a+.42,x+d*.6,z) for _,x,z,a,d in hk])
# 2 Spieler fallen nacheinander, Händler nicht
vs=[('p5',.55,-3.6,.1,-1),('p6',.0,-5.2,.65,1),('p7',.75,-6.6,1.2,-1)]
S('h2',3.2,'q',C([0,1.7,2.6],[0,2.7,3.6],[0,1.35,-3.4],[0,1.25,-3.6],44,shake=[sh(a+.3) for *_,a,_ in vs]),
 [A('dave',-.72,-1.0,poses=ps((0,'stand',4),(.35,'shock',5),(1.0,'stand',9)),faces=[f(0,'dot','grin','raised'),f(.35,'wide','o','raised'),f(1.0,'wide','frown','worried')],gaze=g((0,0,1),(.3,.8,6),(1.35,.9,12))),*[V(*v) for v in vs],A('m1',2.05,-6.5,faces=[f(0,'happy','smile')],gaze=g((0,-.6,1)))],
 {'petS':.85,'petX':.62,'petZ':-.3,'petFlip':True,'petCurse':.9,'mist':[{'pet':True,'at':-2,'h':1.2}],'arcs':[{'from':'pet','to':[vs[0][1],1.05,vs[0][2]],'at':-.1},{'from':[.55,1,-3.6],'to':[.0,1.05,-5.1],'at':.45},{'from':[.0,1,-5.2],'to':[.75,1.05,-6.5],'at':1.0}],'skel':[bone(x,z,d,a+.6) for _,x,z,a,d in vs]+[bone(-1.4,-7.6,1,-1),bone(1.5,-8.6,-1,-1)]},
 [],size='wide',dust=[puff(a+.4,x+d*.7,z) for _,x,z,a,d in vs],back=1.4)
# 3 Refrain 1: Drache unschuldig, einmal kurz böse
S('g1',5.0,'q',C([.25,.95,1.9],[.18,.8,1.35],[.12,.86,-1],[.12,.74,-1],38),
 [],
 {'petS':1,'petX':.3,'petZ':-.6,'petCurse':.9,'petFace':'happy','petFlip':True,'mist':[{'pet':True,'at':-2,'h':1.2,'k':.7}]},
 [an('petHead',0,.2,.45,.7),an('petLookX',0,.35,.2,.5)],stateKeys=[{'at':.95,'set':{'petFace':'cursed'}},{'at':1.35,'set':{'petFace':'innocent'}}],size='close',back=0.75,up=0.12)
# 4 Raid: Boss-Schatten
S('r1',6.9,'r',C([0,.75,5.6],[0,.9,4.6],[0,2.1,-3],[0,2.2,-3],46,shake=[sh(1.4,.05,.6)]),
 [A('dave',-.55,.9,poses=ps((0,'stand',4),(.9,'shock',5),(1.6,'raise',8),(2.0,'stand',8)),faces=[f(0,'dot','smirk'),f(.9,'wide','o','raised'),f(1.6,'dot','grimace','angry')],gaze=g((0,0,1),(.7,.6,8))),A('p1',1.0,-.6,pose='raise',faces=[f(0,'wide','grimace','angry')]),A('p2',.12,-2.8,pose='pointUp',faces=[f(0,'dot','grimace','angry')])],
 {'petS':.6,'petX':.3,'petZ':1.2,'petFace':'innocent','cast':0},[an('cast',0,.5,1.3,1.9)],transitionIn='whip',whipDir=-1,size='wide',back=0.5,up=0)
# 5 Boss spricht den Fluch
S('r2',9.3,'r',C([.1,1.0,4.4],[.35,1.15,3.7],[0,2.3,-3],[.1,2.0,-2.4],46,shake=[sh(1.0,.07,.5)]),
 [A('p1',.45,-.6,poses=ps((0,'stand',4),(1.05,'shock',3),(1.9,'stand',9)),faces=[f(0,'wide','o','raised'),f(1.05,'wide','shout','worried'),f(1.9,'squint','frown','worried')],curse=1.05,gaze=g((0,-.4,1),(1.9,.7,10)))],
 {'cast':.4,'arcs':[{'from':[0,4.2,-6.3],'to':[.45,1.05,-.55],'at':.85,'h':.1}],'mist':[{'x':.45,'z':-.6,'at':1.1,'h':1.7,'k':.7}]},[an('cast',.4,1,.2,.85)])
# 6 Leben sinkt, springt auf jeden, der nah steht
S('r3',11.95,'r',C([.35,1.35,4.6],[-.2,1.45,4.3],[.25,1.35,-.6],[-.15,1.35,-.8],42),
 [A('p1',.75,-.4,poses=ps((0,'stand',4),(.25,'thinkChin',10)),bob=[{'at':.2,'dy':-.12,'tilt':.12,'frames':18}],faces=[f(0,'squint','frown','worried')],curse=-1,gaze=g((0,-.2,1))),
  A('p2',-.15,-1.3,poses=ps((0,'stand',4),(1.0,'shock',4),(1.7,'stand',8)),faces=[f(0,'dot','frown','worried'),f(1.0,'wide','o','raised')],curse=1.0,gaze=g((0,.8,1),(1.4,-.5,10))),
  A('p3',-.95,-.6,poses=ps((0,'stand',4),(1.75,'shock',4)),faces=[f(0,'dot','frown','worried'),f(1.75,'wide','shout','raised')],curse=1.75,gaze=g((0,.8,1)))],
 {'arcs':[{'from':[.85,1.05,-.4],'to':[-.15,1.1,-1.2],'at':.8},{'from':[-.15,1.05,-1.3],'to':[-1.15,1.1,-.5],'at':1.55}],'mist':[{'x':.85,'z':-.4,'at':-1,'h':1.6,'k':.7},{'x':-.15,'z':-1.3,'at':1.0,'h':1.6,'k':.7},{'x':-1.15,'z':-.6,'at':1.75,'h':1.6,'k':.7}]},back=0.9)
# 7 Kreis: sollte den Kampf nie verlassen
S('r4',14.3,'r',C([0,4.6,5.4],[0,5.6,5.2],[0,.7,-1.4],[0,.6,-1.5],46),
 [A('p1',.8,-1.6,curse=-1,faces=[f(0,'wide','frown','worried')],gaze=g((0,-.7,1),(.7,.7,8))),A('p2',-1.25,-2.6,curse=-1,faces=[f(0,'wide','frown','worried')],gaze=g((0,.7,1),(.8,-.7,8))),A('dave',-.15,-.4,poses=ps((0,'stand',4),(.45,'shrugPalms',8)),faces=[f(0,'dot','frown','worried')],gaze=g((0,.5,1),(.6,-.6,8)))],
 {'cast':.6,'mist':[{'x':.8,'z':-1.6,'at':-1,'h':1.4,'k':.5},{'x':-1.25,'z':-2.6,'at':-1,'h':1.4,'k':.5}]},[an('ring',0,1,.05,.5)],size='wide')
# 8 Der Drache fängt sich den Fluch ein
S('r5',15.8,'r',C([.15,1.1,3.6],[.1,.95,2.7],[.05,1.05,-.3],[.1,.85,-.2],40,shake=[sh(.72,.05,.3)]),
 [A('p2',.85,-3.0,curse=-1,faces=[f(0,'wide','frown','worried')],gaze=g((0,-.6,1))),A('dave',-.62,-.7,poses=ps((0,'stand',4),(.75,'shock',4)),faces=[f(0,'dot','smirk'),f(.75,'wide','o','raised')],gaze=g((0,.7,1),(.7,1,5)))],
 {'petS':.95,'petX':.38,'petZ':.4,'petFlip':True,'petFace':'innocent','cast':.5,'arcs':[{'from':[.85,1.0,-2.9],'to':[.36,.62,.5],'at':.52,'h':.35}],'mist':[{'pet':True,'at':.75,'h':1.2}]},
 [an('petCurse',0,1,.72,.95)],stateKeys=[{'at':.72,'set':{'petFace':'shock'}},{'at':1.15,'set':{'petFace':'innocent'}}],back=1.7,up=0.22)
# 9 Drache weggeschickt, Problem gelöst
S('r6',17.15,'r',C([0,1.2,3.5],[-.1,1.25,3.1],[0,1.2,-.3],[-.12,1.25,-.4],42),
 [A('dave',-.5,-.3,poses=ps((0,'stand',4),(.2,'sweep',6),(1.0,'crossArms',8),(1.55,'thumbsUp',6)),faces=[f(0,'dot','smirk'),f(1.0,'dot','smile','raised'),f(1.6,'happy','grin','raised')],gaze=g((0,.9,1),(1.35,0,8)))],
 {'petS':.95,'petX':.55,'petZ':.4,'petFlip':True,'petCurse':1,'petFace':'innocent','cast':0,'mist':[{'pet':True,'at':-1,'end':.9,'h':1.1,'k':.7}]},
 [an('petS',.95,0,.92,1.1)],dust=[puff(1.0,.55,.45,.6,'#d8c8ff',.35)],back=1.2,up=0.05)
# 10 Zurück in der Stadt, er ruft den Drachen, der Fluch kommt mit
S('c1',19.7,'q',{'keys':[{'pos':[1.6,4.4,7.2],'look':[0,1.6,-6]},{'pos':[.5,2.0,4.6],'look':[0,1.2,-3]},{'pos':[.05,1.4,4.0],'look':[0,1.35,-2]}],'fov':44,'ease':'ios'},
 [A('dave',-.55,-.8,poses=ps((0,'wave',4),(.55,'stand',6),(.95,'wave',6),(1.6,'sweep',6),(2.35,'shock',4),(2.9,'stand',8)),faces=[f(0,'happy','grin','raised'),f(.95,'dot','shout','raised'),f(1.55,'happy','grin','raised'),f(2.35,'wide','o','raised'),f(2.9,'wide','frown','worried')],gaze=g((0,0,1),(1.45,.9,6))),
  go('p2',(1.4,-7.2),(.6,-4.9),[0,3.0],always=True,faces=[f(0,'happy','smile')]),go('p4',(-.1,-10),(.05,-7.4),[0,3.3],always=True),A('m1',2.35,-6.5,faces=[f(0,'happy','smile')])],
 {'petX':.5,'petZ':.1,'petFlip':True,'petFace':'happy','mist':[{'pet':True,'at':2.3,'h':1.3}]},
 [an('petS',0,.95,1.5,1.72,'oback'),an('petCurse',0,1,2.2,2.5),an('petHead',0,.16,2.5,2.8)],stateKeys=[{'at':2.3,'set':{'petFace':'innocent'}}],dust=[puff(1.48,.5,.15,.55,'#d8c8ff',.3)],size='wide')
# 11 Das war der Bug: der Fluch steckt die ganze Zeit im Drachen
S('v1',23.0,'r',C([.5,1.45,3.1],[-.35,1.35,2.5],[0,1.25,0],[0,1.2,0],40),[],
 {'void':True,'petS':1.05,'petX':0,'petView':'q','petCurse':1,'petFace':'innocent','mist':[{'x':0,'z':0,'at':-1,'h':1.9}]},
 [an('petY',.42,.55,0,2.85),an('petHead',-.2,.22,.2,2.4),an('petLookX',-.6,.5,.4,2.2)],size='close',back=0.75)
# 12 Refrain 2
S('g2',25.85,'q',C([0,1.25,2.9],[0,1.2,2.45],[0,1.2,-1],[0,1.15,-1],42),
 [A('dave',-.5,-.6,poses=ps((0,'stand',4),(.15,'thumbsUp',5),(.95,'shrugPalms',7)),faces=[f(0,'happy','grin','raised'),f(.95,'wide','grimace','worried')],gaze=g((0,.8,1),(.35,0,6),(.95,.7,6),(1.3,0,8)))],
 {'petS':1,'petX':.45,'petZ':-.1,'petFlip':True,'petCurse':1,'petFace':'happy','mist':[{'pet':True,'at':-1,'h':1.2}]},[an('petHead',-.1,.2,.7,1.1)],stateKeys=[{'at':.9,'set':{'petFace':'innocent'}}],back=1.3,up=0.2)
# 13 Sprung des Fluchs: Drache groß vorn rechts, Spieler getrennt, streng nacheinander
hits=[('p1',.95,-1.4,.2,-1),('p2',.12,-3.6,.95,1),('p3',1.4,-5.6,1.7,-1)]
def V13(i,x,z,a,d):
    v=V(i,x,z,a+.2,d,look=.4);return v
S('j',27.4,'q',C([.12,1.75,5.7],[.12,1.8,5.3],[.12,1.3,-1.2],[.12,1.28,-1.4],42,shake=[sh(a+.2,.035) for *_,a,_ in hits]),
 [A('dave',-.72,.9,poses=ps((0,'stand',4),(.42,'shock',4),(.95,'stand',10),(1.9,'shrugPalms',12)),faces=[f(0,'dot','smile','raised'),f(.42,'wide','o','raised'),f(1.0,'wide','frown','worried')],gaze=g((0,.3,1),(.4,.9,5),(1.0,.55,10),(1.75,.8,8),(2.0,1,14))),*[V13(*h) for h in hits]],
 {'petS':.8,'petX':.58,'petZ':2.2,'petFlip':True,'petFace':'innocent','spotX':0,'spotZ':1.5,'mist':[{'pet':True,'at':-.2,'h':1.0}]+[{'x':x,'z':z,'at':a+.2,'end':a+.75,'h':1.7,'k':.7} for _,x,z,a,_ in hits],
  'arcs':[{'from':a,'to':[x,1.05,z+.05],'at':t} for a,(_,x,z,t,_) in zip(['pet',[.3,.25,-1.35],[.8,.25,-3.55]],hits)],'skel':[bone(x,z,d,a+.75) for _,x,z,a,d in hits]},
 [an('petCurse',.2,1,0,.2),an('gloom',0,1,0,.7),an('petHead',0,.22,1.1,1.5),an('petLookX',0,.45,.9,1.3)],dust=[puff(a+.62,x+d*.6,z,.4,'#a08c88') for _,x,z,a,d in hits],back=1.3,up=0.05)
# 14 Skelette bis zum Tor
S('k',29.85,'q',C([0,2.1,4.7],[0,3.5,5.9],[0,1.2,-3.2],[0,1.0,-3.6],44),
 [A('dave',-.6,.2,poses=ps((0,'stand',4),(.6,'shrugPalms',8)),faces=[f(0,'wide','o','raised'),f(.75,'wide','frown','worried')],gaze=g((0,-.6,1),(.35,.6,9),(.95,1,8))),A('m1',2.0,-6.5,faces=[f(0,'happy','smile')],gaze=g((0,-.5,1)),pose='wave')],
 {'petS':.95,'petX':.55,'petZ':.6,'petFlip':True,'petCurse':1,'gloom':1,'spotX':0,'spotZ':.4,'mist':[{'pet':True,'at':-1,'h':1.2},{'x':1.5,'z':-3.6,'at':-1,'h':1.6,'k':.6}],'skelAvoid':[[-.6,.5,1.0],[.55,.85,.95],[2.0,-6.5,.45],[-2.6,-6.7,.45]]},
 [an('skelFill',.12,1,0,.6),an('petHead',0,.2,.5,.9)],size='wide',dof=.6)
# 15 Dave rennt zum Händler
S('m1',31.15,'q',C([.2,1.35,-1.6],[.9,1.35,-2.3],[.2,1.35,-6],[1.2,1.3,-6.2],44),
 [go('dave',(-.75,-4.2),(.62,-5.35),[0,1.0],run=True,faces=[f(0,'wide','shout','worried'),f(1.3,'wide','o','raised'),f(1.95,'dot','frown','raised')],gaze=g((0,.3,1),(1.2,.9,6))),A('m1',1.75,-6.1,poses=ps((0,'stand',4),(1.25,'wave',6),(1.8,'thumbsUp',6)),faces=[f(0,'happy','smile')],gaze=g((0,-.7,1)))],
 {'gloom':.6,'skelFill':.45,'spotX':1,'spotZ':-5.6,'skelAvoid':[[1.75,-5.9,.7],[-.75,-4.0,.7],[-.1,-4.6,.6],[.62,-5.1,.75]]},back=1.1,up=0)
# 16 Händler steckt an, stirbt aber nicht
S('m2',33.5,'q',C([1.8,1.5,-1.5],[1.0,1.5,-1.4],[1.2,1.3,-6],[1.15,1.3,-6],42,shake=[sh(2.45,.03)]),
 [A('m1',1.75,-6.1,poses=ps((0,'stand',4),(1.0,'shrugPalms',6),(1.75,'wave',6),(2.6,'thumbsUp',6)),faces=[f(0,'happy','smile'),f(1.7,'happy','grin')],curse=.35,gaze=g((0,0,1),(1.6,-.8,8),(2.8,0,8))),
  go('p4',(-.9,-3.7),(.45,-5.2),[.6,1.9],poses=ps((0,'walk',1),(2.45,'shock',4)),faces=[f(0,'happy','smile'),f(2.45,'wide','o','raised')],curse=2.45,gaze=g((0,.6,1)))],
 {'gloom':.6,'skelFill':.45,'spotX':1,'spotZ':-5.4,'skelAvoid':[[1.75,-5.9,.75],[-.9,-3.7,.7],[-.2,-4.4,.7],[.45,-5.0,.75]],'mist':[{'x':1.75,'z':-6.1,'at':.35,'h':1.6,'k':.7},{'x':.45,'z':-5.2,'at':2.45,'h':1.6,'k':.7}],'arcs':[{'from':[1.6,1.1,-6.0],'to':[.45,1.05,-5.1],'at':2.25}]},back=0.6)
# 17 Heiler kommen, viele stecken sich an
S('he',36.55,'q',C([0,1.0,1.2],[0,1.25,2.2],[0,1.4,-3.5],[0,1.3,-3],44,shake=[sh(1.65),sh(1.95,.03)]),
 [go('h1',(-.7,-7.5),(-.55,-1.7),[0,1.35],run=True,faces=[f(0,'dot','shout','angry'),f(1.65,'wide','o','raised'),f(2.1,'squint','frown','worried')],poses=ps((0,'walk',1),(1.4,'give',5),(1.65,'shock',4),(2.1,'stand',8)),curse=1.65,gaze=g((0,0,1),(1.4,.6,6))),
  go('h2',(.95,-8.6),(.7,-2.5),[0,1.45],run=True,faces=[f(0,'dot','shout','angry'),f(1.95,'wide','o','raised')],poses=ps((0,'walk',1),(1.5,'give',5),(1.95,'shock',4)),curse=1.95,gaze=g((0,0,1),(1.4,-.6,6)))],
 {'gloom':.55,'skelFill':.18,'spotZ':-2,'arcs':[{'from':[.1,.2,-.9],'to':[-.55,1.05,-1.6],'at':1.45},{'from':[-.55,1.05,-1.7],'to':[.7,1.05,-2.4],'at':1.75}],'mist':[{'x':.1,'z':-1.0,'at':-1,'h':.9,'k':.7},{'x':-.55,'z':-1.7,'at':1.65,'h':1.6,'k':.7},{'x':.7,'z':-2.5,'at':1.95,'h':1.6,'k':.7}],'skelAvoid':[[-.6,-3.5,1.0],[.8,-4,1.0],[-.5,-1.5,.8],[.7,-2.3,.7]]},back=0.5)
# 18 Störenfried verbreitet ihn absichtlich
dance=[(k*.3,['raise','shrug','swingUp','shrugPalms'][k%4],5) for k in range(9)]
S('t1',38.95,'q',C([-.5,1.2,1.9],[.45,1.15,1.6],[0,1.3,-2],[0,1.3,-2],42),
 [A('tr',-.1,-1.6,poses=ps(*dance),bob=[{'at':k*.3,'tilt':.09*(1 if k%2 else -1),'dy':.03*(k%2),'frames':7} for k in range(9)],jump=[{'at':1.0,'h':.3,'dur':.45}],faces=[f(0,'happy','grin','raised'),f(.95,'smug','grin','oneup'),f(1.7,'happy','shout','raised')],curse=-1),
  A('p2',1.3,-5.0,poses=ps((0,'stand',4),(1.0,'shock',4)),faces=[f(0,'dot','o','raised'),f(1.0,'wide','shout','raised')],gaze=g((0,-.7,1)),curse=1.0),A('p4',-1.15,-5.6,poses=ps((0,'stand',4),(1.6,'shock',4)),faces=[f(0,'dot','o','worried'),f(1.6,'wide','shout','raised')],gaze=g((0,.7,1)),curse=1.6)],
 {'gloom':.45,'spotZ':-1.6,'mist':[{'x':-.1,'z':-1.6,'at':-1,'h':1.8,'k':.8}],'arcs':[{'from':[.1,1.1,-1.6],'to':[1.3,1.05,-4.9],'at':.8},{'from':[-.2,1.1,-1.6],'to':[-1.15,1.05,-5.5],'at':1.4}]},back=0.6,up=0.25)
# 19 Alle rennen schreiend weg
scr=[f(0,'wide','shout','worried')]
S('t2',41.3,'q',C([0,1.35,2.6],[0,1.45,3.2],[0,1.35,-3],[0,1.35,-3],44,shake=[sh(.1,.03,1.5)]),
 [go('p2',(-1.2,-5.4),(-.95,2.2),[0,1.6],run=True,faces=scr,pose='shock',poses=ps((0,'shock',1))),go('p4',(1.0,-6.4),(.95,1.4),[0,1.75],run=True,faces=scr,poses=ps((0,'shock',1))),go('p1',(.1,-8.6),(.1,-.7),[0,1.9],run=True,faces=scr,poses=ps((0,'shock',1))),
  go('tr',(.55,-11.0),(-.55,-3.2),[0,1.9],run=True,faces=[f(0,'happy','grin','raised')],poses=ps((0,'raise',1)),curse=-1)],
 {'gloom':.45,'spotZ':-1,'mist':[{'x':0,'z':-7.5,'at':-1,'h':2.0,'k':.6}]},size='wide')
# 20 Quarantäne: Band hält nicht, Drache läuft drunter durch (Seitenansicht)
S('ta',43.1,'q',C([0,1.0,3.4],[.15,.95,2.9],[0,1.1,-1],[.1,1.0,-1],42),
 [A('h2',-.62,-1.9,poses=ps((0,'stand',4),(.35,'sweep',6),(1.0,'crossArms',7),(1.75,'shock',4)),faces=[f(0,'dot','frown','angry'),f(1.0,'dot','smirk'),f(1.72,'wide','o','raised')],gaze=g((0,.3,1),(1.0,-.4,8),(1.6,.8,8)))],
 {'petS':.7,'petView':'side','petPose':'stand','petCurse':1,'petFace':'innocent','gloom':.4,'tape':1,'tapeZ':0,'mist':[{'pet':True,'at':-1,'h':.95}]},
 [an('petX',-1.35,.55,0,2.15,'lin'),an('petZ',-.75,.75,0,2.15,'lin'),an('petWalk',.01,2.1,0,2.15,'lin'),an('tapeBreak',0,1,1.5,1.75)],back=1.1,up=0)
# 21 Server-Neustart (Bildröhre), danach heller leerer Markt
S('s1',45.25,'q',C([0,3.6,5.2],[0,3.9,5.0],[0,1.0,-3],[0,1.0,-3],44),
 [A('dave',-.55,-.3,poses=ps((0,'stand',4),(.1,'shrug',6)),faces=[f(0,'wide','frown','worried')],gaze=g((0,.7,1)))],{'gloom':1,'skelFill':.7,'petS':.9,'petX':.5,'petZ':.1,'petFlip':True,'petCurse':1,'skelAvoid':[[-.55,.05,1.0],[.5,.3,.9]],'mist':[{'pet':True,'at':-1,'h':1.2}]},size='wide')
S('s2',46.05,'q',C([0,3.6,5.2],[0,3.3,4.9],[0,1.0,-3],[0,1.0,-3],44),
 [A('dave',-.55,-.3,poses=ps((0,'stand',4),(.35,'shrugPalms',5)),faces=[f(0,'dot','o','raised')],gaze=g((0,-.7,1),(.25,.7,6)))],{'petS':.9,'petX':.5,'petZ':.1,'petFlip':True,'petCurse':1,'mist':[{'pet':True,'at':-1,'h':1.2,'k':.7}]},size='wide')
# 22 Patch: Schild, Rot verschwindet
S('sh',46.55,'q',C([.2,1.0,3.2],[0,.9,2.2],[.1,1.0,-1],[0,.85,-1],40),
 [A('dave',-.68,-1.6,poses=ps((0,'crossArms',4),(2.0,'raise',5)),faces=[f(0,'dot','frown','worried'),f(1.35,'wide','o','raised'),f(2.0,'happy','grin','raised')],gaze=g((0,.8,1),(1.3,1,6)))],
 {'petS':1,'petX':.12,'petZ':0,'petView':'front','petCurse':1,'petFace':'innocent','mist':[{'pet':True,'at':-1,'end':1.55,'h':1.2,'k':.7}]},
 [an('shield',0,1,1.3,1.6,'oback'),an('petCurse',1,0,1.5,1.95),an('petLookY',-.1,-.5,1.2,1.5)],stateKeys=[{'at':2.0,'set':{'petFace':'happy'}}],size='close',back=1.5,up=0.25)
# 23 Der Drache hat Geschichte geschrieben
S('hi',49.1,'q',C([0,1.0,2.8],[0,1.35,3.4],[0,1.8,-1],[0,1.75,-1],44),
 [A('dave',0,-.9,poses=ps((0,'stand',4),(.5,'raise',7)),faces=[f(0,'dot','smile','raised'),f(.6,'happy','grin','raised')],jump=[{'at':1.45,'h':.18,'dur':.35}]),A('p1',1.05,-3.8,pose='raise',faces=[f(0,'happy','grin')]),A('p2',-1.15,-4.2,pose='raise',faces=[f(0,'happy','grin')])],
 {'petS':.62,'petX':0,'petZ':-.75,'petView':'front','petFace':'happy'},[an('petY',.35,1.72,.42,.8,'oback'),an('petHead',-.15,.15,.8,1.8)],back=0.7)
# 24 Zwei Fachartikel 2007
S('la',51.25,'l',C([.5,1.85,3.3],[.03,1.7,2.55],[.05,1.45,-.4],[0,1.42,0],42),
 [{**A('sc',0,-.75,poses=ps((0,'crossArms',4),(.45,'thinkChin',5),(.95,'shock',3),(1.4,'shrugPalms',5),(1.95,'pointUp',6),(2.45,'sweep',6),(2.95,'raise',6)),jump=[{'at':1.2,'h':.12,'dur':.3},{'at':1.6,'h':.12,'dur':.3}],bob=[{'at':.4,'tilt':.07,'frames':8},{'at':1.9,'tilt':-.07,'frames':8},{'at':2.4,'tilt':.07,'frames':8},{'at':2.95,'tilt':-.05,'frames':8}],faces=[f(0,'dot','smile','raised'),f(1.15,'wide','o','raised'),f(1.9,'dot','talk-e','raised'),f(2.7,'happy','smile','raised')],talk=[[1.9,3.2]],gaze=g((0,-.6,1),(1.0,-.6,5),(1.5,.7,6),(2.1,0,8),(2.8,-.6,8))),'pos':[0,.28,-.75]}],
 {},[an('bookA',.01,1,.8,1.25,'ios'),an('bookB',.01,1,1.25,1.65,'ios')],back=1.0,up=0.2)
# 25 Helfer
S('rl',54.8,'q',C([-.4,1.2,2.7],[.2,1.15,2.3],[0,1.15,-1.5],[.1,1.05,-1.5],42),
 [go('h1',(-1.5,-1.6),(-.45,-1.3),[0,.55],poses=ps((0,'walk',1),(.6,'give',6)),faces=[f(0,'dot','frown','worried'),f(.65,'happy','smile','worried')],gaze=g((0,.8,1))),A('p1',.8,-1.5,lie=[{'at':-1,'v':1,'frames':1},{'at':.75,'v':0,'frames':12}],lieDir=-1,faces=[f(0,'sleep','o','worried'),f(.8,'dot','smile','raised')],curse=0,gaze=g((0,-.8,1)))],
 {'gloom':.35,'spotZ':-1.4,'mist':[{'x':.4,'z':-1.6,'at':-1,'h':1.0,'k':.6}]},back=1.1,up=0.15)
# 26 Schaulustige drängen nach vorn
S('ga',56.05,'q',C([0,1.3,3.2],[0,1.3,2.5],[0,1.3,-2],[0,1.28,-2],42),
 [go('p2',(-.95,-5.0),(-.62,-1.5),[0,.95],poses=ps((0,'walk',1),(1.05,'pointYou',6),(1.9,'thinkChin',7)),faces=[f(0,'wide','o','raised'),f(1.6,'dot','smirk','raised')],gaze=g((0,.3,1),(1.2,.9,8),(2.2,0,8))),go('p3',(.7,-5.8),(.62,-1.8),[0,1.1],poses=ps((0,'walk',1),(1.3,'shock',5),(1.9,'stand',8)),faces=[f(0,'wide','smile','raised'),f(1.3,'wide','o','raised')],gaze=g((0,-.3,1),(1.9,-.8,9)),jump=[{'at':2.2,'h':.15,'dur':.35}]),
  go('p4',(0,-7.6),(0,-3.6),[.1,1.3],poses=ps((0,'walk',1),(1.45,'wave',6)),faces=[f(0,'wide','smile','raised')],jump=[{'at':1.5,'h':.35,'dur':.45},{'at':2.2,'h':.35,'dur':.45}],gaze=g((0,0,1)))],
 {'gloom':.35,'spotZ':-1.5},back=0.3)
# 27 Letzte Untersuchung: kein Leuchten
S('ck',58.95,'q',C([.1,1.15,2.5],[.05,1.05,2.0],[0,1.15,-1],[.05,1.05,-1],42),
 [A('dave',-.5,-.7,poses=ps((0,'stand',4),(.35,'hip',7),(1.5,'sweep',7),(2.2,'shrugPalms',7),(3.15,'thumbsUp',6)),bob=[{'at':.4,'tilt':.1,'frames':12},{'at':2.1,'tilt':0,'frames':10}],faces=[f(0,'dot','frown','oneup'),f(.9,'squint','closed','oneup'),f(2.1,'dot','smile','raised'),f(3.15,'happy','grin','raised')],gaze=g((0,.9,1),(2.3,0,8),(3.2,.8,8)))],
 {'petS':1,'petX':.42,'petZ':-.1,'petFlip':True,'petFace':'innocent'},[an('petHead',-.12,.2,.7,1.2),an('petLookX',.4,.1,1.8,2.3)],stateKeys=[{'at':2.25,'set':{'petFace':'happy'}}],back=1.7,up=0.3)
# 28 Heimweg durchs Tor: endet genau im ersten Bild (Loop)
S('en',62.85,'q',C([0,1.6,-.6],[0,1.9,1.1],[0,1.3,-9],[0,.85,-5.6],44),
 [go('dave',(-.72,-8.2),(-.72,-4.75),[0,3.15],always=True,faces=[f(0,'happy','grin','raised'),f(1.4,'dot','shout','raised'),f(1.8,'dot','grin','raised')],gaze=g((0,.8,1),(1.0,0,8),(1.9,.8,8),(2.8,0,8)))],
 {'petS':.88,'petX':.62,'petView':'front','petFace':'happy'},[an('petZ',-7.9,-4.45,0,3.15,'lin'),an('petWalk',.01,3.45,0,3.15,'lin'),an('petLookX',-.4,0,1.2,2.0)])
END=66.0
for a,b in zip(SHOTS,SHOTS[1:]+[None]):a['t1']=b['t0'] if b else END
F={k:v for k,v in D.items() if k not in('shots','cast','captions','sets','words')}
F.update(captions={k:v for k,v in D.get('captions',{}).items() if k not in('hideAfter','emph')},slug='corrupted-blood',wordsFile='vo/vo_caps.json',duration=END,idle=True,crt={'off':45.6,'dark':45.85,'on':46.2,'end':46.45},
 sets=[{'id':'q','type':'square','origin':[0,0,0]},{'id':'r','type':'square','origin':[120,0,0],'opts':{'room':'raid'}},{'id':'l','type':'square','origin':[240,0,0],'opts':{'room':'lab'}}],cast=cast,shots=SHOTS)
json.dump(F,open('film.json','w'),indent=1)
print(len(SHOTS),'Shots,',round((len(SHOTS)-1)/END*60,1),'Schnitte/min, Median',sorted(s['t1']-s['t0'] for s in SHOTS)[len(SHOTS)//2])
