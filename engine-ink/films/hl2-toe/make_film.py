# Ganzer Film aus den Wortzeiten in vo/vo_words.json -> film.json, vo/vo_caps.json, audio/events.json. Aufruf: python3 make_film.py <Dauer>
import json,sys   # Dauer: 61.9
C=json.load(open('../corrupted-blood/film.json'));V=json.load(open('vo/vo_words.json'))['words'];DUR=float(sys.argv[1])
w=lambda i:V[i]['start']
CUT=[('hook',0),('zeh',3),('hook2',6),('knock',11),('nine',22),('valve',29),('dev',36),('slam',45),('gate',55),('trapped',62),('nobody',68),('orig',74),('broken',86),('trav',93),('second',103),('close',111),('hit',118),('always',127),('why',136),('phys',142),('turns',152),('past',166),('new',174),('less',183),('fix',195),('mm',201),('notime',205),('math',212),('loop',217)]
T={k:max(0,round((w(i)-.07)*30)/30) for k,i in CUT};KS=[k for k,_ in CUT];SH=[];EV=[]
E=lambda s:(T[KS[KS.index(s)+1]] if KS.index(s)+1<len(KS) else DUR)-T[s]
W=lambda s,i:w(i)-T[s]
ev=lambda s,at,k:EV.append({'t':round(T[s]+at,3),'k':k})
def cam(a,b,l,m,fov=50,ease='ios',**k):return {'from':a,'to':b,'look':l,'lookTo':m,'fov':fov,'ease':ease,**k}
def F(eyes='dot',mouth='smile',brows='raised',at=0):return {'at':at,'eyes':eyes,'mouth':mouth,'brows':brows}
def man(id,x,z,moves,faces,poses=None,**k):return {'id':id,'pos':[x,0,z],'moves':[{'move':m,'at':a,**({'dur':d} if d else {}),**q} for m,a,d,q in moves],'faces':faces,**({'poses':[{'at':a,'pose':p,'frames':4} for a,p in poses]} if poses else {}),**k}
dave=lambda *a,**k:man('dave',*a,**k)
IDLE=[('idle',0,None,{})]
def shot(i,camera,actors,state,lighting='exterior-sunny',**k):
    SH.append({'id':i,'set':k.pop('set','n'),'lighting':lighting,'size':'full','t0':round(T[i],3),'t1':round(T[i]+E(i),3),'noAim':True,'dof':1,'camera':camera,'actors':actors,'state':state,'dust':k.pop('dust',[]),**k})
    sh=[];D=state.get('door',[])
    for (a,p),(b,q) in zip(D,D[1:]):
        if b>E(i):continue
        if q==0 and p>=30:ev(i,b,'slam');sh.append({'at':b,'amp':.07,'dur':.35})
        elif q==67 and p<67:ev(i,b,'hit');sh.append({'at':b,'amp':.045,'dur':.3})
        elif q>90:ev(i,a,'swing')
        elif p==0 and q<10:ev(i,a,'rattle')
    L=state.get('lock',[])
    for (a,p),(b,q) in zip(L,L[1:]):
        if p!=q:ev(i,b,'lock' if q else 'unlock')
    g=state.get('gate',[])
    for (a,p),(b,q) in zip(g,g[1:]):
        if q>p:ev(i,b,'gate');sh.append({'at':b,'amp':.07,'dur':.4})
    if state.get('clock'):ev(i,.05,'clock')
    P=state.get('panel')
    if P:
        ev(i,P.get('at',0),'pop')
        if P.get('stamp'):ev(i,P['stamp']['at'],'stamp');sh.append({'at':P['stamp']['at'],'amp':.05,'dur':.4})
    if state.get('ruler') is not None:ev(i,state['ruler'],'zip')
    if (state.get('boots') or {}).get('ring') is not None:ev(i,state['boots']['ring'],'ring')
    if sh:camera['shake']=sh
