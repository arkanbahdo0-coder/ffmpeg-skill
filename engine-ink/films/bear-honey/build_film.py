"""Erzeugt film.json für „The Bear Who Guarded the Honey“ (Fiktion, b1). Vollfassung: 30 Shots, Sets hut (innen) und hill (außen).
Schnitte liegen auf den Wortanfängen (minus LEAD), Wortzeiten aus vo/vo_words.json (Stimme: ElevenLabs, eleven_v4, auf 63 s gestreckt)."""
import json,os
D_=os.path.dirname(os.path.abspath(__file__))
WORDS=json.load(open(f'{D_}/vo/vo_words.json'))['words']
json.dump({'words':WORDS},open(f'{D_}/vo/cap_words.json','w'),indent=1)
CAST=json.load(open(f'{D_}/cast.json'))
EMU=json.load(open(f'{D_}/../emu-war/film.json'))
LEAD=2/30
def w(i):return WORDS[i]['start']
END=round(WORDS[-1]['end']+.6,3)
HX=500.0                      # Versatz des Außen-Sets hill (Weltkoordinaten)
def P(p):return list(p)   # Kameras und Akteure sind lokal zum Set; der Engine-Code addiert den Set-Ursprung
HUT,HILL='hu','hl'
# Kameras (Hut lokal, Hill lokal -> P())
def cam(fr,to,look,fov=46,ease='ios',**k):
    c={'from':fr,'to':to,'look':look,'fov':fov,'ease':ease};c.update(k);return c
W=cam([0,1.45,4.6],[0,1.45,4.3],[.25,1.05,.4],fov=56)
GUS_C=cam([.4,1.25,1.9],[.4,1.25,1.6],[.4,1.0,.1],fov=44)
MAB_C=cam([-.9,1.25,2.0],[-.9,1.25,1.7],[-.9,1.1,.9],fov=40)
SHELF=cam([.2,1.45,2.0],[.2,1.45,1.7],[.2,1.3,-1.0],fov=40)
DOOR=cam([1.3,1.35,1.9],[1.1,1.35,1.6],[2.2,1.2,.6],fov=46)
SIGN=cam([.3,1.9,1.4],[.3,2.0,1.1],[.3,2.0,-1.2],fov=38)
HWIDE=cam([0,1.6,5.8],[0,1.6,5.5],[-.8,1.2,-3.0],fov=56)
HGUS=cam([-1.6,1.2,1.4],[-1.6,1.2,1.1],[-1.6,1.0,-2.6],fov=42)
def hw(p):return P(p)
def A(id,pos,pose='stand',eyes='dot',mouth='line',brows='flat',**k):
    d={'id':id,'pos':pos,'poses':[{'at':0,'pose':pose}],'faces':[{'eyes':eyes,'mouth':mouth,'brows':brows}]};d.update(k);return d
def walk(id,frm,to,t,pose='walk',**k):
    d={'id':id,'pos':frm,'walk':{'from':frm,'to':to,'t':t,'ease':'lin'},'poses':[{'at':0,'pose':pose}],'faces':[{'eyes':'wide','mouth':'o','brows':'raised'}]};d.update(k);return d
MAB=[-.9,0,.9]
S=[]
def shot(wi,set_,camera,state,actors=None,light=None,**k):
    S.append(dict(wi=wi,set=set_,camera=camera,state=state,actors=actors or [],light=light or ('day-interior-window' if set_==HUT else 'toy-day'),**k))
