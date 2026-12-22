# Ganzer Film aus den Wortzeiten in vo/vo_words.json -> film.json, vo/vo_caps.json, audio/events.json. Aufruf: python3 make_film.py
import json,math
C=json.load(open('../corrupted-blood/film.json'));V=json.load(open('vo/vo_words.json'))['words'];DUR=61.7
w=lambda i:V[i]['start']
CUT=[('hook',0),('lead',9),('swore',15),('wild',20),('camp',26),('ruin',33),('chest',35),('again1',40),('again2',41),('dev',43),('invest',52),('who',57),('asked',63),('isnt',70),('running',76),('only',82),('strange',89),('floor',94),('bigtri',108),('huge',118),('stuff',123),('tiny',133),('meters',138),('hundred',151),('open',159),('incamp',165),('straight',172),('loot',180),('planned',187),('animal',193),('guide',200),('foxth',207),('loop',215)]
T={k:max(0,round((w(i)-.07)*30)/30) for k,i in CUT};KS=[k for k,_ in CUT];SH=[];EV=[]
E=lambda s:(T[KS[KS.index(s)+1]] if KS.index(s)+1<len(KS) else DUR)-T[s]
W=lambda s,i:w(i)-T[s]
ev=lambda s,at,k:EV.append({'t':round(T[s]+at,3),'k':k})
def cam(a,b,l,m,fov=50,ease='ios',**k):return {'from':a,'to':b,'look':l,'lookTo':m,'fov':fov,'ease':ease,**k}
def F(eyes='dot',mouth='smile',brows='raised',at=0):return {'at':at,'eyes':eyes,'mouth':mouth,'brows':brows}
def dave(x,z,moves,faces,poses=None,**k):return {'id':'dave','pos':[x,0,z],'moves':[{'move':m,'at':a,**({'dur':d} if d else {}),**q} for m,a,d,q in moves],'faces':faces,**({'poses':[{'at':a,'pose':p,'frames':5} for a,p in poses]} if poses else {}),**k}
def fox(path,at=0,dur=1,s=1.35,**k):return {'path':path,'at':at,'dur':dur,'s':s,**k}
K=lambda *q:[{'at':a,'pose':p,'eyes':e} if p else {'at':a,'eyes':e} for a,p,e in q]
def shot(i,camera,actors,state,lighting='exterior-sunny',**k):
    SH.append({'id':i,'set':'n','lighting':lighting,'size':'full','t0':round(T[i],3),'t1':round(T[i]+E(i),3),'noAim':True,'dof':1,'camera':camera,'actors':actors,'state':state,'dust':k.pop('dust',[]),**k})
    for f in state.get('fox',[]):
        if len(f['path'])>1:ev(i,f['at'],'fox:%.2f'%min(f['dur'],E(i)-f['at']))
    P=state.get('panel')
    if P:
        ev(i,P.get('at',0),'pop')
        if P.get('stamp'):ev(i,P['stamp']['at'],'stamp');camera['shake']=[{'at':P['stamp']['at'],'amp':.05,'dur':.4}]
    if state.get('chest'):ev(i,state['chest']['open'],'chest')
    if state.get('nav') and state['nav'].get('at',0)>0:ev(i,state['nav']['at'],'nav')
puff=lambda at,x,z,s=.5:{'at':round(at,3),'pos':[x,.1,z],'size':s,'n':8,'dur':.7,'color':'#ffffff','seed':int(at*97)%50+3,'opacity':1}
steps=lambda x0,x1,z,t0,t1,n=6:[puff(t0+(t1-t0)*k/n,x0+(x1-x0)*k/n,z,.3) for k in range(n)]
NAV={'at':-3,'dur':1}
GRIN=F('happy','grin','raised');WOW=lambda a=0:F('wide','o','raised',a)
# --- Hook ---
e=E('hook')
shot('hook',{**cam([-4.0,1.15,6.3],[-4.0,1.1,5.8],[-4.0,1.4,0],[-4.0,1.4,0],54),'follow':{'actor':'dave','k':1,'lookK':1,'lag':.05}},[dave(-5.3,0,[('run',0,e+.3,{'speed':3.1,'dir':0})],[F('dot','grin','raised'),GRIN|{'at':1.1}],[(0,'auto'),(1.0,'point'),(1.8,'auto')])],
 {'fox':[fox([[-3.75,.5],[4.9,.5]],0,3.05,1.15,keys=K((0,'run','dot'),(1.1,'run','wide')))]},dust=steps(-4.2,3.4,.5,.1,2.6,9))
