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
# --- Szenen für STOPP 2: Hook, Sprung des Fluchs (Testclip 27.1-30.6 s), Markt voller Skelette ---
hp=lambda at,e,m,b:{'at':at,'eyes':e,'mouth':m,'brows':b}
hook1={'id':'h1','set':'q','lighting':'exterior-sunny','size':'medium','t0':0,'t1':3.2,'noAim':True,'dof':1.5,
 'camera':{'from':[0,1.05,-.3],'to':[0,1.15,1.6],'look':[0,.92,-5.6],'lookTo':[0,.95,-3.4],'fov':40,'ease':'lin','shake':[{'at':.18,'amp':.05,'dur':.4},{'at':2.05,'amp':.04,'dur':.4}]},
 'dust':[{'at':.2,'pos':[.1,.05,-5.6],'size':.45,'n':9,'dur':.9},{'at':2.05,'pos':[-.1,.05,-6.0],'size':.45,'n':9,'dur':.9}],
 'actors':[{'id':'dave','pos':[-.62,0,-4.7],'walk':{'from':[-.62,0,-4.7],'to':[-.62,0,-2.6],'t':[0,3.2],'always':True},'faces':[hp(0,'dot','grin','raised')]},*NPC,
   {**P('p1',.05,-5.7,-.12,-1),'curse':-1,'dissolve':{'at':1.0,'dur':.7}},{**P('p2',.1,-6.1,1.75,1),'curse':1.2}],
 'state':{'petS':.92,'petX':.62,'petView':'front','petCurse':.9,'petFace':'innocent','mist':[{'pet':True,'at':-1,'h':1.1,'k':.8}],'arcs':[{'from':'pet','to':[.1,1.0,-6.0],'at':1.0}],'skel':[{'x':-.6,'z':-5.7,'ry':1.45,'at':1.3}]},
 'anim':[{'key':'petZ','from':-4.4,'to':-2.3,'t0':0,'t1':3.2,'ease':'lin'},{'key':'petWalk','from':.01,'to':2.1,'t0':0,'t1':3.2,'ease':'lin'}]}
fill={'id':'x','set':'q','lighting':'exterior-sunny','size':'wide','t0':3.2,'t1':27.1,'noAim':True,'camera':{'from':[0,2,5],'look':[0,1,-3],'fov':42},'actors':NPC,'state':{'petS':0},'anim':[]}
hits=[('p1',.62,-.9,.5,-1),('p2',-.35,-2.5,1.0,1),('p3',.62,-4.1,1.45,-1)]
def V(i,x,z,at,d):
    return {**P(i,x,z,at+.42,d),'poses':[{'at':0,'pose':'stand'},{'at':at+.18,'pose':'shock'}],'faces':[hp(0,'happy','smile','flat'),hp(at+.18,'wide','o','raised'),hp(at+.7,'sleep','o','worried')],'curse':at+.2,'dissolve':{'at':at+.85,'dur':.6}}
pts=['pet']+[[x,1.05,z+.05] for _,x,z,_,_ in hits]
jump={'id':'j','set':'q','lighting':'exterior-sunny','size':'medium','t0':27.1,'t1':29.6,'noAim':True,'dof':1,
 'camera':{'from':[-.05,1.75,5.3],'to':[.05,1.95,4.0],'look':[.05,.95,-1.2],'lookTo':[.05,.85,-2.2],'fov':38,'ease':'ios','shake':[{'at':a+.2,'amp':.035,'dur':.3} for *_,a,_ in hits]},
 'dust':[{'at':a+.72,'pos':[x+d*.7,.05,z],'size':.45,'n':8,'dur':.8,'color':'#a08c88'} for _,x,z,a,d in hits],
 'actors':[{'id':'dave','pos':[-.62,0,.3],'poses':[{'at':0,'pose':'stand'},{'at':.75,'pose':'shock'}],'faces':[hp(0,'dot','smile','raised'),hp(.72,'wide','o','worried')]},*NPC,*[V(*h) for h in hits]],
 'state':{'petS':1,'petX':.42,'petZ':1.0,'petCurse':0,'petFace':'innocent','spotX':-.1,'spotZ':.6,
  'mist':[{'pet':True,'at':.05,'h':1.25}]+[{'x':x,'z':z,'at':a+.2,'end':a+1.5,'h':1.8,'k':.8} for _,x,z,a,_ in hits],
  'arcs':[{'from':pts[i],'to':pts[i+1],'at':hits[i][3]} for i in range(3)],
  'skel':[{'x':x+d*.75,'z':z,'ry':-d*1.5,'at':a+1.0} for _,x,z,a,d in hits]},
 'anim':[{'key':'petCurse','from':0,'to':1,'t0':.05,'t1':.4},{'key':'gloom','from':0,'to':1,'t0':.1,'t1':.9}]}
full={'id':'k','set':'q','lighting':'exterior-sunny','size':'wide','t0':29.6,'t1':31.15,'noAim':True,'dof':.6,
 'camera':{'from':[0,2.1,4.6],'to':[0,3.7,6.2],'look':[0,.8,-3.2],'lookTo':[0,.35,-3.6],'fov':42,'ease':'ios'},
 'actors':[{'id':'dave','pos':[-.55,0,.2],'pose':'shock','faces':[hp(0,'wide','o','worried')]},*NPC],
 'state':{'petS':1,'petX':.5,'petZ':.6,'petCurse':1,'petFace':'innocent','gloom':1,'spotX':0,'spotZ':.4,'mist':[{'pet':True,'at':-1,'h':1.2},{'x':-1.6,'z':-5,'at':-1,'h':1.7,'k':.6},{'x':1.5,'z':-3.6,'at':-1,'h':1.7,'k':.6}],
  'skelAvoid':[[-.55,.3,.62],[.45,.7,.75],[1.5,-6.5,.45],[-1.5,-6.7,.45]]},
 'anim':[{'key':'skelFill','from':.25,'to':1,'t0':0,'t1':.75}]}
F={k:v for k,v in D.items() if k not in('shots','cast','captions','sets','words')}
F.update(captions={k:v for k,v in D.get('captions',{}).items() if k!='hideAfter'},slug='corrupted-blood',duration=31.15,sets=[{'id':'q','type':'square','origin':[0,0,0]}],cast=cast,shots=[hook1,fill,jump,full])
json.dump(F,open('film.json','w'),indent=1)