G0={'gusPose':'stand','gusEyes':'smug'}
# 1 HOOK (0–4,2): Mabel, Gus, Honig
shot(0,HUT,W,dict(G0,door=0,sign=True),[A('mabel',MAB,'hold','happy','smile','raised')])
shot(3,HUT,GUS_C,dict(G0,gusPose='hip'),[])
shot(5,HUT,MAB_C,dict(G0,door=0),[A('mabel',MAB,'hold','happy','smile','raised')])
# 2 SETUP (4,2–9,0): hill, Thistlebrook
shot(14,HILL,cam(P([-1.2,1.6,5.4]),P([-1.2,1.6,5.1]),P([-1.0,1.2,-3.0]),fov=56),dict(gusPose='stand',gusEyes='smug'))
shot(23,HILL,cam(P([-1.6,1.1,2.1]),P([-1.6,1.1,1.8]),P([-1.6,1.0,-2.6]),fov=46),dict(gusPose='hold',gusEyes='wide'))
shot(27,HUT,DOOR,dict(G0,door=0),[A('mabel',[1.6,0,.3],'point','dot','smile','raised')])
# 3 DEAL (10,6–14,0)
shot(32,HUT,W,dict(G0,gusPose='stand',gusEyes='angry'),[A('mabel',MAB,'point','dot','smile','raised')])
shot(43,HUT,GUS_C,dict(G0,gusPose='hip',gusEyes='smug'),[])
# 4 VILLAGERS (18,1–21,1)
shot(51,HUT,DOOR,dict(G0,door=1,gusEyes='angry'),[A('vil1',[2.2,0,1.0],'listen','dot','o','raised'),A('vil2',[2.2,0,.1],'listen','dot','o','raised')])
shot(56,HUT,GUS_C,dict(G0,door=1,gusEyes='angry'),[])
shot(58,HUT,W,dict(G0,door=1,gusEyes='angry'),[walk('vil1',[2.2,0,1.0],[4.6,0,1.0],[0,1.5]),walk('vil2',[2.2,0,.1],[4.6,0,.1],[0,1.5])])
# 5 COUNT (22,5–27,3)
shot(60,HUT,SHELF,dict(G0,door=0),[A('mabel',[-1.2,0,.4],'point','dot','line','raised')])
shot(66,HUT,W,dict(G0,door=0),[A('mabel',MAB,'shock','wide','o','raised')])
# 6 NIGHT (27,3–33,0)
shot(70,HUT,W,dict(G0,gusPose='stand',gusEyes='dot'),[])
shot(73,HUT,GUS_C,dict(G0,gusEyes='wide'),[])
shot(79,HUT,GUS_C,dict(G0,gusEyes='smug'),[])
shot(80,HUT,W,dict(G0,gusPose='hip',gusEyes='dot'),[])
# 7 COLLECT (33,0–38,1)
shot(82,HUT,W,dict(G0,door=0),[walk('mabel',[2.0,0,.4],MAB,[0,1.2],'walk')])
shot(87,HUT,MAB_C,dict(G0,door=0),[A('mabel',MAB,'hold','happy','grin','raised')])
shot(92,HUT,DOOR,dict(G0,door=0,gusX=1.8,gusZ=.3,gusEyes='angry'),[A('mabel',MAB,'stand','dot','line','flat')])
# 8 SPOON (39,0–43,0)
shot(97,HUT,MAB_C,dict(G0,door=0),[A('mabel',MAB,'hold','dot','smile','raised')])
shot(105,HUT,GUS_C,dict(G0,gusEyes='smug',gusPose='hip'),[])
# 9 WINTER (43,0–50,7)
shot(107,HUT,W,dict(G0,gusPose='hip',gusEyes='smug'),[])
shot(114,HUT,GUS_C,dict(G0,gusPose='stand',gusEyes='angry'),[])
shot(118,HUT,GUS_C,dict(G0,gusPose='stand',gusEyes='angry'),[])
# 10 SHARED (50,8–57,6)
shot(123,HILL,cam(P([.4,1.6,5.2]),P([.4,1.6,4.9]),P([-.8,1.2,-2.6]),fov=56),dict(gusPose='stand',gusEyes='smug'),
     [A('vil1',P([-.4,0,-1.1]),'hold','dot','smile','raised'),A('vil2',P([.6,0,-1.2]),'hold','dot','smile','raised')])
shot(131,HUT,SIGN,dict(G0,sign=False),[])
shot(136,HILL,cam(P([-.8,1.6,5.8]),P([-.8,1.6,5.5]),P([-.8,1.2,-3.0]),fov=56),dict(gusPose='stand',gusEyes='smug'),[])
# 11 LOOP (58,5–63)
shot(141,HUT,W,dict(G0,sign=True),[A('mabel',MAB,'hold','happy','smile','raised')])
shot(149,HUT,W,dict(G0,sign=True),[A('mabel',MAB,'hold','happy','smile','raised')])
# Kamerbewegung: Push-in, Pull-out, Bogen, Zoom-Punch (Vorbild: Push-in und Punch auf Schlüsselwörtern)
# Kamerabewegung ohne Zoom: Kamera hält Abstand, fährt seitlich am Charakter vorbei, schwenkt im Bogen, zieht auf
def mv(c,kind,side=1,amp=1.0,hut=False):
    c=dict(c);f=c['from'];L=c['look'];fov=c['fov']
    dx=f[0]-L[0];dz=f[2]-L[2];d=(dx*dx+dz*dz)**.5 or 1
    D=3.0 if hut else 4.2                                    # Hütte: Kamera bleibt im Raum
    px,pz=L[0]+dx/d*D,L[2]+dz/d*D
    p=[px,f[1],pz];nx,nz=-dz/d,dx/d
    if kind=='track':c['from']=[px+nx*1.2*amp*side,f[1],pz+nz*1.2*amp*side];c['to']=[px-nx*1.2*amp*side,f[1],pz-nz*1.2*amp*side]
    elif kind=='arc':c['from']=p;c['to']=p;c['arc']=32*side*amp
    elif kind=='pull':c['from']=[px+dx/d*.6,f[1]+.2,pz+dz/d*.6];c['to']=p;c['fovTo']=max(fov*1.04,56)
    else:c['from']=p;c['to']=p
    if hut:
        cl=lambda q:[min(1.9,max(-1.9,q[0])),q[1],min(2.0,max(-1.6,q[2]))]
        c['from']=cl(c['from']);c['to']=cl(c['to'])
    c['fov']=max(fov,74 if hut else 56)
    if 'fovTo' in c:c['fovTo']=max(c['fovTo'],c['fov'])
    return c
