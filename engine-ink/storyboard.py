"""Storyboard -> film.json. Ein Beat pro Story-Moment, Kamera als benannte Fahrt statt Koordinaten von Hand.

Aufruf:  python3 storyboard.py films/<slug>/storyboard.json   (schreibt films/<slug>/film.json, druckt Planwerte)

storyboard.json:
  {slug, format: "story"|"explainer", words?: "vo/cap_words.json", vo?: "vo/vo.flac", cast:{..} | castFile, sets:[..], grade?, captions?, dof?,
   beats:[{id, t0, t1 | w0,w1 (Wort-Indizes), say (Sprache, nur Doku), see (was man sieht), set, light,
           move: establish|pushIn|pullOut|orbit|lowAngle|highAngle|track|insert|flyover|still|raw,
           subject:[x,y,z] (Blickziel), size: wide|full|medium|close|xclose, angle (Grad um das Ziel, 0 = Kamera bei +z),
           follow: actor-id (track/pushIn folgen der Figur), arc (orbit, Grad), height (m über Ziel), camera:{..} (move raw),
           transition: cut|dissolve|whip, shake:[{at,amp,dur}] (at in s ab Beat-Start), state, anim, actors, dof, blur}]}

Kamera-Fahrten (Vorbild „The Spike Effect“: fast keine harten Schnitte, die Kamera fliegt):
  establish  Kran/Drohne: hoch und weit -> Bogen -> herunter auf das Ziel (3 Punkte, eine Kurve)
  flyover    Luftbild, gleitet in Blickrichtung über die Stadt
  pushIn     fährt auf das Ziel zu (>= 25 % Bildgröße, Regel 28/33)
  pullOut    fährt vom Ziel weg (Enthüllung)
  orbit      Bogen um das Ziel (arc Grad, Standard 50)
  lowAngle   Froschperspektive knapp über dem Boden, leichter Push-in
  highAngle  von oben, sinkt leicht
  track      seitliche Mitfahrt neben einer laufenden Figur (follow)
  insert     Makro auf ein Requisit, langsamer Push-in, enges Objektiv
  still      bewusst ruhig (Regel 28: entweder sichtbar bewegt oder ganz still)
"""
import json,math,os,statistics,sys

DIST={'wide':8.0,'full':3.6,'medium':2.2,'close':1.25,'xclose':.75}
def V(a,b,k=1):return [a[i]+b[i]*k for i in range(3)]
def yawdir(deg):r=math.radians(deg);return [math.sin(r),0,math.cos(r)]
def r3(v):return [round(x,3) for x in v]

def camera(b):
    m=b.get('move','pushIn');S=b.get('subject',[0,1.1,0]);d=DIST[b.get('size','medium')]*b.get('distK',1);fd=yawdir(b.get('angle',0));h=b.get('height')
    side=[fd[2],0,-fd[0]]
    if m=='raw':return b['camera']
    if m=='establish':
        hi=b.get('height',55);a=yawdir(b.get('angle',0)+b.get('arc',35))
        R0=max(d*7,hi*1.1);keys=[{'pos':r3([S[0]+a[0]*R0,hi,S[2]+a[2]*R0]),'look':r3([S[0],0,S[2]]),'fov':50},
              {'pos':r3([S[0]+fd[0]*d*3.2,hi*.42,S[2]+fd[2]*d*3.2]),'look':r3([S[0],S[1]*.6,S[2]]),'fov':46},
              {'pos':r3([S[0]+fd[0]*d*1.4,S[1]+.9,S[2]+fd[2]*d*1.4]),'look':r3(S),'fov':42}]
        return {'keys':keys,'ease':'ios','handheld':0}
    if m=='flyover':
        hi=h or 45;p0=[S[0]+fd[0]*d*6,hi,S[2]+fd[2]*d*6];p1=[S[0]+fd[0]*d*2.5,hi*.8,S[2]+fd[2]*d*2.5]
        return {'from':r3(p0),'to':r3(p1),'look':r3([S[0],0,S[2]]),'lookTo':r3([S[0]-fd[0]*d*2,0,S[2]-fd[2]*d*2]),'fov':48,'ease':'ios','handheld':0}
    if m in('pushIn','pullOut','still'):
        y=S[1]+(h if h is not None else .15);far=V(S,fd,d*1.5);near=V(S,fd,d*.85);far[1]=near[1]=y
        a,c=(far,near) if m=='pushIn' else (near,far)
        if m=='still':a=c=V(S,fd,d);a[1]=c[1]=y
        return {'from':r3(a),'to':r3(c),'look':r3(S),'fov':b.get('fov',42),'ease':'ios','handheld':.6 if m=='still' else 1}
    if m=='orbit':
        p=V(S,fd,d*1.2);p[1]=S[1]+(h if h is not None else .6)
        return {'from':r3(p),'look':r3(S),'arc':b.get('arc',50),'fov':b.get('fov',42),'ease':'ios'}
    if m=='lowAngle':
        a=V(S,fd,d*1.2);c=V(S,fd,d*.8);a[1]=.35;c[1]=.3;l=[S[0],S[1]+.25,S[2]]
        return {'from':r3(a),'to':r3(c),'look':r3(l),'fov':b.get('fov',50),'ease':'ios'}
    if m=='highAngle':
        a=V(S,fd,d*.9);a[1]=S[1]+(h or d*1.3);c=V(S,fd,d*.7);c[1]=a[1]*.8
        return {'from':r3(a),'to':r3(c),'look':r3(S),'fov':b.get('fov',44),'ease':'ios'}
    if m=='track':
        p=V(S,side,d*1.3);p[1]=S[1]+(h if h is not None else .1);p=V(p,fd,d*.25)
        return {'from':r3(p),'look':r3(S),'fov':b.get('fov',44),'ease':'lin','follow':{'actor':b['follow'],'lag':.12}}
    if m=='insert':
        a=V(S,fd,d*1.3);c=V(S,fd,d*.8);a[1]=c[1]=S[1]+(h if h is not None else .1)
        return {'from':r3(a),'to':r3(c),'look':r3(S),'fov':b.get('fov',32),'ease':'ios','handheld':.4}
    raise SystemExit(f'unbekannte Fahrt {m} in {b.get("id")}')

