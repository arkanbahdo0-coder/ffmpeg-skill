# Musterfilm der Bibliothek -> film.json. Aufruf: python3 make_film.py ; Clip: siehe engine-ink/BIBLIOTHEK.md
import json
D=json.load(open('../dutch-reach/film.json'));C=json.load(open('../corrupted-blood/film.json'))
cast={k:C['cast'][k] for k in('dave','p1','p2','p3','p4')}
m=lambda move,at=0,dur=None,**k:{'move':move,'at':at,**({'dur':dur} if dur else {}),**k}
A=lambda i,x,z,*mv,**k:{'id':i,'pos':[x,k.pop('y',0),z],'moves':list(mv),**k}
SH=[];T=[0];W=[]
def S(i,dur,set_,cam,actors,label,**k):
    t=T[0];SH.append({'id':i,'set':set_,'lighting':'exterior-sunny','size':'full','t0':t,'t1':round(t+dur,3),'noAim':True,'dof':1,'camera':{'ease':'ios',**cam},'actors':actors,'state':{'petS':0} if set_=='q' else {'parked':False,'heroCar':False},'anim':[],**k})
    W.append({'text':label,'start':t+.01,'end':t+dur});T[0]=round(t+dur,3)
cam=lambda a,b,l,m_,fov=44,**k:{'from':a,'to':b,'look':l,'lookTo':m_,'fov':fov,**k}
S('gehen',2.6,'q',cam([0,1.4,6.2],[0,1.4,5.7],[0,1.0,0],[0,1.0,0]),[A('dave',-1.2,0,m('walk',0,2.4)),A('p1',1.5,-1.6,m('walk',.1,2.4,dir=180,speed=.8))],'walk')
S('rennen',1.8,'c',{'from':[16.6,1.5,1.4],'look':[12.2,1.0,7.9],'fov':46,'follow':{'actor':'dave','k':1,'lookK':1,'lag':.05}},[A('dave',13,7.6,m('walk',0,.5),m('run',.5,1.3),y=.15),A('p3',10.9,8.8,m('run',0,1.8,speed=2.9),y=.15)],'run')
S('stehen',2.2,'q',cam([0,1.4,5.2],[0,1.4,4.8],[0,1.0,0],[0,1.0,0]),[A('dave',-.62,0,m('idle')),A('p2',.62,-.2,m('idle',pose='hip'))],'idle')
S('umschauen',2.2,'q',cam([0,1.5,4.6],[0,1.5,4.1],[0,1.05,0],[0,1.15,0]),[A('dave',-.5,0,m('lookAround',.1,2)),A('p4',.65,-.5,m('lookAround',.1,2))],'lookAround')
S('erschrecken',1.6,'q',cam([0,1.4,5.6],[0,1.4,5.2],[0,1.1,0],[0,1.1,0],shake=[{'at':.42,'amp':.05,'dur':.35}]),[A('dave',-.4,0,m('startle',.4,dir=0)),A('p1',.7,-.4,m('startle',.55,1.0,dir=180,amp=.7))],'startle',fx={'color':'#5dff7a','arcs':[{'from':[2.2,2.6,-1],'to':[.05,.9,.1],'at':.2}]})
S('umfallen',2.0,'q',cam([0,1.5,5.6],[0,1.35,5.2],[0,.9,0],[0,.8,0],shake=[{'at':.9,'amp':.04,'dur':.3}]),[A('dave',.15,.4,m('fall',.3,dir=180)),A('p2',.5,-2.4,m('fall',.75,dir=0,speed=.8))],'fall',dust=[{'at':.88,'pos':[-.45,.05,.5],'size':.5,'n':9,'dur':.8,'color':'#d8c4a0'}])
S('nebel',2.6,'c',cam([22,1.5,.4],[21.9,1.5,1.0],[21.75,1.05,7.4],[21.75,1.0,7.4]),[A('dave',20.7,7.2,m('walk',0,1.0,dir=0,speed=.6),m('startle',1.0,1.4,dir=0),y=.15),A('p3',22.6,7.6,m('idle'),m('fall',.75,dir=0),y=.15,curse=.6,dissolve={'at':1.55,'dur':.6})],'fx',fx={'mist':[{'actor':'p3','at':.3,'end':2.0,'h':1.7}],'arcs':[{'from':'dave','to':'p3','at':.45}]})
S('skelette',1.8,'q',cam([0,2.2,5.2],[0,2.9,5.9],[0,1.0,-2],[0,.9,-2.4]),[A('dave',0,1.2,m('lookAround',.1,1.7))],'skelFill',fx={'skelFill':[[0,0],[1.2,1]],'skelAvoid':[[0,1.5,1.0]]})
F={k:v for k,v in C.items() if k not in('shots','cast','sets','crt','vo','wordsFile')}
F.update(slug='bibliothek',duration=T[0],words=W,captions={'y':1560},cast=cast,shots=SH,sets=[{'id':'q','type':'square','origin':[0,0,0]},{'id':'c','type':'city','origin':[0,0,400]}])
json.dump(F,open('film.json','w'),indent=1);print(T[0],'s',len(SH),'Shots')
