# Ganzer Film aus den Wortzeiten in vo/vo_words.json -> film.json, vo/vo_caps.json, audio/events.json. Aufruf: python3 make_film.py
import json
C=json.load(open('../corrupted-blood/film.json'));V=json.load(open('vo/vo_words.json'))['words'];DUR=63.0
V[94]['start']=28.85;V[93]['end']=28.6;V[189]['start']=54.55   # Whisper verfehlt "Poles."
w=lambda i:V[i]['start']
CUT=[('hook',0),('again',10),('walk',17),('park',23),('luck',28),('shoes',34),('myth',40),('dumb',46),('spawn',51),('check',64),('slow',72),('scan',76),('skinny',88),('wasnt',96),('drop',100),('tower',110),('knew',130),('speed',137),('remove',141),('then',153),('bug',164),('wrong',169),('peak',178),('phone',189),('alive',203),('loop',214)]
T={k:max(0,round((w(i)-.07)*30)/30) for k,i in CUT};T['phone']=54.5;KS=[k for k,_ in CUT];SH=[];EV=[]
def fire(at,x,y,z,s=1):  # Feuer innen hell, dann orange, dann dunkler Rauch
    d=lambda a,dy,size,n,dur,c,seed:{'at':round(at+a,3),'pos':[x,y+dy*s,z],'size':size*s,'n':n,'dur':dur,'color':c,'seed':seed,'opacity':1}
    return [d(.12,1.5,2.1,13,3.0,'#8d7488',9),d(.05,.5,1.9,12,1.7,'#ff9a2e',5),d(0,.2,1.3,10,1.2,'#fff07a',7)]
def poof(at,x,y,z,s=.7):return [{'at':round(at,3),'pos':[x,y-.3,z],'size':s,'n':10,'dur':.8,'color':'#fff4de','seed':31,'opacity':1}]
def ev(shot,at,kind):EV.append({'t':round(T[shot]+at,3),'k':kind})
def cam(a,b,l,m,fov=50,ease='ios',**k):return {'from':a,'to':b,'look':l,'lookTo':m,'fov':fov,'ease':ease,**k}
def F(eyes='dot',mouth='smile',brows='raised',at=0):return {'at':at,'eyes':eyes,'mouth':mouth,'brows':brows}
def dave(x,z,moves,faces,poses=None,**k):return {'id':'dave','pos':[x,0,z],'moves':[{'move':m,'at':a,**({'dur':d} if d else {}),**q} for m,a,d,q in moves],'faces':faces,**({'poses':[{'at':a,'pose':p,'frames':5} for a,p in poses]} if poses else {}),**k}
shake=lambda at,amp=.13:[{'at':at,'amp':amp,'dur':.6}]
def shot(i,camera,actors,state=None,dust=(),booms=(),**k):
    n=KS.index(i);t0=T[i];t1=T[KS[n+1]] if n+1<len(KS) else DUR
    st={'sign':False,**(state or {})};d=list(dust)
    if booms:
        st['boom']=[{'at':b[0],'pos':b[1],'size':b[2]} for b in booms];camera['shake']=[s for b in booms for s in shake(b[0],.08*b[2])]
        for b in booms:d+=fire(b[0],*b[1],b[2]*.92);ev(i,b[0],'boom')
    for a in st.get('fly',[]):ev(i,a.get('at',0),'plane:%.2f'%(a.get('hide') or a['dur']))
    SH.append({'id':i,'set':'d','lighting':'exterior-sunny','size':'full','t0':round(t0,3),'t1':round(t1,3),'noAim':True,'dof':1,'camera':camera,'actors':actors,'state':st,'dust':d,'anim':k.pop('anim',[]),**k})
W1=lambda s,i:w(i)-T[s]
SCARED=lambda a:[F('wide','o','raised',a),F('wide','shout','worried',a+.7)]
# --- Hook ---
def hook(i,b,dur=None):
    return dict(state={'sign':True,'fly':[{'path':[[4.2,8.6,-27],[3.6,6.9,-16],[3.0,4.4,-9.5],[2.1,.7,-5.4]],'at':0,'dur':b,'roll':[0,38],'hide':b}],'snap':{'i':2,'at':.36*b,'dir':1},'trail':[{'t0':.36*b,'t1':b}]})
