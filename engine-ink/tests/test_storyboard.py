# python3 tests/test_storyboard.py  – jede Fahrt liefert eine gültige Kamera; Push-in/Pull-out ändern die Bildgröße um >= 25 % (Regel 28)
import sys,os,math;sys.path.insert(0,os.path.join(os.path.dirname(__file__),'..'));from storyboard import camera
S=[10,1.2,7]
for m in['establish','flyover','pushIn','pullOut','orbit','lowAngle','highAngle','insert','still']:
    c=camera({'id':m,'move':m,'subject':S,'size':'full','angle':180})
    assert ('keys' in c and len(c['keys'])>=2) or ('from' in c and 'look' in c),m
c=camera({'id':'t','move':'track','subject':S,'follow':'dave','angle':90});assert c['follow']['actor']=='dave'
for m in('pushIn','pullOut'):
    c=camera({'id':m,'move':m,'subject':S,'size':'medium'});d=lambda p:math.dist(p,S);r=d(c['from'])/d(c['to'])
    assert (r if m=='pushIn' else 1/r)>=1.25,(m,r)
print('ok')