e=E('lead');o=W('lead',14)-.12
shot('lead',cam([1.1,1.8,-10.2],[1.15,1.5,-11.8],[1.1,1.35,-18],[1.15,1.2,-18],54),[dave(2.4,-16.7,[('idle',0,o,{}),('startle',o,.8,{'dir':270,'amp':.6})],[F('side','smile','raised'),WOW(o),GRIN|{'at':o+.35}],[(0,'auto'),(o+.3,'raise')])],
 {'chestAt':[1.2,-17.4,0],'chest':{'open':o},'fox':[fox([[-.05,-16.4]],dir=1,s=1.1,keys=K((0,'sit','dot'),(o,'front','smug')))]})
shot('swore',cam([.1,1.6,3.6],[0,1.65,2.8],[0,1.75,0],[0,1.8,0],50),[dave(0,-.4,[('idle',0,None,{})],[F('dot','talk-e','raised'),F('squint','grin','raised',W('swore',19))],[(0,'pointUp'),(W('swore',19)-.05,'thumbsUp')])],{'panel':{'text':'100% REAL','x':0,'y':2.75,'z':-1,'s':.66,'col':'#ffd23f','at':W('swore',17)}})
e=E('wild')
shot('wild',cam([.6,2.6,11.5],[.3,1.9,6.5],[0,1.3,0],[.1,1.2,-4],54,'linear'),[dave(-.7,6.0,[('run',0,e+.3,{'speed':4.2,'dir':268})],[GRIN])],{'fox':[fox([[.8,3.6],[.2,0],[1.3,-4],[.6,-8]],0,1.9,1.5)]},dust=[puff(.1+k*.17,.8-.1*k,3.2-k*1.0,.35) for k in range(7)])
e=E('camp')
shot('camp',cam([-3.6,3.0,-9],[-1.0,2.3,-10.0],[0,1.2,-20],[.1,1.3,-20],58),[dave(-1.3,-14.2,[('run',0,.55,{'speed':3.0,'dir':275}),('startle',.6,.7,{'dir':270,'amp':.6})],[GRIN,WOW(.55)],[(0,'auto'),(1.0,'raise')])],{'chestAt':[2.3,-18.2,-.4],'fox':[fox([[.4,-13.4],[1.4,-16.2],[1.2,-18]],0,.8,keys=K((0,None,'dot'),(.8,'front','dot')))]})
shot('ruin',cam([-13.2,1.6,-10.2],[-13.8,1.9,-11],[-15,3.0,-20],[-15,3.2,-20],62),[dave(-15.6,-16.6,[('startle',0,.7,{'dir':270,'amp':.8})],[WOW()],[(0,'raise')])],{'camp':False,'chestAt':[-14.2,-17,0],'fox':[fox([[-13.35,-15.8]],dir=-1,s=1.4,keys=K((0,'sit','smug')))]})
o=W('chest',37)-.1
shot('chest',cam([.5,1.5,-12.2],[.6,1.4,-13.3],[.5,1.3,-17.4],[.6,1.25,-17.4],52),[dave(-.25,-17.2,[('idle',0,None,{})],[F('dot','line','raised'),WOW(o),GRIN|{'at':o+.4}],[(0,'hip'),(o,'shock'),(o+.45,'raise')])],{'chestAt':[1.2,-17.2,0],'chest':{'open':o}})
SH[-1]['camera']['shake']=[{'at':o,'amp':.04,'dur':.3}]
e=E('again1')
shot('again1',cam([0,1.2,5.4],[0,1.2,5.0],[0,1.2,0],[0,1.2,0],54),[dave(-4.4,-.4,[('run',0,1,{'speed':6.2,'dir':0})],[GRIN])],{'fox':[fox([[-2.4,.4],[4.6,.4]],0,.75,1.5)]},dust=steps(-2,4,.4,.05,.6,5))
e=E('again2')
shot('again2',cam([0,1.1,4.6],[0,1.2,4.2],[0,1.25,-1],[0,1.25,-1],54),[dave(4.6,-.4,[('run',0,1.2,{'speed':6.0,'dir':180})],[F('dot','grimace','worried')])],{'fox':[fox([[2.4,.3],[-5.2,.3]],0,.95,1.5,keys=K((0,'run','smug')))]},dust=steps(2,-4,.3,.05,.8,6))
# --- Die Suche nach dem Schuldigen (blaue Stunde) ---
B='blue-hour'
shot('dev',cam([.3,1.5,4.2],[.1,1.6,3.0],[0,1.75,0],[0,1.75,0],52),[dave(0,-.3,[('idle',0,None,{})],[F('dot','line','flat'),WOW(W('dev',48)),F('squint','frown','worried',W('dev',49))],[(0,'holdUp'),(W('dev',49),'thinkChin')],props=[{'at':0,'prop':'phone'},{'at':W('dev',49),'prop':None}])],{'panel':{'text':'FOX = TREASURE?','x':0,'y':2.8,'z':-1,'s':.78,'col':'#9adcf5','at':W('dev',46)}},B)
shot('invest',cam([-1.4,1.3,5.6],[-.2,1.3,5.3],[-.2,1.2,0],[.0,1.2,0],54),[dave(-1.5,-.9,[('walk',0,1.4,{'speed':.5,'dir':0})],[F('squint','frown','angry')],[(0,'crossArms')])],{'fox':[fox([[-.55,.6]],s=.9,dir=1,keys=K((0,'front','dot'),(.7,'front','wide'))),fox([[.2,.4]],s=1.0,dir=1,keys=K((0,'front','smug'))),fox([[.95,.6]],s=.9,dir=-1,keys=K((0,'front','dot'),(1.0,'front','closed')))],'panel':{'text':'SUSPECTS','x':.5,'y':2.5,'z':-1.4,'s':.9,'col':'#ff6a5a','at':W('invest',54)}},B)
shot('who',cam([.3,1.1,5.0],[.3,1.0,4.1],[.1,1.1,0],[.15,1.0,0],50),[dave(-.7,-.5,[('idle',0,None,{})],[F('squint','shout','angry'),F('side','line','angry',.9)],[(0,'point')])],{'fox':[fox([[.75,.35]],s=1.2,keys=[{'at':0,'pose':'front','eyes':'wide'},{'at':W('who',60),'pose':'front','eyes':'closed'},{'at':W('who',62),'pose':'front','eyes':'wide','hop':1}])]},B)
n=W('asked',68)
shot('asked',cam([.2,1.5,4.6],[.1,1.6,3.7],[0,1.8,0],[0,1.85,0],52),[dave(0,-.3,[('lookAround',0,1.3,{}),('idle',n,None,{})],[F('side','talk-e','raised'),F('squint','frown','worried',n)],[(0,'auto'),(n,'shrugPalms')])],{'panel':{'text':'WHO DID THIS?','x':0,'y':2.95,'z':-1,'s':.95,'col':'#fff4de','stamp':{'text':'NOBODY','at':n}}},B)
# --- Wendung ---
e=E('isnt')
shot('isnt',cam([1.6,.9,5.6],[1.4,.9,5.2],[.0,1.2,-.6],[.7,1.2,-.6],52),[dave(-1.5,-1.2,[('walk',0,e+.2,{'speed':1.3,'dir':0})],[GRIN],[(0,'wave')])],{'fox':[fox([[.2,.2],[2.4,.2]],0,2.2,1.3,keys=K((0,None,'dot'),(W('isnt',72),None,'wide')))]})
e=E('running')
shot('running',{**cam([-2.7,.8,6.0],[-2.7,.75,5.5],[-2.7,1.3,0],[-2.7,1.3,0],54),'follow':{'actor':'dave','k':1,'lookK':1,'lag':.05}},[dave(-4,-.3,[('run',0,e+.3,{'speed':3.6,'dir':0})],[F('happy','shout','raised')],[(0,'raise')])],{'fox':[fox([[-2.5,.5],[5.6,.5]],0,2.5,1.2,keys=K((0,'run','wide')))]},dust=steps(-2.8,2,.5,.05,1.4,8))
shot('only',cam([.2,.9,4.4],[0,.9,3.7],[0,1.35,0],[0,1.35,0],50),[],{'fox':[fox([[0,.2]],s=1.5,keys=[{'at':0,'pose':'front','eyes':'dot'},{'at':W('only',84),'pose':'front','eyes':'smug','hop':1},{'at':W('only',88),'pose':'front','eyes':'closed'}])],'panel':{'text':'RUN AWAY','sub':'SKILLS: 1','x':0,'y':2.6,'z':-1.2,'s':.78,'col':'#ff8a3a','at':W('only',84)}})
# --- Dreiecks-Boden ---
shot('strange',cam([-.3,1.7,3.2],[-.1,1.75,2.2],[0,1.55,0],[0,1.6,0],46),[dave(0,0,[('idle',0,None,{})],[F('side','line','oneup'),F('squint','smile','raised',W('strange',92))],[(0,'thinkChin'),(W('strange',92),'pointUp')])],{})
nv=W('floor',103)
shot('floor',cam([.3,1.8,6.2],[.2,7.0,8.4],[0,1.2,0],[0,.2,-5.5],58),[dave(-1.6,.6,[('walk',0,1.3,{'speed':.85,'dir':0}),('lookAround',1.3,nv-1.3,{}),('startle',nv,.8,{'dir':270,'amp':.8}),('lookAround',nv+.9,None,{})],[F('dot','smile','raised'),WOW(nv)],[(0,'auto'),(1.4,'thinkChin'),(nv,'auto')])],{'nav':{'at':nv,'dur':2.0,'c':[-.5,.6]},'fox':[fox([[1.4,-.9]],s=1.35,dir=-1,keys=[{'at':0,'pose':'sit','eyes':'dot'},{'at':.9,'pose':'front','eyes':'dot','hop':1},{'at':1.9,'pose':'sit','eyes':'smug'},{'at':nv+.2,'pose':'stand','eyes':'wide','hop':1}])]})
e=E('bigtri')
shot('bigtri',cam([2.4,1.5,5.2],[-1.6,1.7,5.4],[0,1.2,0],[0,1.2,0],56),[dave(-1.4,0,[('walk',0,e,{'speed':1.4,'dir':0})],[F('side','line','flat'),F('dot','talk-e','raised',.8)],[(0,'shrugPalms'),(1.0,'auto')])],{'camp':False,'nav':NAV})
shot('huge',cam([0,6.5,6.5],[0,12.5,9.5],[0,0,-1],[0,0,-1.5],56),[dave(-1.9,1.0,[('lookAround',0,None,{})],[WOW()],[(0,'raise')])],{'camp':False,'nav':NAV})
a,b_,c=W('stuff',130),W('stuff',131),W('stuff',132)
shot('stuff',cam([-.6,2.6,-9.4],[.4,3.1,-10.8],[0,1.5,-20],[0,1.3,-20.5],60),[dave(0,-17.2,[('lookAround',0,a,{}),('startle',a,.45,{'dir':200,'amp':.6}),('startle',b_+.05,.45,{'dir':0,'amp':.6}),('startle',c+.05,.6,{'dir':180,'amp':.8})],[F('dot','line','flat'),WOW(a),F('squint','frown','angry',c+.5)],[(0,'hip'),(a,'auto')])],{'prop':[{'k':'tent','at':a-.05},{'k':'wall','at':b_-.05},{'k':'barrel','at':c-.05}],'chestAt':None},dust=[puff(a,-3.5,-20.8,1),puff(a+.05,3.6,-21,1),puff(b_,-6,-18.6,.9),puff(b_+.03,6,-18.6,.9),puff(c,-2,-20,.7),puff(c+.05,2.2,-20.4,.7)])
for x in(a,b_,c):ev('stuff',x-.05,'thud')
shot('tiny',cam([0,7.5,-9.5],[.4,6.4,-11],[0,.3,-18.8],[.2,.3,-18.6],56),[dave(-1.2,-16.6,[('lookAround',.1,None,{})],[WOW()],[(0,'shock')])],{'nav':{'at':.05,'dur':1.6,'c':[0,-18.5]},'chestAt':[1.9,-17.6,-.3]})
# --- 100 Meter gegen 100 Dreiecke ---
e=E('meters');n=W('meters',148)
shot('meters',cam([1.2,1.5,6.0],[1.0,1.6,5.4],[.3,1.6,-1],[.3,1.65,-1],54),[dave(-.7,-.3,[('idle',0,None,{})],[F('dot','talk-e','raised'),F('squint','frown','worried',n)],[(0,'point'),(n,'shrugPalms')])],{'camp':False,'meter':{'x':.6,'z':1.4,'L':22,'at':W('meters',146)-.1,'dur':.6},'fox':[fox([[1.45,.2]],s=1.15,dir=-1,keys=K((0,'sit','dot'),(n,'front','smug')))],'panel':{'text':'100 METERS','x':.35,'y':3.0,'z':-1,'ry':.1,'s':.9,'col':'#ffd23f','at':W('meters',146)-.05,'stamp':{'text':'NOPE','at':n}}});ev('meters',W('meters',146)-.1,'zip')
shot('hundred',cam([0,1.9,-10.8],[0,1.7,-11.4],[0,1.5,-17],[0,1.5,-17],54),[],{'nav':NAV,'chestAt':None,'fox':[fox([[0,-15.4]],s=1.6,keys=[{'at':0,'pose':'front','eyes':'dot'},{'at':W('hundred',156),'pose':'front','eyes':'smug','hop':1}])],'panel':{'text':'100','sub':'TRIANGLES','x':0,'y':3.0,'z':-16.5,'s':.8,'col':'#ff5cc4','at':W('hundred',156)-.05}})
e=E('open')
shot('open',cam([-.6,6.8,11.5],[-.2,6.2,8.5],[0,.6,-1],[0,.8,-2],58,'linear'),[dave(-1.6,6.0,[('run',0,e+.3,{'speed':2.2,'dir':275})],[F('dot','grimace','worried')])],{'nav':NAV,'camp':False,'lit':1,'fox':[fox([[0,4.6],[1.6,0],[-1.2,-5]],0,2.1,1.7)],'panel':{'count':[1,3,.2,1.6],'sub':'TRIANGLES','x':0,'y':4.7,'z':-2,'s':1.55,'col':'#ff5cc4'}})
e=E('incamp')
shot('incamp',cam([0,7.6,-8.6],[0,6.6,-10],[0,.7,-18.5],[0,.8,-18.5],56),[],{'nav':NAV,'lit':1,'chestAt':[3.6,-18.4,-.5],'fox':[fox([[-2.4,-14.6],[2.2,-15.0],[1.8,-16.4],[-2.2,-16.4],[-2.0,-17.9],[1.8,-17.9]],.1,1.35,1.6)],'panel':{'count':[4,100,.15,1.4],'sub':'TRIANGLES','x':0,'y':3.9,'z':-21,'s':1.55,'col':'#8dff4a'}});ev('incamp',1.4,'ding')
e=E('straight')
shot('straight',cam([.2,1.5,2.2],[0,1.7,-9.0],[0,.9,-8],[.3,1.0,-19],58,'linear'),[],{'nav':NAV,'lit':1,'chestAt':[1.3,-17.4,-.1],'fox':[fox([[0,-2.2],[.5,-7],[-.2,-12],[.4,-16.2]],0,2.05,1.6)]})
o=W('loot',185)-.15
shot('loot',cam([.7,1.7,-10.8],[1.0,1.5,-12.0],[.9,1.35,-17.4],[1.0,1.3,-17.4],54),[dave(2.3,-16.7,[('idle',0,o,{}),('startle',o,.8,{'dir':270,'amp':.6})],[F('side','line','oneup'),WOW(o)],[(0,'hip'),(o,'auto')])],{'nav':NAV,'chestAt':[1.1,-17.5,0],'chest':{'open':o},'fox':[fox([[-.15,-16.6]],dir=1,s=1.15,keys=K((0,'stand','dot'),(o,'front','wide')))]},'golden-hour')
n=W('planned',190)
shot('planned',cam([.2,1.5,4.6],[.1,1.6,3.8],[0,1.8,0],[0,1.85,0],52),[dave(0,-.3,[('idle',0,None,{})],[F('dot','talk-e','raised'),F('squint','line','flat',n)],[(0,'hip'),(.55,'shrugPalms'),(n+.35,'crossArms')])],{'panel':{'text':'SECRET CODE','x':0,'y':2.95,'z':-1,'s':.95,'col':'#8dff4a','at':.1,'stamp':{'text':'NONE','at':n+.1}}},'golden-hour')
shot('animal',cam([.7,.9,4.2],[.2,.9,3.6],[0,1.25,0],[0,1.3,0],48),[],{'nav':NAV,'camp':False,'fox':[fox([[0,.1]],s=1.55,keys=[{'at':0,'pose':'front','eyes':'wide'},{'at':W('animal',197),'pose':'front','eyes':'closed'},{'at':W('animal',198),'pose':'front','eyes':'dot','hop':1}])],'panel':{'count':[97,100,W('animal',198),W('animal',199)+.3],'sub':'TRIANGLES','x':0,'y':2.55,'z':-1.2,'s':.72,'col':'#ff5cc4','at':W('animal',198)-.1}},'golden-hour')
e=E('guide')
shot('guide',cam([-1.0,1.2,6.0],[-.2,1.2,5.8],[-.3,1.4,-.4],[.8,1.4,-.4],52),[dave(-1.5,-.6,[('walk',0,e+.2,{'speed':1.1,'dir':0})],[GRIN,F('dot','smile','raised',1.3)],[(0,'wave'),(1.2,'thumbsUp')])],{'fox':[fox([[.4,.1],[2.9,.1]],0,2.3,1.2,keys=K((0,None,'dot'),(1.3,None,'wide')))]},'golden-hour')
e=E('foxth')
shot('foxth',cam([.6,.7,5.4],[.9,.7,4.8],[.0,1.4,-.5],[.3,1.4,-.5],56),[dave(-1.4,-1.2,[('run',0,e+.3,{'speed':.95,'dir':20})],[F('happy','shout','raised'),GRIN|{'at':1.0}],[(0,'raise')])],{'fox':[fox([[.3,.6],[1.7,.7]],0,2.2,1.35,keys=K((0,'run','wide')))]},'golden-hour',dust=steps(.3,1.6,.7,.1,1.6,7))
e=E('loop')
shot('loop',{**cam([-4.0,1.15,6.3],[-4.0,1.1,5.8],[-4.0,1.4,0],[-4.0,1.4,0],54),'follow':{'actor':'dave','k':1,'lookK':1,'lag':.05}},[dave(-5.3,0,[('run',0,e+.3,{'speed':3.1,'dir':0})],[GRIN,F('dot','grin','raised',.8)])],{'fox':[fox([[-3.75,.5],[4.9,.5]],0,3.05,1.15,keys=K((0,'run','wide'),(1.2,'run','dot')))]},dust=steps(-4.2,2.2,.5,.1,2.2,8))
# --- Blickrichtung drehen, damit nicht jede Szene denselben Hintergrund hat ---
YAW={'swore':35,'dev':-40,'invest':20,'who':20,'asked':-40,'strange':55,'only':-28,'planned':40,'animal':-35,'running':0,'again2':180,'guide':-30,'foxth':-30,'isnt':30}
for q in SH:
    a=YAW.get(q['id'],0)
    if not a:continue
    c,n=math.cos(math.radians(a)),math.sin(math.radians(a));rot=lambda v:[round(v[0]*c+v[-1]*n,3)]+([v[1]] if len(v)==3 else [])+[round(-v[0]*n+v[-1]*c,3)]
    for k in('from','to','look','lookTo'):q['camera'][k]=rot(q['camera'][k])
    for A in q['actors']:
        A['pos']=rot(A['pos'])
        for m in A['moves']:
            if 'dir' in m:m['dir']-=a
    p=q['state'].get('panel')
    if p:p['x'],p['z']=rot([p['x'],p['z']]);p['ry']=p.get('ry',0)+math.radians(a)
    for f in q['state'].get('fox',[]):f['path']=[rot(v) for v in f['path']]
    for d in q['dust']:d['pos']=rot(d['pos'])