HC=cam([-.3,1.1,4.6],[-.1,.95,7.0],[.75,2.0,-4],[.4,1.85,-2],52,'linear')
shot('hook',HC,[dave(-.55,.2,[('lookAround',0,.75,{}),('startle',.75,.65,{'dir':270}),('run',1.4,1.75,{'speed':2.3,'dir':84})],[F('dot','line','flat'),*SCARED(.7)])],**{**hook('hook',1.75)},booms=[(1.75,[2.1,.7,-5.4],1.35)]);ev('hook',.63,'crack')
b=W1('again',14)+.05
shot('again',cam([1.0,.8,4.3],[.7,.9,3.5],[-.1,1.7,-2],[-.5,1.5,-2],54),[dave(-.5,.3,[('run',0,.55,{'speed':2.0,'dir':60}),('idle',.55,.6,{}),('startle',b,1.2,{'dir':200,'amp':1.2})],[F('wide','shout','worried'),F('squint','smile','raised',.55),*SCARED(b)],[(0,'auto'),(.6,'hip'),(b,'auto')])],
 {'fly':[{'path':[[-9,9,-19],[-6.4,5.4,-9],[-3.5,.5,-4]],'at':b-.75,'dur':.75,'roll':[0,-40],'hide':b}],'trail':[{'t0':b-.75,'t1':b}]},booms=[(b,[-3.4,.5,-4],1.35)])
b=W1('walk',22)
shot('walk',cam([-1.6,1.3,5.6],[-.4,1.15,5.2],[-1.2,1.5,-1],[0,1.45,-1],48),[dave(-1.9,.4,[('walk',0,b,{'speed':1.25,'dir':0}),('startle',b,.6,{'dir':0,'amp':1.2})],[F('happy','smile','raised'),*SCARED(b-.05)])],
 {'fly':[{'path':[[8,9,-13],[4.4,5,-7.5],[2.0,.5,-3]],'at':b-.6,'dur':.6,'roll':[20,45],'hide':b}],'trail':[{'t0':b-.6,'t1':b}]},booms=[(b,[2.0,.5,-3],1.25)])
b=W1('park',27)
shot('park',cam([-1.9,1.5,4.6],[-1.8,1.35,3.8],[-3.5,1.5,-3],[-3.5,1.45,-3],54),[dave(-2.4,-.2,[('idle',0,b,{}),('startle',b,1,{'dir':200,'amp':1.2})],[F('happy','grin','raised'),*SCARED(b)],[(0,'hip'),(.35,'thumbsUp'),(b,'auto')])],
 {'car':{'x':-4.5,'z':-3.6,'ry':.35},'fly':[{'path':[[-2.5,13,-13],[-3.6,7,-7.5],[-4.4,1,-3.7]],'at':b-.45,'dur':.45,'roll':[0,-15],'hide':b}],'trail':[{'t0':b-.45,'t1':b}]},booms=[(b,[-4.4,.7,-3.6],1.3)],stateKeys=[{'at':b+.1,'set':{'car':None}}])
# --- Glückswert ---
P=dict(x=.1,y=2.85,z=-.9)
d=W1('shoes',34)+T['shoes']-T['luck']
shot('luck',cam([0,1.5,4.9],[0,1.55,4.3],[0,1.8,-.5],[0,1.85,-.5],52),[dave(0,0,[('lookAround',0,.8,{}),('idle',.8,None,{})],[F('side','line','oneup'),F('dot','smile','raised',.8)],[(0,'auto'),(.7,'present')])],
 {'panel':{**P,'text':'LUCK','col':'#ffc62e','at':W1('luck',32)-.1,'s':.78}},anim=[{'key':'panelFill','from':.05,'to':.35,'t0':W1('luck',32),'t1':d,'ease':'ios'}]);ev('luck',W1('luck',32)-.1,'pop')