puff=lambda at,x,z,s=.5:{'at':round(at,3),'pos':[x,.1,z],'size':s,'n':8,'dur':.7,'color':'#f4e8d0','seed':int(at*97)%50+3,'opacity':1}
def buero(i,faces,poses,state,moves=None,cam_=None):   # Dave im Entwicklerbüro, Wandbildschirm links
    P=state.get('panel')
    if P:state['panel']={'x':-.12,'y':2.42,'z':-.5,'s':.5,**P}
    shot(i,cam_ or cam([.35,1.6,3.0],[.05,1.55,2.35],[-.1,1.55,-1],[-.12,1.6,-1],56),[dave(.42,-.75,moves or IDLE,faces,poses)],state,'toy-interior',set='o',capY=1500)
GRIN=F('dot','grin','raised');WOW=lambda a=0:F('wide','o','raised',a);SAD=lambda a=0:F('squint','frown','worried',a);MAD=lambda a=0:F('squint','grimace','angry',a)
BT=lambda a=[1.45,.62,-.75],b=[1.15,.5,-.85],l=[-.15,.36,-1.3],fov=46:cam(a,b,l,l,fov)
G,B='golden-hour','blue-hour'
# --- Hook: Dave rennt los, Tür knallt zu, Zeh, Spiel kaputt ---
RUN=lambda z,d:dave(0,z,[('run',0,d,{'speed':1.9,'dir':270}),('startle',d,.7,{'dir':90,'amp':.8})],[F('wide','grimace','worried'),WOW(d)],[(0,'raise')])
o=.8
shot('hook',cam([.3,1.4,-2.5],[.2,1.4,-2.1],[0,1.35,0],[0,1.35,0],56),[RUN(1.75,o-.1)],{'door':[[0,95],[o-.3,80],[o,0]],'lock':[[0,0]]},dust=[puff(o,-.4,-.4,.6),puff(o+.02,.4,-.4,.6)])
h=max(.25,W('zeh',5))
shot('zeh',cam([1.35,.55,-.7],[.78,.34,-.82],[-.15,.32,-1.25],[-.17,.2,-1.17],46,'lin'),[],{'door':[[0,35],[h-.1,48],[h,67],[h+.1,60]],'boots':{'ring':h,'rot':[[h,0],[h+.06,14],[h+.16,0]]}},dust=[puff(h+.03,-.2,-1.05,.2)])
o=.3
shot('hook2',cam([.2,1.5,5.0],[.1,1.6,5.6],[0,1.6,0],[0,1.75,0],54),[dave(0,1.2,[('startle',0,o,{'dir':90,'amp':.6}),('fall',o,1.0,{'dir':0})],[F('wide','grimace','worried')],[(0,'auto')])],{'door':[[0,40],[o,0]],'lock':[[0,0],[o,0],[o+.04,1]],'panel':{'text':'GAME','x':0,'y':2.75,'z':.8,'s':.85,'col':'#fff4de','stamp':{'text':'BROKEN','at':W('hook2',7)}}},dust=[puff(o,-.4,.4,.6),puff(o+.03,.4,.4,.6)],capY=1250)
# --- So sollte es sein ---
k=[W('knock',13)+q*.2 for q in range(3)];o=W('knock',18)-.1
shot('knock',cam([.4,1.5,6.7],[.1,1.5,5.4],[.05,1.5,0],[0,1.45,0],52),[man('guard',-.95,.95,IDLE,[F('side','line','flat'),F('dot','smile','raised',o)],[(0,'auto')]+[z for q in k for z in((q-.06,'point'),(q+.07,'auto'))]+[(o,'present')]),dave(.95,1.5,[('idle',0,o+.3,{}),('walk',o+.3,None,{'speed':1.6,'dir':218})],[F('side','smile','raised'),GRIN|{'at':o}],[(0,'hip'),(o+.2,'auto')])],{'door':[[0,0],[o,0],[o+.5,115]],'lock':[[0,1],[o-.05,1],[o,0]]})
for q in k:ev('knock',q,'knock')
e=E('nine')
shot('nine',cam([.1,2.1,7.2],[0,2.15,6.3],[0,2.2,0],[0,2.25,0],50),[dave(0,1.2,[('idle',0,.9,{}),('lookAround',.9,1.0,{}),('idle',1.9,None,{})],[F('happy','grin','raised'),GRIN|{'at':1.0}],[(0,'auto'),(W('nine',26),'thumbsUp')])],{'door':[[0,115]],'lock':[[0,0]],'clock':[[0,.1],[e,2.6]],'panel':{'count':[2004,2013,.1,max(.6,e-.7)],'x':0,'y':2.72,'z':.7,'s':.6,'col':'#8dff4a'}},capY=1480)
# --- 2013, im Büro ---
n=W('valve',33)
buero('valve',[F('dot','talk-e','raised'),WOW(n),GRIN|{'at':W('valve',35)}],[(0,'pointUp'),(n,'raise')],{'game':[[0,1]],'lock':[[0,0]],'panel':{'text':'2013','col':'#9adcf5','at':W('valve',31)-.1,'stamp':{'text':'REBUILT','at':n}}})
o=W('dev',43)-.1
buero('dev',[F('side','smile','raised'),WOW(o),SAD(o+.8)],[(0,'thumbsUp'),(1.0,'auto'),(o,'shock')],{'game':[[0,0],[.9,0],[1.5,.9],[o-.12,.9],[o,0]],'lock':[[0,0],[o,0],[o+.03,1]]},[('idle',0,1.0,{}),('lookAround',1.0,o-1.0,{'dir':180}),('startle',o,.8,{'dir':0,'amp':.5})],cam([.4,1.6,3.0],[.05,1.6,2.2],[-.1,1.55,-1],[-.05,1.55,-1.2],58));ev('dev',o,'slam')
r=.05;o=W('slam',49)+.12;l=W('slam',53)
shot('slam',cam([.75,1.5,5.6],[.6,1.65,4.7],[.4,1.45,0],[.45,1.75,0],52),[dave(1.0,1.1,[('idle',0,o,{}),('startle',o,.8,{'dir':20,'amp':.9}),('lookAround',o+.9,None,{})],[F('side','o','worried'),WOW(o),SAD(l)],[(0,'auto')])],{'door':[[0,30]]+[[r+.09*(j+1),(38 if j%2 else 22)] for j in range(max(4,int((o-.25)/.09)))]+[[o-.1,45],[o,0]],'lock':[[0,0],[l,0],[l+.04,1]]},dust=[puff(o,-.4,.4,.5),puff(o+.03,.4,.4,.5)]);ev('slam',.05,'rattle')
o=max(.4,W('gate',56)+.15)
shot('gate',cam([2.6,1.5,6.4],[2.7,1.5,5.4],[2.8,1.55,0],[2.8,1.55,0],54),[dave(1.55,1.3,[('run',0,o,{'speed':1.6,'dir':0}),('startle',o,.8,{'dir':180,'amp':.8}),('lookAround',o+.8,None,{})],[F('dot','grimace','worried'),WOW(o),SAD(W('gate',61))],[(0,'auto')])],{'gate':[[0,0],[o-.28,0],[o,1]]},dust=[puff(o,3.0,.5,.6),puff(o+.02,3.9,.5,.6)])
e=E('trapped');o=W('trapped',65)-.15
shot('trapped',cam([.3,1.5,5.0],[3.2,1.5,5.0],[.1,1.5,0],[3.2,1.5,0],52),[dave(.15,1.0,[('lookAround',0,o,{}),('run',o,.7,{'speed':4.4,'dir':0}),('idle',o+.7,None,{})],[SAD(),F('wide','grimace','worried',o),F('wide','frown','worried',o+.7)],[(0,'raise'),(o,'auto'),(o+.7,'shock')])],{'door':[[0,0],[.1,0],[.17,4],[.24,0],[.31,4],[.38,0]],'gate':[[0,1]]})
n=W('nobody',71)
buero('nobody',[F('side','talk-e','worried'),F('squint','frown','worried',n)],[(0,'thinkChin'),(n,'shrugPalms')],{'game':[[0,0]],'panel':{'text':'DOOR CODE','col':'#fff4de','at':.1,'stamp':{'text':'SAME','at':n}}})
# --- Zurück zu 2004 ---
n=W('orig',81)-.1;q=W('orig',85)
buero('orig',[F('side','line','raised'),WOW(n),F('squint','smile','oneup',n+.6)],[(0,'hip'),(n,'raise'),(n+.8,'crossArms')],{'clock':[[0,27],[n,4]],'game':[[0,0],[q-.1,0],[q+.3,.9]],'lock':[[0,1],[q-.1,1],[q,0]],'panel':{'text':'2004','sub':'ORIGINAL','col':'#ffd23f','at':n}},[('lookAround',0,1.2,{'dir':180}),('idle',1.2,None,{})],cam([.05,1.65,2.3],[.3,1.6,2.9],[-.08,1.6,-1.2],[-.1,1.55,-1],58));ev('orig',.05,'clock')
o=W('broken',91)
shot('broken',cam([.7,1.5,5.7],[.6,1.5,5.1],[.4,1.45,0],[.45,1.45,0],52),[dave(.95,1.3,[('idle',0,o,{}),('startle',o,.8,{'dir':50,'amp':1})],[GRIN,WOW(o)],[(0,'raise'),(o,'auto')])],{'door':[[0,0],[o*.6,60],[o-.15,60],[o,0]],'lock':[[0,0],[o,0],[o+.04,1]]},G,dust=[puff(o,-.4,.4,.5),puff(o+.03,.4,.4,.5)])
e=E('trav');n=W('trav',99)
shot('trav',cam([.4,1.7,5.8],[.1,1.9,5.5],[0,1.95,0],[0,2.15,0],54),[dave(0,1.2,[('idle',0,.7,{}),('lookAround',.7,None,{})],[F('side','line','worried'),WOW(n)],[(0,'thinkChin')])],{'clock':[[0,.42],[.9,.3],[e,-2.6]],'panel':{'text':'TIME TRAVEL?','x':0,'y':2.76,'z':.6,'s':.55,'col':'#ff5cc4','at':W('trav',101)-.1}},G,capY=1570)
# --- Der Schuldige ---
o=W('second',107)-.1
shot('second',cam([1.6,1.5,-2.7],[2.0,1.45,-2.8],[-.5,1.35,.3],[-.2,1.4,-1.5],56),[man('guard2',-.05,-1.75,[('idle',0,o,{}),('startle',o,.7,{'dir':290,'amp':.4}),('lookAround',o+.8,None,{})],[F('side','line','flat'),WOW(o),F('side','smile','worried',o+.8)],[(0,'auto'),(o+.8,'wave')])],{'door':[[0,8],[o-.2,42],[E('second'),46]],'lock':[[0,0]]},B)
shot('close',cam([1.0,1.5,-.35],[.7,1.1,-.55],[-.2,.12,-1.2],[-.2,.12,-1.2],52),[],{'door':[[0,20]],'arc':.1,'boots':{'ring':W('close',116)}},B)
h=W('hit',122)-.1;o=W('hit',124);l=W('hit',126)
shot('hit',cam([1.45,.62,-.75],[1.75,1.0,-1.9],[-.15,.36,-1.3],[-.35,1.0,-.4],50),[],{'door':[[0,12],[h-.3,25],[h,67],[o-.12,62],[o+.12,0]],'boots':{'ring':h},'lock':[[0,0],[l,0],[l+.04,1]]},B,dust=[puff(h+.03,-.2,-1.05,.16),puff(o+.12,-.3,-.35,.4)])
shot('always',cam([.95,.45,-.5],[.7,.4,-.6],[-.15,.36,-1.35],[-.15,.36,-1.35],50),[],{'door':[[0,0]],'boots':{'ring':W('always',129),'rot':[[0,0],[.5,0],[.65,9],[.8,0],[1.5,0],[1.65,9],[1.8,0]]},'panel':{'text':'SINCE 2004','x':-.1,'y':.72,'z':-1.3,'ry':.8,'s':.2,'col':'#ffd23f','at':W('always',131)}},B)
buero('why',[F('wide','talk-e','raised'),SAD(.9)],[(0,'shrugPalms'),(1.1,'scratch')],{'game':[[0,0],[.3,.9],[.8,.9],[.95,0]],'panel':{'text':'WHY?','col':'#ffd23f','at':W('why',137)}})
# --- Physik ---
shot('phys',cam([2.4,1.6,-2.8],[2.1,1.6,-2.7],[-.2,1.65,-1.4],[-.2,1.7,-1.4],58),[man('guard2',.1,-1.75,[('idle',0,.8,{}),('startle',.8,.7,{'dir':0,'amp':.4}),('lookAround',1.6,None,{})],[F('side','line','flat'),WOW(.8),F('dot','smile','oneup',1.6)],[(0,'auto')])],{'door':[[0,0],[.75,40],[1.3,20],[1.9,45],[2.6,30]],'lock':[[0,0]],'panel':{'text':'REAL PHYSICS','x':-.3,'y':2.55,'z':-1.4,'ry':2.1,'s':.6,'col':'#9adcf5','at':W('phys',149)-.05}},capY=1480)
h=W('turns',156);t=W('turns',159)
shot('turns',cam([1.35,.8,-.5],[.68,1.25,-.58],[-.15,.36,-1.3],[-.15,.12,-1.25],46),[],{'door':[[0,10],[h-.35,25],[h,67],[t,69]],'boots':{'rot':[[h,0],[t+.15,14],[W('turns',165),18]],'wedge':True},'panel':{'text':'TINY TURN','sub':'NOT TO SCALE','x':-.17,'y':.52,'z':-1.2,'ry':.8,'s':.165,'col':'#ff3fa8','at':W('turns',162)-.05}},dust=[puff(h+.03,-.2,-1.05,.16)])
o=W('past',170)
shot('past',cam([.6,1.6,6.4],[.3,1.55,5.2],[0,1.45,0],[0,1.35,-1],52),[dave(.75,1.9,[('idle',0,o,{}),('walk',o,None,{'speed':1.7,'dir':245})],[F('side','smile','raised'),GRIN|{'at':o}],[(0,'auto'),(.1,'thumbsUp'),(o,'auto')])],{'door':[[0,60],[o,69],[o+.55,115]],'lock':[[0,0]]})
n=W('new',181)
buero('new',[F('dot','talk-e','raised'),F('squint','frown','worried',n)],[(0,'present'),(W('new',180),'thinkChin')],{'game':[[0,.9],[n,.9],[n+.2,.4],[n+.4,.6]],'lock':[[0,0]],'panel':{'text':'OLD MATH','col':'#8dff4a','at':.1,'stamp':{'text':'NEW','at':W('new',180)}}})
h=W('less',185);o=W('less',193)
shot('less',cam([.9,1.5,-.35],[1.75,1.05,-1.9],[-.15,.1,-1.3],[-.35,1.0,-.4],50,'ios'),[],{'door':[[0,30],[h,67],[o-.12,66],[o+.12,0]],'boots':{'rot':[[h,0],[W('less',188),5]],'wedge':True},'lock':[[0,0],[o+.12,0],[o+.16,1]]},dust=[puff(h+.03,-.2,-1.05,.16),puff(o+.12,-.3,-.35,.4)])
# --- Lösung ---
o=W('fix',198)
shot('fix',cam([.25,1.6,.2],[.2,1.6,.35],[.15,1.45,-3],[.15,1.45,-3],60),[man('guard2',.75,-3.1,[('idle',0,o,{}),('startle',o,.7,{'dir':0,'amp':.5})],[F('side','line','flat'),WOW(o)]),dave(-.45,-3.0,[('idle',0,None,{})],[F('squint','smile','oneup'),MAD(o-.1),GRIN|{'at':o+.5}],[(0,'thinkChin'),(o-.1,'point')])],{'door':[[0,115]],'lock':[[0,0]]})
o=W('mm',203)
shot('mm',cam([1.2,1.1,-.6],[.95,.95,-.75],[-.05,.25,-1.35],[-.05,.25,-1.35],46),[],{'door':[[0,20]],'boots':{'back':[[.1,0],[o,.09]]},'ruler':.05,'panel':{'text':'1 MM','sub':'NOT TO SCALE','x':-.07,'y':.61,'z':-1.33,'ry':1.05,'s':.155,'col':'#8dff4a','at':o-.05}})
n=W('notime',206)
buero('notime',[F('dot','talk-e','raised'),GRIN|{'at':n+.3},F('squint','smile','oneup',W('notime',209))],[(0,'crossArms'),(W('notime',209),'pointUp')],{'game':[[0,0],[n+.2,0],[n+.8,.9]],'lock':[[0,1],[n+.2,1],[n+.25,0]],'panel':{'text':'TIME TRAVEL','col':'#ff5cc4','stamp':{'text':'NOPE','at':n}}})
shot('math',cam([.4,1.6,6.2],[.2,1.55,5.4],[0,1.45,0],[0,1.4,-1],52),[man('guard',-1.0,.8,IDLE,[F('side','smile','raised')],[(0,'present')]),dave(.2,1.9,[('walk',0,None,{'speed':1.2,'dir':268})],[F('happy','grin','raised')],[(0,'thumbsUp'),(.8,'auto')])],{'door':[[0,80],[.3,115]],'lock':[[0,0]]},G)
e=E('loop')
shot('loop',cam([.7,1.4,-3.7],[.3,1.4,-2.5],[0,1.35,0],[0,1.35,0],56),[dave(0,6.2,[('run',0,e+.3,{'speed':4.45/e,'dir':270})],[GRIN,F('wide','grimace','worried',e-.3)],[(0,'wave'),(e-.35,'raise')])],{'door':[[0,115],[e,95]],'lock':[[0,0]]})
for q in SH:
    if q['id'] in('zeh','close','hit','always','turns','less','mm'):q['capY']=1500