def build(path):
    D=os.path.dirname(os.path.abspath(path));SB=json.load(open(path))
    words=json.load(open(os.path.join(D,SB['words'])))['words'] if SB.get('words') else []
    def T(b,k):
        if k in b:return b[k]
        wi=b['w0' if k=='t0' else 'w1'];return words[wi]['start'] if k=='t0' else words[wi]['end']
    cast=SB.get('cast') or json.load(open(os.path.join(D,SB['castFile'])))
    shots=[]
    for i,b in enumerate(SB['beats']):
        t0=T(b,'t0');t1=T(SB['beats'][i+1],'t0') if i+1<len(SB['beats']) else T(b,'t1')
        c=camera(b)
        if b.get('follow') and b.get('move') in('pushIn','pullOut','orbit','lowAngle'):c['follow']={'actor':b['follow'],'lag':.12}
        if b.get('shake'):c['shake']=b['shake']
        s={'id':b['id'],'set':b['set'],'lighting':b.get('light','exterior-sunny'),'size':b.get('size','medium'),'transitionIn':b.get('transition','cut'),
           'camera':c,'t0':round(t0,3),'t1':round(t1,3),'noAim':True,'actors':b.get('actors',[]),'state':b.get('state',{}),'anim':b.get('anim',[])}
        for k in('dof','blur','whipDir','stateKeys','pov','exposure','bloom'):
            if k in b:s[k]=b[k]
        s.setdefault('dof',{'wide':1.2,'full':1.5,'medium':3,'close':4,'xclose':4}[s['size']])
        if s['camera'].get('keys') or b.get('move') in('flyover',):s['dof']=0
        shots.append(s)
    dur=round(SB.get('duration') or shots[-1]['t1'],3)
    film={'slug':SB['slug'],'fps':30,'width':1080,'height':1920,'duration':dur,'cast':cast,'smaa':True,'dof':SB.get('dof',3),'look':SB.get('look','toy'),
          'ink':'#1c1614','sets':SB['sets'],'grade':SB.get('grade',{'exposure':1.0,'sat':1.0,'charSat':1.0,'contrast':1.0,'scurve':0,'ink':0,'gamma':1.06}),
          'captions':SB.get('captions',{'y':1344,'emph':[]}),'shots':shots}
    if words:film['wordsFile']=SB['words']
    if SB.get('vo'):film['vo']=SB['vo']   # Stimme wie in build_film.py (z. B. vo/vo.flac)
    else:film['words']=[]
    if SB.get('vo'):film['vo']=SB['vo']
    json.dump(film,open(os.path.join(D,'film.json'),'w'),indent=1)
    report(SB,shots,dur)

def report(SB,shots,dur):
    L=[s['t1']-s['t0'] for s in shots];cuts=sum(1 for s in shots[1:] if s['transitionIn'] in('cut','whip'))
    moving=sum(1 for s in shots if s['camera'].get('keys') or s['camera'].get('arc') or s['camera'].get('follow') or s['camera'].get('to') not in(None,s['camera'].get('from')))
    band={'story':(20,35,1.8),'explainer':(10,18,2.8)}[SB.get('format','story')]
    cpm=cuts/dur*60
    print(f"Beats {len(shots)}  Dauer {dur:.1f} s  harte Schnitte {cuts} ({cpm:.1f}/min, Band {band[0]}-{band[1]})  Shot-Median {statistics.median(L):.2f} s (Ziel >= {band[2]})  bewegte Kamera {moving}/{len(shots)} ({moving/len(shots)*100:.0f} %, Ziel >= 80 % wie City-Cine)")
    short=[s['id'] for s,l in zip(shots,L) if l<1.2]
    if short:print('  kurz (< 1,2 s, nur Impact-Inserts erlaubt):',', '.join(short))
    err=kino_check(SB,dur,moving/len(shots))
    for e in err:print('  FEHLER:',e)
    if err:sys.exit(1)

def kino_check(SB,dur,mov):
    """City-Cine-Standard (Nutzer, 21.12.2026): jedes Video mit gleichem World-Building, Kamera und Figuren-Bewegung."""
    B=SB['beats'];err=[]
    if dur<61 and not SB.get('demo'):err.append(f'Dauer {dur:.1f} s < 61 s')
    mv={b.get('move','pushIn') for b in B}
    if not mv&{'establish','flyover'}:err.append('kein Luftbild-Establishing (establish/flyover)')
    if len(mv-{'raw'})<4:err.append(f'nur {len(mv-{"raw"})} Kamerafahrt-Typen, mindestens 4 (z. B. establish, track, lowAngle, orbit, pushIn, keys-Kran)')
    if mov<.8:err.append(f'bewegte Kamera {mov*100:.0f} % < 80 %')
    act=lambda a:a.get('walk') or a.get('jump') or len(a.get('poses',[]))>1 or a.get('grip') or a.get('seat')
    for b in B:
        if not(any(act(a) for a in b.get('actors',[])) or b.get('anim') or b.get('stateKeys')):err.append(f"{b['id']}: nichts bewegt sich (Figur ohne walk/jump/Posenwechsel/grip/seat, Set ohne anim)")
    return err

if __name__=='__main__':build(sys.argv[1])