shot('shoes',cam([-.1,1.6,5.2],[.1,1.4,4.4],[0,1.5,0],[.05,1.5,0],52),[dave(0,-.6,[('idle',0,None,{})],[F('happy','grin','raised'),F('squint','grin','raised',1.1)],[(0,'raise'),(.9,'thumbsUp'),(1.5,'raise')])],
 {'shoesAt':[0,.15],'panel':{'x':.05,'y':3.0,'z':-1.2,'text':'LUCK','col':'#ffc62e','s':.85}},anim=[{'key':'shoes','from':0,'to':1,'t0':.05,'t1':1.7,'ease':'linear'},{'key':'panelFill','from':.35,'to':1,'t0':.1,'t1':1.7,'ease':'ios'}])
for k in range(9):ev('shoes',.2+k*.17,'clink')
m=W1('myth',45)
shot('myth',cam([.2,1.5,4.3],[.15,1.6,3.5],[.05,1.75,0],[.05,1.95,0],52),[dave(0,-.6,[('idle',0,None,{})],[F('dot','smile','raised'),F('wide','o','raised',m-.05),F('squint','frown','worried',m+.35)],[(0,'hip'),(m,'shock'),(m+.35,'shrugPalms')])],
 {'shoes':1,'shoesAt':[0,.15],'panel':{'x':.05,'y':3.0,'z':-1.2,'text':'LUCK','fill':1,'col':'#ffc62e','s':.85,'stamp':{'text':'MYTH','at':m}}});SH[-1]['camera']['shake']=shake(m,.05);ev('myth',m,'stamp')
# --- Der wahre Grund ---
shot('dumb',cam([-.4,1.7,3.0],[-.2,1.72,2.1],[-.2,1.45,0],[0,1.5,0],46),[dave(0,0,[('idle',0,None,{})],[F('side','line','oneup'),F('squint','line','flat',.75)],[(0,'thinkChin'),(.8,'shrugPalms')])])
pl=[(.55,[-3.6,4.6,-6],[-1.0,5.0,6]),(1.05,[0,5.6,-9],[.4,5.6,4]),(1.5,[3.3,4.3,-7],[1.9,4.9,6])]
shot('spawn',cam([-.1,.9,5.0],[.1,.85,4.4],[0,2.8,-3],[0,3.0,-3],60),[dave(0,.6,[('lookAround',0,1.2,{}),('startle',1.25,.8,{'dir':270,'amp':.6}),('lookAround',2.1,None,{})],[F('dot','line','raised'),F('wide','o','raised',.6)])],
 {'fly':[{'path':[a,q],'at':t,'dur':3.4,'roll':[0,0]} for t,a,q in pl]},dust=[x for t,a,_ in pl for x in poof(t-.03,*a,.95)])
for t,_,_ in pl:ev('spawn',t,'pop')
shot('check',cam([-3.4,4.2,-3.4],[-3.0,4.4,-4.4],[1.4,4.5,-15],[1.6,4.7,-13],56),[],{'wires':False,'fly':[{'path':[[1.0,5.4,-20],[1.0,5.4,-14]],'at':0,'dur':3.2,'roll':[0,0],'scan':[W1('check',68),W1('check',71)+.2],'scanL':12}]},dust=poof(0,1,5.4,-20,1.1));ev('check',W1('check',68),'beam')
shot('slow',cam([0,1.5,4.9],[0,1.55,4.3],[0,1.9,-.5],[0,1.85,-.5],52),[dave(-.35,0,[('idle',0,None,{})],[F('side','line','flat'),F('squint','line','flat',.6)],[(0,'crossArms'),(.65,'thinkChin')])],
 {'fly':[{'path':[[.9,5.9,-9],[.9,5.9,-8.6]],'at':0,'dur':3,'wob':0}],'panel':{'x':.1,'y':2.65,'z':-.9,'text':'CHECKING...','col':'#8dff4a','s':.8}},anim=[{'key':'panelFill','from':.03,'to':.11,'t0':.2,'t1':1.3,'ease':'linear'}])