MOT=['track','pull','arc','track']
for k,s in enumerate(S):
    amp=0.5 if s['set']==HUT else 1.0
    s['cam0']=s['camera'];s['camera']=mv(s['cam0'],MOT[k%4],side=1 if k%2 else -1,amp=amp,hut=s['set']==HUT)
# lange Shots (>=6 Wörter, ohne laufende Figur) in der Mitte teilen: kürzere Schnitte wie im Vorbild
out=[]
for k,s in enumerate(S):
    n=(S[k+1]['wi'] if k+1<len(S) else s['wi']+12)-s['wi']
    out.append(s)
    if n>=6 and not any('walk' in a for a in s['actors']):
        d=dict(s);d['wi']=s['wi']+n//2;d['camera']=mv(s['cam0'],'pull' if MOT[k%4]!='pull' else 'track',side=-1 if k%2 else 1,amp=0.5 if s['set']==HUT else 1.0,hut=s['set']==HUT);out.append(d)
S=out
# Shot-Grenzen aus Wortzeiten
for s in S:s['t0']=round(max(0.0,w(s['wi'])-LEAD),3)
# Leben in den Figuren: Mimik und Gesten wechseln mit jedem Satz, Mund bewegt sich beim Sprechen, kleine Stauchung am Satzende
SENT_END=lambda i:i>0 and WORDS[i-1]['text'][-1:] in '.?!'
FACES_M=[('smile','dot','raised'),('grin','happy','raised'),('line','squint','flat'),('smirk','dot','raised'),('o','wide','raised'),('frown','dot','worried'),('smile','happy','flat')]
POSES_M=['point','hold','think','shrug','give','hip','holdUp','thumb','wave','raise']
for k,s in enumerate(S):
    nxt=S[k+1]['wi'] if k+1<len(S) else s['wi']+12
    t0=max(0.0,w(s['wi'])-LEAD)
    for a in s['actors']:
        if a['id'] not in ('mabel','vil1','vil2') or 'walk' in a:continue
        faces=[{'at':0.0,**a['faces'][0]}];poses=[{'at':0.0,'pose':a['poses'][0]['pose']}];pops=[]
        for i in range(s['wi'],min(nxt,len(WORDS))):
            if not SENT_END(i):continue
            at=round(max(0.0,WORDS[i]['start']-t0),3)
            m_,e_,b_=FACES_M[(i+len(a['id']))%len(FACES_M)]
            faces.append({'at':at,'mouth':m_,'eyes':e_,'brows':b_})
            poses.append({'at':at,'pose':POSES_M[(i*3+len(a['id']))%len(POSES_M)],'frames':6})
            pops.append(at)
        a['faces']=faces;a['poses']=poses
        if a['id']=='mabel':
            seg=[];
            for i in range(s['wi'],min(nxt,len(WORDS))):
                st,en=WORDS[i]['start']-t0,WORDS[i]['end']-t0
                if seg and st-seg[-1][1]<.35:seg[-1][1]=en
                else:seg.append([st,en])
            a['talk']=[(round(max(0,x),3),round(y+.05,3)) for x,y in seg];a['pops']=pops
for k,s in enumerate(S):
    s['t1']=round(S[k+1]['t0'],3) if k+1<len(S) else END+.5
    s['id']=f's{k+1:02d}'
    del s['wi']
# Hill-Akteure bekommen Welt-Koordinaten (Versatz HX), die Hill-Kamera ist schon in P()
film=dict(slug='bear-honey',fps=30,width=1080,height=1920,duration=S[-1]['t1'],wordsFile='vo/cap_words.json',vo='vo/vo.flac',
  cast=CAST,smaa=True,dof=5,look='toy',crowdStyle='stick',ink=EMU['ink'],grade=dict(EMU['grade'],exposure=1.35,sat=1.35,charSat=1.3,contrast=1.1),
  captions={'y':1344,'emph':[]},
  sets=[dict(id=HUT,type='hut',origin=[0,0,0],opts={}),dict(id=HILL,type='hill',origin=[HX,0,0],opts={})],
  shots=[dict(id=s['id'],set=s['set'],lighting=s['light'],size='medium',transitionIn='cut',t0=s['t0'],t1=s['t1'],camera=s['camera'],state=s['state'],actors=s['actors']) for s in S])
json.dump(film,open(f'{D_}/film.json','w'),indent=1)
L=[s['t1']-s['t0'] for s in film['shots']]
print('shots',len(S),'dauer %.2f'%film['duration'],'Schnitte/min %.1f'%((len(S)-1)/film['duration']*60),'Median %.2f s'%sorted(L)[len(L)//2])
