"""Erzeugt film.json für „The Last Seat“ (Train Seat) aus Wortzeiten (vo/vo_words.json) + Shot-Liste.
Format Story mit Pointen (Regel 26: 20–35 Schnitte/min, Shot-Median 1,8–3 s). Menschen-Figuren (body 'human').
Sets: platform (Heimat, src/sets/platform.js). Vorlage: films/nappuccino/build_film.py.
Ohne Stimme (vo/vo_words.json fehlt): vorläufige Wortzeiten aus SCRIPT.md mit 3,1 Wörtern/s (nur für Probe-Frames)."""
import json,os,math,statistics,re
D_=os.path.dirname(os.path.abspath(__file__))
if os.path.exists(f'{D_}/vo/vo_words.json'):WORDS=json.load(open(f'{D_}/vo/vo_words.json'))['words']
else:
    txt=' '.join(re.findall(r'^\|[^|]*\|[^|]*\| ([^|]+) \|',open(f'{D_}/SCRIPT.md').read(),re.M)[1:])
    WORDS=[dict(text=t,start=round(i/3.1,3),end=round((i+.9)/3.1,3)) for i,t in enumerate(txt.split())]
CAST=json.load(open(f'{D_}/cast.json'))
LEAD=2/30;ASPECT=9/16
def w(i):return WORDS[i]['start']
END=round(WORDS[-1]['end']+.9,3)
def face(id):return 1.145*CAST[id].get('scale',1)*1.15
def cam(fr,to,look,lookTo=None,fov=45,fovTo=None,ease='ios',**k):
    c={'from':fr,'to':to,'look':look,'fov':fov,'ease':ease}
    if lookTo:c['lookTo']=lookTo
    if fovTo:c['fovTo']=fovTo
    c.update(k);return c
S=[]
def shot(id,wi,set,light,size,tr='cut',**k):S.append(dict(id=id,wi=wi,set=set,lighting=light,size=size,transitionIn=tr,**k))
F=lambda **k:k
FC=lambda e,m,b='flat',**k:F(eyes=e,mouth=m,brows=b,**k)
PL='pl';DAY='toy-day'
O={PL:[0,0,0]}
DV=[.3,0,.55]
def dave(pos=DV,**k):return F(id='dave',pos=pos,**k)
def ex(id,pos,pose='stand',prop=None,face=('dot','line','flat'),**k):
    a=F(id=id,pos=pos,poses=[F(at=0,pose=pose)],faces=[FC(*face)],**k)
    if prop:a['props']=[F(at=0,prop=prop)]
    return a
MUG=F(prop='mug',rot=-.55)

# ===== 1 HOOK (0–3,5): Rush Hour, Push-in auf Dave, Kalender DAY 300, Zug fährt ein =====
shot('s01',0,PL,DAY,'wide',camera=cam([.1,1.9,6.2],[0,1.6,3.1],[.3,1.25,-.4],fov=50),aimAt='dave',
     state=F(day=300,clock='8:05',trainX=40),anim=[F(key='trainX',T0=0,T1=9,**{'from':40,'to':1.5},ease='out')],
     actors=[dave(poses=[F(at=0,pose='drink'),F(T=6,pose='stand')],props=[F(at=0,**MUG),F(T=6,prop=None)],faces=[FC('happy','closed','raised'),FC('smug','smirk','oneup',T=5)]),
       ex('x1',[-1.5,0,.6],'phone','phone'),ex('x2',[-.7,0,-.4],'stand','handbag',('dot','frown','worried')),ex('x3',[1.2,0,-.5],'stand','paper'),
       ex('x4',[-1.3,0,1.6],'crossArms',None,('squint','frown','worried')),ex('x5',[1.6,0,1.0],'stand','umbrella'),
       F(id='greg',pos=[-1.7,0,2.3],poses=[F(at=0,pose='stand')],props=[F(at=0,prop='suitcase')],faces=[FC('squint','grimace','worried')])])

# Platzhalter bis zum Bau weiterer Shots (Ende von s01 = Wort 10)
shot('zz',10,PL,DAY,'wide',camera=cam([0,1.8,5],[0,1.8,5],[0,1.2,0],fov=50),noAim=True)

# ---- Umrechnen: T<n> -> relative Zeit ----
def rel(v,t0):
    if isinstance(v,str) and v.startswith('T'):return round(w(int(v[1:]))-t0,3)
    return v
for k,s in enumerate(S):s['t0']=0.0 if k==0 else round(w(s['wi'])-LEAD,3)
for k,s in enumerate(S):s['t1']=S[k+1]['t0'] if k+1<len(S) else END
for s in S:
    t0=s['t0']
    for kf in s.get('stateKeys',[]):
        if 'T' in kf:kf['at']=max(0,rel('T%d'%kf.pop('T'),t0))
    for a in s.get('actors',[]):
        for key in ('poses','faces','props','bob','lie'):
            if isinstance(a.get(key),list):
                for kf in a[key]:
                    if 'T' in kf:kf['at']=max(0,rel('T%d'%kf.pop('T'),t0))
        for key in ('hits','pops'):
            if key in a:a[key]=[rel(x,t0) for x in a[key]]
        if 'talk' in a:a['talk']=[[rel(x,t0),round(rel(x,t0)+y,3)] for x,y in a['talk']]
        if 'walk' in a:a['walk']['t']=[max(0,rel(x,t0)) for x in a['walk']['t']]
    for an in s.get('anim',[]):
        an['t0']=round(max(0,w(an.pop('T0'))-t0),3);an['t1']=round(w(an.pop('T1'))-t0,3)
        if an['t1']<=an['t0']:an['t1']=round(an['t0']+.5,3)
    s.pop('wi')

