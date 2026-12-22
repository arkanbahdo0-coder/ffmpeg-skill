# Ganzer Film aus den Wortzeiten in vo/vo_words.json -> film.json, vo/vo_caps.json, audio/events.json. Aufruf: python3 make_film.py <Dauer>
import json,sys   # Dauer: 61.9
C=json.load(open('../corrupted-blood/film.json'));V=json.load(open('vo/vo_words.json'))['words'];DUR=float(sys.argv[1])
w=lambda i:V[i]['start']
CUT=[('hook',0),('hook2',6),('knock',11),('opens',17),('nine',22),('valve',29),('dev',36),('stuck',42),('slam',48),('lock',51),('gate',55),('fwd',62),('back',65),('nobody',68),('orig',74),('built',82),('broken',86),('looked',93),('trav',98),('culprit',103),('second',105),('close',111),('hit',118),('bounce',123),('always',127),('why',136),('phys',142),('turns',152),('frac',160),('past',166),('new',174),('less',183),('again',190),('fix',195),('mm',201),('notime',205),('toe',209),('math',212),('loop',217)]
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
    SH.append({'id':i,'set':'n','lighting':lighting,'size':'full','t0':round(T[i],3),'t1':round(T[i]+E(i),3),'noAim':True,'dof':1,'camera':camera,'actors':actors,'state':state,'dust':k.pop('dust',[]),**k})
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
def talk(i,X,faces,poses,panel=None,light='exterior-sunny',moves=None,z=1.2,**s):   # Dave halbnah vor der Wand bei x=X
    shot(i,cam([X+.2,1.55,5.3],[X,1.6,4.7],[X,1.72,0],[X,1.76,0],50),[dave(X,z,moves or IDLE,faces,poses)],{**({'panel':{'x':X,'y':2.92,'z':.6,'s':.82,**panel}} if panel else {}),**s},light);SH[-1]['capY']=1480