for q in SH:
    if q['id'] in('swore','dev','strange','only','animal','who','hundred','asked','planned','ruin','floor','stuff'):q['capY']=1500 if q['id'] in('floor','stuff') else 1480
# --- Untertitel ---
caps=[];emph=[];i=0
while i<len(V):
    j=i
    while j+1<len(V) and V[j]['text'][-1] not in '.,?:' and len(' '.join(x['text'] for x in V[i:j+2]))<=17 and j-i<3:j+=1
    t=' '.join(x['text'] for x in V[i:j+1]);e=V[j+1]['start'] if j+1<len(V) else DUR
    if t.strip('.,?').lower() in('treasure','nobody did','tents','walls','barrels','triangles','full of gold') or 'triangles' in t.lower():emph.append(len(caps))
    caps.append({'text':t,'start':0 if i==0 else V[i]['start'],'end':min(e,V[j]['end']+.6)});i=j+1
json.dump({'words':caps},open('vo/vo_caps.json','w'),indent=0);json.dump(sorted(EV,key=lambda e:e['t']),open('audio/events.json','w'),indent=0)
O={k:v for k,v in C.items() if k not in('shots','cast','sets','crt','words')}
O.update(slug='skyrim-fox',duration=DUR,wordsFile='vo/vo_caps.json',vo='vo/vo.flac',captions={'y':1330,'emph':emph},cast={'dave':C['cast']['dave']},shots=SH,sets=[{'id':'n','type':'snow','origin':[0,0,0]}])
json.dump(O,open('film.json','w'),indent=1)
L=[s['t1']-s['t0'] for s in SH];assert min(L)>.4 and abs(SH[-1]['t1']-DUR)<1e-6 and DUR>=61;print(len(SH),'Shots, kürzester',round(min(L),2),'längster',round(max(L),2),len(caps),'Untertitel')
