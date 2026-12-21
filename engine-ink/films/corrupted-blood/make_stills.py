# Probe-Film nur für Standbilder (Marktplatz, Echse, Hook). Der volle Storyboard-Generator kommt nach der Freigabe.
import json
D=json.load(open('../dutch-reach/film.json'))
def H(name,shirt,pants,skin,hair,hc,cape=None,hat=None):
    d={'name':name,'body':'human','color':shirt,'pants':pants,'skin':skin,'hair':{'style':hair,'color':hc}}
    if cape:d['cape']=cape
    if hat:d['hat']=hat
    return d
cast={'dave':D['cast']['dave'],
 'p1':H('Player (helmet, red cape)','#8a96a8','#4a4038','#f0bd90','short','#3a2416','#c8402f',{'type':'helm','color':'#c3ccd8','band':'#8a94a4'}),
 'p2':H('Player (wizard hat)','#6a4fc0','#3a3560','#c98d62','long','#2a1a14','#4a3596',{'type':'wizard','color':'#6a4fc0','band':'#ffd23f'}),
 'p3':H('Player (green hood)','#5f8f4a','#5a4632','#f2c6a0','messy','#b5652a','#2f6f3f',{'type':'hood','color':'#3f8f4a'}),
 'p4':H('Player (teal cape)','#e8dcc6','#5a4a6a','#8a5a3a','short','#1c1614','#1f8f9a'),
 'm1':H('Merchant (NPC, orange cap)','#fff4e0','#7a5636','#f0bd90','short','#8a8a8a',None,{'type':'cap','color':'#f2902e','band':'#8a4a1c'}),
 'm2':H('Merchant (NPC, green cap)','#ffd98a','#4f5a3a','#a86e48','long','#2a1a14',None,{'type':'cap','color':'#3f8f4a','band':'#ffd23f'})}
cast['m1']['extras']={'mustache':True}
P=lambda i,x,z,at,d,**k:{'id':i,'pos':[x,0,z],'poses':[{'at':0,'pose':'stand'},{'at':at-.15,'pose':'shock'}],'faces':[{'at':0,'eyes':'happy','mouth':'smile','brows':'flat'},{'at':at-.15,'eyes':'wide','mouth':'o','brows':'raised'},{'at':at+.3,'eyes':'sleep','mouth':'o','brows':'worried'}],'lie':[{'at':at,'v':1,'frames':9}],'lieDir':d,**k}
M=lambda i,x,z,**k:{'id':i,'pos':[x,0,z],'pose':'stand','faces':[{'at':0,'eyes':'happy','mouth':'smile','brows':'flat'}],**k}
NPC=[M('m1',1.5,-6.5),M('m2',-1.5,-6.7)]
hook1={'id':'h1','set':'q','lighting':'exterior-sunny','size':'medium','t0':0,'t1':3.2,'noAim':True,'dof':2,
 'camera':{'from':[.85,1.0,-1.5],'to':[.5,1.05,.75],'look':[.05,.95,-5.6],'lookTo':[.05,1.0,-3.2],'fov':38,'ease':'lin'},
 'actors':[{'id':'dave','pos':[-.36,0,-5.6],'walk':{'from':[-.36,0,-5.6],'to':[-.36,0,-3.0],'t':[0,3.2],'always':True},'faces':[{'at':0,'eyes':'dot','mouth':'grin','brows':'raised'}]},*NPC,
   P('p1',.12,-7.6,1.0,-1),P('p2',.55,-8.8,2.0,1)],
 'state':{'petS':.85,'petGlow':1,'petX':.45,'petYaw':8,'hex':[{'pet':True,'at':-1,'h':1.2,'back':.75}]},
 'anim':[{'key':'petZ','from':-5.0,'to':-2.4,'t0':0,'t1':3.2,'ease':'lin'},{'key':'petWalk','from':.01,'to':2.6,'t0':0,'t1':3.2,'ease':'lin'}]}
hook2={'id':'h2','set':'q','lighting':'exterior-sunny','size':'wide','t0':3.2,'t1':5.07,'noAim':True,'dof':1,
 'camera':{'from':[.35,1.25,1.9],'to':[.3,2.5,3.4],'look':[.05,1.0,-3.4],'lookTo':[.05,.85,-3.4],'fov':42,'ease':'ios','shake':[{'at':.2,'amp':.05,'dur':.5}]},
 'actors':[{'id':'dave','pos':[-.3,0,-2.9],'poses':[{'at':0,'pose':'stand'},{'at':.95,'pose':'shock'}],'faces':[{'at':0,'eyes':'dot','mouth':'grin','brows':'raised'},{'at':.95,'eyes':'wide','mouth':'o','brows':'worried'}]},*NPC,
   P('p3',-1.4,-1.9,.35,1),P('p4',1.85,-2.9,.6,-1),P('p1',-1.75,-4.6,.8,1),P('p2',1.75,-4.9,1.0,-1)],
 'state':{'petS':.85,'petGlow':1,'petX':.5,'petZ':-2.35,'petYaw':12,'waveX':.5,'waveZ':-2.35,'hex':[{'pet':True,'at':-1,'h':1.35,'back':.75},{'x':-1.45,'z':-1.7,'at':.25,'end':.75},{'x':1.55,'z':-1.9,'at':.45,'end':1.0},{'x':-1.7,'z':-4.9,'at':.65,'end':1.2},{'x':1.7,'z':-5.0,'at':.8,'end':1.4}]},
 'anim':[{'key':'wave','from':0,'to':9,'t0':.15,'t1':1.6,'ease':'ios'}]}
wide={'id':'w','set':'q','lighting':'exterior-sunny','size':'wide','t0':5.07,'t1':7,'noAim':True,'dof':0,
 'camera':{'from':[1.5,4.4,9.5],'to':[.8,3.6,7],'look':[0,2.3,-5],'fov':50,'ease':'ios'},
 'actors':[{'id':'dave','pos':[.1,0,-.6],'pose':'stand','faces':[{'at':0,'eyes':'happy','mouth':'smile','brows':'flat'}]},M('p1',-1.7,-1.2),M('p2',2.0,-2.4),M('p3',-1.2,-5.6),M('p4',-1.9,.6),*NPC],
 'state':{'petS':.92,'petX':.95,'petZ':-.1,'petYaw':10},'anim':[]}
pet={'id':'e','set':'q','lighting':'exterior-sunny','size':'close','t0':7,'t1':9,'noAim':True,'dof':4,
 'camera':{'from':[1.3,.95,3.1],'to':[-.4,.85,3.0],'look':[0,.6,0],'fov':32,'ease':'ios'},
 'actors':NPC,'state':{'petS':1,'petX':0,'petZ':0,'petYaw':8,'hex':[{'pet':True,'at':1,'h':1.5,'back':.8}]},
 'anim':[{'key':'petGlow','from':0,'to':1,'t0':1.0,'t1':1.2}]}
F={k:v for k,v in D.items() if k not in('shots','cast','captions','sets','words')}
F.update(captions={**D.get('captions',{}),'hideAfter':5.07},slug='corrupted-blood',duration=9,sets=[{'id':'q','type':'square','origin':[0,0,0]}],cast=cast,shots=[hook1,hook2,wide,pet])
json.dump(F,open('film.json','w'),indent=1)
