"""Erzeugt film.json für „The Bear Who Guarded the Honey“ (Fiktion, b1). Probe-Stufe: nur Shot s01 im Set „hut“.
Wortzeiten sind geschätzt (kein Stimmen-Take bisher); vo/ folgt nach Freigabe der Stimme."""
import json,os
D_=os.path.dirname(os.path.abspath(__file__))
CAST=json.load(open(f'{D_}/cast.json'))
EMU=json.load(open(f'{D_}/../emu-war/film.json'))           # Look-Parameter von Emu War übernehmen (Ink, Grade, Toy)
WORDS=[{'text':t,'start':s,'end':s+.35} for t,s in [('Mabel',0.1),('Ferrow',.6),('fed',1.1),('the',1.4),('bear',1.6),('her',1.9),('honey.',2.1)]]
json.dump({'words':WORDS},open(f'{D_}/words.json','w'),indent=1)
S=[dict(id='s01',set='hu',lighting='day-interior-window',size='medium',transitionIn='cut',t0=0.0,t1=3.0,
  camera={'from':[0.0,1.45,4.6],'to':[0.0,1.45,4.3],'look':[-0.2,1.05,0.4],'fov':56,'ease':'ios'},
  state={'door':0,'sign':True},
  actors=[{'id':'mabel','pos':[-0.9,0,0.9],'poses':[{'at':0,'pose':'hold'}],'faces':[{'eyes':'happy','mouth':'smile','brows':'raised'}]},
          {'id':'gus','pos':[0.7,0,0.2],'poses':[{'at':0,'pose':'hip'}],'faces':[{'eyes':'smug','mouth':'grin','brows':'raised'}]}])]
film=dict(slug='bear-honey',fps=30,width=1080,height=1920,duration=3.0,wordsFile='words.json',vo=None,cast=CAST,
  smaa=True,look='toy',crowdStyle='stick',ink=EMU['ink'],grade=dict(EMU['grade'],exposure=1.35,sat=1.35,charSat=1.3,contrast=1.1),captions={'y':1344,'emph':[]},
  sets=[dict(id='hu',type='hut',origin=[0,0,0],opts={})],shots=S)
json.dump(film,open(f'{D_}/film.json','w'),indent=1)
print('ok: 1 shot, 3.0 s, words stub')