shot('scan',cam([1.2,9.6,-7.2],[1.9,9.2,-8.2],[2.3,3.9,-19],[2.5,4.1,-19],58),[],{'wires':False,'fly':[{'path':[[2.1,5.0,-25.4],[2.1,5.0,-22]],'at':0,'dur':3.4,'roll':[0,0],'scan':[.35,1.5],'scanL':13}]});ev('scan',.35,'beam')
# Verfolger: durch Kaktus, dann Mast
tr,po,bo=W1('skinny',93),W1('skinny',94),W1('skinny',95)
shot('skinny',cam([1.6,6.6,-1.5],[2.4,5.0,-19],[2.8,4.0,-14],[2.9,2.0,-32],60,'linear'),[],{'wires':False,'fly':[{'path':[[2.2,5.6,-6],[2.5,5.2,-13],[2.9,4.4,-22],[3.3,3.4,-29.6],[3.0,.6,-33.5]],'at':0,'dur':bo,'roll':[0,0],'hide':bo}],'snap':{'i':3,'at':po,'dir':1},'trail':[{'t0':po,'t1':bo}]},booms=[(bo,[3.0,.7,-33.5],2.0)]);ev('skinny',tr,'crack');ev('skinny',po,'crack')
# --- Zusatz: weitere Ursachen ---
shot('wasnt',cam([-.5,1.6,3.2],[-.3,1.6,2.8],[0,1.45,0],[0,1.45,0],46),[dave(0,0,[('lookAround',0,1.0,{})],[F('squint','line','worried'),F('wide','o','raised',.55)],[(0,'scratch')])])
dp=W1('drop',107);bo=dp+.55
shot('drop',cam([-.3,1.2,5.2],[-.1,1.1,4.7],[.5,2.7,-3],[.4,1.9,-3],58),[dave(-.62,.3,[('idle',0,dp,{}),('startle',bo,1,{'dir':270,'amp':1.2})],[F('dot','smile','raised'),F('wide','o','raised',dp),*SCARED(bo)],[(0,'wave'),(dp,'auto')])],
 {'fly':[{'path':[[2.0,5.6,-6.5],[1.8,5.75,-5.5],[1.7,5.7,-4.9]],'at':.25,'dur':dp-.25,'roll':[0,0],'hide':dp},{'path':[[1.7,5.7,-4.9],[1.7,4.4,-4.6],[1.75,.6,-4.4]],'at':dp,'dur':.55,'roll':[0,25],'hide':bo}]},dust=poof(.22,2,5.6,-6.5,1.1),booms=[(bo,[1.75,.6,-4.4],1.3)]);ev('drop',.22,'pop')
tw=W1('tower',127)-.3;bo=tw+.52
shot('tower',cam([-2.6,6.2,3.5],[-1.6,6.4,-3.5],[.4,5.6,-14],[.6,5.4,-20],58,'linear'),[],{'wires':False,'fly':[{'path':[[-.3,6.4,-2],[-.1,6.7,-9],[.1,7.0,-15],[.3,7.0,-20.2]],'at':0,'dur':bo,'roll':[0,0],'hide':bo}],'panel':{'x':-.5,'y':10.1,'z':-14,'text':'LOADING MAP...','col':'#ffc62e','at':W1('tower',113),'off':W1('tower',119),'s':2.2,'fill':.7},'tower':{'x':.3,'z':-21,'at':tw}},booms=[(bo,[.3,7.0,-20.4],1.7)]);ev('tower',tw,'pop')
shot('knew',cam([-.3,1.6,3.4],[.1,1.6,2.9],[0,1.5,0],[.1,1.5,0],50),[dave(0,0,[('idle',0,None,{})],[F('wide','o','raised'),F('squint','frown','angry',.8)],[(0,'shock'),(.8,'crossArms')])],{'fly':[{'path':[[-9,5.5,-13],[9,6,-11]],'at':0,'dur':2.6}]})
bo=W1('speed',140)
shot('speed',{**cam([-1.9,1.2,5.2],[-1.9,1.2,5.2],[-2.0,1.8,0],[-2.0,1.8,0],54),'follow':{'actor':'dave','k':1,'lookK':1,'lag':.05}},[dave(-2.4,.4,[('run',0,bo,{'speed':3.0,'dir':0}),('startle',bo,.8,{'dir':0,'amp':1.3})],[F('dot','grin','angry'),*SCARED(bo)])],
 {'panel':{'x':-.55,'y':3.1,'z':-1.2,'text':'WORLD RECORD!','col':'#8dff4a','s':.85,'at':.1},'fly':[{'path':[[6,8,-12],[4.0,4,-6.5],[2.2,.5,-3.2]],'at':bo-.55,'dur':.55,'roll':[10,40],'hide':bo}],'trail':[{'t0':bo-.55,'t1':bo}]},booms=[(bo,[2.2,.5,-3.2],1.3)],stateKeys=[{'at':bo+.08,'set':{'panel':None}}])