GRIN=F('dot','grin','raised');WOW=lambda a=0:F('wide','o','raised',a);SAD=lambda a=0:F('squint','frown','worried',a);MAD=lambda a=0:F('squint','grimace','angry',a)
BT=lambda a=[1.45,.62,-.75],b=[1.15,.5,-.85],l=[-.15,.36,-1.3],fov=46:cam(a,b,l,l,fov)
G,B='golden-hour','blue-hour'
# --- Hook: Tür trifft den Zeh ---
h=max(.35,W('hook',5))
shot('hook',BT([1.75,.75,-.55],[1.2,.5,-.85]),[],{'door':[[0,22],[h,67],[h+.12,58]],'boots':{'ring':h}},dust=[puff(h+.03,-.2,-1.05,.16)])
o=.32
shot('hook2',cam([.9,1.5,5.4],[.6,1.5,4.7],[.25,1.55,0],[.25,1.55,0],52),[dave(.75,1.3,[('idle',0,o,{}),('startle',o,.8,{'dir':60,'amp':.9})],[F('dot','smile','raised'),WOW(o),SAD(o+.75)],[(0,'auto'),(o+.75,'auto')])],{'door':[[0,58],[o,0]],'lock':[[0,0],[o,0],[o+.04,1]]},dust=[puff(o,-.4,.4,.5),puff(o+.03,.4,.4,.5)])
# --- So sollte es sein ---
k=[W('knock',13)+q*.2 for q in range(3)]
shot('knock',cam([.4,1.5,6.6],[.2,1.5,6.2],[.05,1.5,0],[.05,1.5,0],52),[man('guard',-.85,.95,IDLE,[F('side','line','flat')],[(0,'auto')]+[z for q in k for z in((q-.06,'point'),(q+.07,'auto'))]),dave(1.0,1.2,IDLE,[F('side','smile','raised')],[(0,'hip')])],{'door':[[0,0]]})
for q in k:ev('knock',q,'knock')
shot('opens',cam([.7,1.6,6.6],[.4,1.6,5.6],[0,1.45,0],[0,1.4,-1],52),[man('guard',-1.35,.8,IDLE,[F('dot','smile','raised')],[(0,'present')]),dave(.1,2.0,[('idle',0,.45,{}),('walk',.45,None,{'speed':1.5,'dir':270})],[GRIN],[(0,'auto')])],{'door':[[0,0],[.45,115]],'lock':[[0,1],[.05,1],[.09,0]]})
e=E('nine')
shot('nine',cam([.1,2.1,7.2],[0,2.15,6.7],[0,2.2,0],[0,2.25,0],50),[dave(0,1.2,IDLE,[F('happy','grin','raised'),GRIN|{'at':1.2}],[(0,'auto'),(W('nine',26),'thumbsUp')])],{'door':[[0,115]],'lock':[[0,0]],'clock':[[0,.1],[e,1.6]],'panel':{'count':[2004,2013,.1,max(.6,e-.7)],'x':0,'y':2.72,'z':.7,'s':.6,'col':'#8dff4a'}},capY=1480)
# --- 2013 ---
talk('valve',9,[F('dot','talk-e','raised'),WOW(W('valve',33)),GRIN|{'at':W('valve',35)}],[(0,'pointUp'),(W('valve',33),'raise')],{'text':'2013','col':'#9adcf5','at':W('valve',31)-.1,'stamp':{'text':'REBUILT','at':W('valve',33)}})
e=E('dev')
shot('dev',cam([1.4,1.4,6.6],[.9,1.45,6.0],[1.7,1.5,0],[.9,1.5,0],54),[dave(2.9,1.3,[('walk',0,None,{'speed':2.4/max(1,e),'dir':180})],[GRIN],[(0,'auto')])],{'door':[[0,0]],'gate':[[0,0]]})
r=W('stuck',45)
shot('stuck',cam([.7,1.5,5.4],[.6,1.45,4.6],[.4,1.45,0],[.4,1.4,0],52),[dave(.95,1.0,[('idle',0,r,{}),('startle',r,.7,{'dir':20,'amp':.5})],[F('side','line','raised'),WOW(r)],[(0,'auto'),(.1,'thinkChin'),(r,'auto')])],{'door':[[0,0],[r,0]]+[[r+.07*(j+1),(j+1)%2*6] for j in range(9)]})
o=max(.42,W('slam',49)+.1)
shot('slam',cam([.55,1.5,-3.9],[.4,1.45,-3.5],[0,1.35,0],[0,1.35,0],54),[dave(.05,1.0,[('idle',0,o,{})],[F('dot','smile','raised'),WOW(o-.12)],[(0,'wave')])],{'door':[[0,95],[o-.16,80],[o,0]]},dust=[puff(o,-.4,-.4,.5),puff(o+.02,.4,-.4,.5)])
o=W('lock',53)
shot('lock',cam([.3,2.0,3.2],[.1,2.15,2.4],[0,2.3,0],[0,2.42,0],50),[],{'door':[[0,0]],'lock':[[0,0],[o,0],[o+.04,1]]},capY=1480)
o=max(.4,W('gate',56)+.15)
shot('gate',cam([2.6,1.5,6.4],[2.7,1.5,5.7],[2.8,1.55,0],[2.8,1.55,0],54),[dave(1.55,1.3,[('run',0,o,{'speed':1.6,'dir':0}),('startle',o,.8,{'dir':180,'amp':.8})],[F('dot','grimace','worried'),WOW(o),SAD(W('gate',61))],[(0,'auto'),(W('gate',61),'shock')])],{'gate':[[0,0],[o-.28,0],[o,1]]},dust=[puff(o,3.0,.5,.6),puff(o+.02,3.9,.5,.6)])
shot('fwd',cam([.2,1.5,4.8],[.1,1.5,4.2],[0,1.5,0],[0,1.5,0],50),[dave(.05,1.0,[('lookAround',0,None,{})],[SAD(),MAD(.4)],[(0,'raise')])],{'door':[[0,0],[.1,0],[.17,4],[.24,0],[.31,4],[.38,0]]})
shot('back',cam([3.4,1.5,4.9],[3.5,1.5,4.2],[3.5,1.5,0],[3.5,1.5,0],50),[dave(3.5,1.1,[('lookAround',0,None,{})],[F('wide','frown','worried')],[(0,'shock')])],{'gate':[[0,1]]})
talk('nobody',-6.3,[F('side','talk-e','worried'),F('squint','frown','worried',W('nobody',71))],[(0,'thinkChin'),(W('nobody',71),'shrugPalms')],{'text':'DOOR CODE','col':'#fff4de','at':.1,'stamp':{'text':'SAME','at':W('nobody',71)}})
# --- Zurück zu 2004 ---
e=E('orig')
shot('orig',cam([.1,2.1,7.2],[0,2.2,6.4],[0,2.2,0],[0,2.3,0],50),[dave(0,1.2,[('lookAround',0,None,{})],[F('side','line','raised'),WOW(W('orig',81)-.1)],[(0,'hip')])],{'clock':[[0,1.4],[e*.85,0]],'panel':{'text':'2004','sub':'ORIGINAL','x':0,'y':2.78,'z':.7,'s':.6,'col':'#ffd23f','at':W('orig',81)-.1}},G,capY=1480)
shot('built',cam([.6,1.5,5.8],[.5,1.5,5.2],[.45,1.5,0],[.45,1.5,0],52),[dave(1.0,1.1,IDLE,[F('squint','smile','oneup')],[(0,'crossArms')])],{'door':[[0,0]],'lock':[[0,1],[W('built',85),1],[W('built',85)+.04,0]]},G)
o=W('broken',91)
shot('broken',cam([.7,1.5,5.4],[.5,1.5,4.5],[.2,1.45,0],[.2,1.45,0],52),[dave(.95,1.3,[('idle',0,o,{}),('startle',o,.8,{'dir':50,'amp':1})],[GRIN,WOW(o)],[(0,'raise'),(o,'auto')])],{'door':[[0,0],[o*.6,60],[o-.15,60],[o,0]],'lock':[[0,0],[o,0],[o+.04,1]]},G,dust=[puff(o,-.4,.4,.5),puff(o+.03,.4,.4,.5)])
talk('looked',9,[F('side','line','worried'),F('squint','frown','worried',.7)],[(0,'thinkChin')],{'text':'BUG','col':'#ff5cc4','at':W('looked',97)-.05},G)
e=E('trav')
shot('trav',cam([.6,2.5,4.6],[.1,3.1,2.9],[0,3.1,0],[0,3.35,0],50),[],{'clock':[[0,2.2],[e,0]],'panel':{'text':'TIME TRAVEL?','x':0,'y':2.86,'z':.6,'s':.4,'col':'#ff5cc4','at':W('trav',101)-.1}},G,capY=1480)
# --- Der Schuldige ---
shot('culprit',cam([-.1,1.5,6.2],[-.1,1.5,5.0],[-.2,1.45,0],[-.2,1.4,0],52),[dave(-1.0,1.1,IDLE,[F('side','line','angry')],[(0,'point')])],{'door':[[0,0],[E('culprit'),38]],'lock':[[0,0]]},B)
o=W('second',107)
shot('second',cam([2.3,1.5,-2.9],[1.9,1.45,-2.8],[-.2,1.4,-1.5],[-.2,1.4,-1.5],56),[man('guard2',-.05,-1.75,[('idle',0,o,{}),('startle',o,.7,{'dir':290,'amp':.4})],[F('side','line','flat'),WOW(o),F('side','smile','worried',o+.8)],[(0,'auto'),(o+.8,'wave')])],{'door':[[0,35],[E('second'),45]],'lock':[[0,0]]},B)
shot('close',cam([1.0,1.5,-.35],[.75,1.25,-.5],[-.2,.12,-1.2],[-.2,.12,-1.2],52),[],{'door':[[0,20]],'arc':.1,'boots':{'ring':W('close',116)}},B)
h=W('hit',122)-.22
shot('hit',BT(),[],{'door':[[0,15],[h-.3,25],[h,67],[h+.1,60]],'boots':{'ring':h}},B,dust=[puff(h+.03,-.2,-1.05,.16)])
o=W('bounce',124)
shot('bounce',cam([.6,1.5,5.8],[.5,1.5,5.0],[.4,1.5,0],[.4,1.6,0],52),[dave(.98,1.1,[('idle',0,o,{}),('startle',o,.7,{'dir':30,'amp':.7})],[F('side','o','raised'),WOW(o)])],{'door':[[0,67],[o,0]],'lock':[[0,0],[W('bounce',126),0],[W('bounce',126)+.04,1]]},B,dust=[puff(o,-.4,.4,.5)])
shot('always',cam([.95,.45,-.5],[.7,.4,-.6],[-.15,.36,-1.35],[-.15,.36,-1.35],50),[],{'door':[[0,0]],'boots':{'ring':W('always',129),'rot':[[0,0],[1.0,0],[1.2,9],[1.4,0]]},'panel':{'text':'SINCE 2004','x':-.1,'y':.72,'z':-1.3,'ry':.8,'s':.2,'col':'#ffd23f','at':W('always',131)}},B)
talk('why',-6.3,[F('wide','talk-e','raised'),SAD(.9)],[(0,'shrugPalms')],{'text':'WHY?','col':'#ffd23f','at':W('why',137)},B)
# --- Physik ---
shot('phys',cam([2.4,1.6,-2.8],[2.1,1.6,-2.7],[-.2,1.65,-1.4],[-.2,1.7,-1.4],58),[man('guard2',.1,-1.75,[('idle',0,.8,{}),('startle',.8,.7,{'dir':0,'amp':.4}),('lookAround',1.6,None,{})],[F('side','line','flat'),WOW(.8),F('dot','smile','oneup',1.6)],[(0,'auto')])],{'door':[[0,0],[.75,40],[1.3,20],[1.9,45],[2.6,30]],'lock':[[0,0]],'panel':{'text':'REAL PHYSICS','x':-.3,'y':2.55,'z':-1.4,'ry':2.1,'s':.6,'col':'#9adcf5','at':W('phys',149)-.05}},capY=1480)
h=W('turns',156);t=W('turns',159)
shot('turns',BT([1.35,1.0,-.45],[1.1,.9,-.6]),[],{'door':[[0,10],[h-.35,25],[h,67],[t,69]],'boots':{'rot':[[h,0],[t+.15,16]],'wedge':True}},dust=[puff(h+.03,-.2,-1.05,.16)])
shot('frac',cam([.9,1.5,-.35],[.65,1.25,-.6],[-.15,.1,-1.3],[-.15,.1,-1.25],46),[],{'door':[[0,69]],'boots':{'rot':[[0,14],[.6,18]],'wedge':True},'panel':{'text':'TINY TURN','x':-.17,'y':.52,'z':-1.2,'ry':.8,'s':.165,'col':'#ff3fa8','at':W('frac',162)-.05}})
o=W('past',170)
shot('past',cam([.6,1.6,6.4],[.3,1.55,5.2],[0,1.45,0],[0,1.35,-1],52),[dave(.75,1.9,[('idle',0,o,{}),('walk',o,None,{'speed':1.7,'dir':245})],[F('side','smile','raised'),GRIN|{'at':o}],[(0,'auto'),(.1,'thumbsUp'),(o,'auto')])],{'door':[[0,60],[o,69],[o+.55,115]],'lock':[[0,0]]})
talk('new',9,[F('dot','talk-e','raised'),F('squint','frown','worried',W('new',181))],[(0,'holdUp'),(W('new',181),'thinkChin')],{'text':'OLD MATH','col':'#8dff4a','at':.1,'stamp':{'text':'NEW','at':W('new',180)}})
shot('less',cam([.9,1.5,-.35],[.7,1.3,-.55],[-.15,.1,-1.3],[-.15,.1,-1.25],46),[],{'door':[[0,30],[W('less',185),67]],'boots':{'rot':[[W('less',185),0],[W('less',188),6]],'wedge':True}})
o=W('again',193)
shot('again',cam([.5,1.5,-3.9],[.4,1.45,-3.4],[0,1.35,0],[0,1.35,0],54),[dave(.05,1.0,[('idle',0,None,{})],[GRIN,F('wide','grimace','worried',o-.2)],[(0,'raise')])],{'door':[[0,67],[o-.12,62],[o,0]],'lock':[[0,0],[o,0],[o+.04,1]]},dust=[puff(o,-.4,-.4,.5)])
# --- Lösung ---
o=W('fix',198)
shot('fix',cam([.25,1.6,.2],[.2,1.6,.35],[.15,1.45,-3],[.15,1.45,-3],60),[man('guard2',-.45,-3.1,[('idle',0,o,{}),('startle',o,.7,{'dir':180,'amp':.5})],[F('side','line','flat'),WOW(o)]),dave(.75,-3.0,[('idle',0,None,{})],[F('squint','smile','oneup'),MAD(o-.1),GRIN|{'at':o+.5}],[(0,'thinkChin'),(o-.1,'point')])],{'door':[[0,115]],'lock':[[0,0]]})
o=W('mm',203)
shot('mm',cam([1.2,1.1,-.6],[.95,.95,-.75],[-.05,.25,-1.35],[-.05,.25,-1.35],46),[],{'door':[[0,20]],'boots':{'back':[[.1,0],[o,.09]]},'ruler':.05,'panel':{'text':'1 MM','x':-.07,'y':.61,'z':-1.33,'ry':1.05,'s':.155,'col':'#8dff4a','at':o-.05}})
talk('notime',9,[F('dot','talk-e','raised'),GRIN|{'at':W('notime',206)+.3}],[(0,'crossArms')],{'text':'TIME TRAVEL','col':'#ff5cc4','stamp':{'text':'NOPE','at':W('notime',206)}},G)
shot('toe',cam([.8,.4,-.6],[.62,.36,-.75],[-.17,.2,-1.2],[-.17,.18,-1.2],44),[],{'door':[[0,0]],'boots':{'ring':W('toe',211)-.1,'rot':[[0,0],[.25,0],[.4,8],[.55,0]]}},G)
shot('math',cam([.4,1.6,6.2],[.2,1.55,5.4],[0,1.45,0],[0,1.4,-1],52),[man('guard',-1.35,.8,IDLE,[F('side','smile','raised')],[(0,'present')]),dave(.2,1.9,[('walk',0,None,{'speed':1.2,'dir':268})],[F('happy','grin','raised')],[(0,'thumbsUp'),(.8,'auto')])],{'door':[[0,80],[.3,115]],'lock':[[0,0]]},G)
shot('loop',BT([1.95,.82,-.5],[1.75,.75,-.55]),[],{'door':[[0,0],[E('loop'),22]],'boots':{'rot':[[.3,0],[.5,8],[.7,0],[.9,8],[1.1,0]]}})
for q in SH:
    if q['id'] in('hook','close','hit','always','turns','frac','less','mm','toe','loop'):q['capY']=1500
    if q['id']=='trav':q['capY']=1570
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
O.update(slug='hl2-toe',duration=DUR,wordsFile='vo/vo_caps.json',vo='vo/vo.flac',captions={'y':1330,'emph':emph},cast={'dave':C['cast']['dave'],'guard':G1,'guard2':G2},shots=SH,sets=[{'id':'n','type':'station','origin':[0,0,0]}])
json.dump(O,open('film.json','w'),indent=1)
L=[s['t1']-s['t0'] for s in SH];print(len(SH),'Shots, kürzester',round(min(L),2),'längster',round(max(L),2),len(caps),'Untertitel');assert min(L)>.4 and abs(SH[-1]['t1']-DUR)<1e-6 and DUR>=61