# --- Untertitel ---
caps=[];emph=[];i=0
while i<len(V):
    j=i
    while j+1<len(V) and V[j]['text'][-1] not in '.,?:' and len(' '.join(x['text'] for x in V[i:j+2]))<=17 and j-i<3:j+=1
    t=' '.join(x['text'] for x in V[i:j+1]);e=V[j+1]['start'] if j+1<len(V) else DUR
    if any(q in t.lower() for q in('half-life','toe','millimeter','back in time','locked','time travel','got stuck')):emph.append(len(caps))
    caps.append({'text':t,'start':0 if i==0 else V[i]['start'],'end':min(e,V[j]['end']+.6)});i=j+1
json.dump({'words':caps},open('vo/vo_caps.json','w'),indent=0);json.dump(sorted(EV,key=lambda e:e['t']),open('audio/events.json','w'),indent=0)
G1={"name":"Guard","body":"human","color":"#2c3c78","pants":"#22284a","skin":"#c98d62","shoes":"#2a2430","hair":{"style":"short","color":"#1c1614"},"hat":{"type":"cap","color":"#2c3c78","band":"#ffc62e"},"extras":{"badge":True}}
G2={**G1,"name":"Second guard","skin":"#f0bd90","hair":{"style":"short","color":"#b5652a"},"extras":{"badge":True,"mustache":True}}
O={k:v for k,v in C.items() if k not in('shots','cast','sets','crt','words')}
O.update(slug='hl2-toe',duration=DUR,wordsFile='vo/vo_caps.json',vo='vo/vo.flac',captions={'y':1330,'emph':emph},cast={'dave':C['cast']['dave'],'guard':G1,'guard2':G2},shots=SH,sets=[{'id':'n','type':'station','origin':[0,0,0]},{'id':'o','type':'napoffice','origin':[0,0,200],'opts':{'dev':True}}])
json.dump(O,open('film.json','w'),indent=1)
L=[s['t1']-s['t0'] for s in SH];print(len(SH),'Shots, kürzester',round(min(L),2),'längster',round(max(L),2),len(caps),'Untertitel');assert min(L)>.4 and abs(SH[-1]['t1']-DUR)<1e-6 and DUR>=61