nn=W1('remove',151)
shot('remove',cam([0,1.5,4.9],[0,1.55,4.3],[0,1.8,-.5],[0,1.85,-.5],52),[dave(0,0,[('idle',0,None,{})],[F('happy','smile','raised'),F('dot','smile','raised',.8),F('squint','frown','worried',nn)],[(0,'raise'),(.9,'point'),(nn,'shrugPalms')])],
 {'panel':{'x':.05,'y':2.9,'z':-.9,'text':'REMOVE PLANES?','col':'#fff4de','s':.95,'at':.1,'stamp':{'text':'NOPE','at':nn}}});SH[-1]['camera']['shake']=shake(nn,.05);ev('remove',.1,'pop');ev('remove',nn,'stamp')
# --- 20 Jahre später ---
yr=W1('then',156)
shot('then',cam([0,1.5,4.9],[0,1.55,4.3],[0,1.8,-.5],[0,1.85,-.5],52),[dave(0,0,[('lookAround',0,1.3,{}),('idle',1.3,None,{})],[F('dot','line','flat'),F('wide','o','raised',yr),F('side','line','oneup',2.2)],[(0,'auto'),(yr,'shock'),(2.1,'thinkChin')])],{'panel':{'x':.05,'y':2.85,'z':-.9,'texts':[[0,'2004'],[yr-.24,'2010'],[yr-.12,'2017'],[yr,'2024']],'text':'2004','col':'#fff4de','s':.72}});ev('then',yr,'pop')
bg=W1('bug',168)
shot('bug',cam([0,1.5,4.6],[0,1.55,4.1],[0,1.8,-.5],[0,1.85,-.5],52),[dave(0,0,[('idle',0,None,{})],[F('side','line','oneup'),F('wide','o','raised',bg)],[(0,'pointUp'),(bg,'shock')])],{'panel':{'x':.05,'y':2.85,'z':-.9,'text':'PATH CLEAR','col':'#8dff4a','s':.85,'stamp':{'text':'BUG','at':bg}}});SH[-1]['camera']['shake']=shake(bg,.05);ev('bug',bg,'stamp')
shot('wrong',cam([-.9,5.8,6.6],[-.6,5.5,6.0],[1.0,1.9,-12],[1.2,2.2,-12],68),[dave(1.7,-.9,[('lookAround',0,None,{})],[F('side','line','oneup')],[(0,'shrugPalms')])],{'peak':True,'tile':{'x':-1.5,'z':-2.7,'at':.35,'s':4.2},'fly':[{'path':[[.4,10.0,-11],[2.6,10.3,-16.4]],'at':0,'dur':2.2,'roll':[-8,-8]}]});ev('wrong',.35,'ding')
bo=W1('peak',188)-.1
shot('peak',cam([-3.2,7.2,-6],[-1.8,8.6,-13],[4.4,9.6,-25],[6.0,9.6,-28],56),[],{'peak':True,'wires':False,'panel':{'x':2.6,'y':13.6,'z':-20,'text':'CLEAR SKY','col':'#8dff4a','at':W1('peak',182)-.05,'off':bo,'s':2.0},'fly':[{'path':[[1.4,9.8,-12],[3.3,10.1,-17],[4.9,10,-21.6]],'at':0,'dur':bo,'roll':[0,0],'hide':bo}]},booms=[(bo,[4.6,9.6,-21.2],2.8)])
# --- Schluss ---
tw_,em=W1('phone',198),W1('phone',202)
shot('phone',cam([0,1.5,4.7],[0,1.6,3.0],[0,1.8,-.5],[0,1.65,0],50),[dave(0,0,[('idle',0,None,{})],[F('dot','line','flat'),F('wide','o','raised',tw_),F('squint','grimace','worried',em)],[(0,'holdUp'),(em,'scratch')],props=[{'at':0,'prop':'phone'},{'at':em,'prop':None}])],
 {'panel':{'x':.05,'y':2.8,'z':-.9,'text':'1 NEW REPLY','col':'#9adcf5','s':.72,'at':W1('phone',195)-.1,'off':em}});ev('phone',W1('phone',195)-.1,'ding')
