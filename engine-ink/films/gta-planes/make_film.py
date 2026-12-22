# Standbilder und Testclip -> film.json. Aufruf: python3 make_film.py
import json
C=json.load(open('../corrupted-blood/film.json'))
def fire(at,x,y,z,s=1):  # Feuer innen hell, dann orange, dann dunkler Rauch
    d=lambda a,dy,size,n,dur,c,seed:{'at':round(at+a,3),'pos':[x,y+dy,z],'size':size*s,'n':n,'dur':dur,'color':c,'seed':seed,'opacity':1}
    return [d(.12,1.5,2.1,13,3.0,'#8d7488',9),d(.05,.5,1.9,12,1.7,'#ff9a2e',5),d(0,.2,1.3,10,1.2,'#fff07a',7)]
def trail(t0,t1,p,q,n=12):
    return [{'at':round(t0+(t1-t0)*k/n,3),'pos':[p[i]+(q[i]-p[i])*k/n for i in range(3)],'size':.55,'n':4,'dur':1.5,'color':'#a08a98','seed':20+k} for k in range(n)]
SH=[];W=[]
def shot(i,t0,dur,cam,actors,words,**k):
    SH.append({'id':i,'set':'d','lighting':'exterior-sunny','size':'full','t0':t0,'t1':t0+dur,'noAim':True,'dof':1,'camera':{'ease':'linear',**cam},'actors':actors,'anim':[],**k})
    W.extend({'text':w,'start':t0+a,'end':t0+b} for w,a,b in words)
# 1 Hook, 4 s
hit=1.0;boom=1.75
shot('hook',0,4,{'from':[-.3,1.1,4.6],'to':[-.1,.95,7.4],'look':[.75,2.0,-4],'lookTo':[.4,1.85,-2],'fov':52,'shake':[{'at':boom,'amp':.13,'dur':.6}]},
 [{'id':'dave','pos':[-.55,0,.2],'faces':[{'at':.7,'eyes':'wide','mouth':'o','brows':'raised'},{'at':1.85,'eyes':'wide','mouth':'shout','brows':'worried'}],'moves':[{'move':'lookAround','at':0,'dur':1.1},{'move':'startle','at':hit,'dur':.65,'dir':270},{'move':'run','at':1.85,'dur':2.15,'speed':1.9,'dir':84}]}],
 [('In GTA San Andreas,',0,1.2),('planes fall',1.2,1.8),('out of the sky.',1.8,2.6),('And they always',2.6,3.2),('fall next to you.',3.2,4)],
 state={'fly':[{'path':[[4.2,8.6,-27],[3.6,6.9,-16],[3.0,4.4,-9.5],[2.1,.7,-5.4]],'at':0,'dur':boom,'roll':[0,38],'hide':boom}],'snap':{'i':2,'at':.62,'dir':1},'boom':[{'at':boom,'pos':[2.1,.7,-5.4],'size':1.3}]},
 dust=trail(.62,boom,[3.5,7,-16],[2.1,1,-5.4])+fire(boom,2.1,.6,-5.4,1.2))
# 2 Prüfstrahlen verfehlen den Mast
shot('scan',4,3,{'from':[1.2,9.6,-7.2],'to':[1.7,9.3,-7.8],'look':[2.3,3.9,-19],'lookTo':[2.4,4.0,-19],'fov':58},[],[('The body,',.1,1),('and the wingtips.',1,2.9)],
 state={'sign':False,'wires':False,'fly':[{'path':[[2.1,5.0,-25],[2.1,5.0,-22.5]],'at':0,'dur':3,'roll':[0,0],'scan':[.4,1.3],'scanL':13}]})
# 3 falsches Kartenfeld
shot('wrong',7,3,{'from':[-.9,5.8,6.6],'to':[-.6,5.5,6.0],'look':[1.0,1.9,-12],'lookTo':[1.2,2.2,-12],'fov':68},[{'id':'dave','pos':[1.7,0,-.9],'poses':[{'at':0,'pose':'shrugPalms'}],'faces':[{'at':0,'eyes':'side','mouth':'flat','brows':'oneup'}],'moves':[{'move':'idle','at':0}]}],[('the wrong part',.1,1.4),('of the map.',1.4,2.9)],
 state={'sign':False,'peak':True,'tile':{'x':-1.5,'z':-2.7,'at':.3,'s':4.2},'fly':[{'path':[[1.0,10.2,-13],[4.4,10.4,-20]],'at':0,'dur':3,'roll':[-8,-8]}]})
F={k:v for k,v in C.items() if k not in('shots','cast','sets','crt','vo','wordsFile')}
F.update(slug='gta-planes',duration=10,words=W,captions={'y':1330},cast={'dave':C['cast']['dave']},shots=SH,sets=[{'id':'d','type':'desert','origin':[0,0,0]}])
json.dump(F,open('film.json','w'),indent=1)
