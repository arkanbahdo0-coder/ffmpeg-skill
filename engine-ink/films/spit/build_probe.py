"""Probe-Frame Shot 1 (vor der Stimme): film_probe.json mit einem Shot, Zeiten geschätzt. Wird durch build_film.py ersetzt."""
import json,os
D_=os.path.dirname(os.path.abspath(__file__))
F=lambda **k:k
FC=lambda e,m,b='flat',**k:F(eyes=e,mouth=m,brows=b,**k)
CAST=json.load(open(f'{D_}/cast.json'))
s01=dict(id='s01',set='ba',lighting='toy-interior',size='medium',transitionIn='cut',t0=0.0,t1=2.0,
  camera=dict({'from':[.35,1.55,2.2],'to':[.2,1.45,1.25]},look=[0,1.25,-.75],lookTo=[-.05,1.28,-.7],fov=52,ease='ios'),noAim=True,
  state=F(night=0.15,swirl=0,bigCup=1),
  actors=[F(id='dave',pos=[-.2,0,-.5],poses=[F(at=0,pose='drink')],props=[F(at=0,prop='toothbrush',rot=-1.45)],
    faces=[FC('squint','grin','raised'),FC('happy','grin','raised',at=1.2)])])
s02=dict(id='s02',set='de',lighting='toy-interior',size='medium',transitionIn='cut',t0=2.0,t1=4.0,
  camera=dict({'from':[.15,1.5,2.7],'to':[.05,1.45,1.95]},look=[.05,1.05,-.9],lookTo=[.05,1.1,-.9],fov=46,ease='ios'),noAim=True,
  state=F(fluor=1,drop=0,sign=F(pos=[.3,1.0,0])),
  actors=[F(id='d1',pos=[.15,0,-.3],poses=[F(at=0,pose='holdUp')],faces=[FC('smug','line','worried')]),
          F(id='dave',pos=[-.55,.12,-.62],poses=[F(at=0,pose='sit')],faces=[FC('wide','o','raised')])])
film=dict(slug='spit',fps=30,width=1080,height=1920,duration=4.0,words=[],cast=CAST,smaa=True,look='toy',ink='#1c1614',
  sets=[dict(id='ba',type='bath',origin=[0,0,0]),dict(id='de',type='dentist',origin=[0,0,100])],
  grade=dict(exposure=1.0,sat=.72,charSat=1.0,contrast=1.0,scurve=0,ink=0,gamma=.97),captions=dict(y=1344,emph=[]),shots=[s01,s02])
json.dump(film,open(f'{D_}/film.json','w'),indent=1);print('ok')