# ---- Kadrier-Check + Auto-Aim (wie Emu War) ----
def sub(a,b):return [a[i]-b[i] for i in range(3)]
def dot(a,b):return sum(a[i]*b[i] for i in range(3))
def cross(a,b):return [a[1]*b[2]-a[2]*b[1],a[2]*b[0]-a[0]*b[2],a[0]*b[1]-a[1]*b[0]]
def nrm(a):l=math.sqrt(dot(a,a));return [x/l for x in a]
def lerp(a,b,u):return [a[i]+(b[i]-a[i])*u for i in range(3)]
def proj(p,l,fov,q):
    f=nrm(sub(l,p));r=nrm(cross(f,[0,1,0]));u=cross(r,f);v=sub(q,p);z=dot(v,f)
    if z<=0.05:return None
    t=math.tan(math.radians(fov/2));return (.5+dot(v,r)/z/(t*ASPECT)/2,.5-dot(v,u)/z/t/2)
def ease(u,e):return .5-.5*math.cos(math.pi*u) if e=='ios' else u
def actor_pos(a,u,D):
    if 'walk' in a:
        t_=a['walk']['t'];k=max(0,min(1,(u*D-t_[0])/max(.001,t_[1]-t_[0])));p=lerp(a['walk']['from'],a['walk']['to'],k);return [p[0],p[1]+face(a['id']),p[2]]
    return [a['pos'][0],a['pos'][1]+face(a['id']),a['pos'][2]]
def aim_one(p,l,fov,q,box=(.2,.8,.2,.56)):
    l=list(l)
    for _ in range(12):
        pr=proj(p,l,fov,q)
        if pr is None:return l
        x,y=pr;tx=min(max(x,box[0]),box[1]);ty=min(max(y,box[2]),box[3])
        if abs(tx-x)<.005 and abs(ty-y)<.005:break
        f=nrm(sub(l,p));r=nrm(cross(f,[0,1,0]));u=cross(r,f);zl=math.sqrt(dot(sub(l,p),sub(l,p)));t=math.tan(math.radians(fov/2))
        dx=(x-tx)*2*t*ASPECT*zl*.8;dy=-(y-ty)*2*t*zl*.8
        l=[l[i]+r[i]*dx+u[i]*dy for i in range(3)]
    return [round(v,3) for v in l]
for s in S:
    if not s.get('actors') or s.get('noAim'):continue
    c=s['camera'];D=s['t1']-s['t0'];a=[x for x in s['actors'] if x['id']==s.get('aimAt',s['actors'][0]['id'])][0]
    c['look']=aim_one(c['from'],c['look'],c['fov'],actor_pos(a,0,D))
    c['lookTo']=aim_one(c.get('to',c['from']),c.get('lookTo',c['look']),c.get('fovTo',c['fov']),actor_pos(a,1,D))
WARN=[]
for s in S:
    c=s['camera'];D=s['t1']-s['t0']
    for u in (0.05,0.5,0.95):
        ue=ease(u,c.get('ease','ios'))
        p=lerp(c['from'],c.get('to',c['from']),ue);l=lerp(c['look'],c.get('lookTo',c['look']),ue);fov=c['fov']+(c.get('fovTo',c['fov'])-c['fov'])*ue
        for a in s.get('actors',[]):
            pr=proj(p,l,fov,actor_pos(a,u,D))
            if pr is None:WARN.append(f"{s['id']} u={u} {a['id']} hinter Kamera");continue
            x,y=pr
            if not(.1<x<.9 and .12<y<.66):WARN.append(f"{s['id']} u={u} {a['id']} Gesicht bei x={x:.2f} y={y:.2f}")
cap=[dict(x,text={'three':'3','hundred':'hundred'}.get(x['text'],x['text'])) for x in WORDS]
json.dump({'words':cap},open(f'{D_}/vo/cap_words.json','w'),indent=0)
BG=lambda f:dict(url=f'films/train-seat/bg/{f}') if os.path.exists(f'{D_}/bg/{f}') else None
film=dict(slug='train-seat',fps=30,width=1080,height=1920,duration=END,wordsFile='vo/cap_words.json',vo='vo/vo.flac',cast=CAST,smaa=True,look='toy',ink='#1c1614',
  sets=[dict(id=PL,type='platform',origin=O[PL],opts=dict(bg=BG('platform_horizon.png')))],
  grade=dict(exposure=1.0,sat=1.0,charSat=1.0,contrast=1.0,scurve=0,ink=0,gamma=1.06),
  captions=dict(y=1344,emph=[]),
  shots=S)
json.dump(film,open(f'{D_}/film.json','w'),indent=1)
lens=[s['t1']-s['t0'] for s in S]
print('shots',len(S),'dauer',END,'median %.2f min %.2f max %.2f'%(statistics.median(lens),min(lens),max(lens)),'Schnitte/min %.1f'%((len(S)-1)/END*60))
print('Kadrier-Warnungen:',len(WARN));[print(' ',x) for x in WARN]