shot('alive',cam([-.4,1.0,5.4],[-.1,1.0,4.6],[0,2.5,-3],[0,2.4,-3],56),[dave(0,.4,[('idle',0,1.4,{}),('lookAround',1.4,None,{})],[F('happy','smile','raised'),F('squint','smile','flat',1.0)],[(0,'hip'),(.9,'wave')])],
 {'fly':[{'path':[[-8,5.2,-16],[-2.4,5.4,-6],[-1,6.4,5]],'at':0,'dur':3,'roll':[12,0]},{'path':[[8,6,-20],[2.6,6.4,-8],[1.6,7.2,5]],'at':.2,'dur':3.2,'roll':[-12,0]}]})
shot('loop',cam([-.25,1.35,4.0],[-.3,1.1,4.6],[.4,1.9,-4],[.75,2.0,-4],52),[dave(-.55,.2,[('idle',0,None,{})],[F('happy','smile','raised'),F('side','line','flat',1.0),F('dot','line','flat',1.9)],[(0,'hip'),(1.4,'auto')])],{'sign':True,'fly':[{'path':[[4.6,9.2,-52],[4.2,8.6,-27.4]],'at':.9,'dur':DUR-T['loop']-.9,'roll':[0,0]}]})
import math
YAW={'luck':38,'dumb':52,'slow':0,'wasnt':40,'knew':-32,'remove':46,'then':62,'bug':62,'phone':-40}
for q in SH:
    a=YAW.get(q['id'],0)
    if not a:continue
    c,n=math.cos(math.radians(a)),math.sin(math.radians(a));rot=lambda v:[round(v[0]*c+v[2]*n,3),v[1],round(-v[0]*n+v[2]*c,3)]
    for k in('from','to','look','lookTo'):q['camera'][k]=rot(q['camera'][k])
    for A in q['actors']:
        A['pos']=rot(A['pos'])
        for m in A['moves']:
            if 'dir' in m:m['dir']-=a
    if q['state'].get('panel'):e=q['state']['panel'];e['x'],e['y'],e['z']=rot([e['x'],e['y'],e['z']]);e['ry']=math.radians(a)
    for f in q['state'].get('fly',[]):f['path']=[rot(v) for v in f['path']]
for q in SH:
    if q['id'] in('shoes','myth','dumb','phone'):q['capY']=1500
# --- Untertitel: 1 bis 3 Wörter, Umbruch an Satzzeichen ---
caps=[];emph=[];i=0
while i<len(V):
    j=i
    while j+1<len(V) and V[j]['text'][-1] not in '.,?:' and len(' '.join(x['text'] for x in V[i:j+2]))<=17 and j-i<3:j+=1
    if i==0:j=3
    t=' '.join(x['text'] for x in V[i:j+1]);e=V[j+1]['start'] if j+1<len(V) else DUR
    if t.strip('.') in('Boom','Invisible','Trees','Poles','that\'s a myth'):emph.append(len(caps))
    caps.append({'text':t,'start':0 if i==0 else V[i]['start'],'end':min(e,V[j]['end']+.6)});i=j+1
json.dump({'words':caps},open('vo/vo_caps.json','w'),indent=0);json.dump(sorted(EV,key=lambda e:e['t']),open('audio/events.json','w'),indent=0)
O={k:v for k,v in C.items() if k not in('shots','cast','sets','crt','words')}
O.update(slug='gta-planes',duration=DUR,wordsFile='vo/vo_caps.json',vo='vo/vo.flac',captions={'y':1330,'emph':emph},cast={'dave':C['cast']['dave']},shots=SH,sets=[{'id':'d','type':'desert','origin':[0,0,0]}])
json.dump(O,open('film.json','w'),indent=1)
L=[s['t1']-s['t0'] for s in SH];assert min(L)>.5 and abs(SH[-1]['t1']-DUR)<1e-6 and DUR>=61;print(len(SH),'Shots, kürzester',round(min(L),2),'längster',round(max(L),2),len(caps),'Untertitel')
